# Day 077 — File Permission Explainer

Translate a three- or four-digit Unix mode into symbolic permissions and plain-language grants for owner, group and others. Choose file or directory semantics to avoid confusing directory traversal with file execution.

Completed November 26, 2026. Python 3.10+; standard library only.

## Run

```sh
python3 permissions.py 640
python3 permissions.py 1777 --kind directory
python3 -m unittest -v
```

Output is JSON on stdout. Exit 0 means the explanation completed; invalid input exits 2. No paths are accepted, files inspected, permissions changed or network requests made.

`640` means `rw-r-----`: owner read/write, group read, others no mode-bit grants. `1777` has the sticky bit plus full ordinary grants; sticky is not encryption or a restriction on editing file contents.

## Scope

Explains numeric mode bits, including setuid/setgid/sticky and uppercase special-bit notation when execute is absent. It does not calculate effective access, process identities or ACL masks, and is not a permission recommendation. Parent directories, ACLs, filesystem/mount behavior and security policy can change actual access. Special-bit behavior is platform-dependent; notes identify Linux directory behavior. Permission classes do not simply add together for a user. Deleting a file depends on its parent directory permissions and other restrictions, not just the file's write bit.

## Skills practiced

Bit masks, octal validation, file/directory semantics, JSON CLI output and exhaustive comparison of all 4,096 modes with Python's stat formatter.

## Next improvement

Add a separately scoped, read-only ACL explanation mode with platform-specific fixtures.
