"""SINUS · banco da Anatomía Patológica I: provas enviadas em 11/12/2026 para estudar a final.

Uso (na raiz do repo):  python3 tools/apostila-lesion-final-dez26/inserir.py
Reescreve aulas/lesion/p2/dados.js. Idempotente: tira as fontes p1q30, fin5f e lemb e as questões delas, e põe de novo.

Fontes:
- p1q30: P1 impressa de 30 questões (Fisiopatología I – Anatomía Patológica I, Quinto, Secciones A–D, turno tarde),
  com a folha marcada (Prova_Anatopato_P1_2.pdf, págs. 1–4). Enunciados copiados da folha.
- fin5f: Final de outra turma (5º F), gabarito manuscrito dela, Filas 1 a 3. As abertas não foram fotografadas:
  o enunciado é reconstruído em espanhol a partir da anotação do Felipe; a resposta é a do gabarito.
- lemb: questões da P1 e da recuperatória lembradas por alunos (Transcrição Chamorro e Questões P1 P2 y rec),
  só as que ainda não estavam no banco e que caem na final. A resposta vem das anotações da aula dela (classe 1 e 2).
Respostas com as palavras dos slides / anotações da aula; onde a folha e o conteúdo divergem, a nota (nt) diz."""
import json, os

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ARQ = os.path.join(REPO, 'aulas/lesion/p2/dados.js')
PRE = 'window.SINUSAL_P2_DADOS='
IDS = ('p1q30', 'fin5f', 'lemb')

FONTES = [
    {'id': 'p1q30', 'titulo': 'P1 · 30 questões · Quinto, secciones A–D',
     'sub': 'Prova impressa "Fisiopatología I – Anatomía Patológica I", turno tarde, com a folha marcada (arquivo Prova Anatopato P1, págs. 1–4). '
            'Enunciados copiados da folha. Onde a marca da folha diverge do conteúdo da aula, a nota da questão diz qual seguimos.',
     'pags': ''},
    {'id': 'fin5f', 'titulo': 'Final · outra turma (5º F) · gabarito',
     'sub': 'Gabarito manuscrito dela, Filas 1, 2 e 3. As abertas não foram fotografadas: o enunciado foi reconstruído em espanhol a partir '
            'da anotação da prova, e a resposta é a do gabarito (numeração da Fila 1). Múltipla escolha só com as letras: '
            'Fila 1 = 16D 17C 18A 19B 20D 21B 22A 23D 24B 25A 26C 27D 28B 29C 30C; '
            'Fila 2 = 16A 17B 18C 19D 20D 21C 22B 23A 24D 25B 26C 27C 28A 29C 30D; '
            'Fila 3 = 16D 17B 18A 19C 20B 21D 22C 23A 24C 25D 26B 27A 28B 29A 30D. '
            'Na Fila 2 as abertas 13–15 são Adenoma, Teratoma quístico maduro e Astrocitoma; na Fila 3, Adenoma, Astrocitoma e Teratoma.',
     'pags': ''},
    {'id': 'lemb', 'titulo': 'Lembradas por alunos · P1 e recuperatória',
     'sub': 'Questões que alunos anotaram de memória depois da P1, da P1 da turma F e da recuperatória. Não é o texto da folha: o enunciado '
            'foi escrito em espanhol a partir da lembrança, e a resposta vem das anotações da aula dela. Só entram as que caem na final e '
            'ainda não estavam no banco.',
     'pags': ''},
]


def mc(p, n, tema, q, o, ok, w, nt=None):
    d = {'p': p, 'n': n, 't': 'mc', 'tema': tema, 'q': q, 'o': o, 'ok': [ok], 'w': w}
    if nt: d['nt'] = nt
    return d


def ct(p, n, t, tema, q, a, e, nt=None):
    d = {'p': p, 'n': n, 't': t, 'tema': tema, 'q': q, 'a': a, 'e': e}
    if nt: d['nt'] = nt
    return d


def vf(p, n, tema, q, ok, e, nt=None):
    d = {'p': p, 'n': n, 't': 'vf', 'tema': tema, 'q': q, 'ok': ok, 'e': e}
    if nt: d['nt'] = nt
    return d


