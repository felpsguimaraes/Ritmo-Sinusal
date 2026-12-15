"""SINUS · banco da Anatomía Patológica I: questões de múltipla escolha do WebPath (University of Utah) nos assuntos da Final.

Uso (na raiz do repo):  python3 tools/apostila-lesion-final-dez26/webpath2.py
Idempotente: tira as fontes wpci, wpne, wpcii, wpnei e as questões delas, e põe de novo.

Fonte: arquivos que o Felipe baixou do WebPath em 15/12/2026 (Examinations in General Pathology: Cellular Injury 55 e
Neoplasia 60; Image Quizzes: Cellular Injury 10 e Neoplasia 10), com o gabarito do próprio WebPath.
Ficaram só as que caem na Final (áudio da última aula): sem inflamação, sem envelhecimento celular e sem a parte de
carcinogênese molecular, oncogenes, agentes carcinógenos e terapia-alvo, que não estão nas aulas dela.
Tradução para o espanhol feita aqui, fiel ao enunciado; a explicação (campo e) é em português, com os termos das aulas.
As imagens vêm do PDF (só 7 das questões de imagem trazem a figura); ficam em aulas/lesion/p2/wp/.
"""
import json, os, shutil, sys

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ARQ = os.path.join(REPO, 'aulas/lesion/p2/dados.js')
PRE = 'window.SINUSAL_P2_DADOS='
SUB = 'Questões do WebPath (Universidade de Utah) com o gabarito do próprio site, traduzidas para o espanhol. Só entraram as dos assuntos da Final. Não é prova dela.'
FONTES = {
    'wpci': ('WebPath · Cellular Injury', 'Examinations in General Pathology · Cellular Injury'),
    'wpne': ('WebPath · Neoplasia', 'Examinations in General Pathology · Neoplasia'),
    'wpcii': ('WebPath · Cellular Injury · imágenes', 'Image Quiz · Cellular Injury'),
    'wpnei': ('WebPath · Neoplasia · imágenes', 'Image Quiz · Neoplasia'),
}
SEM_IMG = {('wpcii', 2), ('wpcii', 4)}
# (fonte, n, tema, q, opts, ok_letter, e)
T_t1 = [
('wpci',1,'apo','Mujer de 48 años con un linfoma maligno que compromete ganglios linfáticos de la región paraaórtica. Recibe un quimioterápico que provoca la pérdida de células neoplásicas por fragmentación de núcleos y citoplasma de células individuales. En los 2 meses siguientes el linfoma disminuye de tamaño, según la TC abdominal. ¿Por cuál de los siguientes mecanismos respondió principalmente la neoplasia al tratamiento?',
 ['Necrosis coagulativa','Envenenamiento mitocondrial','Fagocitosis','Inflamación aguda','Apoptosis'],'E',
 'Célula aislada que se fragmenta (cariorrexis, cuerpos apoptóticos) sin inflamação é apoptosis. A quimioterapia mata células tumorais por lesão do DNA, que ativa a via intrínseca (mitocondrial).'),
('wpci',2,'les','Hombre de 53 años con dolor torácico intenso desde hace 6 horas. Al examen está afebril pero taquicárdico. La troponina I sérica es de 10 ng/mL. La angiografía coronaria de urgencia muestra oclusión >90% de la arteria interventricular anterior (descendente anterior). En este contexto, ¿con cuál de los siguientes cambios celulares se habrá producido una lesión irreversible de las fibras miocárdicas?',
 ['Se agotan las reservas de glucógeno','Aumenta el sodio citoplasmático','Los núcleos sufren cariorrexis','Disminuye el pH intracelular','Se forman vesículas (blebs) en la membrana celular'],'C',
 'Picnosis, cariorrexis e cariolisis são os cambios nucleares da lesión irreversible (necrosis). Glicogênio baixo, Na+ alto, pH baixo e blebs são da lesión reversible.'),
('wpci',3,'pig','Mientras compra pintura en un depósito de materiales, un hombre de 35 años oye "¡cuidado abajo!" y una estantería que cae lo golpea en la pierna izquierda, a la altura del muslo. La piel no se rompe. En 2 días aparece en el sitio un color morado de 5 x 7 cm. ¿Cuál de las siguientes sustancias se acumuló con mayor probabilidad en el sitio de la lesión para producir un color amarillo-marrón 16 días después?',
 ['Lipofuscina','Bilirrubina','Melanina','Hemosiderina','Glucógeno'],'D',
 'No hematoma os macrófagos degradam a hemoglobina e o ferro fica como hemosiderina, pigmento amarelo-dourado a marrom. É o pigmento endógeno derivado da hemoglobina.'),
('wpci',4,'pig','Hombre de 54 años con tos crónica al que se le diagnostica un carcinoma epidermoide en el pulmón derecho. Durante la neumonectomía, el cirujano nota que los ganglios hiliares son pequeños, de 0,5 a 1,0 cm, y totalmente negros. ¿Cuál es la causa más probable de este aspecto de los ganglios hiliares?',
 ['Pigmento antracótico','Depósitos de lipocromo','Acumulación de melanina','Hemosiderosis','Carcinoma metastásico'],'A',
 'Antracosis: carbón inhalado (pigmento exógeno) que os macrófagos levam aos ganglios hiliares, que ficam negros. Ganglios pequenos e negros não são metástase.'),
('wpci',5,'les','Mujer de 50 años con antecedente de angina inestable sufre un infarto agudo de miocardio. Se administra trombolítico (activador tisular del plasminógeno, tPA) para restablecer el flujo coronario. A pesar de este tratamiento, la extensión de la lesión de las fibras miocárdicas puede aumentar por cuál de las siguientes alteraciones celulares?',
 ['Pérdida de filamentos intermedios del citoesqueleto','Disminución del pH intracelular por glucólisis anaerobia','Aumento de la formación de radicales libres','Tumefacción mitocondrial','Agregación de la cromatina nuclear','Disminución de la síntesis de proteínas'],'C',
 'Lesión por reperfusión: o oxigênio que volta gera radicales libres (ERO) e recruta neutrófilos, e isso amplia a lesão mesmo com o fluxo restabelecido.'),
('wpci',6,'acu','Niño de 12 años con varios episodios de otalgia y fiebre. Al examen la membrana timpánica derecha está roja y abombada, con exudado amarillo; el cultivo del exudado es positivo para Haemophilus influenzae. Un año después tiene hipoacusia de conducción derecha y la TC de cabeza muestra una masa en el oído medio derecho. ¿Cuál de los siguientes materiales es más probable encontrar en el tejido curetado del oído medio?',
 ['Pigmento lipofuscina','Cuerpos de Russell','Gránulos de neutrófilos','Cristales de colesterol','Pigmento antracótico'],'D',
 'Otite média crônica leva ao colesteatoma, com acúmulo de colesterol e hendiduras de cristales de colesterol (fendas vazias na lâmina, porque o lípido se dissolve no processamento).'),
('wpci',7,'les','Hombre de 43 años con ardor retroesternal leve después de las comidas desde hace 3 años. En la endoscopia alta se biopsia un área eritematosa de la mucosa esofágica inferior, 3 cm por encima de la unión gastroesofágica. No hay masa, úlcera ni hemorragia. Las biopsias muestran epitelio cilíndrico con células caliciformes. ¿Cuál de las siguientes alteraciones de la mucosa representan más probablemente estos hallazgos?',
 ['Displasia','Hiperplasia','Carcinoma','Isquemia','Metaplasia'],'E',
 'Epitelio escamoso trocado por cilíndrico com caliciformes pelo refluxo é metaplasia (esófago de Barrett). É adaptação, ainda sem atipia; pode evoluir para displasia e adenocarcinoma.'),
('wpci',8,'nec','Mujer de 71 años con pérdida de conciencia de más de una hora. Al despertar no puede hablar ni mover el brazo derecho. La angiografía cerebral revela oclusión de la arteria cerebral media izquierda. Tres meses después, la TC muestra un área quística grande, de 5 cm, en la corteza del lóbulo parietal izquierdo. Este hallazgo es más probablemente la consecuencia de la resolución de cuál de los siguientes eventos celulares?',
 ['Necrosis licuefactiva','Atrofia','Necrosis coagulativa','Necrosis caseosa','Apoptosis'],'A',
 'No sistema nervoso central a isquemia dá necrosis licuefactiva: o tecido é digerido e sobra uma cavidade quística.'),
('wpci',9,'les','Mujer de 19 años da a luz a su primer hijo y comienza a amamantar. Continúa amamantando casi un año sin dificultades ni complicaciones. ¿Cuál de los siguientes procesos celulares, iniciado en la mama durante el embarazo, le permitió amamantar durante ese tiempo?',
 ['Hipertrofia del estroma','Displasia epitelial','Atrofia de adipocitos','Metaplasia del epitelio ductal','Hiperplasia lobulillar'],'E',
 'Hiperplasia fisiológica hormonal: o epitélio glandular da mama prolifera na puberdade e na gravidez por estímulo hormonal.'),
('wpci',10,'pig','Hombre de 84 años muere por complicaciones de la enfermedad de Alzheimer. En la autopsia el corazón es pequeño (250 g) y de color marrón oscuro al corte. Al microscopio hay un pigmento marrón claro perinuclear en las fibras cardíacas con H&E. ¿Cuál de las siguientes sustancias está más probablemente aumentada en las fibras miocárdicas para producir este aspecto?',
 ['Hemosiderina por sobrecarga de hierro','Lipocromo por "desgaste"','Glucógeno por una enfermedad de depósito','Colesterol por ateroesclerosis','Depósito de calcio después de necrosis'],'B',
 'Lipofuscina (lipocromo) é o pigmento de desgaste, perinuclear, das células envelhecidas; com a atrofia do idoso dá a atrofia parda do coração.'),
('wpci',11,'neo','En un experimento se usa una serie de tinciones inmunohistoquímicas para identificar distintos componentes celulares. Una de ellas identifica filamentos intermedios dentro de las células. Esta tinción de citoqueratina es más probablemente útil para cuál de los siguientes fines diagnósticos?',
 ['Las alteraciones del citoesqueleto indican muerte celular inminente','Se determina que una neoplasia es un carcinoma','Se pueden evaluar las propiedades contráctiles de las células','Se puede confirmar un antecedente de alcoholismo crónico','Se puede evaluar el grado de metaplasia o displasia'],'B',
 'Inmunohistoquímica: citoqueratina é o filamento intermediário do epitélio, então marca carcinoma. Vimentina marca mesênquima (sarcoma).'),
('wpci',12,'les','Mujer de 20 años con síndrome de Goodpasture que evolucionó a enfermedad renal crónica. Mide 165 cm y pesa 55 kg. Tiene presiones de 150/90 a 180/110 mm Hg y no toma medicación con regularidad. El nitrógeno ureico es >100 mg/dL y requiere diálisis crónica. La radiografía de tórax muestra el corazón aumentado de tamaño. El tamaño del corazón es más probablemente el resultado de cuál de los siguientes procesos de las fibras miocárdicas?',
 ['Hipertrofia','Infiltración grasa','Hiperplasia','Degeneración grasa','Edema'],'A',
 'Sobrecarga de presión (hipertensión) leva a hipertrofia patológica concéntrica; o miocárdio tem células permanentes e só cresce por hipertrofia, não hiperplasia.'),
('wpci',13,'pig','Hombre de 29 años hace snorkel y luego pasa tiempo en la playa. Al día siguiente su piel está más oscura, sin calor, eritema ni dolor. El tono vuelve a lo normal en un mes. ¿Cuál de las siguientes sustancias contribuye más al proceso bioquímico que produce estos cambios en la piel?',
 ['Óxido de hierro','Lipofuscina','Tirosina','Ácido homogentísico','Glucógeno'],'C',
 'Bronzeado é mais melanina, pigmento endógeno feito pelo melanócito a partir da tirosina (pela tirosinasa).'),
('wpci',14,'les','Se realiza un estudio para identificar riesgos predisponentes de cambios celulares tisulares. En algunas personas ocurre metaplasia epitelial. ¿En cuál de las siguientes situaciones es más probable que ocurra metaplasia epitelial?',
 ['Bronceado de la piel tras exposición al sol','Lactancia después del embarazo','Déficit de vitamina A','Infarto agudo de miocardio','Obstrucción urinaria por próstata aumentada'],'C',
 'A vitamina A (ácido retinoico) regula a diferenciação epitelial; a falta dela causa metaplasia escamosa (por exemplo no epitélio respiratório e na conjuntiva).'),
('wpci',15,'apo','Hombre de 29 años con malestar desde hace un mes. Al examen la piel está ictérica. AST 80 U/L y ALT 125 U/L. Su enfermedad produce pérdida dispersa de células individuales, con cariorrexis y fragmentación celular al microscopio. La estructura general del tejido se mantiene. Estos hallazgos son más típicos de cuál de las siguientes enfermedades?',
 ['Hepatitis viral','Atrofia parda del corazón','Rechazo de trasplante renal','Hepatopatía alcohólica crónica','Sobredosis de barbitúricos'],'A',
 'Células isoladas que morrem com fragmentação, sem destruir a arquitetura, é apoptosis; na hepatite viral os hepatócitos apoptóticos são os cuerpos de Councilman.'),
('wpci',16,'nec','Mujer de 60 años nota desde hace un mes un color rojo-negruzco en el primer, segundo y tercer dedo del pie izquierdo. Los dedos están fríos y sin sensibilidad. Los pulsos pedio y tibial posterior izquierdos no se palpan. Se realiza una amputación transmetatarsiana. Estos hallazgos son más típicos de una paciente con cuál de las siguientes condiciones?',
 ['Diabetes mellitus','Gota','Traumatismo contuso','SIDA','Artritis reumatoide'],'A',
 'Gangrena (necrosis coagulativa isquêmica de um membro) por doença arterial; a diabetes é a causa clássica da gangrena do pé.'),
('wpci',17,'les','Primigesta de 18 años con 18 semanas de gestación. La ecografía muestra un útero aumentado de tamaño en forma uniforme. ¿Cuál de los siguientes cambios celulares produce este aumento del tamaño uterino?',
 ['Hipertrofia del miometrio','Hiperplasia endotelial','Infiltración grasa','Metaplasia endometrial','Infiltración de células inflamatorias'],'A',
 'O útero grávido cresce sobretudo por hipertrofia fisiológica hormonal do músculo liso (estrógeno); há também alguma hiperplasia, mas a resposta é hipertrofia.'),
('wpci',18,'les','Adolescente de 17 años recibe radiación corporal total como preparación para un trasplante de médula ósea por leucemia linfoblástica aguda. ¿Cuál de las siguientes células o tejidos tiene más probabilidad de quedar sin alteración por esta radiación terapéutica?',
 ['Células madre de la epidermis','Epitelio del intestino delgado','Células eritropoyéticas de la médula ósea','Espermatogonias de los túbulos testiculares','Neuronas de la corteza cerebral'],'E',
 'A radiação lesa o DNA de células que se dividem. Neuronas são células permanentes (não se dividem), por isso sofrem menos; os tecidos lábiles (pele, intestino, médula, gônadas) são os mais sensíveis.'),
('wpci',19,'les','Hombre de 79 años con un infarto de miocardio extenso de la pared libre del ventrículo izquierdo desarrolla insuficiencia cardíaca congestiva con gasto disminuido. Un año después la insuficiencia empeora y la ecocardiografía muestra una gran área acinética abombada, típica de aneurisma ventricular. ¿Cuál de los siguientes exámenes séricos indicaría mejor una mala perfusión tisular periférica?',
 ['Troponina I elevada','Sodio aumentado','Lactato elevado','Hematocrito aumentado','Velocidad de sedimentación aumentada'],'C',
 'Na hipóxia a célula passa à glucólisis anaerobia e acumula ácido láctico. Lactato alto = má perfusão; troponina indica lesão do miocárdio, não perfusão periférica.'),
('wpci',20,'pig','Mujer de 22 años con anemia congénita que requiere múltiples transfusiones de glóbulos rojos desde hace años. Ahora su piel tiene un color bronceado más oscuro. ¿Cuál de los siguientes hallazgos microscópicos es más probable en su hígado?',
 ['Esteatosis en hepatocitos','Bilirrubina en los canalículos','Hemosiderina en hepatocitos','Glucógeno en hepatocitos','Amiloide en los espacios porta'],'C',
 'Transfusões repetidas sobrecarregam de ferro: hemosiderosis/hemocromatosis secundária, com hemosiderina nos hepatócitos (Azul de Prusia/Perls positivo) e pele bronzeada.'),
('wpci',21,'les','Hombre de 20 años en un accidente de tránsito sufre traumatismos contusos y laceraciones en los miembros inferiores. La arteria femoral izquierda se lacera, pierde mucha sangre y permanece hipotenso 2 horas durante el traslado. Al ingreso el hematocrito es 12%. ¿Cuál de los siguientes tejidos soportará mejor estos eventos, con el menor daño?',
 ['Músculo esquelético','Epitelio intestinal','Retina','Corteza cerebral','Túbulos renales'],'A',
 'A sensibilidade à hipóxia varia: neurônios (corteza, retina) lesam em minutos, túbulos e epitélio intestinal também são sensíveis; o músculo esquelético tolera horas de isquemia.'),
('wpci',22,'nec','Mujer de 40 años con dolor abdominal intenso de inicio súbito. Al examen hay dolor difuso en todos los cuadrantes, con defensa y rigidez muscular. AST 43 U/L, ALT 30 U/L, LDH 630 U/L y lipasa 415 U/L. La TC abdominal muestra colecciones líquidas peritoneales y páncreas aumentado de tamaño con menor atenuación. ¿Cuál de los siguientes cambios celulares acompaña más probablemente estos hallazgos?',
 ['Necrosis coagulativa','Gangrena seca','Necrosis grasa','Apoptosis','Necrosis licuefactiva'],'C',
 'Pancreatitis aguda: as lipasas liberadas destroem a gordura e os ácidos graxos se unem ao cálcio (saponificación), dando necrosis grasa (enzimática).'),
('wpci',23,'nec','Hombre de 26 años con fiebre alta desde hace 2 días y un soplo cardíaco. La ecocardiografía muestra destrucción de la válvula aórtica por vegetaciones grandes e irregulares; el hemocultivo es positivo para Staphylococcus aureus. Presenta dolor en el cuadrante superior izquierdo y la TC muestra una lesión esplénica en cuña de 1,5 x 3 cm con base en la cápsula. La lesión esplénica resulta más probablemente de cuál de las siguientes alteraciones celulares?',
 ['Necrosis coagulativa','Formación de absceso','Metaplasia','Necrosis caseosa','Necrosis licuefactiva'],'A',
 'Lesão em cunha com base na cápsula é infarto (êmbolo da vegetação). Infarto de órgão sólido (bazo, riñón, corazón) é necrosis coagulativa.'),
('wpci',24,'acu','Mujer de 35 años con ictericia creciente en la última semana. El hígado está aumentado de tamaño y hay hiperamonemia. La TC abdominal muestra un hígado del doble del tamaño normal con atenuación muy disminuida. Estos cambios hepáticos resultan más probablemente de cuál de las siguientes condiciones?',
 ['Galactosemia','Hemocromatosis','Tuberculosis','Alcoholismo','Hipoxemia'],'D',
 'Fígado grande e de baixa densidade (gordura) é esteatosis; a causa mais comum é o alcoholismo.'),
('wpci',25,'les','Hombre de 71 años con dificultad para orinar; la retención urinaria lo lleva al baño muchas veces al día. Al tacto rectal la próstata está aumentada de forma difusa. ¿Cuál de los siguientes cambios patológicos produce el problema de este hombre?',
 ['Displasia','Hipertrofia','Hiperplasia','Metaplasia','Neoplasia'],'C',
 'Hiperplasia prostática benigna: hiperplasia patológica por estímulo hormonal (andrógenos). É aumento do número de células, não do tamanho.'),
('wpci',26,'nec','Hombre de 55 años con diabetes mellitus mal controlada desde hace 30 años. Hace 2 meses presenta coloración negra extensa de la piel y partes blandas del pie derecho, con áreas de exudado amarillento; del exudado se cultiva Staphylococcus aureus. Se realiza amputación por debajo de la rodilla. La pieza recibida en patología quirúrgica mostrará más probablemente cuál de las siguientes alteraciones?',
 ['Neoplasia','Gangrena','Vasculitis','Hemosiderosis','Caseificación'],'B',
 'Gangrena: necrosis coagulativa isquêmica do membro; com infecção bacteriana sobreposta e liquefação é a gangrena húmeda.'),
]

