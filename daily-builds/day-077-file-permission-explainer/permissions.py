"""Explain numeric Unix mode bits without reading or changing files."""
import argparse
import json
import re


def explain(mode, kind="file"):
    if not isinstance(mode, str) or not re.fullmatch(r"[0-7]{3,4}", mode):
        raise ValueError("mode must be three or four octal digits")
    if kind not in ("file", "directory"):
        raise ValueError("kind must be file or directory")
    value = int(mode, 8)
    meanings = ("read contents", "modify contents", "execute") if kind == "file" else (
        "list entry names", "modify directory entries (normally also needs search)", "search/traverse directory")
    groups = []
    symbols = ""
    for name, shift in (("owner", 6), ("group", 3), ("others", 0)):
        bits = (value >> shift) & 7
        text = "".join(letter if bits & mask else "-" for mask, letter in ((4, "r"), (2, "w"), (1, "x")))
        symbols += text
        groups.append({"class": name, "symbolic": text, "grants": [meaning for mask, meaning in zip((4, 2, 1), meanings) if bits & mask]})
    chars = list(symbols)
    special = []
    for mask, index, on, off, name in ((0o4000, 2, "s", "S", "setuid"), (0o2000, 5, "s", "S", "setgid"), (0o1000, 8, "t", "T", "sticky")):
        if value & mask:
            special.append(name)
            chars[index] = on if chars[index] == "x" else off
    notes = ["Mode bits are not an effective-access verdict: ACLs, identity, parent directories, mount options and security policy also matter."]
    if value & 2:
        notes.append("Others-write is set; review whether that is intended for this object.")
    if value & 0o4000:
        notes.append("Setuid can affect executable-file identity; directory behavior is platform-specific.")
    if value & 0o2000:
        notes.append("Setgid can affect executable-file group identity; on Linux directories it affects group inheritance.")
    if value & 0o1000:
        notes.append("On Linux directories, sticky restricts entry removal/rename to eligible owners or privileged processes; it does not block writing file contents.")
    return {"mode": format(value, "04o"), "kind": kind, "symbolic": "".join(chars), "classes": groups, "special_bits": special, "notes": notes}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", help="three or four octal digits, e.g. 640 or 1777")
    parser.add_argument("--kind", choices=("file", "directory"), default="file")
    args = parser.parse_args()
    try:
        report = explain(args.mode, args.kind)
    except ValueError as error:
        parser.error(str(error))
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
