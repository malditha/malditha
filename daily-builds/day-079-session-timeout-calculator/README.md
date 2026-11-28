# Day 079 — Session Timeout Calculator

This offline Python CLI makes two common session limits easier to review. It compares an idle timeout with an absolute session lifetime, uses observed idle time and session age, and reports which limit will expire first.

The report is a policy calculation. It does not enforce logout, revoke a token, handle clock skew or replace server-side validation.

## Run

Requires Python 3.10 or newer and no third-party packages.

```bash
python3 session_timeout.py example-policy.json
```

Inputs are integer minutes. Timeout limits must be between 1 and 43,200 minutes; observed values may start at zero. Unknown fields and inconsistent observations are rejected.

## Test

```bash
python3 -m unittest -v
```

## Skills practiced

- session-policy modeling
- defensive JSON validation
- deterministic boundary calculations
- CLI and unit testing with the Python standard library

## Next improvement

Add a separate policy-comparison mode for several application roles without changing the focused single-session calculation.