T_t2 = [
('wpci',27,'les','Se estudian los hábitos de vida de personas sanas de 20 a 30 años. Un subgrupo tiene un estilo de vida con mucho consumo de pizza y muy poco ejercicio físico. ¿Cuál de los siguientes cambios tisulares es más probable que se desarrolle en este subgrupo como consecuencia de ese estilo de vida?',
 ['Metamorfosis grasa del hígado','Necrosis grasa pancreática','Degeneración grasa del miocardio','Hipertrofia de los adipocitos','Metaplasia de músculo a tejido adiposo'],'D',
 'Comer demais e não gastar: os adipocitos armazenam mais triglicerídeos e aumentam de tamanho (hipertrofia). A esteatose hepática é possível, mas o mais provável é o adipocito maior.'),
('wpci',28,'les','Una persona de 30 años ingiere gran cantidad de paracetamol (acetaminofén) y 12 horas después tiene malestar y dolor abdominal; la ALT está elevada. Se administra N-acetilcisteína para favorecer la generación, dentro de las células, de cuál de las siguientes enzimas como mecanismo protector que reduce los radicales libres?',
 ['Glutatión peroxidasa','Catalasa','Peróxido de hidrógeno','NADPH oxidasa','Mieloperoxidasa'],'A',
 'A N-acetilcisteína repõe o glutatión; a glutatión peroxidasa elimina os radicales libres (H2O2, peróxidos lipídicos). É um dos sistemas antioxidantes da célula.'),
('wpci',29,'les','Hombre de 38 años recibe un golpe en la parte superior del brazo izquierdo. Sigue con dolor y sensibilidad 3 meses después. La radiografía muestra una masa circunscrita de 4 cm en las partes blandas junto al húmero, con áreas periféricas radiopacas (brillantes). Durante el año siguiente la masa se resuelve gradualmente. ¿Cuál de los siguientes términos describe mejor estos cambios?',
 ['Displasia','Hiperplasia','Hipertrofia','Metaplasia','Neoplasia'],'D',
 'Miositis osificante: após trauma, o tecido conjuntivo forma osso (metaplasia mesenquimal ósea). Regride, o que afasta neoplasia.'),
('wpci',30,'les','Primigesta de 31 años tiene un parto difícil a término, con pérdida de 1500 mL de sangre, e hipotensión durante 6 horas. En el mes siguiente disminuye su ACTH y en los 3 meses siguientes sus glándulas suprarrenales disminuyen de tamaño. Esta alteración de las suprarrenales se debe principalmente a cuál de los siguientes procesos celulares?',
 ['Metaplasia','Mutación génica','Apoptosis','Autofagia','Necrosis coagulativa'],'D',
 'Sem ACTH (necrose da hipófise, síndrome de Sheehan) a suprarrenal perde o estímulo e atrofia. O mecanismo da atrofia é a autofagia (e menor síntese de proteínas).'),
('wpci',31,'acu','Hombre de 48 años con consumo crónico de alcohol. Sigue trabajando y no ha tenido enfermedades importantes; el examen físico es normal. Albúmina 4,1 g/dL, ALT 30 U/L, AST 50 U/L y bilirrubina total 1,1 mg/dL. La transferrina deficiente en carbohidratos está aumentada. ¿Cuál de los siguientes hallazgos microscópicos es más probable en su hígado?',
 ['Colestasis','Cambio graso','Hemocromatosis','Hipertrofia del retículo endoplásmico liso','Necrosis coagulativa'],'B',
 'O alcohol é a causa mais comum de esteatosis (cambio graso), a primeira lesão hepática do alcoólatra, reversível e muitas vezes sem sintomas.'),
('wpci',32,'pig','Mujer de 44 años con episodios de dolor en el cuadrante superior derecho en las últimas 2 semanas. Sus heces son pálidas desde hace 3 días. La bilirrubina total sérica es 9,7 mg/dL. La colangiografía muestra un cálculo que pasó al colédoco y obstruye la vía biliar. ¿Cuál de los siguientes cambios tisulares es más probable ver en la superficie de su piel?',
 ['Hemosiderosis','Calcificación','Depósito de lipofuscina','Ictericia','Esteatosis'],'D',
 'Obstrução biliar eleva a bilirrubina, pigmento endógeno amarelo derivado do heme, que tinge pele e esclera: ictericia.'),
('wpci',33,'les','Hombre de 45 años con un traumatismo en el antebrazo y gran pérdida de sangre. En urgencias su presión arterial es 70/30 mm Hg. ¿Cuál de los siguientes cambios celulares representa más probablemente lesión celular irreversible como resultado de esta lesión?',
 ['Displasia epitelial','Metamorfosis grasa del citoplasma','Picnosis nuclear','Atrofia','Glucólisis anaerobia','Autofagia'],'C',
 'Picnosis (núcleo pequeno e denso), cariorrexis e cariolisis são sinais de lesión irreversible. Glucólisis anaerobia e cambio graso são de lesión reversible.'),
('wpci',34,'nec','Hombre de 73 años sufre un "ACV" y no puede mover el brazo derecho. La angiografía cerebral muestra oclusión de la arteria cerebral media izquierda y la ecocardiografía, un trombo en una aurícula izquierda dilatada. ¿Cuál es la alteración patológica más probable que este evento produjo en su cerebro?',
 ['Reblandecimiento cerebral por necrosis licuefactiva','Infarto pálido con necrosis coagulativa','Pérdida predominante de células gliales','Recuperación de las neuronas dañadas si se restablece el flujo','Gangrena húmeda con infección bacteriana secundaria'],'A',
 'O infarto cerebral é exceção: dá necrosis licuefactiva (reblandecimiento), não coagulativa, pelo tecido rico em lípidos e enzimas.'),
('wpci',35,'nec','Mujer de 30 años alega en un juicio civil que su esposo la maltrató durante el último año. Su médico encuentra una masa de 2 cm en la mama izquierda, irregular y firme a la palpación, sin adenopatías; no hay lesiones de piel salvo un hematoma en el brazo. La biopsia con aguja de la masa muestra necrosis grasa. Este resultado es más compatible con cuál de las siguientes etiologías?',
 ['Atrofia fisiológica','Necrosis grasa','Cambio de la lactancia','Daño por radiación','Lesión hipóxica'],'B',
 'Trauma da mama causa necrosis grasa (traumática), que forma massa firme e irregular e pode imitar câncer. A alternativa repete o achado, como está no original.'),
('wpci',36,'les','Hombre de 46 años fuma 2 paquetes diarios desde hace 30 años. Tiene tos crónica desde hace 3 años, que empeoró en las últimas 2 semanas. La radiografía muestra una lesión sospechosa en el parénquima pulmonar izquierdo. En la broncoscopia, la biopsia de un bronquio segmentario muestra metaplasia escamosa. ¿Cuál es la interpretación más adecuada de este hallazgo?',
 ['Daño tisular isquémico','Efecto irritante','Etapa temprana de cáncer','Infección viral','Anomalía congénita'],'B',
 'Metaplasia escamosa bronquial é adaptação ao irritante crônico (fumo): troca o epitélio cilíndrico por escamoso, mais resistente. Não é câncer, mas pode preceder displasia.'),
('wpci',39,'les','Hombre de 54 años con dolor torácico súbito, intenso y punzante, con diaforesis y disnea. Al examen tiene taquicardia con ritmo irregular. El ECG sugiere posible daño miocárdico focal de la pared lateral del ventrículo izquierdo. ¿Cuál de los siguientes exámenes en suero es más útil en esta situación?',
 ['Colesterol total','Troponina I','Triglicéridos','Lipasa','Velocidad de sedimentación'],'B',
 'Na lesión irreversible a membrana se rompe e proteínas intracelulares passam ao sangue. A troponina é a específica do miocárdio (a lipasa é a do pâncreas).'),
('wpci',40,'pig','Mujer de 42 años, previamente sana, nota que en la última semana sus ojos se pusieron amarillentos, con náuseas y vómitos leves. Al examen hay ictericia escleral y dolor leve en el cuadrante superior derecho. ¿Cuál de las siguientes condiciones contribuye más probablemente a su ictericia?',
 ['Hipercolesterolemia','Trombocitopenia','Carcinoma metastásico','Hepatitis viral','Diabetes mellitus'],'D',
 'Ictericia aguda com náuseas e dor no hipocôndrio direito numa pessoa sã: hepatitis viral, que lesa hepatócitos e acumula bilirrubina.'),
('wpci',41,'les','Mujer de 56 años fuma 2 paquetes diarios desde hace 35 años. Tiene tos crónica desde hace 8 años y recientemente más esputo. Al examen hay algunos crepitantes en las bases. La biopsia bronquial muestra epitelio con metaplasia escamosa. ¿Cuál de las siguientes afirmaciones representa la mejor interpretación de estos hallazgos?',
 ['Proceso fisiológico del envejecimiento','Irreversible, aunque deje de fumar','Metástasis en el pulmón','Riesgo de infección','Tromboembolia con infarto'],'D',
 'O epitélio escamoso não tem cílios nem células caliciformes: perde a depuração mucociliar e aumenta o risco de infecção. A metaplasia é reversível se o estímulo sai.'),
('wpci',42,'apo','Al final de un ciclo menstrual normal el endometrio se desprende. Al microscopio el endometrio muestra fragmentación celular. ¿Cuál de los siguientes es más probable que desencadene la apoptosis de estas células endometriales?',
 ['Inflamación aguda','Hipoxia','Acumulación de la proteína p53','Disminución de estrógenos','Glucólisis anaerobia'],'D',
 'Apoptosis fisiológica por retirada hormonal: a queda dos hormônios no fim do ciclo elimina as células endometriais (via intrínseca).'),
('wpci',43,'les','Se realiza un experimento para saber si la lesión de la membrana celular disminuye con la ingestión de vitamina E. ¿Cuál de los siguientes componentes celulares interviene principalmente en la generación de los peróxidos lipídicos, cuya formación inhibe la vitamina E?',
 ['Glutatión','Calcio ionizado','Lactato','Hierro férrico','Lipasa'],'D',
 'O ferro livre gera o radical hidroxilo (reação de Fenton), que causa a peroxidación lipídica das membranas. A vitamina E é antioxidante e interrompe essa reação.'),
('wpci',44,'c7','Mujer de 35 años con cefaleas y dolor abdominal que empeoran desde hace 3 meses; el examen físico es normal. La gammagrafía del cuello muestra una masa en una de las paratiroides. La TC abdominal sugiere nefrocalcinosis extensa y cálculos urinarios. ¿Cuál de los siguientes resultados de laboratorio acompaña más probablemente su enfermedad?',
 ['CO (texto incompleto en el archivo)','Fósforo de 2,2 mg/dL','Ácido úrico de 15,1 mg/dL','Sodio de 121 mmol/L','Albúmina de 3,5 g/dL'],'B',
 'Hiperparatiroidismo: hipercalcemia com fósforo baixo e calcificación metastásica (no rim, nefrocalcinosis), que ocorre em tecido normal pela hipercalcemia.'),
('wpci',45,'neo','Mujer de 21 años se realiza un Papanicolaou de control. El informe indica células con núcleos más grandes e irregulares. La biopsia de cuello uterino muestra maduración desordenada del epitelio escamoso, con núcleos hipercromáticos y pleomórficos que ocupan casi todo el espesor del epitelio. No hay células inflamatorias. ¿Cuál de los siguientes términos describe mejor estos hallazgos?',
 ['Displasia','Metaplasia','Anaplasia','Hiperplasia','Aplasia'],'A',
 'Displasia: crescimento desordenado com perda da maturação, núcleos atípicos, sem passar a membrana basal. Quase todo o espessor = displasia de alto grau.'),
('wpci',46,'c7','Hombre de 38 años en un control de salud. La radiografía de tórax muestra un nódulo de 2 cm en el lóbulo inferior derecho con calcificaciones focales. Se reseca en cuña y al microscopio el nódulo muestra necrosis caseosa y calcificación. ¿Cuál de los siguientes procesos explica mejor el depósito de calcio en el nódulo?',
 ['Calcificación distrófica','Apoptosis','Hipercalcemia','Calcificación metastásica','Ingestión excesiva de calcio'],'A',
 'Calcificación distrófica: em tecido necrótico, com cálcio sérico normal (aqui sobre a necrosis caseosa). A metastásica é em tecido normal, com hipercalcemia.'),
('wpci',47,'les','Niño de 3 años con déficit de ornitina transcarbamilasa desarrolla insuficiencia hepática. Se le trasplanta el lóbulo izquierdo del hígado de un donante adulto. Un año después, ambos hígados, el del donante y el del receptor, son más grandes que en el momento del trasplante. ¿Cuál de las siguientes alteraciones celulares explica más probablemente este fenómeno?',
 ['Metaplasia','Displasia','Hiperplasia','Anaplasia','Neoplasia'],'C',
 'Hiperplasia compensadora: o fígado (células estables) regenera a massa perdida por proliferação dos hepatócitos.'),
('wpci',48,'acu','Mujer de 51 años con obesidad mórbida muere por complicaciones cardíacas. En la autopsia el corazón pesa 600 g (normal hasta 300 g) con todas las cavidades aumentadas. Al microscopio hay más tejido conectivo fibroso en el intersticio entre las fibras, que están aumentadas de tamaño. Debajo del epicardio se ven adipocitos que se interdigitan con las fibras miocárdicas. ¿Qué término describe mejor la presencia de adipocitos en su miocardio?',
 ['Esteatosis','Degeneración lipídica','Infiltración grasa','Colesterolosis','Xantomatosis'],'C',
 'Adipocitos entre as fibras é infiltración grasa (estromal), comum na obesidade. A esteatosis é gordura dentro da célula parenquimatosa.'),
('wpci',49,'apo','Una mutación celular produce la transcripción y traducción de una proteína que no se pliega correctamente. La proteína mal plegada queda dentro de la célula y no se excreta. ¿La activación de cuál de las siguientes enzimas citoplasmáticas es más probable?',
 ['Caspasa','Glutatión peroxidasa','NADPH oxidasa','Ribonucleasa','Telomerasa'],'A',
 'Proteínas mal plegadas acumuladas causam estrés del retículo endoplásmico, que ativa a apoptosis pela via intrínseca; as executoras são as caspasas.'),
('wpci',50,'les','Hombre de 53 años sufre un paro cardíaco. Los paramédicos inician soporte vital y tras 40 minutos de reanimación, durante el traslado, se restablece un ritmo regular. Se administra un trombolítico (tPA). ¿Cuál de los siguientes procesos celulares es más probable que ocurra en su miocardio después del tPA?',
 ['Apoptosis','Lesión por radicales libres','Heterofagocitosis','Metaplasia escamosa','Acumulación de citoqueratinas'],'B',
 'Lesión por reperfusión: o fluxo que volta traz oxigênio que gera radicales libres e amplia a lesão.'),
('wpci',51,'nec','Mujer de 38 años con dolor abdominal intenso, hipotensión y shock que se desarrollaron en las últimas 36 horas. Los músculos abdominales están rígidos y el abdomen muy doloroso. La TC muestra densidad líquida alrededor del páncreas, que está aumentado de tamaño. ¿Cuál de los siguientes resultados séricos es más probable?',
 ['Alanina aminotransferasa de 1123 U/L','Colesterol total de 324 mg/dL','Creatina quinasa de 869 U/L','Nitrógeno ureico de 110 mg/dL','Lipasa de 1134 U/L'],'E',
 'Pancreatitis aguda (com necrosis grasa): a lipasa liberada pelas células acinares lesadas sobe no sangue.'),
('wpci',52,'pig','Hombre de 45 años con ictericia escleral desde hace 4 días; se siente cansado desde hace un mes. Aparte de una taquicardia leve, los signos vitales son normales y solo se encuentra ictericia escleral. El hematocrito es 25%. ¿Cuál de las siguientes condiciones explica más probablemente estos hallazgos?',
 ['Hipertensión arterial sistémica','Absorción excesiva de hierro','Diabetes mellitus tipo 1','Hemólisis intravascular','Carcinoma epidermoide de pulmón'],'D',
 'Anemia com ictericia: a hemólisis destrói hemácias e o heme vira bilirrubina (não conjugada) em excesso.'),
('wpci',53,'c7','Hombre de 49 años con antecedente de consumo de alcohol tiene aumento del perímetro abdominal. El borde hepático es firme. La biopsia muestra cirrosis, y algunos hepatocitos contienen inclusiones globulares rojas, positivas para citoqueratina por inmunohistoquímica. ¿Qué elementos estructurales contienen más probablemente estos glóbulos intracelulares?',
 ['Actina y miosina','Ésteres de colesterol','Ácidos grasos','Fibronectina','Filamentos intermedios','Microtúbulos'],'E',
 'Hialino de Mallory (cuerpos de Mallory-Denk): acúmulo intracelular de filamentos intermedios de queratina, eosinófilo, no hepatócito do alcoólatra.'),
('wpci',55,'les','Mujer de 65 años con incapacidad súbita para mover el brazo derecho y hablar. La angiorresonancia muestra oclusión de una arteria cerebral y recibe activador tisular del plasminógeno (tPA). En la semana siguiente recupera parte del movimiento del brazo y del habla. ¿Cuál de los siguientes cambios celulares cedió más probablemente con el tPA?',
 ['Fragmentación celular','Tumefacción celular','Eosinofilia citoplasmática','Ruptura de membranas','Cariorrexis nuclear','Picnosis nuclear'],'B',
 'O que se recupera é lesión reversible, e a tumefacción celular (hinchazón) é a primeira alteração reversível. As outras são de necrosis (irreversible).'),
]

