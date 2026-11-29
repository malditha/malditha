#!/usr/bin/env python3
"""Evaluate declared backup-encryption safeguards from a small JSON record."""

from __future__ import annotations

import argparse
import json
import re
from dataclasses import dataclass
from pathlib import Path
from typing import Any


BACKUP_ID = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$")
ALLOWED_FIELDS = {
    "backup_id",
    "sensitivity",
    "at_rest_encrypted",
    "in_transit_encrypted",
    "key_stored_separately",
    "key_recovery_documented",
    "restore_tested",
    "restore_test_result",
}
SENSITIVITIES = {"public", "internal", "confidential"}
RESTORE_RESULTS = {"passed", "failed", "not_run"}


class InputError(ValueError):
    """Raised when the input record is outside the supported schema."""


@dataclass(frozen=True)
class Check:
    control: str
    status: str
    detail: str

    def as_dict(self) -> dict[str, str]:
        return {
            "control": self.control,
            "status": self.status,
            "detail": self.detail,
        }


def _require_bool(record: dict[str, Any], field: str) -> bool:
    value = record.get(field)
    if type(value) is not bool:
        raise InputError(f"{field} must be a boolean")
    return value


def validate_record(value: Any) -> dict[str, Any]:
    if not isinstance(value, dict):
        raise InputError("input must be a JSON object")

    unknown = sorted(set(value) - ALLOWED_FIELDS)
    if unknown:
        raise InputError(f"unknown field(s): {', '.join(unknown)}")

    missing = sorted(ALLOWED_FIELDS - set(value))
    if missing:
        raise InputError(f"missing field(s): {', '.join(missing)}")

    backup_id = value["backup_id"]
    if not isinstance(backup_id, str) or not BACKUP_ID.fullmatch(backup_id):
        raise InputError(
            "backup_id must be 1-64 safe characters: letters, numbers, dot, underscore or hyphen"
        )

    sensitivity = value["sensitivity"]
    if sensitivity not in SENSITIVITIES:
        raise InputError(
            "sensitivity must be one of: confidential, internal, public"
        )

    for field in (
        "at_rest_encrypted",
        "in_transit_encrypted",
        "key_stored_separately",
        "key_recovery_documented",
        "restore_tested",
    ):
        _require_bool(value, field)

    restore_result = value["restore_test_result"]
    if restore_result not in RESTORE_RESULTS:
        raise InputError("restore_test_result must be one of: failed, not_run, passed")

    if not value["restore_tested"] and restore_result != "not_run":
        raise InputError(
            "restore_test_result must be not_run when restore_tested is false"
        )
    if value["restore_tested"] and restore_result == "not_run":
        raise InputError(
            "restore_test_result cannot be not_run when restore_tested is true"
        )

    return value


def _boolean_check(control: str, passed: bool, success: str, failure: str) -> Check:
    return Check(control, "pass" if passed else "fail", success if passed else failure)


def evaluate(record: dict[str, Any]) -> dict[str, Any]:
    validated = validate_record(record)
    checks = [
        _boolean_check(
            "encryption_at_rest",
            validated["at_rest_encrypted"],
            "Record declares encryption for stored backup data.",
            "No encryption at rest is declared.",
        ),
        _boolean_check(
            "encryption_in_transit",
            validated["in_transit_encrypted"],
            "Record declares encryption while backup data is transferred.",
            "No encryption in transit is declared.",
        ),
        _boolean_check(
            "key_separation",
            validated["key_stored_separately"],
            "Record declares that recovery keys are stored separately from the backup.",
            "Recovery keys are not declared separate from the backup.",
        ),
        _boolean_check(
            "key_recovery",
            validated["key_recovery_documented"],
            "A recovery process for encryption keys is declared documented.",
            "No documented encryption-key recovery process is declared.",
        ),
    ]

    restore_passed = (
        validated["restore_tested"]
        and validated["restore_test_result"] == "passed"
    )
    restore_detail = {
        "passed": "The declared encrypted-backup restore test passed.",
        "failed": "The declared encrypted-backup restore test failed.",
        "not_run": "No encrypted-backup restore test is declared.",
    }[validated["restore_test_result"]]
    checks.append(Check("encrypted_restore_test", "pass" if restore_passed else "fail", restore_detail))

    failed = [check.control for check in checks if check.status == "fail"]
    return {
        "backup_id": validated["backup_id"],
        "sensitivity": validated["sensitivity"],
        "status": "ready_for_manual_verification" if not failed else "action_required",
        "failed_controls": failed,
        "checks": [check.as_dict() for check in checks],
        "limitations": [
            "Evaluates declared metadata only; it does not inspect backup data or encryption keys.",
            "Does not verify algorithms, configurations, key access, retention, or restore evidence.",
            "A passing result still requires manual technical verification.",
        ],
    }


def load_json(path: Path) -> Any:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except OSError as exc:
        raise InputError(f"could not read {path}: {exc.strerror}") from exc
    except json.JSONDecodeError as exc:
        raise InputError(f"invalid JSON at line {exc.lineno}, column {exc.colno}") from exc


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Evaluate declared safeguards for an encrypted backup."
    )
    parser.add_argument("record", type=Path, help="path to a backup checklist JSON file")
    args = parser.parse_args()

    try:
        result = evaluate(load_json(args.record))
    except InputError as exc:
        parser.error(str(exc))

    print(json.dumps(result, indent=2))
    return 0 if result["status"] == "ready_for_manual_verification" else 1


if __name__ == "__main__":
    raise SystemExit(main())
