"""SINUS · banco da Anatomía Patológica I: questões do WebPath (University of Utah) nos assuntos da final.

Uso (na raiz do repo):  python3 tools/apostila-lesion-final-dez26/webpath.py
Idempotente: tira a fonte 'webpath' e as questões dela, e põe de novo.

Fonte: WebPath, Extended Matching Examinations (webpath.med.utah.edu/EXAM/EXTMAT), conjuntos Cell Injury 4,
Neoplasia 4, Hepatic 4 e Gastrointestinal 4, lidos em 15/12/2026. As páginas com questões carregadas por script
(Examinations in General Pathology, Subject Review Quizzes, Image Quizzes) não puderam ser lidas.
Os casos foram reescritos em espanhol (não é tradução literal); as alternativas são 5 das 16–20 da lista original.
A página não mostra gabarito: a resposta é a que a aula dela sustenta, e a nota diz quando há dúvida.
"""
import json, os

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ARQ = os.path.join(REPO, 'aulas/lesion/p2/dados.js')
PRE = 'window.SINUSAL_P2_DADOS='
ID = 'webpath'

FONTE = {'id': ID, 'titulo': 'WebPath · Extended Matching (casos adaptados)',
         'sub': 'Casos dos conjuntos de "extended matching" do WebPath (Cell Injury, Neoplasia, Hepatic e Gastrointestinal), '
                'reescritos em espanhol, com 5 das alternativas originais. Não é prova dela; a página do WebPath não mostra gabarito, '
                'então a resposta segue a aula. Dois itens da final da 5º F e o dos corpos de Russell são quase iguais a casos daqui.',
         'pags': ''}

NT = 'Adaptada do WebPath, {s}. Caso reescrito; o site não mostra o gabarito.'


def mc(n, tema, s, q, o, ok, w, extra=''):
    assert len(o) == len(w) == 5
    return {'p': ID, 'n': n, 't': 'mc', 'tema': tema, 'q': q, 'o': o, 'ok': [ok], 'w': w,
            'nt': NT.format(s=s) + (' ' + extra if extra else '')}


CI, NE, HE, GI = 'Cell Injury, conjunto 4', 'Neoplasia, conjunto 4', 'Hepatic, conjunto 4', 'Gastrointestinal, conjunto 4'