T_t3 = [
('wpne',1,'neo','Mujer de 44 años nota un bulto en la mama izquierda mientras se ducha. A la palpación hay una masa de 3 cm, firme, irregular y fija en el cuadrante superoexterno. La punción con aguja fina muestra células compatibles con carcinoma ductal infiltrante. Se extirpa la masa (tumorectomía) con biopsia del ganglio centinela axilar. ¿Cuál de los siguientes hallazgos predice mejor un pronóstico más favorable?',
 ['Células tumorales con receptor de estrógeno fuertemente positivo','Ausencia de metástasis en los ganglios muestreados','Citometría de flujo con aneuploidía y fase S alta','Un familiar con un cáncer de mama similar','Grado citológico tumoral alto'],'B',
 'O estadio pesa mais que o grado no pronóstico, e o comprometimento ganglionar (N) é o principal dado do estadio. Sem metástase ganglionar, prognóstico melhor.'),
('wpne',5,'neo','Mujer de 48 años en un examen de rutina. Se palpa en la mama derecha una masa no dolorosa de 4 cm que parece fija a la pared torácica, y otra masa no dolorosa de 2 cm en la axila izquierda. La radiografía de tórax muestra múltiples nódulos de 0,5 a 2 cm en ambos pulmones. ¿Cuál de las siguientes clasificaciones TNM indica mejor el estadio de su enfermedad?',
 ['T1 N1 M0','T1 N0 M1','T2 N1 M0','T3 N0 M0','T4 N1 M1'],'E',
 'TNM: fixa à parede torácica = T4; gânglio palpável = N1; nódulos nos dois pulmões = metástase a distância, M1.'),
('wpne',6,'neo','Se analiza en biopsias las características de neoplasias malignas. Las biopsias se tomaron de pacientes con masas palpables al tacto rectal. De los siguientes hallazgos microscópicos, ¿cuál indica con más probabilidad que la neoplasia es maligna?',
 ['Pleomorfismo','Atipia','Invasión','Aumento de la relación núcleo/citoplasma','Necrosis'],'C',
 'Pleomorfismo e atipia aparecem também na displasia; o que define a malignidade é a invasión local (e a metástasis).'),
('wpne',7,'neo','Hombre de 61 años se realiza una colonoscopia de cribado. Se biopsia una masa polipoide de 2,7 cm en el recto, diagnosticada como grado I en una escala de I a III y evaluada como estadio I. ¿Cuál es la mejor interpretación de estos hallazgos?',
 ['Es improbable que sea maligna','Se origina en el epitelio','Puede diseminarse por vía linfática y sanguínea','Tiene un componente in situ','Bien diferenciada y localizada'],'E',
 'Grado = diferenciación (grado I = bem diferenciado). Estadio = extensão (estadio I = localizado). Gradación é morfologia, estadificación é TNM.'),
('wpne',11,'neo','Hombre de 50 años con molestias abdominales vagas desde hace 4 meses. No hay adenopatías ni masas u organomegalias palpables; hay ruidos intestinales. La TC abdominal muestra una masa de partes blandas retroperitoneal de 20 cm que oculta el músculo psoas izquierdo. La sangre oculta en heces es negativa. ¿Cuál de las siguientes neoplasias es más probable?',
 ['Melanoma','Hamartoma','Adenocarcinoma','Linfoma','Liposarcoma'],'E',
 'Massa enorme de partes moles no retroperitônio do adulto: liposarcoma, neoplasia maligna mesenquimática (do tecido adiposo).'),
('wpne',17,'neo','Niña sana de 14 años tiene en la piel de la parte superior del tórax un nódulo rojizo de 0,3 cm, ligeramente elevado, encontrado en un examen de rutina. Dice que la lesión está hace años y no cambió de tamaño ni de color. ¿Cuál de las siguientes neoplasias es más probable?',
 ['Hemangioma','Melanoma','Carcinoma','Linfoma','Glioma','Sarcoma'],'A',
 'Nódulo vermelho, pequeno e estável há anos: hemangioma, neoplasia benigna de vasos sanguíneos ("-oma" benigno mesenquimático).'),
('wpne',19,'neo','Hombre de 60 años, con 90 paquetes-año de tabaquismo, tiene tos crónica desde hace 10 años y perdió 3 kg en el último año. El examen físico es normal. La radiografía de tórax muestra una masa hiliar derecha y la citología de esputo, células escamosas atípicas e hipercromáticas. ¿Cuál es la vía inicial más común de metástasis de esta lesión?',
 ['Torrente sanguíneo','Cavidad pleural','Extensión por contigüidad a la pared torácica','Vía linfática','Bronquios'],'D',
 'Carcinomas se diseminam primeiro por vía linfática (aos ganglios regionais); os sarcomas preferem a vía hematógena.'),
('wpne',20,'neo','Hombre de 55 años con malestar y pérdida de 4 kg en 6 meses. La sangre oculta en heces es positiva. La TC abdominal muestra en el hígado múltiples masas tumorales de 2 a 5 cm con necrosis central; el parénquima hepático alrededor parece normal. ¿Cuál de las siguientes características de la neoplasia ilustran mejor estos hallazgos?',
 ['Origen multicéntrico','Grado tumoral alto','Neoplasia primaria en el estómago','Exposición a un carcinógeno','Estadio avanzado'],'E',
 'Várias massas no fígado vindas de um primário digestivo são metástasis a distância (M1), o que significa estadio avanzado.'),
('wpne',21,'les','Hombre de 59 años con tos y dolor torácico que empeoran desde hace 6 meses. La radiografía muestra una masa de 3 cm en el pulmón izquierdo y la citología de esputo, carcinoma epidermoide. La mediastinoscopia revela metástasis en un ganglio. Recibe radioterapia y la masa disminuye de tamaño. ¿Cuál de los siguientes mecanismos celulares explica más probablemente esta respuesta tumoral?',
 ['Mutaciones puntuales en el ADN','Generación de radicales libres','Pérdida de la irrigación','Inflamación secundaria','Depleción de ATP'],'B',
 'A radiação ionizante age sobretudo gerando radicales libres (hidrólise da água), que lesam o DNA e as membranas e levam à morte celular.'),
('wpne',23,'neo','Mujer sana de 35 años tenía hace 6 años un nódulo firme palpable en el fondo uterino, registrado en un examen de rutina. El nódulo creció lentamente y ahora mide cerca del doble. En la ecografía es sólido y bien delimitado. Sigue asintomática. ¿Cuál de las siguientes neoplasias es más probable?',
 ['Adenocarcinoma','Leiomiosarcoma','Hemangioma','Leiomioma','Metástasis'],'D',
 'Nódulo uterino sólido, circunscrito e de crescimento lento: leiomioma, benigno do músculo liso (o tumor mais comum do útero).'),
('wpne',24,'neo','Adolescente de 15 años con bultos en el lado derecho del cuello desde hace 5 meses. Al examen hay adenopatías cervicales derechas no dolorosas. La biopsia de un ganglio muestra borramiento de la arquitectura por muchos linfocitos grandes, con cromatina grumosa y mitosis ocasionales. ¿Con cuál de los siguientes métodos se caracteriza mejor esta población de linfocitos como neoplasia?',
 ['Medición de reactantes de fase aguda','Marcadores inmunohistoquímicos de clonalidad','Citometría de flujo con fase S alta','Recuento diferencial con linfocitosis','Microscopía óptica con fibrosis ganglionar'],'B',
 'Neoplasia é proliferação monoclonal. A inmunohistoquímica (por exemplo, uma só cadeia ligera, kappa ou lambda) mostra a clonalidade e separa linfoma de hiperplasia reativa.'),
('wpne',26,'neo','Mujer de 27 años en excelente estado de salud. Se palpa bajo la piel del antebrazo izquierdo una masa redondeada y firme de 2 cm. Usa el brazo sin dificultad y la masa no duele al moverla ni al palparla. La piel encima es normal. La masa no cambia de tamaño en el año siguiente. ¿Cuál de las siguientes neoplasias es más probable?',
 ['Carcinoma metastásico','Melanoma','Rabdomiosarcoma','Lipoma','Leiomioma'],'D',
 'Massa subcutânea, móvel, indolor e estável: lipoma, a neoplasia benigna de partes moles mais comum (tecido adiposo).'),
('wpne',28,'neo','Hombre de 62 años, con 80 paquetes-año de tabaquismo, presenta hemoptisis. Al examen tiene la cara abotagada y pletórica, edema en los pies, equimosis en la piel y presión de 165/100 mm Hg. La radiografía muestra una masa de 5 cm en el lóbulo superior derecho y la punción, células de carcinoma anaplásico de células pequeñas de pulmón. La gammagrafía ósea no muestra metástasis. ¿La tinción inmunohistoquímica de las células tumorales será positiva con más probabilidad para cuál de las siguientes hormonas?',
 ['Péptido relacionado con la parathormona','Eritropoyetina','ACTH','Insulina','Gastrina'],'C',
 'Síndrome paraneoplásico: o carcinoma de células pequeñas produz ACTH e causa síndrome de Cushing (face pletórica, hipertensão, equimoses, edema).'),
('wpne',29,'neo','Mujer de 45 años nota un bulto en el hombro izquierdo que creció en los últimos 4 meses. Al examen hay un ganglio supraclavicular palpable no doloroso. La biopsia del ganglio muestra una neoplasia metastásica. ¿Cuál es el primario más probable?',
 ['Glioma cerebral','Adenocarcinoma de estómago','Fibroadenoma de mama','Liposarcoma retroperitoneal','Papiloma laríngeo'],'B',
 'Carcinoma metastatiza por vía linfática; o ganglio supraclavicular izquierdo (de Virchow) recebe metástases de carcinomas abdominais como o de estômago. As outras são benignas ou raramente vão a ganglio.'),
('wpne',39,'neo','Hombre de 49 años con dolor en el muslo izquierdo desde hace 3 meses. El muslo está aumentado de tamaño respecto del derecho. La radiografía muestra una masa sólida de 15 cm que no parece originarse en el hueso pero tiene bordes infiltrantes. La biopsia muestra células fusiformes muy pleomórficas. ¿Cuál de los siguientes marcadores inmunohistoquímicos es más probable en las células de esta masa?',
 ['Citoqueratina','Factor VIII','Alfafetoproteína','Cadena ligera lambda','Vimentina'],'E',
 'Massa de partes moles com células fusiformes pleomórficas: sarcoma. A vimentina é o filamento intermediário do mesênquima; a citoqueratina marcaria carcinoma.'),
('wpne',42,'neo','Mujer de 44 años con múltiples parejas sexuales en los últimos 30 años tiene un Papanicolaou anormal con cambios citológicos que sugieren infección por virus del papiloma humano (VPH). Sin tratamiento, ¿cuál de las siguientes neoplasias es más probable que desarrolle?',
 ['Carcinoma epidermoide (escamoso)','Linfoma no Hodgkin','Sarcoma de Kaposi','Adenocarcinoma','Leiomioma'],'A',
 'O HPV lesa o epitélio escamoso do colo, que passa por displasia e carcinoma in situ até o carcinoma epidermoide (escamoso) invasor.'),
('wpne',46,'neo','Hombre de 62 años con dolor al orinar desde hace una semana, afebril. En la cistoscopia se ve un área de 1 cm levemente eritematosa en la mucosa vesical. La biopsia muestra células con marcado hipercromatismo y aumento de la relación núcleo/citoplasma en todo el espesor del epitelio, pero los cambios están confinados al epitelio por encima de la membrana basal. ¿Qué término describe mejor estos hallazgos?',
 ['Metaplasia','Displasia mínima','Microinvasión','Hiperplasia','Carcinoma in situ'],'E',
 'Atipia em todo o espessor do epitélio, sem romper a membrana basal = carcinoma in situ. Se passasse a membrana basal seria invasor.'),
('wpne',47,'neo','Mujer de 32 años con dolor pélvico sordo desde hace 2 meses. Se palpa una masa en el cuadrante inferior derecho y la ecografía muestra una masa de 8 cm en el ovario derecho, que se extirpa. Su superficie es lisa y no está adherida. Al corte es quística y llena de pelos. Al microscopio hay epitelio escamoso, epitelio glandular cilíndrico alto, cartílago y tejido conectivo fibroso. ¿Cuál de las siguientes neoplasias es más probable?',
 ['Coristoma','Hamartoma','Mixoma','Teratoma','Mesotelioma'],'D',
 'Tecidos das 3 capas germinales (pele com pelos, glândulas, cartílago) no ovário: teratoma quístico maduro (quiste dermoide). Igual à questão 15 da Final da 5º F.'),
('wpne',50,'neo','Niño de 8 años con dificultad para tragar desde hace un mes. Al examen hay una masa firme palpable en el lado derecho del cuello. La TC muestra una masa sólida de partes blandas de 7 cm, lateral al esófago a la derecha. La biopsia muestra células fusiformes pleomórficas, negativas para citoqueratina y CD45 y positivas para vimentina. ¿Cuál de las siguientes neoplasias es más probable?',
 ['Tumor de Wilms','Rabdomiosarcoma','Neuroblastoma','Sarcoma de Ewing','Linfoma maligno'],'B',
 'Vimentina positiva e citoqueratina e CD45 negativas = sarcoma (não carcinoma nem linfoma). Em partes moles do pescoço da criança, o sarcoma típico é o rabdomiosarcoma (músculo esquelético).'),
('wpne',51,'neo','Mujer de 53 años palpa un bulto en la mama derecha. Hay una masa irregular de 3 cm, fija a la piel, que está retraída. Se realiza mastectomía y el patólogo encuentra una masa ovoide de 3 x 3,5 cm sin bordes netos, que infiltra el estroma fibroadiposo vecino. La masa es firme, blanca y de consistencia fibrosa. ¿Cuál de las siguientes características demuestra más probablemente el aspecto macroscópico de esta masa?',
 ['Anaplasia','Aplasia','Desmoplasia','Displasia','Metaplasia'],'C',
 'Desmoplasia: o tumor estimula estroma com colágeno abundante, que deixa a massa dura, branca e fibrosa. Caiu na Final da 5º F (estroma con colágeno abundante).'),
('wpne',53,'neo','Mujer sana de 22 años en un examen de rutina. En la mama izquierda se encuentra una masa bien delimitada, firme, gomosa y móvil. No hay adenopatías axilares y la piel y el pezón son normales. ¿Cuál de las siguientes neoplasias es más probable?',
 ['Lipoma','Carcinoma intraductal','Linfoma maligno','Fibroadenoma','Leiomioma'],'D',
 'Nódulo móvel, elástico e bem delimitado na mama da mulher jovem: fibroadenoma, neoplasia benigna com componente epitelial e estromal.'),
# Image Quiz · Cellular Injury
('wpcii',1,'acu','Hombre de 45 años desarrolla encefalopatía. Al examen el hígado está aumentado de tamaño y hay asterixis con las manos extendidas. El amonio en sangre está aumentado. Se muestra el aspecto microscópico representativo de su hígado. ¿Cuál de los siguientes factores etiológicos llevó más probablemente a estos hallazgos?',
 ['Ateroesclerosis','Trombosis','Alcoholismo','Hemólisis','Traumatismo','Inanición'],'C',
 'A imagem mostra esteatosis macrovesicular (vacúolos grandes de gordura que empurram o núcleo) com fibrose; a causa mais comum é o alcoholismo.'),
('wpcii',2,'nec','Hombre de 58 años tuvo dolor torácico hace 4 días. Ahora tiene disnea creciente y pulso irregular. Se muestra el aspecto macroscópico representativo de su miocardio del tabique interventricular. ¿Cuál de los siguientes cambios microscópicos es más probable que esté presente?',
 ['Necrosis licuefactiva','Necrosis caseosa','Gangrena húmeda','Necrosis coagulativa','Apoptosis','Necrosis grasa'],'D',
 'Infarto agudo de miocardio de 4 dias: necrosis coagulativa (a arquitetura se mantém, células eosinófilas sem núcleo).'),
('wpcii',4,'nec','Mujer de 67 años con antecedente de infarto de miocardio tuvo hace 3 semanas un episodio de alteración de la conciencia, seguido de incapacidad para mover el brazo derecho. Ahora presenta en el cerebro la lesión que se muestra (aspecto macroscópico). ¿Cuál es el diagnóstico más probable?',
 ['Absceso en organización','Meningitis aguda','Necrosis licuefactiva','Carcinoma metastásico','Inflamación granulomatosa'],'C',
 'Infarto cerebral por êmbolo cardíaco: necrosis licuefactiva, que após semanas deixa uma cavidade.'),
('wpcii',6,'apo','Hombre de 24 años con náuseas e ictericia en la última semana. Al examen hay dolor en el cuadrante superior derecho y escleras ictéricas. Tiene infección por virus de la hepatitis B; AST 189 U/L y ALT 202 U/L. ¿Cuál de los siguientes hallazgos microscópicos de su hígado se muestra más probablemente en la imagen?',
 ['Apoptosis','Formación de granulomas','Necrosis coagulativa','Formación de absceso','Metamorfosis grasa'],'A',
 'As setas marcam hepatócitos isolados, retraídos e eosinófilos (cuerpos de Councilman): apoptosis na hepatite viral.'),
('wpcii',10,'pig','Mujer de 90 años muere por cáncer de mama. En la autopsia el hígado es de tamaño normal. Se muestra el aspecto microscópico de sus hepatocitos. ¿Cuál de los siguientes mecanismos celulares produce más probablemente este hallazgo?',
 ['Picnosis nuclear','Hipertrofia','Necrosis coagulativa','Autofagia','Glucólisis anaerobia'],'D',
 'A seta marca pigmento castanho-dourado fino, perinuclear: lipofuscina. Ela é o resíduo não digerido da autofagia (lisossomas) nas células envelhecidas.'),
# Image Quiz · Neoplasia
('wpnei',1,'neo','Hombre de 68 años en un control de rutina. El único hallazgo anormal es sangre oculta en heces positiva. En la colonoscopia se encuentra la lesión que se muestra y se realiza una resección segmentaria del colon. ¿Cuál de las siguientes afirmaciones es más adecuado decirle al paciente sobre estos hallazgos?',
 ['Sus hijos tienen alto riesgo de una lesión similar','Es una lesión benigna que no recidivará','Una enfermedad de transmisión sexual causó esta lesión','Esta lesión es resultado del tabaquismo','Puede haber metástasis de esta lesión'],'E',
 'Massa ulcerada e infiltrante no cólon: adenocarcinoma, neoplasia maligna. Maligno pode já ter metástasis (primeiro em gânglios, depois no fígado).'),
('wpnei',2,'neo','Mujer de 72 años con cansancio desde hace 6 semanas y pérdida de 6 kg en 3 meses. Tiene náuseas, sin vómitos, hemoptisis ni hematemesis, y no tiene tos. Está afebril. La sangre oculta en heces es positiva. El antígeno carcinoembrionario (CEA) sérico está elevado, pero la alfafetoproteína (AFP) no. Se muestra el aspecto macroscópico representativo de su hígado. ¿Cuál es el diagnóstico más probable?',
 ['Adenomas hepáticos','Adenocarcinoma metastásico','Displasia multifocal de la vía biliar','Carcinoma hepatocelular','Cirrosis micronodular'],'B',
 'Muitos nódulos de tamanhos variados no fígado, com CEA alto e AFP normal: metástasis de adenocarcinoma do trato digestivo, não carcinoma hepatocelular (que eleva a AFP).'),
('wpnei',4,'les','Hombre de 43 años con pirosis desde hace 5 meses; el examen físico es normal. En la endoscopia alta se biopsia un área eritematosa de la mucosa esofágica inferior, sin masa ni hemorragia. Las biopsias tienen el aspecto microscópico que se muestra. ¿Cuál es el diagnóstico más probable?',
 ['Inflamación aguda','Hiperplasia glandular','Carcinoma metastásico','Metaplasia epitelial','Lesión isquémica'],'D',
 'A imagem mostra epitélio escamoso ao lado de mucosa glandular com caliciformes: metaplasia (esófago de Barrett) pelo refluxo.'),
('wpnei',10,'neo','Hombre de 40 años, previamente sano, tiene hipertensión arterial de 160/105 mm Hg. El laboratorio muestra renina plasmática aumentada y potasio sérico disminuido. Se realiza una resección laparoscópica y se muestra la lesión. ¿Cuál es el diagnóstico más probable?',
 ['Adenoma','Metástasis','Carcinoma','Hiperplasia','Sarcoma'],'A',
 'Nódulo único, amarelo e bem delimitado na suprarrenal: adenoma, neoplasia benigna epitelial (glândula). No hiperaldosteronismo primário a renina costuma estar baixa; o enunciado original diz aumentada.'),
]
IMG = {('wpcii',1):'x-000',('wpcii',6):'x-001',('wpcii',10):'x-002',('wpnei',1):'x-003',('wpnei',2):'x-004',('wpnei',4):'x-005',('wpnei',10):'x-007'}

