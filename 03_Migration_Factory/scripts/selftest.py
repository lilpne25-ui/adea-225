"""Pruebas locales con datos ficticios. No usa Claude ni Oracle ni red."""
import json
import tempfile
import subprocess
import unittest
from pathlib import Path
from check_state import validate
from form_map import form_map
from inventory import inventory
ROOT=Path(__file__).resolve().parents[1]

class SkillTests(unittest.TestCase):
    def state(self): return json.loads((ROOT/'templates/estado.json').read_text(encoding='utf-8'))
    def test_initial_state(self): self.assertEqual(validate(self.state()),[])
    def test_no_false_pass(self):
        s=self.state(); s['gates']['G2']='PASS'; self.assertGreaterEqual(len(validate(s)),3)
    def test_gate_order(self):
        s=self.state(); s['current_gate']='G3'; self.assertTrue(validate(s))
    def test_recorded_pass(self):
        s=self.state(); s['ticket']='DEMO'; s['baseline']='demo'; s['gates']['G0']='PASS'
        s['approvals']['G0']='demo-reference'; s['evidence']['G0']='demo-reference'; s['current_gate']='G1'
        self.assertEqual(validate(s),[])
    def test_form_map_no_values(self):
        with tempfile.TemporaryDirectory() as d:
            f=Path(d)/'Demo.form'; f.write_text('<Form><Component class="javax.swing.JButton" name="save"><Properties><Property name="text" value="dummy-secret"/></Properties><Events><EventHandler handler="saveAction"/></Events></Component><Component class="custom.Widget" name="custom"/></Form>',encoding='utf-8')
            result=form_map(f); self.assertEqual(result['count'],2); self.assertEqual(result['widgets'][0]['qt_candidate'],'QPushButton'); self.assertTrue(result['widgets'][1]['manual_review']); self.assertNotIn('dummy-secret',json.dumps(result))
    def test_dtd_rejected(self):
        with tempfile.TemporaryDirectory() as d:
            f=Path(d)/'Demo.form'; f.write_text('<!DOCTYPE Form [<!ENTITY x "dummy">]><Form/>',encoding='utf-8')
            with self.assertRaises(ValueError): form_map(f)
    def test_git_inventory(self):
        with tempfile.TemporaryDirectory() as d:
            def git(*a): subprocess.run(['git','-C',d,*a],check=True,capture_output=True)
            git('init'); git('config','user.name','Synthetic Test'); git('config','user.email','test@example.invalid')
            for name in ['Demo.java','Demo.form','Extra.form','adeamx-prod.properties']:
                (Path(d)/name).write_text('fictitious',encoding='utf-8')
            git('add','.'); git('commit','-m','Synthetic fixture'); r=inventory(d)
            self.assertEqual(r['counts']['java'],1); self.assertEqual(r['counts']['forms'],2)
            self.assertEqual(r['forms_without_same_path_java'],['Extra.form']); self.assertNotIn('properties',json.dumps(r))
if __name__ == '__main__': unittest.main()
