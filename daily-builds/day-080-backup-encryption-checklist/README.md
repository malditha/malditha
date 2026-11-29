# Day 080 — Backup Encryption Checklist

Backup Encryption Checklist evaluates a small JSON record of declared backup safeguards. It highlights missing encryption-at-rest, encrypted transfer, key separation, key recovery documentation and restore-test evidence without collecting backup contents or secrets.

## Run

Requires Python 3.10+ and uses only the standard library.

```bash
python3 backup_checklist.py example-backup.json
```

Exit code `0` means every declared control passed and the record is ready for manual verification. Exit code `1` means at least one action remains. Invalid input exits with argparse's error code.

Run the tests:

```bash
python3 -m unittest -v
```

## Input

The JSON object uses a safe backup identifier, a sensitivity label and boolean declarations for the supported safeguards. `restore_test_result` is `passed`, `failed` or `not_run`; it must agree with `restore_tested`.

Do not place passwords, encryption keys, personal data or backup contents in this file. Unknown fields are rejected to reduce accidental collection.

## What the result means

The tool checks declared metadata only. It does not inspect a backup, verify an encryption algorithm, test key access, validate retention settings or prove that a restore occurred. A passing result is named `ready_for_manual_verification` because technical evidence must still be reviewed.

## Skills practiced

- Defensive JSON schema validation
- Privacy-conscious data minimization
- Deterministic security control evaluation
- Clear exit codes and standard-library tests

## Next improvement

Add an optional evidence manifest that records hashes of approved, non-secret restore-test documents without storing the documents themselves.