T = T_t1 + T_t2 + T_t3
LET = 'ABCDEF'


def main(img_dir=None):
    src = open(ARQ, encoding='utf-8').read().strip()
    assert src.startswith(PRE)
    d = json.loads(src[len(PRE):].rstrip(';'))
    d['fontes'] = [f for f in d['fontes'] if f['id'] not in FONTES]
    d['qs'] = [q for q in d['qs'] if q['p'] not in FONTES]
    novas = []
    for p, n, tema, q, o, ok, e in T:
        nt = 'WebPath (Univ. de Utah), ' + FONTES[p][1] + ', questão ' + str(n) + '. Traduzida do inglês; gabarito do WebPath.'
        if (p, n) in SEM_IMG:
            nt += ' A imagem desta questão não veio no arquivo; o enunciado basta para responder.'
        x = {'p': p, 'n': n, 't': 'mc', 'tema': tema, 'q': q, 'o': o, 'ok': [LET.index(ok)], 'e': e, 'nt': nt}
        if (p, n) in IMG:
            x['im'] = 'wp/' + p + '-' + str(n) + '.jpg'
            if img_dir:
                os.makedirs(os.path.join(REPO, 'aulas/lesion/p2/wp'), exist_ok=True)
                shutil.copyfile(os.path.join(img_dir, IMG[(p, n)] + '.jpg'), os.path.join(REPO, 'aulas/lesion/p2', x['im']))
        assert len(o) <= 6 and x['ok'][0] < len(o)
        novas.append(x)
    for fid, (tit, _) in FONTES.items():
        d['fontes'].append({'id': fid, 'titulo': tit, 'sub': SUB, 'pags': '', 'n': sum(1 for x in novas if x['p'] == fid)})
    d['qs'].extend(novas)
    open(ARQ, 'w', encoding='utf-8').write(PRE + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('fontes', len(d['fontes']), 'qs', len(d['qs']), 'novas', len(novas))


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else None)
