"""Valida consistencia del registro de gates, no la autenticidad de las aprobaciones."""
import argparse
import json
from pathlib import Path
GATES = [f'G{i}' for i in range(6)]
STATUS = {'PASS','FAIL','BLOCKED','NOT_RUN'}


def validate(state):
    errors=[]
    if not isinstance(state,dict): return ['El registro debe ser un objeto JSON']
    if state.get('schema_version') != 1: errors.append('schema_version inválida')
    gates=state.get('gates')
    if not isinstance(gates,dict) or set(gates)!=set(GATES):
        return errors+['Se requieren exactamente G0–G5']
    current=state.get('current_gate')
    if current not in GATES: errors.append('current_gate inválido')
    evidence=state.get('evidence',{})
    approvals=state.get('approvals',{})
    if not isinstance(evidence,dict) or not isinstance(approvals,dict):
        return errors+['evidence y approvals deben ser objetos']
    for i,g in enumerate(GATES):
        status=gates[g]
        if not isinstance(status,str) or status not in STATUS:
            errors.append(f'{g}: estado inválido'); continue
        if status=='PASS':
            if any(gates[k]!='PASS' for k in GATES[:i]): errors.append(f'{g}: gate anterior no aprobado')
            if not evidence.get(g): errors.append(f'{g}: falta referencia de evidencia')
            if not approvals.get(g): errors.append(f'{g}: falta referencia de decisión humana')
            if not state.get('ticket') or not state.get('baseline'): errors.append(f'{g}: falta ticket/baseline')
    if current in GATES and any(gates[g]!='PASS' for g in GATES[:GATES.index(current)]):
        errors.append('current_gate adelanta gate sin PASS')
    if state.get('mode') not in {'ECO','NORMAL','EXCEPCIONAL'}: errors.append('modo inválido')
    return errors


def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('state')
    args=ap.parse_args()
    errors=validate(json.loads(Path(args.state).read_text(encoding='utf-8')))
    for e in errors: print(e)
    print('INCONSISTENTE' if errors else 'CONSISTENTE (no valida evidencia ni otorga aprobación)')
    raise SystemExit(1 if errors else 0)

if __name__=='__main__': main()