P = 'p1q30'
NOVAS = [
    # ---------------------------------------------------------------- P1 de 30 questões
    mc(P, 1, 'les', 'Las adaptaciones son cambios reversibles en ________ de las células, en respuesta a cambios registrados en su entorno:',
       ['Tamaño exclusivamente', 'Tamaño y fenotipo exclusivamente', 'Tamaño, número, fenotipo, actividad metabólica o funciones',
        'Actividad metabólica esencialmente'], 2,
       ['Só tamanho é a hipertrofia; a adaptação inclui também número (hiperplasia), fenotipo (metaplasia) e função.',
        'Faltam número, atividade metabólica e funções.',
        'É a definição do slide: cambios reversibles en tamaño, número, fenotipo, actividad metabólica o funciones de las células.',
        'A atividade metabólica é só um dos cinco itens.']),
    vf(P, 2, 'les', 'Sobre el mecanismo de la hipertrofia cardiaca, es correcto afirmar que ocurre una mayor producción de proteínas celulares.', True,
       'Na hipertrofia a célula aumenta de tamanho pela maior síntese de proteínas estruturais e miofilamentos. O cardiomiócito é '
       'permanente, por isso o coração responde com hipertrofia e não com hiperplasia.'),
    ct(P, 3, 'comp', 'les', 'En épocas de pandemia, pacientes en estado crítico y que pasan mucho tiempo intubados y sedados, al recuperarse, a veces '
       'pierden (mismo que transitoriamente) los movimientos, los miembros se vuelven muy adelgazados, comprometiendo la funcionalidad muscular. '
       'Nos estamos refiriendo a un tipo de respuesta ________ debido a ________.',
       'Adaptativa (atrofia) debido a falta de uso (desuso).',
       'Imobilização prolongada: menos estímulo, menos síntese de proteínas, células menores. É a atrofia por desuso, reversível quando o músculo volta a trabalhar.',
       'Resposta escrita na folha: "Adaptativa-Atrofia / Falta de uso".'),
    ct(P, 4, 'comp', 'les', 'El cambio de fenotipo que ocurre en pacientes con tabaquismo crónico se denomina ________.',
       'Metaplasia escamosa.',
       'Epitelio respiratorio (cilíndrico ciliado) → epitelio plano estratificado no queratinizado. Fator de risco: tabaquismo; também a deficiência de vitamina A.',
       'Na folha está escrito "Metaplasia escamosa".'),
    mc(P, 5, 'c7', 'Con respecto a la amiloidosis es correcto afirmar que:',
       ['La técnica de tinción utilizada más comúnmente para su visualización es la tricrómica de Mallory.',
        'Histológicamente, el depósito es intracelular.', 'El órgano afectado con más frecuencia es el cerebro.',
        'Constituye un depósito anómalo de material proteico.'], 3,
       ['A tinción é o rojo Congo (rojo/anaranjado ao microscopio óptico, verde manzana na luz polarizada). A tricrômica cora colágeno.',
        'O amiloide se deposita fora da célula (extracelular).',
        'Na amiloidose sistêmica o órgão mais afetado é o rim, não o cérebro.',
        'Amiloide = proteína anômala, mal plegada, que se deposita no espaço extracelular.']),
    mc(P, 6, 'les', 'Una mujer de 76 años consulta por pirosis (acidez) y epigastralgia que cedía con distintos medicamentos antiácidos, desde hacía 4 años. '
       'Las molestias se habían acentuado en intensidad y frecuencia, ya no se aliviaban con la ingesta de fármacos. El reflujo era incluso nocturno y '
       'con regurgitación ocasional. Niega otros síntomas. ¿Qué alteración probablemente encontrarías?',
       ['Lesión celular irreversible.', 'Reducción del número de glándulas esofágicas.', 'Aumento de la síntesis de proteínas y miofilamentos.',
        'Cambio reversible del epitelio.'], 3,
       ['O refluxo crônico provoca adaptação do epitélio, não morte celular.',
        'Não há redução de glândulas: o que muda é o tipo de epitélio.',
        'Síntese de proteínas e miofilamentos é hipertrofia de músculo.',
        'Refluxo crônico → metaplasia intestinal (esófago de Barrett): cambio reversible del epitelio.']),
    ct(P, 7, 'comp', 'c7', 'Paciente con diagnóstico de enfisema por déficit de alfa-antitripsina, presenta acumulación de ________ dentro de ________ debido a ________.',
       'Proteínas mal plegadas dentro de los hepatocitos (retículo endoplasmático) debido al déficit de alfa-1-antitripsina.',
       'A alfa-1-antitripsina mutada se dobra mal e fica presa no retículo endoplasmático do hepatócito (cirrose). Sem ela no pulmão, a elastase não é freada (enfisema).',
       'Resposta escrita na folha: "proteínas mal plegadas / hepatocitos / déficit de alfa-antitripsina".'),
    ct(P, 8, 'comp', 'pig', 'Un paciente de 75 años, presenta una acumulación de un tipo de pigmento, que generalmente aparece en sitios como el músculo cardíaco, hígado: ________',
       'Lipofuscina.',
       'Pigmento de desgaste (envejecimiento), pardo amarillento, perinuclear. No coração do idoso dá a atrofia parda.'),
    ct(P, 9, 'comp', 'pig', 'El ________ es la causa de la enfermedad por inhalación de carbón y que puede producir un proceso inflamatorio en el parénquima pulmonar.',
       'Polvo de carbón (antracosis).',
       'Pigmento exógeno mais comum. Os macrófagos alveolares fagocitam o carvão e o levam aos linfonodos; em grande quantidade dá a neumoconiosis del minero del carbón.',
       'Na folha está escrito "Polvo".'),
    mc(P, 10, 'pig', 'Paciente RN de 12 horas de vida presenta ictericia, según el laboratorio es por el predominio de bilirrubina indirecta. Es correcto afirmar que:',
       ['Se debe a una acumulación de pigmento endógeno por destrucción de eritrocitos.', 'La acumulación aumenta con la edad.',
        'Es el resultado de la acumulación de residuos no digeribles durante el recambio normal de estructuras celulares.',
        'En ocasiones se denomina pigmento de desgaste.'], 0,
       ['Bilirrubina = pigmento endógeno derivado da hemoglobina; no recém-nascido vem da destruição de eritrócitos.',
        'Quem aumenta com a idade é a lipofuscina.',
        'Resíduos não digeríveis do recambio celular = lipofuscina.',
        'Pigmento de desgaste é o outro nome da lipofuscina.'],
       'Na folha a alternativa a está marcada em amarelo e a d em rosa. As alternativas b, c e d descrevem a lipofuscina, por isso seguimos a a.'),
    mc(P, 11, 'acu', 'Paciente de sexo masculino de 51 años acude a un chequeo de rutina, que incluye entre otros exámenes una radiografía de tórax, tomografía '
       'abdominal, y exámenes de laboratorio. Su peso es normal y consume alcohol en forma esporádica. En la tomografía abdominal se observa un aumento '
       'difuso de ecogenicidad del parénquima hepático compatible con qué cambio:',
       ['Depósito intracitoplasmático de triglicéridos en los hepatocitos.', 'Aumento de la activación de genes que controlan la proliferación celular.',
        'Regeneración del hígado como respuesta fisiológica compensatoria.', 'Aumento de los componentes celulares funcionales del hígado.'], 0,
       ['Hígado graso: triglicéridos no citoplasma do hepatócito; na imagem, aumento difuso da ecogenicidade. O álcool é a causa clássica.',
        'Ativação de genes de proliferação é hiperplasia ou neoplasia.',
        'Regeneração compensatória é a resposta depois de uma hepatectomía parcial.',
        'Aumento dos componentes funcionais é hipertrofia.'],
       'Na folha a letra "a" aparece duas vezes (a, a, b, c); aqui as alternativas vão em ordem.'),
    mc(P, 12, 'les', 'Mujer de 60 años de edad, sin antecedentes de interés, que acude a la consulta acompañada de sus familiares porque le notan deterioro de '
       'memoria de al menos 3 años de evolución. Varias veces se había retrasado al llegar a casa porque había tenido dificultades al regresar, habiéndose '
       'perdido y precisando de ayuda para volver. Con respecto a estos es correcto afirmar que:',
       ['Se presenta una disminución de la demanda de trabajo por envejecimiento.', 'Las células tienen menos mitocondrias, miofilamentos y estructuras del RE.',
        'Puede ser causada por una disminución rápida del flujo sanguíneo.', 'Se encuentran depósitos de inmunoglobulinas dentro del retículo endoplasmático.'], 1,
       ['Disminución de la demanda de trabajo é a atrofia por desuso; aqui o quadro é de atrofia cerebral (Alzheimer).',
        'Na atrofia a célula fica menor porque tem menos mitocôndrias, miofilamentos e retículo endoplasmático.',
        'Queda rápida do fluxo causa isquemia aguda e necrose; a atrofia vem da diminuição lenta do aporte.',
        'Imunoglobulinas no retículo endoplasmático são os corpúsculos de Russell, do plasmócito.']),
    mc(P, 13, 'les', 'Varón de 64 años de edad con antecedente prolongado de dolor abdominal, pirosis y dispepsia a quien se realiza una endoscopia para valoración '
       'de enfermedad ulcero-péptica. No se detectan úlceras gástricas ni duodenales, pero existen bandas de mucosa rojiza que se extienden en sentido '
       'proximal desde la unión gastroesofágica hasta el esófago. En la biopsia se podrían encontrar:',
       ['Lesiones que han incrementado por la supresión potente del ácido.', 'El paciente tiene alto riesgo de padecer displasia concomitante.',
        'Histológicamente, se encontrará un cambio epitelial de tipo escamoso.', 'Hay un aumento del número de las glándulas esofágicas.'], 1,
       ['Suprimir o ácido tira o estímulo; não aumenta a lesão.',
        'Esófago de Barrett: metaplasia intestinal com risco de displasia e de adenocarcinoma.',
        'A troca é de escamoso para cilíndrico (glandular) com células caliciformes, não para escamoso.',
        'Não há mais glândulas: há troca de epitélio.'],
       'Na folha a c está marcada em amarelo e a b em rosa com visto. Seguimos a b, que é o conteúdo do slide.'),
    mc(P, 14, 'c7', 'Paciente masculino de 65 años conocido portador de enfermedad renal crónica con diálisis 3 veces por semana acude a la consulta porque está '
       'con debilidad muscular y calambres. El médico de guardia solicita un control de medio interno con los siguientes resultados Na: 132 mEq/L; K: 2,3 mEq/L. '
       '¿Qué alteración podríamos encontrar en este paciente?',
       ['Aumento de la concentración de sodio sérico con lesión de tejidos.', 'Proteínas depositadas en el RE de los hepatocitos.',
        'Hay acúmulos de sustancias en órganos lesionados por la diálisis.',
        'El laboratorio nos indicará una hipercalcemia por hiperparatiroidismo secundario.'], 3,
       ['O sódio está baixo (132), não alto.',
        'Proteínas no retículo endoplasmático do hepatócito é a alfa-1-antitripsina.',
        'Depósito em tecido lesionado é calcificación distrófica, com cálcio sérico normal.',
        'Na doença renal crônica há hiperparatiroidismo secundário; o cálcio alto se deposita em tecido sadio: calcificación metastásica.'],
       'Não confirmado. Na folha a c está em amarelo e a d em rosa com visto; seguimos a d, que é a única ligada a calcificação metastásica.'),
    mc(P, 15, 'les', 'La causa más frecuente de lesión celular es:', ['Isquémica.', 'Inducida por radicales libres.', 'Química.', 'Inmunológica.'], 0,
       ['A hipoxia por isquemia é a causa mais frequente de lesão celular.',
        'Radicais livres são um mecanismo de lesão, presente em várias causas, mas não a mais frequente.',
        'Causa real, menos frequente.', 'Causa real, menos frequente.']),
    mc(P, 16, 'les', 'La tumefacción celular se caracteriza por, excepto:',
       ['Acumulación de sodio intracitoplasmático.', 'Aumento de la carga osmótica.', 'Aumento de la actividad de las ATPasas.', 'Disminución de los niveles de ATP .'], 2,
       ['Verdadeira: sem ATP a bomba para e o Na⁺ entra.', 'Verdadeira: o Na⁺ que entra puxa água.',
        'É a exceção: a tumefacción vem da falha da bomba Na⁺/K⁺ ATPasa, ou seja, a atividade das ATPasas diminui.',
        'Verdadeira: o ↓ ATP é o evento inicial.']),
    ct(P, 17, 'comp', 'apo', 'El proceso de muerte celular programada durante la embriogénesis se llama: ________', 'Apoptosis.',
       'Apoptose fisiológica: por exemplo, a eliminação das membranas interdigitais para formar os dedos.'),
    mc(P, 18, 'les', 'Durante la lesión celular reversible, al microscopio electrónico la célula en cuestión muestra, EXCEPTO:',
       ['Pérdida de microvellosidades.', 'Balonamiento mitocondrial.', 'Depósito de triglicéridos intracitoplasmáticos.', 'Dilatación del retículo endoplasmático.'], 2,
       ['Achado de microscopio electrónico da lesão reversível.',
        'Hinchazón mitocondrial: achado de microscopio electrónico da lesão reversível.',
        'Vacuolas de grasa (cambio graso) são achado de microscopio óptico, por isso é a exceção.',
        'Achado de microscopio electrónico da lesão reversível.'],
       'Não confirmado. A folha destaca a b. Nas anotações da aula dela, "hinchazón mitocondrial (ME)" está entre os achados reversíveis e '
       '"vacuolas de grasa (MO)" entre os de microscopio óptico, por isso marcamos a c. Se ela usar "balonamiento" para a dilatação marcada da lesão irreversível, a dela é a b.'),
    mc(P, 19, 'nec', 'El tipo de necrosis asociada a la paracoccidiodomicosis es:', ['Citoesteatonecrosis.', 'Caseosa.', 'Licuefactiva.', 'Gangrenosa.'], 2,
       ['Citoesteatonecrosis é a necrose gordurosa (pâncreas).', 'Caseosa é a da tuberculose.',
        'É a alternativa destacada na folha.', 'Gangrenosa é a de membro isquêmico.'],
       'Não confirmado. Na folha a b (caseosa) está riscada com X e a c (licuefactiva) destacada com visto. A paracoccidioidomicose não aparece nos slides nem nas apostilas.'),
    mc(P, 20, 'les', 'Cuando se exceden los límites de la respuesta adaptativa a un estímulo se produce:',
       ['Muerte celular.', 'Atrofia.', 'Lesión celular.', 'Cualquiera de los anteriores.'], 2,
       ['A morte vem depois, se a lesão continuar.', 'Atrofia é uma adaptação.',
        'Passado o limite da adaptação, vem a lesión celular (primeiro reversível).', 'Só a c.']),
    mc(P, 21, 'nec', 'Son signos de lesión celular irreversible, excepto:',
       ['Intensa vacuolización de las mitocondrias.', 'Desprendimiento de ribosomas.', 'Afluencia masiva de calcio.', 'Todos son signos de muerte celular.'], 1,
       ['Mitocôndrias muito alteradas, com densidades amorfas, indicam irreversibilidade.',
        'O desprendimiento de ribosomas (↓ síntese de proteínas) é da lesão reversível: é a exceção.',
        'A entrada maciça de cálcio ativa fosfolipasas, proteasas e endonucleasas: irreversível.',
        'Errada, porque a b é reversível.']),
    mc(P, 22, 'nec', '"Foco localizado de necrosis colicuativa con destrucción tisular". Esta definición se corresponde con mayor exactitud a:',
       ['Úlcera.', 'Absceso.', 'Infarto.', 'Hemorragia.'], 1,
       ['Úlcera é perda de superfície de epitélio.', 'Absceso: foco de necrose licuefactiva com pus.',
        'Infarto em órgão sólido é coagulativo.', 'Hemorragia é saída de sangue.']),
    mc(P, 23, 'acu', 'En la esteatosis o cambio graso se da acumulación intracelular parenquimatosa de:',
       ['Colesterol.', 'Triglicéridos.', 'Lipoproteínas.', 'Cualquiera de las anteriores.'], 1,
       ['Colesterol se acumula em macrófagos (células espumosas) e na aterosclerose.', 'Esteatosis = acumulação anormal de triglicéridos na célula parenquimatosa.',
        'Lipoproteínas não são o depósito da esteatose.', 'Só a b.']),
    mc(P, 24, 'nec', 'En un daño por isquemia veremos que:',
       ['Los cortes histológicos son marcadamente basófilos.', 'Hay muchos abscesos.', 'La arquitectura del órgano está conservada.', 'No se produce reacción inflamatoria.'], 2,
       ['A célula necrótica fica eosinófila (perde ARN), não basófila.', 'Abscessos são da necrose licuefactiva por bactérias.',
        'Isquemia em órgão sólido = necrosis coagulativa: a arquitetura se conserva (células fantasma).', 'Toda necrose provoca inflamação.']),
    ct(P, 25, 'comp', 'nec', 'La necrosis observada en trastorno de una infección por bacteria piógena es un ejemplo de: ________', 'Necrosis licuefactiva.',
       'Bactéria piogênica → neutrófilos → digestão enzimática → pus (absceso).'),
    ct(P, 26, 'comp', 'nec', 'La desnaturalización proteica es el patrón primario de: ________', 'Necrosis coagulativa.',
       'Desnaturação de proteínas → coagulativa (e gangrena seca). Digestão enzimática → licuefactiva.'),
    mc(P, 27, 'les', 'Patrones básicos de la lesión celular reversible, excepto:',
       ['Tumefacción celular.', 'Esteatosis.', 'Degradación grasa.', 'Apoptosis.'], 3,
       ['Padrão reversível (edema celular).', 'Padrão reversível (cambio graso).', 'Outro nome do cambio graso.',
        'Apoptosis é morte celular, não lesão reversível.']),
    mc(P, 28, 'les', 'Un hombre de 65 años ingresa en urgencias por dolor torácico de instalación brusca de tipo opresivo, irradiado a brazo izquierdo, de intensidad '
       'creciente. Al examen físico: tranquilo, con leve dificultad respiratoria, FC: 136 lpm, pulso regular, PA 160/90 mm Hg, FR 20, Sat O2 96%. El ECG muestra '
       'ritmo sinusal y un segmento ST de 4mm elevado en derivaciones II, III, aVF. El evento más importante para determinar el daño celular es:',
       ['Disminución de la síntesis de ATP.', 'Disminución en la producción de proteínas.', 'Daño de la membrana celular.', 'Alteración de la estructura nuclear de la célula.'], 2,
       ['↓ ATP é o evento inicial, mas ainda reversível se o fluxo volta.', 'Consequência reversível do desprendimiento de ribosomas.',
        'Pérdida de estructura y función de las membranas: o fenômeno mais importante da irreversibilidade. Por isso a troponina vaza no infarto.',
        'O dano nuclear é um dos três fenômenos, mas não o mais importante.']),
    mc(P, 29, 'nec', 'Mujer de 40 años, sin antecedentes relevantes, acude traída en ambulancia por disnea. Refiere cuadro catarral con tos y expectoración fétida en los '
       'días previos con fiebre de hasta 38,5ºC y malestar general con disnea progresivamente en aumento y dolor en hemitórax izquierdo de tipo pleurítico. '
       'En el cultivo de esputo: creció Staphylococo Aureus. Rx de tórax PA: veladura de base izquierda por probable derrame pleural, lesión cavitada >2 cm en '
       'lóbulo derecho inferior. Las lesiones observadas corresponden microscópicamente a:',
       ['Necrosis licuefactiva.', 'Necrosis caseosa.', 'Apoptosis.', 'Necroptosis.'], 0,
       ['Staphylococcus aureus é piogênico: absceso pulmonar cavitado = necrosis licuefactiva.', 'Caseosa é tuberculose.',
        'Apoptose não forma cavidade nem pus.', 'Necroptose é uma morte programada sem caspases, não o absceso.']),
    mc(P, 30, 'c7', 'Paciente de 65 años consulta por palpitaciones con FC 110. Ecocardiograma informa aurícula izquierda agrandada con área valvular mitral de 1 cm, '
       'en donde se realiza el diagnóstico de estenosis mitral. Laboratorio sin datos de importancia. Qué alteración fisiopatológica podría ser causa de ésta '
       'reducción del diámetro valvular:',
       ['Calcificación metastásica.', 'Calcificación distrófica.', 'Fibrosis por envejecimiento.', 'Amiloidosis cardiaca.'], 1,
       ['Metastásica exige hipercalcemia; o laboratório é normal.', 'Válvula lesionada + cálcio sérico normal = calcificación distrófica.',
        'Não é o mecanismo da estenose valvar do slide.', 'A amiloidose infiltra o miocárdio, não estreita a válvula.']),
]

