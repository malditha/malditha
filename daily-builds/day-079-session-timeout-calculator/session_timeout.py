#!/usr/bin/env python3
"""Calculate an effective session timeout from explicit policy inputs."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

MAX_MINUTES = 43_200


def _minutes(data: dict, key: str, *, allow_zero: bool) -> int:
    value = data.get(key)
    minimum = 0 if allow_zero else 1
    if isinstance(value, bool) or not isinstance(value, int) or not minimum <= value <= MAX_MINUTES:
        raise ValueError(f"{key} must be an integer from {minimum} to {MAX_MINUTES}")
    return value


def calculate(data: dict) -> dict:
    if not isinstance(data, dict):
        raise ValueError("input must be a JSON object")
    allowed = {"idle_timeout_minutes", "absolute_timeout_minutes", "idle_elapsed_minutes", "session_age_minutes"}
    unknown = sorted(set(data) - allowed)
    if unknown:
        raise ValueError(f"unknown field(s): {', '.join(unknown)}")

    idle_limit = _minutes(data, "idle_timeout_minutes", allow_zero=False)
    absolute_limit = _minutes(data, "absolute_timeout_minutes", allow_zero=False)
    idle_elapsed = _minutes(data, "idle_elapsed_minutes", allow_zero=True)
    age = _minutes(data, "session_age_minutes", allow_zero=True)
    if idle_elapsed > age:
        raise ValueError("idle_elapsed_minutes cannot exceed session_age_minutes")

    idle_remaining = max(idle_limit - idle_elapsed, 0)
    absolute_remaining = max(absolute_limit - age, 0)
    effective = min(idle_remaining, absolute_remaining)
    expired = effective == 0

    if idle_remaining < absolute_remaining:
        trigger = "idle"
    elif absolute_remaining < idle_remaining:
        trigger = "absolute"
    else:
        trigger = "both"

    return {
        "status": "expired" if expired else "active",
        "effective_remaining_minutes": effective,
        "next_timeout_trigger": trigger,
        "limits": {"idle_minutes": idle_limit, "absolute_minutes": absolute_limit},
        "remaining": {"idle_minutes": idle_remaining, "absolute_minutes": absolute_remaining},
        "observed": {"idle_elapsed_minutes": idle_elapsed, "session_age_minutes": age},
        "boundary": "This calculation does not enforce logout, revoke tokens, account for clock skew, or replace server-side session checks.",
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("policy", type=Path, help="JSON policy and observed session values")
    args = parser.parse_args()
    try:
        data = json.loads(args.policy.read_text(encoding="utf-8"))
        report = calculate(data)
    except (OSError, UnicodeError, json.JSONDecodeError, ValueError) as exc:
        parser.error(str(exc))
    print(json.dumps(report, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
