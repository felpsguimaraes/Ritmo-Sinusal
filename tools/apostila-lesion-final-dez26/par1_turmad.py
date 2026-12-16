"""SINUS · banco da Anatomía Patológica I: 1º Parcial, folha da Turma D (PDF "temo de exone 1", 16/12/2026).

O PDF traz o Final 21/02/2024, a Segunda prueba de regularización 2024 e o 1º Parcial (Turma D). Só as questões 7, 8 e 11
do 1º Parcial ainda não estavam no banco; as outras já estão (fontes final24, f24t, reg24, par1) ou são de inflamação.
Idempotente. Uso (na raiz do repo): python3 tools/apostila-lesion-final-dez26/par1_turmad.py"""
import json, os

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ARQ = os.path.join(REPO, 'aulas/lesion/p2/dados.js')
PRE = 'window.SINUSAL_P2_DADOS='
QUADRO = ('Seção com quadro de opções: Falla de bomba Na⁺/K⁺ · Lipasas pancreáticas activas · Síntesis de proteínas disminuidas · '
          'Necroptosis · Presencia de espacios quísticos · Colesterol LDL bajo · Gangrena seca · Aumento de la mitosis celular · Caspasas iniciadoras.')
NOVAS = [
    {'p': 'par1', 'n': 7, 't': 'cita', 'tema': 'les',
     'q': 'El aumento de la glicólisis anaeróbica produce acumulación de ácido láctico, lo que reduce el pH intracelular. ¿Qué genera esto?',
     'a': 'Condensación de la cromatina nuclear.',
     'e': 'Na hipóxia cai o ATP, a célula passa à glicólise anaeróbia, acumula ácido láctico e o pH intracelular cai: a cromatina nuclear se condensa (aglutina). Ainda é lesão reversível.',
     'nt': 'Folha da Turma D (PDF de 16/12/2026). Resposta impressa na folha.'},
    {'p': 'par1', 'n': 8, 't': 'comp', 'tema': 'les',
     'q': 'Complete. Metaplasia intestinal: epitelio inicial ____; epitelio final ____; factor de riesgo asociado ____. '
          'Metaplasia escamosa: epitelio inicial ____; epitelio final ____; factor de riesgo asociado ____.',
     'a': 'Metaplasia intestinal (esófago): epitelio inicial plano estratificado no queratinizado → epitelio final cilíndrico simple con células caliciformes; '
          'factor de riesgo: reflujo gastroesofágico. Metaplasia escamosa (bronquios): epitelio inicial respiratorio → epitelio final plano estratificado no queratinizado; '
          'factor de riesgo: tabaquismo (también deficiencia de vitamina A).',
     'e': 'Barrett: o esôfago troca o escamoso pelo cilíndrico com caliciformes por causa do refluxo. Fumante: o epitélio respiratório (cilíndrico ciliado) vira escamoso; '
          'a falta de vitamina A também causa metaplasia escamosa.',
     'nt': 'Folha da Turma D (PDF de 16/12/2026). Respostas impressas na folha.'},
    {'p': 'par1', 'n': 11, 't': 'cita', 'tema': 'les',
     'q': 'Hombre de 65 años tiene dificultad para orinar. Su retención urinaria provoca numerosos viajes al baño. En el tacto rectal, la próstata está agrandada de forma difusa.',
     'a': 'Aumento de la mitosis celular (hiperplasia prostática benigna).',
     'e': 'Hiperplasia é aumento do número de células por proliferação (mitose), aqui estimulada por androgênios. É hiperplasia patológica, a hiperplasia prostática benigna.',
     'nt': QUADRO + ' Na Final 21/02/2024 o mesmo caso pede "Hiperplasia glandular".'},
]
NT12 = ('Fica a b. Na folha da Turma D (PDF de 16/12/2026) está marcada a d, mas os slides e o Robbins dizem que a eosinofilia (acidofilia) '
        'aumenta pela PERDA do ARN citoplasmático; "por medio de ARN" inverte o mecanismo. As figuras de mielina estão na morfologia da necrose nos dois, e a apostila do 1º Parcial dá a b.')


def main():
    s = open(ARQ, encoding='utf-8').read()
    d = json.loads(s[len(PRE):].rstrip().rstrip(';'))
    qs = [q for q in d['qs'] if not (q['p'] == 'par1' and q['n'] in (7, 8, 11))]
    ult = max(i for i, q in enumerate(qs) if q['p'] == 'par1')
    qs[ult + 1:ult + 1] = NOVAS
    for q in qs:
        if q['p'] == 'par1' and q['n'] == 12:
            q['nt'] = NT12
    d['qs'] = qs
    for f in d['fontes']:
        if f['id'] == 'par1':
            f['n'] = sum(1 for q in qs if q['p'] == 'par1')
            f['sub'] = 'Folha digitada (questões de necrose, apoptose, acumulação e adaptação); questões 7, 8 e 11 da folha da Turma D'
    open(ARQ, 'w', encoding='utf-8').write(PRE + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('par1:', sum(1 for q in qs if q['p'] == 'par1'), 'total:', len(qs))


main()