F = 'fin5f'
NT_REC = 'Gabarito dela, Fila 1, nº {n}. O enunciado foi reconstruído a partir da anotação "{an}".'
NOVAS += [
    ct(F, 1, 'comp', 'c7', 'Acumulación de filamentos intermedios de queratina en el citoplasma del hepatocito: ________', 'Cuerpos hialinos de Mallory.',
       'Inclusão eosinófila do hepatócito, típica do álcool: citoqueratinas agregadas (hialina de Mallory).',
       NT_REC.format(n=1, an='queratina filamentos intermédio')),
    ct(F, 2, 'comp', 'les', 'El músculo liso, los fibroblastos y las células endometriales son células ________ según su capacidad de proliferación.', 'Estables.',
       'Lábiles: médula ósea, epitelios, ganglios linfáticos. Estables (quiescentes, se dividem depois de uma lesão): hígado, riñón, páncreas, endotelio, '
       'fibroblastos, músculo liso. Permanentes: neuronas, músculo cardíaco y esquelético.',
       NT_REC.format(n=2, an='músc liso, fibroblastos, cél endometriais')),
    ct(F, 3, 'comp', 'neo', 'Neoplasia con estroma de colágeno abundante e invasión del estroma: ________', 'Desmoplasia.',
       'Mucho colágeno en el estroma = desmoplasia (mama: tumor pétreo, escirro).',
       NT_REC.format(n=3, an='estroma colágeno abundante, invasão estroma')),
    ct(F, 4, 'comp', 'nec', 'Lesión en el vértice pulmonar con un área central granulosa de muerte celular: ________', 'Necrosis caseosa.',
       'Tuberculose: necrose caseosa no centro do granuloma, branco-amarelada, granular e amorfa.',
       NT_REC.format(n=4, an='vértice pulmonar granulosa central morte celular')),
    ct(F, 5, 'cita', 'les', 'Métodos de estudio en la glomerulonefritis:', 'Microscopía óptica, microscopía electrónica e inmunofluorescencia.',
       'No rim se usam os três: o óptico mostra o padrão, o eletrônico a membrana basal e os depósitos, a inmunofluorescencia os inmunocomplejos.',
       NT_REC.format(n=5, an='métodos estudo glomerulonefrites')),
    ct(F, 6, 'cita', 'neo', 'Dos excepciones de tumores malignos con terminación -OMA:', 'Linfoma y seminoma (el gabarito también acepta glioma).',
       'O slide lista como "-oma" malignos: linfoma, melanoma, mesotelioma y seminoma. O gabarito dela escreve "Linfoma / Seminoma / Glioma".',
       NT_REC.format(n=6, an='2 exceção -OMA')),
    ct(F, 7, 'cita', 'les', 'Dos causas de hipertrofia concéntrica del ventrículo izquierdo:', 'Hipertensión arterial y estenosis valvular (aórtica).',
       'Sobrecarga de pressão: o ventrículo engrossa a parede sem dilatar a cavidade.',
       NT_REC.format(n=7, an='hipertrofia concêntrica')),
    ct(F, 8, 'cita', 'les', 'Dos daños celulares por aumento de especies reactivas de oxígeno (radicales libres):', 'Mutación del ADN y desnaturalización de proteínas.',
       'Os radicais livres lesam ADN (mutação, quebra), proteínas (oxidação, desnaturação) e membranas (peroxidação lipídica).',
       NT_REC.format(n=8, an='enfermidade patológica aumentou ERO e radicais livres')),
    ct(F, 9, 'cita', 'les', 'Pareo: hiperplasia patológica y metaplasia cilíndrica, cada una con su situación clínica.',
       'Hiperplasia patológica → verrugas por virus del papiloma humano · Metaplasia cilíndrica → esófago de Barrett por reflujo (pirosis).',
       'Verruga = hiperplasia patológica por fatores de crescimento virais. Refluxo crônico = epitélio escamoso trocado por cilíndrico com células caliciformes.',
       'Não confirmado. O gabarito só mostra a ordem do pareo (Fila 1: 10–9). As situações vêm da anotação da prova, com interrogação ("HPV?", "pirosis?").'),
    ct(F, 11, 'cita', 'acu', 'Esteatosis hepática: dos características macroscópicas.', 'Peso aumentado y color amarillento.',
       'O fígado gorduroso fica grande, pesado, amarelo e mole.', NT_REC.format(n=11, an='esteatose macro 2')),
    ct(F, 12, 'comp', 'acu', 'Esteatosis hepática: característica microscópica.', 'Vacuolas claras cargadas de triglicéridos en el citoplasma del hepatocito.',
       'Na parafina a gordura se dissolve e fica o espaço claro; para corá-la é preciso corte congelado com Sudán o aceite rojo O.',
       NT_REC.format(n=12, an='esteatose micro 2')),
    ct(F, 13, 'comp', 'neo', 'Masa maligna mal delimitada de 3 a 4 cm en el cerebro: ________', 'Astrocitoma.',
       'Tumor maligno do astrócito (glioma). Os tumores cerebrais crescem sem cápsula.', NT_REC.format(n=13, an='massa maligna deformada 3 a 4 cm cérebro')),
    ct(F, 14, 'comp', 'neo', 'Pólipo aislado de 1 cm, pediculado: ________', 'Adenoma.',
       'Benigno epitelial que forma glândulas; quando faz saliência na mucosa, é um pólipo adenomatoso.', NT_REC.format(n=14, an='pólipo 1 cm pediculado aislado')),
    ct(F, 15, 'comp', 'neo', 'Masa de 8 cm con cabello en su interior: ________', 'Teratoma quístico maduro.',
       'Teratoma: mais de uma capa germinal, de células totipotenciais. O maduro quístico é benigno (cisto dermoide) e tem pelos, dentes e sebo.',
       NT_REC.format(n=15, an='8 cm com cabelo dentro')),
]

