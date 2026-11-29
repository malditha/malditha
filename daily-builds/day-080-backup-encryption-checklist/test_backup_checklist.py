import unittest

from backup_checklist import InputError, evaluate


def complete_record(**overrides):
    record = {
        "backup_id": "photos-weekly",
        "sensitivity": "confidential",
        "at_rest_encrypted": True,
        "in_transit_encrypted": True,
        "key_stored_separately": True,
        "key_recovery_documented": True,
        "restore_tested": True,
        "restore_test_result": "passed",
    }
    record.update(overrides)
    return record


class BackupChecklistTests(unittest.TestCase):
    def test_complete_record_requires_manual_verification(self):
        result = evaluate(complete_record())
        self.assertEqual(result["status"], "ready_for_manual_verification")
        self.assertEqual(result["failed_controls"], [])
        self.assertTrue(all(check["status"] == "pass" for check in result["checks"]))

    def test_missing_safeguards_are_reported_in_stable_order(self):
        result = evaluate(
            complete_record(
                at_rest_encrypted=False,
                key_stored_separately=False,
                restore_tested=False,
                restore_test_result="not_run",
            )
        )
        self.assertEqual(result["status"], "action_required")
        self.assertEqual(
            result["failed_controls"],
            ["encryption_at_rest", "key_separation", "encrypted_restore_test"],
        )

    def test_failed_restore_is_action_required(self):
        result = evaluate(complete_record(restore_test_result="failed"))
        self.assertEqual(result["failed_controls"], ["encrypted_restore_test"])
        self.assertIn("failed", result["checks"][-1]["detail"])

    def test_boolean_fields_reject_integer_values(self):
        with self.assertRaisesRegex(InputError, "at_rest_encrypted must be a boolean"):
            evaluate(complete_record(at_rest_encrypted=1))

    def test_unknown_fields_are_rejected(self):
        with self.assertRaisesRegex(InputError, r"unknown field\(s\): password"):
            evaluate(complete_record(password="do-not-collect"))

    def test_restore_state_must_be_consistent(self):
        with self.assertRaisesRegex(InputError, "must be not_run"):
            evaluate(complete_record(restore_tested=False, restore_test_result="passed"))
        with self.assertRaisesRegex(InputError, "cannot be not_run"):
            evaluate(complete_record(restore_tested=True, restore_test_result="not_run"))

    def test_identifier_and_enum_values_are_bounded(self):
        with self.assertRaisesRegex(InputError, "backup_id"):
            evaluate(complete_record(backup_id="contains spaces"))
        with self.assertRaisesRegex(InputError, "sensitivity"):
            evaluate(complete_record(sensitivity="top-secret"))


if __name__ == "__main__":
    unittest.main()