QS = [
    mc(1, 'pig', CI + ', caso 1',
       'Hombre de 70 años. En la autopsia el corazón pesa solo 250 g y tiene "atrofia parda". ¿Qué se acumula en exceso en las fibras miocárdicas?',
       ['Lipofuscina (lipocromo)', 'Hemosiderina', 'Melanina', 'Bilirrubina', 'Material amiloide'], 0,
       ['Certa. A lipofuscina é o pigmento de desgaste da célula envelhecida; no coração atrófico do idoso dá a atrofia parda.',
        'Hemosiderina vem da hemoglobina e aparece onde houve hemorragia ou sobrecarga de ferro, não na atrofia do idoso.',
        'Melanina é pigmento endógeno dos melanócitos, não das fibras miocárdicas.',
        'Bilirrubina dá icterícia, não atrofia parda do miocárdio.',
        'Amiloide é proteína extracelular, rosada, que dá rojo Congo positivo; não é pigmento pardo intracelular.']),
    mc(2, 'pig', CI + ', caso 3',
       'Adolescente de 15 años con un hematoma en el muslo por un golpe. Días después aparecen en el tejido los productos de degradación de la sangre extravasada. ¿Cuál es el más probable?',
       ['Hemosiderina', 'Lipofuscina', 'Antracosis', 'Melanina', 'Hialino'], 0,
       ['Certa. Os macrófagos fagocitam as hemácias e transformam a hemoglobina em hemosiderina (pigmento castanho-dourado, Perls positivo).',
        'Lipofuscina é pigmento de desgaste, não de hemorragia.',
        'Antracose é carvão inalado, pigmento exógeno.',
        'Melanina não deriva da hemoglobina.',
        'Hialino é alteração proteica eosinofílica, não pigmento de degradação do sangue.'],
       'A bilirrubina (via biliverdina) também se forma no hematoma e dá a cor verde-amarelada; como pigmento depositado nos dias seguintes, a resposta da aula é hemosiderina.'),
    mc(3, 'c7', CI + ', caso 4',
       'Mujer de 50 años. En las células plasmáticas del bazo se observan cuerpos de Russell. ¿De qué están llenos?',
       ['Inmunoglobulinas', 'Inmunocomplejos', 'Glucógeno', 'Triglicéridos', 'Material amiloide'], 0,
       ['Certa. Os corpos de Russell são inclusões eosinofílicas de inmunoglobulinas acumuladas no retículo do plasmócito.',
        'Inmunocomplejos é a resposta errada que ela mais vê nessa questão.',
        'Glucógeno dá vacúolos claros PAS positivos, não corpos de Russell.',
        'Triglicéridos são o cambio graso (esteatose).',
        'Amiloide é extracelular, não inclusão do plasmócito.'],
       'Na P2 de 2026 ela cobrou o mesmo caso: "proteínas" não valeu e "inmunocomplejos" foi considerado errado.'),
    mc(4, 'les', CI + ', caso 5',
       'Hombre de 58 años con isquemia miocárdica que se reperfunde. Las membranas celulares sufren un daño adicional típico de la lesión por reperfusión. ¿Qué lo produce?',
       ['Acumulación de radicales libres', 'Desprendimiento de ribosomas', 'Depleción de ATP', 'Tumefacción mitocondrial', 'Apoptosis'], 0,
       ['Certa. Na reperfusão o oxigênio que volta gera especies reactivas de oxígeno, que fazem peroxidação lipídica das membranas.',
        'O desprendimento de ribossomos é achado de lesão reversível ao ME, não o mecanismo da reperfusão.',
        'A queda do ATP é da isquemia; na reperfusão o oxigênio volta.',
        'Tumefacción mitocondrial é achado da lesão, não a causa do dano de membrana na reperfusão.',
        'Apoptose é morte programada, não o mecanismo do dano de membrana.']),
    mc(5, 'neo', NE + ', caso 1',
       'Hombre de 72 años con un nódulo de 0,5 cm en el ángulo externo del párpado, con erosión central y bordes elevados de aspecto perlado, de crecimiento lento durante años. ¿Cuál es la neoplasia más probable?',
       ['Carcinoma basocelular', 'Carcinoma epidermoide (escamoso)', 'Nevo intradérmico', 'Sarcoma de Kaposi', 'Hemangioma'], 0,
       ['Certa. Borda perolada com úlcera central, em pele exposta ao sol de idoso, crescimento lento: carcinoma basocelular.',
        'O escamoso costuma ser mais queratósico e crescer mais rápido; a borda perolada é do basocelular.',
        'Nevo é lesão melanocítica benigna, sem úlcera central.',
        'Kaposi dá placas violáceas, típicas de imunossupressão.',
        'Hemangioma é tumor vascular vermelho, não nódulo perolado ulcerado.']),
    mc(6, 'neo', NE + ', caso 2',
       'Hombre de 50 años con dolor crónico de cadera. La radiografía muestra una masa de 7 cm que expande y erosiona el isquion. ¿Cuál es la neoplasia más probable?',
       ['Condrosarcoma', 'Lipoma', 'Leiomiosarcoma', 'Plasmocitoma', 'Hamartoma'], 0,
       ['Certa. Tumor maligno de cartilagem, do adulto, no esqueleto axial e na pelve: condrosarcoma (sarcoma = maligno mesenquimal).',
        'Lipoma é benigno de tecido adiposo, não erode osso.',
        'Leiomiosarcoma é de músculo liso, não de osso.',
        'Plasmocitoma é possível em osso, mas a opção que a nomenclatura da aula pede para tumor de cartilagem é condrosarcoma.',
        'Hamartoma é massa desorganizada de tecido próprio do local, não tumor maligno destrutivo.'],
       'Sem gabarito no site: plasmocitoma também entra no diagnóstico diferencial de lesão lítica pélvica.'),
    mc(7, 'neo', NE + ', caso 3',
       'Hombre de 72 años con disnea progresiva de varios años. En la autopsia una masa de tejido denso y blanco-amarillento envuelve el pulmón izquierdo. ¿Cuál es la neoplasia más probable?',
       ['Mesotelioma', 'Adenocarcinoma', 'Linfoma no Hodgkin', 'Hamartoma', 'Lipoma'], 0,
       ['Certa. Tumor maligno da pleura que envolve o pulmão como uma casca: mesotelioma (exceção do -oma: é maligno).',
        'O adenocarcinoma pulmonar forma massa no parênquima, não uma casca pleural.',
        'Linfoma forma massas em linfonodos, não envolve a pleura assim.',
        'Hamartoma pulmonar é nódulo benigno pequeno.',
        'Lipoma é benigno e mole, não denso envolvendo o pulmão.']),
    mc(8, 'neo', NE + ', caso 4',
       'Hombre de 45 años operado por una herida de bala en el abdomen. Se encuentra en el yeyuno una masa submucosa de 1 cm, bien circunscrita, amarilla y blanda al corte. ¿Cuál es la neoplasia más probable?',
       ['Lipoma', 'Adenoma tubular', 'Leiomiosarcoma', 'Adenocarcinoma', 'Mixoma'], 0,
       ['Certa. Massa pequena, bem delimitada, amarela e mole: tecido adiposo maduro, lipoma (benigno).',
        'O adenoma tubular é da mucosa (pólipo), não submucoso amarelo.',
        'Leiomiosarcoma é maligno, maior e firme.',
        'Adenocarcinoma é da mucosa e infiltrativo.',
        'Mixoma é gelatinoso, típico do átrio.']),
    mc(9, 'neo', NE + ', caso 5',
       'Hombre de 45 años con cefaleas desde hace semanas. La tomografía muestra una masa mal delimitada de 3 a 4 cm en el hemisferio cerebral izquierdo. ¿Cuál es la neoplasia más probable?',
       ['Astrocitoma', 'Seminoma', 'Coristoma', 'Hemangioma', 'Teratoma quístico maduro'], 0,
       ['Certa. Massa mal delimitada no hemisfério cerebral do adulto: astrocitoma (glioma).',
        'Seminoma é do testículo.',
        'Coristoma é tecido normal em lugar errado, não tumor infiltrativo.',
        'Hemangioma é vascular e bem delimitado.',
        'Teratoma tem tecidos das três camadas (cabelo, dentes), típico de ovário.'],
       'É o mesmo caso da questão 13 da final da 5º F (massa de 3 a 4 cm no cérebro).'),
    mc(10, 'c7', HE + ', caso 1',
       'Mujer de 48 años, nunca fumó, con disnea progresiva desde hace años, enfermedad pulmonar obstructiva, hiperlucidez en todos los campos pulmonares y borde hepático firme. ¿Qué hallazgo hepático es el más característico?',
       ['Glóbulos PAS positivos periportales', 'Esteatosis macrovesicular', 'Cuerpos de Mallory', 'Depósito de hemosiderina', 'Colestasis'], 0,
       ['Certa. Enfisema em não fumante com fígado firme: deficiência de alfa-1-antitripsina; a proteína mal plegada se acumula no RE do hepatócito como glóbulos PAS positivos.',
        'A esteatose é acúmulo de triglicerídeos, não explica o enfisema.',
        'Mallory é do álcool (queratina), não do enfisema.',
        'Hemossiderina no fígado é da hemocromatose.',
        'Colestase dá icterícia e pigmento biliar, não enfisema.']),
    mc(11, 'acu', HE + ', caso 2',
       'Mujer de 45 años, obesa y diabética, que casi no bebe alcohol. Hígado algo aumentado y de baja densidad uniforme en la tomografía; transaminasas levemente elevadas. ¿Qué hallazgo hepático es el más característico?',
       ['Esteatosis macrovesicular', 'Glóbulos PAS positivos periportales', 'Depósito de hemosiderina', 'Carcinoma hepatocelular', 'Fibrosis portal'], 0,
       ['Certa. Obesidade e diabetes: esteatose hepática não alcoólica; uma gota grande de triglicerídeos empurra o núcleo para a periferia.',
        'Glóbulos PAS positivos são da deficiência de alfa-1-antitripsina.',
        'Hemossiderina no fígado é da hemocromatose.',
        'Não há massa no caso.',
        'A fibrose pode vir depois, mas o achado característico aqui é o acúmulo de gordura.']),
    mc(12, 'neo', GI + ', caso 2',
       'Hombre de 63 años con reflujo gastroesofágico desde hace 10 años y disfagia progresiva desde hace 3 meses. La endoscopía muestra una zona ulcerada y nodular justo encima de la unión esofagogástrica. ¿Cuál es la neoplasia más probable?',
       ['Adenocarcinoma', 'Carcinoma epidermoide (escamoso)', 'Leiomioma', 'Linfoma no Hodgkin', 'Tumor carcinoide'], 0,
       ['Certa. Refluxo crônico causa metaplasia colunar (Barrett) no esôfago distal, que evolui para adenocarcinoma.',
        'O escamoso é do esôfago médio, ligado a tabaco e álcool, não ao Barrett.',
        'Leiomioma é benigno e submucoso, não ulcera assim.',
        'Linfoma esofágico é raro.',
        'Carcinoide é neuroendócrino, típico do intestino delgado e apêndice.'],
       'Liga com o pareo da final da 5º F: metaplasia cilíndrica por pirosis.'),
]


def main():
    src = open(ARQ, encoding='utf-8').read().strip()
    assert src.startswith(PRE)
    d = json.loads(src[len(PRE):].rstrip(';'))
    d['fontes'] = [f for f in d['fontes'] if f['id'] != ID]
    d['qs'] = [q for q in d['qs'] if q['p'] != ID]
    f = dict(FONTE); f['n'] = len(QS)
    d['fontes'].append(f)
    d['qs'].extend(QS)
    open(ARQ, 'w', encoding='utf-8').write(PRE + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('fontes', len(d['fontes']), 'qs', len(d['qs']), 'novas', len(QS))


if __name__ == '__main__':
    main()
