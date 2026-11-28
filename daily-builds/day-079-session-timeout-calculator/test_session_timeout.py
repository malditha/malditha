import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from session_timeout import calculate


class SessionTimeoutTests(unittest.TestCase):
    def policy(self, **overrides):
        data = {"idle_timeout_minutes": 30, "absolute_timeout_minutes": 480,
                "idle_elapsed_minutes": 10, "session_age_minutes": 120}
        data.update(overrides)
        return data

    def test_idle_limit_triggers_first(self):
        report = calculate(self.policy())
        self.assertEqual((report["status"], report["effective_remaining_minutes"]), ("active", 20))
        self.assertEqual(report["next_timeout_trigger"], "idle")

    def test_absolute_limit_triggers_first(self):
        report = calculate(self.policy(idle_elapsed_minutes=1, session_age_minutes=470))
        self.assertEqual(report["effective_remaining_minutes"], 10)
        self.assertEqual(report["next_timeout_trigger"], "absolute")

    def test_both_limits_can_match(self):
        report = calculate(self.policy(idle_timeout_minutes=30, absolute_timeout_minutes=140))
        self.assertEqual(report["next_timeout_trigger"], "both")

    def test_idle_expiry(self):
        report = calculate(self.policy(idle_elapsed_minutes=30))
        self.assertEqual((report["status"], report["effective_remaining_minutes"]), ("expired", 0))

    def test_absolute_expiry(self):
        report = calculate(self.policy(idle_elapsed_minutes=5, session_age_minutes=480))
        self.assertEqual(report["status"], "expired")

    def test_invalid_values_and_unknown_fields(self):
        invalid = [self.policy(idle_timeout_minutes=0), self.policy(session_age_minutes=True),
                   self.policy(idle_elapsed_minutes=121), {**self.policy(), "remember_me": True}]
        for data in invalid:
            with self.subTest(data=data), self.assertRaises(ValueError):
                calculate(data)

    def test_cli_emits_json(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory, "policy.json")
            path.write_text(json.dumps(self.policy()), encoding="utf-8")
            result = subprocess.run([sys.executable, "session_timeout.py", str(path)], text=True, capture_output=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(result.stdout)["effective_remaining_minutes"], 20)


if __name__ == "__main__":
    unittest.main()
