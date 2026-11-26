import json
import stat
import subprocess
import sys
import unittest
from permissions import explain


class PermissionsTests(unittest.TestCase):
    def test_all_modes_against_standard_library(self):
        for mode in range(0o10000):
            with self.subTest(mode=mode):
                self.assertEqual(explain(format(mode, '04o'))['symbolic'], stat.filemode(stat.S_IFREG | mode)[1:])

    def test_classes(self):
        r = explain('640')
        self.assertEqual(r['mode'], '0640')
        self.assertEqual([c['grants'] for c in r['classes']], [['read contents', 'modify contents'], ['read contents'], []])

    def test_directory_meanings(self):
        r = explain('710', 'directory')
        self.assertEqual(r['classes'][1]['grants'], ['search/traverse directory'])
        self.assertIn('list entry names', r['classes'][0]['grants'])

    def test_special_without_execute(self):
        self.assertEqual(explain('7000')['symbolic'], '--S--S--T')
        self.assertEqual(explain('1777')['special_bits'], ['sticky'])

    def test_invalid(self):
        for v in ('', '77', '10000', '888', '0o644', ' 644', '644\n', '-644', 'u+r', 644, None):
            with self.subTest(v=v), self.assertRaises(ValueError):
                explain(v)
        with self.assertRaises(ValueError):
            explain('644', 'socket')

    def test_warning(self):
        self.assertTrue(any('Others-write' in n for n in explain('666')['notes']))
        self.assertFalse(any('Others-write' in n for n in explain('644')['notes']))

    def test_cli(self):
        r = subprocess.run([sys.executable, 'permissions.py', '1777', '--kind', 'directory'], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0)
        self.assertEqual(json.loads(r.stdout)['symbolic'], 'rwxrwxrwt')
        r = subprocess.run([sys.executable, 'permissions.py', '999'], capture_output=True, text=True)
        self.assertEqual(r.returncode, 2)
        self.assertEqual(r.stdout, '')


if __name__ == '__main__':
    unittest.main()
