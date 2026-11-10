import unittest
import os, sys

repo_root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, os.path.join(repo_root, "scripts"))

from audit import audit_directory

class TestSistilliAudit(unittest.TestCase):
    def test_starter_template_scores_tier_s(self):
        target = os.path.join(repo_root, "templates", "starter-portfolio")
        result = audit_directory(target)
        self.assertGreaterEqual(result["total_score"], 28.0)
        self.assertEqual(result["hireability"], 10.0)
        self.assertIn("Tier S", result["tier"])

    def test_empty_directory_fails_hireability(self):
        target = os.path.join(repo_root, "tests")
        result = audit_directory(target)
        self.assertLess(result["hireability"], 8.0)

if __name__ == "__main__":
    unittest.main()
