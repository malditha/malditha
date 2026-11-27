import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from dependency_risk import audit, classify


class DependencyRiskTests(unittest.TestCase):
    def test_exact_version_is_lower_review_not_safe_verdict(self):
        item = classify("requests==2.32.5", 1)
        self.assertEqual((item["kind"], item["review_level"]), ("exact", "lower"))
        self.assertIn("vulnerability", item["actions"][0])

    def test_unbounded_and_range(self):
        report = audit("flask\nhttpx>=0.28,<1\n")
        self.assertEqual([x["kind"] for x in report["findings"]], ["unbounded", "range"])
        self.assertEqual(report["summary"]["review_levels"]["high"], 1)
        self.assertEqual(report["summary"]["review_levels"]["medium"], 1)

    def test_url_vcs_editable_and_local_are_high_review(self):
        values = ["https://example.test/pkg.whl", "git+https://example.test/repo.git", "-e ../pkg", "./wheel.whl"]
        items = [classify(value, index) for index, value in enumerate(values, 1)]
        self.assertEqual([x["kind"] for x in items], ["url", "vcs", "editable", "local"])
        self.assertTrue(all(x["review_level"] == "high" for x in items))

    def test_hash_and_revision_signals(self):
        url = classify("https://example.test/pkg.whl#sha256=abc", 1)
        vcs = classify("git+https://example.test/repo.git@012345", 2)
        self.assertNotIn("no sha256 fragment", url["signals"])
        self.assertNotIn("no visible revision", vcs["signals"])

    def test_comments_blank_lines_and_original_line_numbers(self):
        report = audit("# release\n\nalpha==1.0\n")
        self.assertEqual(report["summary"]["ignored_lines"], 2)
        self.assertEqual(report["findings"][0]["line"], 3)

    def test_unsupported_syntax_is_not_guessed(self):
        item = classify("--find-links wheels/", 4)
        self.assertEqual((item["kind"], item["review_level"]), ("unsupported", "review"))

    def test_cli_emits_json(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory, "requirements.txt")
            path.write_text("alpha==1.0\nbeta\n", encoding="utf-8")
            result = subprocess.run([sys.executable, "dependency_risk.py", str(path)], text=True, capture_output=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(result.stdout)["summary"]["dependencies"], 2)


if __name__ == "__main__":
    unittest.main()