L = 'lemb'
NT_L = 'Lembrada por alunos ({de}). Enunciado reescrito; não é o texto da folha.'
NOVAS += [
    ct(L, 1, 'cita', 'les', 'Dos métodos de estudio anatomopatológico que utilizan la reacción antígeno-anticuerpo:', 'Inmunohistoquímica e inmunofluorescencia.',
       'Inmunohistoquímica: proteínas dentro da célula, cor marrom; confirma a origem do tumor. Inmunofluorescencia: complejos antígeno-anticuerpo, no rim e na pele.',
       NT_L.format(de='P1 e recuperatória')),
    ct(L, 2, 'comp', 'les', 'Método de estudio para observar depósitos de inmunocomplejos: ________', 'Inmunofluorescencia.',
       'Usada em doenças renais, de pele e infecções.', NT_L.format(de='P1 e P1 da turma F')),
    ct(L, 3, 'comp', 'les', 'Método de estudio para analizar la ultraestructura celular (por ejemplo, el desprendimiento de ribosomas del retículo endoplasmático rugoso o el glomérulo renal): ________',
       'Microscopía electrónica.', 'Mostra a célula por dentro. Usada em doenças renais e em tumores de histogénesis incierta, onde sugere a origem.',
       NT_L.format(de='P1, P1 da turma F e recuperatória')),
    ct(L, 4, 'cita', 'les', 'Dos métodos de estudio para tumores de histogénesis incierta:', 'Inmunohistoquímica y microscopía electrónica.',
       'A microscopía electrónica sugere a origem do tumor; a inmunohistoquímica confirma, porque identifica as proteínas da célula. Ela aceitou também patología molecular.',
       NT_L.format(de='P1')),
    ct(L, 5, 'comp', 'les', 'Técnica microscópica en la que el amiloide teñido con rojo Congo se observa verde manzana: ________', 'Microscopía de luz polarizada (birrefringencia).',
       'Ao microscopio óptico comum o rojo Congo dá rojo/anaranjado; na luz polarizada, verde manzana.', NT_L.format(de='P1')),
    ct(L, 6, 'comp', 'les', 'Tinción para identificar micobacterias (Mycobacterium tuberculosis): ________', 'Ziehl-Neelsen.',
       'Bacilos ácido-alcohol resistentes, corados de vermelho.', NT_L.format(de='P1')),
    ct(L, 7, 'comp', 'les', 'Tinción para identificar parásitos: ________', 'Giemsa.', 'Parásitos: azul oscuro.', NT_L.format(de='P1 e recuperatória')),
    ct(L, 8, 'comp', 'les', 'Tinción para identificar hongos como Cryptococcus neoformans: ________', 'Metenamina de plata.',
       'Hongos em preto (Cryptococcus neoformans, Pneumocystis jirovecii).', NT_L.format(de='P1')),
    ct(L, 9, 'comp', 'les', 'Tinción para visualizar las fibras de colágeno del tejido conectivo: ________', 'Tricrómica de Masson (también tricrómica de Mallory).',
       'Colágeno azul nas duas tricrômicas.', NT_L.format(de='P1 e recuperatória')),
    ct(L, 10, 'cita', 'les', 'Dos enzimas que inactivan los radicales libres y reducen el estrés oxidativo:', 'Superóxido dismutasa y catalasa (también glutatión peroxidasa).',
       'Defesas antioxidantes da célula: a superóxido dismutasa transforma o superóxido em peróxido de hidrógeno, e a catalasa e a glutatión peroxidasa o eliminam.',
       NT_L.format(de='P1')),
    ct(L, 11, 'comp', 'les', 'En la lesión celular por hipoxia, el primer paso que lleva a la tumefacción celular es la disminución de: ________', 'La fosforilación oxidativa (↓ ATP).',
       'Sequência: ↓ O₂ → ↓ fosforilación oxidativa → ↓ ATP → falla de la bomba Na⁺/K⁺ → entra Na⁺ y agua → edema celular.', NT_L.format(de='P1 e P1 da turma F')),
    ct(L, 12, 'comp', 'les', 'Mujer posmenopáusica con disminución del tamaño del útero por la caída hormonal. Tipo de adaptación: ________', 'Atrofia fisiológica.',
       'Perda do estímulo hormonal normal: atrofia fisiológica (endocrina).', NT_L.format(de='P1')),
    ct(L, 13, 'comp', 'les', 'Aumento de las glándulas mamarias en la pubertad: ________', 'Hiperplasia fisiológica (hormonal).',
       'Estímulo hormonal normal aumenta o número de células do epitélio glandular.', NT_L.format(de='P1 e recuperatória')),
    ct(L, 14, 'comp', 'les', 'Radiólogo expuesto a radiación durante años, con formación de radicales libres. Principal daño celular: ________', 'Daño del ADN.',
       'A radiação ioniza a água e gera radicais livres, que lesam o ADN (mutações), as proteínas e as membranas.', NT_L.format(de='P1')),
    ct(L, 15, 'cita', 'les', 'Dos adaptaciones con riesgo de transformación maligna:', 'Metaplasia e hiperplasia patológica.',
       'A metaplasia (Barrett, escamosa do fumante) e a hiperplasia patológica (endométrio por estrógeno) são terreno para displasia e câncer.',
       NT_L.format(de='P1 e recuperatória')),
]


def main():
    src = open(ARQ, encoding='utf-8').read().strip()
    assert src.startswith(PRE)
    d = json.loads(src[len(PRE):].rstrip(';'))
    d['fontes'] = [f for f in d['fontes'] if f['id'] not in IDS]
    d['qs'] = [q for q in d['qs'] if q['p'] not in IDS]
    for f in FONTES:
        f = dict(f); f['n'] = sum(1 for q in NOVAS if q['p'] == f['id'])
        d['fontes'].append(f)
    d['qs'].extend(NOVAS)
    out = PRE + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(ARQ, 'w', encoding='utf-8').write(out)
    print('fontes', len(d['fontes']), 'qs', len(d['qs']), 'novas', len(NOVAS))


if __name__ == '__main__':
    main()
