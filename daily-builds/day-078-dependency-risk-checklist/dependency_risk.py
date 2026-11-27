#!/usr/bin/env python3
"""Explain review signals in a small, conservative requirements.txt subset."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

NAME = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]*")
EXACT = re.compile(r"^===?\s*[^,;\s]+$")
RANGE = re.compile(r"^(?:~=|!=|<=|>=|<|>)")


def classify(raw: str, line_number: int) -> dict:
    value = raw.strip()
    lowered = value.lower()
    signals: list[str] = []
    actions: list[str] = []

    if lowered.startswith(("-e ", "--editable ")):
        kind, level = "editable", "high"
        signals.append("editable install")
        actions.append("Replace editable input in release builds or document why it is required.")
    elif lowered.startswith(("git+", "hg+", "svn+", "bzr+")):
        kind, level = "vcs", "high"
        signals.append("version-control source")
        if "@" not in value.split("#", 1)[0][4:]:
            signals.append("no visible revision")
        actions.append("Pin an immutable revision and verify the repository and expected artifact.")
    elif lowered.startswith(("http://", "https://")):
        kind, level = "url", "high"
        signals.append("direct URL")
        if "#sha256=" not in lowered:
            signals.append("no sha256 fragment")
        actions.append("Verify the trusted source and record a cryptographic hash.")
    elif value.startswith(("./", "../", "/", "file:")):
        kind, level = "local", "high"
        signals.append("local path")
        actions.append("Confirm the path is intentional and reproducible in the target environment.")
    else:
        match = NAME.match(value)
        if not match:
            kind, level = "unsupported", "review"
            signals.append("unsupported syntax")
            actions.append("Review this line manually; the checker intentionally does not guess.")
        else:
            name = match.group(0)
            spec = value[len(name):].strip()
            if not spec or spec.startswith(";"):
                kind, level = "unbounded", "high"
                signals.append("no version constraint")
                actions.append("Choose and test an intentional version policy before release.")
            else:
                spec = spec.split(";", 1)[0].strip()
                if EXACT.match(spec):
                    kind, level = "exact", "lower"
                    signals.append("exact version")
                    actions.append("Keep vulnerability, provenance, license and update review in the release process.")
                elif RANGE.match(spec):
                    kind, level = "range", "medium"
                    signals.append("version range")
                    actions.append("Test the resolved version and retain a reproducible lock or constraints record.")
                else:
                    kind, level = "unsupported", "review"
                    signals.append("complex or unsupported constraint")
                    actions.append("Review this constraint manually; no safety conclusion was made.")

    return {
        "line": line_number,
        "input": value,
        "kind": kind,
        "review_level": level,
        "signals": signals,
        "actions": actions,
    }


def audit(text: str) -> dict:
    findings = []
    ignored = 0
    for number, raw in enumerate(text.splitlines(), 1):
        stripped = raw.strip()
        if not stripped or stripped.startswith("#"):
            ignored += 1
            continue
        findings.append(classify(stripped, number))

    counts = {level: sum(item["review_level"] == level for item in findings)
              for level in ("high", "medium", "lower", "review")}
    return {
        "summary": {"dependencies": len(findings), "ignored_lines": ignored, "review_levels": counts},
        "findings": findings,
        "boundary": "Signals guide review; they do not prove a dependency is safe, vulnerable, trusted, or compatible.",
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manifest", type=Path, help="requirements-style text file to review")
    args = parser.parse_args()
    try:
        text = args.manifest.read_text(encoding="utf-8")
    except (OSError, UnicodeError) as exc:
        parser.error(str(exc))
    print(json.dumps(audit(text), indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
