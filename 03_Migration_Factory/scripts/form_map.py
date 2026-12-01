"""Extrae nombres/clases de widgets de un .form sanitizado, sin textos ni valores."""
import argparse
import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path

QT = {'javax.swing.JFrame':'QMainWindow','javax.swing.JDialog':'QDialog',
      'javax.swing.JPanel':'QWidget','javax.swing.JTable':'QTableView',
      'javax.swing.JTextField':'QLineEdit','javax.swing.JComboBox':'QComboBox',
      'javax.swing.JButton':'QPushButton','javax.swing.JCheckBox':'QCheckBox',
      'javax.swing.JTabbedPane':'QTabWidget','javax.swing.JLabel':'QLabel',
      'javax.swing.JPasswordField':'QLineEdit (Password)','javax.swing.JScrollPane':'QScrollArea',
      'javax.swing.JProgressBar':'QProgressBar','javax.swing.JTextArea':'QPlainTextEdit'}
IDENT = re.compile(r'[A-Za-z_$][A-Za-z0-9_$.]{0,199}\Z')


def form_map(path):
    path = Path(path)
    if path.suffix.lower() != '.form' or path.is_symlink() or not path.is_file():
        raise ValueError('Se requiere un archivo .form regular, sanitizado y autorizado')
    with path.open('rb') as f:
        data = f.read(4_000_001)
    if len(data) > 4_000_000:
        raise ValueError('Archivo excede límite de 4 MB; revisar manualmente')
    # Restrict encoding and forbid DTD/entity declarations before parsing.
    text = data.decode('utf-8-sig')
    if re.search(r'<!\s*(DOCTYPE|ENTITY)', text, re.I):
        raise ValueError('DTD/entidades no permitidas')
    root = ET.fromstring(text)
    if root.tag != 'Form':
        raise ValueError('No parece un formulario NetBeans; revisar manualmente')
    widgets = []
    for node in root.iter():
        if node.tag not in {'Component','Container','Menu','MenuItem'}:
            continue
        cls, name = node.get('class',''), node.get('name','')
        if not IDENT.fullmatch(cls) or not IDENT.fullmatch(name):
            continue
        events = []
        for event in node.findall('./Events/EventHandler'):
            handler = event.get('handler','')
            if IDENT.fullmatch(handler):
                events.append(handler)
        widgets.append({'id':name,'java_class':cls,'qt_candidate':QT.get(cls),
                        'handlers':events, 'manual_review': cls not in QT})
    return {'source':path.name,'widgets':widgets,'count':len(widgets),
            'warning':'Scaffold inventory only: layout, root type, nested relationships and behavior need review. No property values exported.'}


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--form', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--confirm-sanitized', action='store_true', required=True,
                    help='Confirma revisión humana de origen sanitizado y autorizado')
    args = ap.parse_args()
    result = form_map(args.form)
    with open(args.out,'x',encoding='utf-8') as f:
        json.dump(result,f,ensure_ascii=False,indent=2)
        f.write('\n')
    print('Widgets inventariados:',result['count'])

if __name__ == '__main__':
    main()
