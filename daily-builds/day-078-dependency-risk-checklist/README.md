# Day 078 — Dependency Risk Checklist

This small offline CLI reviews a conservative subset of `requirements.txt` syntax. It helps a reviewer notice unbounded versions, ranges, direct URLs, version-control sources, editable installs and local paths before a release.

It does **not** query a vulnerability database or claim that a pinned dependency is safe. Vulnerability status, provenance, licensing, compatibility and resolved transitive dependencies still need separate evidence.

## Run

Requires Python 3.10 or newer and no third-party packages.

```bash
python3 dependency_risk.py requirements.txt
```

The command prints JSON with a summary, per-line signals, suggested review actions and the tool boundary.

## Test

```bash
python3 -m unittest -v
```

## Skills practiced

- conservative parsing and explicit unsupported cases
- supply-chain review boundaries
- deterministic JSON reporting
- CLI and unit testing with the Python standard library

## Next improvement

Add opt-in parsers for lockfile formats, keeping ecosystem-specific resolution rules separate from this focused requirements-style checker.
