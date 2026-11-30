/* Flashcards de nível alto, feitos a partir dos slides de cada professor.
   Chave: <slug da matéria>/<nome curto do professor, sem acento, minúsculo>.
   Cada cartão: t = tema/clase, q = pergunta, a = resposta, x = explicação e referência ao slide. */
window.SINUS_CARTOES = {
  "anatopato/chamorro": {
    nome: "Dra. Eliana Chamorro", fonte: "Slides de Anatomía Patológica I, Unidad I (Clases 1 a 7), seção F-G", area: "teoria",
    cartoes: [
      { id: "c1-1", t: "Clase 1 · Introducción", q: "¿Qué diferencia la patología general de la patología sistémica?", a: "La general estudia las reacciones habituales de células y tejidos ante estímulos lesivos (ej.: inflamación aguda por bacterias). La sistémica estudia alteraciones de órganos específicos (ej.: cardiopatía isquémica, cirrosis).", x: "Slide 'Introducción'. Es la base de toda la asignatura." },
      { id: "c1-2", t: "Clase 1 · Introducción", q: "Diferencie etiología de patogenia.", a: "Etiología = causa (¿por qué?). Patogenia = secuencia celular, bioquímica y molecular que sigue a la exposición al agente lesivo (¿cómo?).", x: "Los 4 aspectos del proceso patológico: etiología, patogenia, cambios morfológicos y manifestaciones clínicas." },
      { id: "c1-3", t: "Clase 1 · Introducción", q: "¿Por qué la mayoría de las enfermedades son multifactoriales? Dé un ejemplo genético y uno adquirido.", a: "Porque los desencadenantes externos actúan sobre individuos genéticamente susceptibles. Genético: mutaciones, polimorfismos. Adquirido: infecciones, nutrición, agentes químicos y físicos, iatrogenia.", x: "Slide 'Etiología'." },
      { id: "c1-4", t: "Clase 1 · Introducción", q: "Biopsia y necropsia: ¿qué las distingue?", a: "Biopsia: fragmento de tejido de un ser vivo para diagnóstico (incisional, excisional, transoperatoria). Necropsia: estudio de un cadáver (clínica o forense).", x: "Slide 'Subespecialidades'." },
      { id: "c1-5", t: "Clase 1 · Métodos", q: "¿Qué microscopía usaría para ver la ultraestructura de organelas y cuál para la superficie tridimensional de una célula (ej.: podocitos)?", a: "ME de transmisión para ultraestructura. ME de barrido para superficie y estructura en 3D.", x: "Slide 'Métodos de estudio'." },
      { id: "c1-6", t: "Clase 1 · Métodos", q: "Ante un tumor de histogénesis incierta, ¿qué estudio le aporta el origen celular y por qué?", a: "Inmunohistoquímica: anticuerpos contra filamentos intermedios (citoqueratinas, vimentina, desmina) y marcadores como HMB-45 (melanoma) o CEA. Muestra el antígeno en su sitio específico de la célula.", x: "Slide 'Tinciones inmunohistoquímicas usadas en tumores de origen incierto'." },
      { id: "c1-7", t: "Clase 1 · Citogenética", q: "¿Por qué la citogenética se hace sobre células que crecen y se dividen? Dé un ejemplo de anomalía numérica, otra estructural y su marcador en neoplasia.", a: "Necesita células en metafase para ver los cromosomas (líquido amniótico, vellosidades coriónicas, linfocitos, médula). Numérica: Down (trisomía 21). Estructural: cromosoma Filadelfia t(9;22) en LMC.", x: "OJO: el slide dice 'Klinefelter: trisomía 46'. El cariotipo correcto es 47,XXY. Turner es 45,X." },
      { id: "c1-8", t: "Clase 1 · Tinciones", q: "¿Qué se tiñe con azul de metileno en la mucosa gástrica y qué entidad clínica identifica?", a: "Identifica metaplasia intestinal en el antro gástrico, asociada a H. pylori.", x: "Slide 'Tinciones especiales'." },
      { id: "c1-9", t: "Clase 1 · Tinciones", q: "Rojo Congo con luz polarizada: ¿qué resultado confirma amiloide?", a: "Birrefringencia verde manzana.", x: "Slide 'Amiloide'." },
      { id: "c1-10", t: "Clase 1 · Tinciones", q: "Compare PAS, azul alcián y Sudán negro B: qué detecta cada uno.", a: "PAS: glucógeno y todas las mucinas (magenta). Azul alcián: mucinas ácidas (azul). Sudán negro B: lípidos no saturados (azul/negro).", x: "Slides 'Hidratos de carbono' y 'Lípidos'." },
      { id: "c1-11", t: "Clase 1 · Tinciones", q: "Ziehl-Neelsen, metenamina de plata y Giemsa: ¿qué microorganismo tiñe cada uno?", a: "Ziehl-Neelsen: bacilos ácido-alcohol resistentes (rojo, M. tuberculosis). Metenamina de plata: hongos (negro, Pneumocystis, Cryptococcus). Giemsa: parásitos (azul oscuro).", x: "Slide 'Microorganismos'." },
      { id: "c2-1", t: "Clase 2 · Adaptación", q: "Diferencie hiperplasia de hipertrofia. ¿Qué tejidos solo pueden hipertrofiarse?", a: "Hiperplasia: aumento del número de células (requiere células que se dividen). Hipertrofia: aumento del tamaño celular. Tejidos permanentes (miocardio, músculo esquelético, neuronas) solo hipertrofian.", x: "Slides 'Hipertrofia' e 'Hiperplasia'." },
      { id: "c2-2", t: "Clase 2 · Adaptación", q: "Hipertrofia del corazón en un atleta frente a hipertensión crónica: tipo y mecanismo molecular común.", a: "Fisiológica (atleta) frente a patológica (sobrecarga hemodinámica crónica). Mecanismo: sensores mecánicos → vías de transducción de señales → factores de transcripción (GATA, NFAT, MEF2) que aumentan proteínas estructurales y miofilamentos.", x: "Slide 'Mecanismos' de la hipertrofia." },
      { id: "c2-3", t: "Clase 2 · Adaptación", q: "Hiperplasia endometrial patológica: causa y riesgo a largo plazo.", a: "Estimulación estrogénica absoluta o relativa excesiva, con sangrado anómalo. Con el tiempo puede desarrollar proliferaciones cancerosas.", x: "La hiperplasia NO es siempre benigna: es precursora." },
      { id: "c2-4", t: "Clase 2 · Adaptación", q: "Dé dos ejemplos de hiperplasia compensatoria.", a: "Regeneración hepática tras hepatectomía parcial; regeneración de epidermis tras abrasión; médula ósea tras hemorragia aguda o hemólisis.", x: "Slide 'Hiperplasia compensatoria'." },
      { id: "c2-5", t: "Clase 2 · Adaptación", q: "Atrofia parda: qué pigmento la caracteriza, qué lo produce y dónde aparece.", a: "Lipofuscina (lipocromo): gránulos marrones perinucleares por autofagia. Típica del corazón del anciano y de atrofias crónicas.", x: "Slide 'Atrofia'." },
      { id: "c2-6", t: "Clase 2 · Adaptación", q: "Mecanismo molecular de la atrofia y su relación con la autofagia.", a: "Disminución de síntesis proteica y aumento de degradación por vía ubiquitina-proteasoma. La autofagia permite a la célula privada de nutrientes consumir sus propios componentes y reducir su demanda.", x: "Slide 'Atrofia · Mecanismos'." },
      { id: "c2-7", t: "Clase 2 · Metaplasia", q: "Metaplasia escamosa en el fumador: qué cambia y por qué es un riesgo.", a: "Epitelio cilíndrico respiratorio → escamoso (tabaco, déficit de vitamina A). Es reversible, pero si la irritación persiste puede transformarse en malignidad.", x: "Slide 'Metaplasia'." },
      { id: "c2-8", t: "Clase 2 · Metaplasia", q: "Esófago de Barrett: tipo de metaplasia, causa y riesgo.", a: "Epitelio escamoso → cilíndrico con células caliciformes (tipo intestinal), por reflujo ácido crónico. Riesgo de adenocarcinoma.", x: "Caso de la Clase 2: la respuesta correcta era 'metaplasia intestinal'." },
      { id: "c2-9", t: "Clase 2 · Metaplasia", q: "¿Por qué la metaplasia de tejido conjuntivo (ej.: miositis osificante) no se considera una adaptación?", a: "Es una reacción a una lesión patológica (hemorragia), no una respuesta adaptativa al estrés. Hay reprogramación de células mesenquimatosas indiferenciadas por citocinas y factores de crecimiento, con formación de hueso en el músculo.", x: "Slide 'Metaplasia de tejido conjuntivo'." },
      { id: "c3-1", t: "Clase 3 · Lesión celular", q: "Paciente con neumonía y saturación de O2 de 86%: ¿qué alteraciones celulares se producen?", a: "Hipoxia: menor fosforilación oxidativa → caída de ATP → glucólisis anaeróbica con acidosis láctica → falla de bombas Na/K y Ca → edema celular → menor síntesis proteica (desprendimiento de ribosomas).", x: "Slide 'Lesión celular · Mecanismos · ATP'." },
      { id: "c3-2", t: "Clase 3 · Lesión celular", q: "Aumento del Ca2+ citosólico: ¿qué enzimas activa y qué estructuras lesiona?", a: "Activa fosfolipasas, proteasas, endonucleasas y ATPasas. Daña mitocondrias y membranas. Induce apoptosis por caspasas y aumento de permeabilidad mitocondrial.", x: "Slide 'Flujo de entrada de calcio'." },
      { id: "c3-3", t: "Clase 3 · Lesión celular", q: "Mecanismos de la lesión por reperfusión tras un infarto.", a: "Generación de especies reactivas de oxígeno (mitocondria, neutrófilos y macrófagos activados), sobrecarga de Ca2+ al restablecer el flujo, daño mitocondrial y de membrana, e inflamación.", x: "Slide 'Acumulación de radicales libres'." },
      { id: "c3-4", t: "Clase 3 · Lesión celular", q: "Una toxina bacteriana lesiona la mitocondria. ¿Qué efectos celulares tendría?", a: "Menor fosforilación oxidativa y caída de ATP; liberación de citocromo c y activación de apoptosis; si el ATP cae por debajo del umbral, necrosis; acidosis por glucólisis anaeróbica.", x: "Slide 'Repaso' (pregunta 4)." },
      { id: "c3-5", t: "Clase 3 · Lesión celular", q: "¿Cuál es la primera manifestación de casi todas las lesiones celulares y qué la causa?", a: "Edema celular (cambio hidrópico): falla de bombas iónicas dependientes de ATP en la membrana plasmática → entrada de agua. Morfológicamente, vacuolas por distensión del RE.", x: "Slide 'Edema celular'." },
      { id: "c3-6", t: "Clase 3 · Lesión celular", q: "Hígado graso: causa más frecuente y hallazgo macroscópico.", a: "Causa más frecuente: alcohol. Esteatosis no alcohólica asociada a diabetes y obesidad (síndrome metabólico). Macroscópicamente: hígado agrandado, cápsula tensa, bordes redondeados, superficie amarilla grasosa.", x: "Slide 'Cambio graso'." },
      { id: "c3-7", t: "Clase 3 · Caso", q: "Aneurisma ventricular tras infarto antiguo, con mala perfusión periférica. ¿Qué laboratorio indica mejor la hipoperfusión tisular?", a: "Ácido láctico elevado: la hipoperfusión obliga a metabolismo anaeróbico. La troponina marca necrosis miocárdica, no perfusión.", x: "Slide 'Repaso' (pregunta 6): respuesta c." },
      { id: "c3-8", t: "Clase 3 · Irreversibilidad", q: "Cite tres fenómenos que indican lesión celular irreversible.", a: "1) Incapacidad de recuperar la función mitocondrial (sin ATP). 2) Pérdida de integridad de membranas (lisosomas, escape de proteínas). 3) Pérdida de integridad del ADN y la cromatina.", x: "Slide 'Muerte celular'." },
      { id: "c3-9", t: "Clase 3 · Radicales libres", q: "Fuentes de radicales libres y defensas antioxidantes frente a ellos.", a: "Fuentes: respiración mitocondrial, leucocitos activados (neutrófilos, macrófagos). Defensa: antioxidantes (vitaminas liposolubles, frutas cítricas, aceite de oliva) y secuestro de metales (Fe, Cu) unidos a proteínas de reserva y transporte.", x: "Slide 'Radicales libres derivados del oxígeno'." },
      { id: "c4-1", t: "Clase 4 · Necrosis", q: "Pie diabético oscurecido y sin sensibilidad: tipo de necrosis y qué cambia con la sobreinfección bacteriana.", a: "Gangrena seca = necrosis coagulativa por isquemia. Con sobreinfección bacteriana: gangrena húmeda = necrosis licuefactiva.", x: "Slide 'Necrosis gangrenosa'." },
      { id: "c4-2", t: "Clase 4 · Necrosis", q: "Infarto agudo de miocardio: tipo de necrosis, forma y cambios microscópicos tempranos.", a: "Coagulativa. Forma cónica 'en cuña'. Microscopía: núcleos en pérdida y ausencia de estrías transversales. En todos los órganos excepto el encéfalo.", x: "Slides 'Necrosis coagulativa' e 'Infarto'." },
      { id: "c4-3", t: "Clase 4 · Necrosis", q: "Granuloma tuberculoso: ¿qué hay en el centro y por qué se llama 'queso'?", a: "Necrosis caseosa: material friable blanquecino-amarillento, acelular, con arquitectura borrada. Rodeada de células epitelioides, células gigantes de Langhans y linfocitos.", x: "Slide 'Necrosis caseosa'. Es el patrón de la Clase 4, pregunta 3." },
      { id: "c4-4", t: "Clase 4 · Necrosis", q: "Necrosis licuefactiva: cuándo ocurre y qué es el pus.", a: "Infecciones bacterianas focales (y a veces fúngicas) y hipoxia del SNC. El tejido se digiere hasta masa viscosa. El pus es el exudado con leucocitos muertos.", x: "Slide 'Necrosis licuefactiva'. En el SNC: infarto cerebral con quistes." },
      { id: "c4-5", t: "Clase 4 · Necrosis", q: "Pancreatitis aguda: tipo de necrosis y explicación de la saponificación.", a: "Necrosis grasa. Lipasas pancreáticas activadas licúan los adipocitos. Los ácidos grasos se unen al calcio y forman jabones de calcio (saponificación), con áreas blanquecinas 'de tiza'.", x: "Slide 'Necrosis grasa'." },
      { id: "c4-6", t: "Clase 4 · Necrosis", q: "Necrosis fibrinoide: dónde aparece, qué la forma y dos ejemplos.", a: "En pared de vasos, por depósito de complejos antígeno-anticuerpo junto con fibrina extravasada (aspecto rosado amorfo en H&E). Ejemplos: vasculitis por inmunocomplejos e hipertensión maligna.", x: "Slide 'Necrosis fibrinoide'." },
      { id: "c4-7", t: "Clase 4 · Necrosis", q: "Picnosis, cariorrexis y cariólisis: diferencie los tres patrones nucleares.", a: "Picnosis: retracción nuclear con basofilia intensa. Cariorrexis: fragmentación del núcleo picnótico. Cariólisis: pérdida de la basofilia por degradación enzimática del ADN.", x: "Slide 'Cambios nucleares'." },
      { id: "c4-8", t: "Clase 4 · Necrosis vs apoptosis", q: "¿Por qué la necrosis produce inflamación y la apoptosis no?", a: "En la necrosis se rompen las membranas y el contenido celular sale al espacio extracelular, induciendo reacción inflamatoria. En la apoptosis las membranas permanecen íntegras (cuerpos apoptóticos) y el contenido no se libera.", x: "Slides 'Necrosis' y 'Muerte celular'." },
      { id: "c5-1", t: "Clase 5 · Apoptosis", q: "Vía intrínseca de apoptosis: rol de BCL2, citocromo c y caspasa iniciadora.", a: "Familia BCL2: antiapoptóticos (BCL2, BCL-XL, MCL1) frente a proapoptóticos (BAX, BAK). Al aumentar la permeabilidad mitocondrial sale citocromo c, que activa la caspasa 9 (iniciadora principal).", x: "Slide 'Vía intrínseca (mitocondrial)'." },
      { id: "c5-2", t: "Clase 5 · Apoptosis", q: "Vía extrínseca: receptores implicados y caspasa iniciadora.", a: "Receptores de muerte: TNFR1 y Fas (CD95). Al unirse su ligando activan la caspasa 8 (en humanos, también la 10).", x: "Slide 'Vía de receptores de muerte'." },
      { id: "c5-3", t: "Clase 5 · Apoptosis", q: "Caspasas iniciadoras frente a ejecutoras: qué hace cada grupo.", a: "Iniciadoras (8, 9, 10) activan a las ejecutoras. Las ejecutoras degradan el citoesqueleto, activan endonucleasas y fragmentan el núcleo.", x: "Slide 'Mecanismos' de apoptosis." },
      { id: "c5-4", t: "Clase 5 · Necroptosis", q: "Necroptosis: por qué se llama 'muerte programada independiente de caspasas' y por qué su morfología parece necrosis.", a: "Vía RIP1/RIP3 (necrosoma) sin activación de caspasa 8. Provoca pérdida de ATP, ERO, rotura de membranas y degradación de macromoléculas: morfológicamente es necrosis, mecanísticamente es programada.", x: "Slide 'Necroptosis'." },
      { id: "c5-5", t: "Clase 5 · Caso", q: "Linfoma tratado con quimioterapia: las células se fragmentan (núcleo y citoplasma) sin inflamación y el tumor regresa. ¿Mecanismo principal?", a: "Apoptosis. Fragmentación en cuerpos apoptósicos eliminados por fagocitosis, sin reacción inflamatoria.", x: "Slide 'Repaso' (pregunta 5): respuesta d." },
      { id: "c5-6", t: "Clase 5 · Apoptosis", q: "Dé cinco ejemplos fisiológicos de apoptosis.", a: "Embriogénesis (formación de dedos, placa epifisaria), involución hormonal (ciclo menstrual, atresia folicular en menopausia), regresión de la mama tras el destete, eliminación de linfocitos autorreactivos, muerte de neutrófilos tras la respuesta inflamatoria.", x: "Slide 'Situaciones fisiológicas'." },
      { id: "c5-7", t: "Clase 5 · Apoptosis", q: "Cuatro situaciones patológicas en que la apoptosis es el mecanismo.", a: "Daño del ADN (radiación, antitumorales, hipoxia); proteínas mal plegadas (neurodegeneración); infecciones virales (VIH, adenovirus, hepatitis); tumores y rechazo de trasplante. También atrofia por obstrucción de conductos (páncreas, parótida, riñón).", x: "Slide 'Situaciones patológicas'." },
      { id: "c5-8", t: "Clase 5 · Apoptosis", q: "Cambio nuclear característico de la apoptosis y lo que se ve al microscopio electrónico.", a: "Condensación de la cromatina en masas densas, que luego se dividen en ≥2 fragmentos. ME: retracción celular, cuerpos apoptósicos y fagocitosis por macrófagos.", x: "Slide 'Morfología'." },
      { id: "c6-1", t: "Clase 6 · Acumulaciones", q: "Cuatro mecanismos de acumulación intracelular. Clasifique la mutación de α1-antitripsina en su categoría.", a: "1) Eliminación inadecuada de sustancia normal (esteatosis). 2) Acumulación de sustancia endógena anómala (mutaciones de α1-antitripsina, defectos de plegamiento y transporte). 3) Falta de degradación (tesaurismosis). 4) Depósito de sustancia exógena (carbón, sílice).", x: "Slide 'Acumulaciones intracelulares'." },
      { id: "c6-2", t: "Clase 6 · Aterosclerosis", q: "¿Qué son las células espumosas y en qué lesión aparecen?", a: "Macrófagos y células musculares lisas de la íntima cargados de colesterol y ésteres de colesterol. Son el componente principal de las estrías grasas y de la placa aterosclerótica.", x: "Slide 'Ateroesclerosis'." },
      { id: "c6-3", t: "Clase 6 · Aterosclerosis", q: "Placa vulnerable frente a placa estable: diferencias de composición y riesgo.", a: "Vulnerable: núcleo lipídico grande y cubierta fibrosa delgada, con muchos macrófagos y linfocitos T y pocas células musculares lisas → riesgo de rotura. Estable: cubierta gruesa de colágeno denso, mínima inflamación.", x: "Slide 'Placas vulnerables y estables'." },
      { id: "c6-4", t: "Clase 6 · Aterosclerosis", q: "Complicaciones agudas de la placa aterosclerótica.", a: "Rotura o erosión con trombosis oclusiva; hemorragia intraplaca; ateroembolia; aneurisma (por presión de la placa o atrofia isquémica de la media).", x: "Slide 'Cambios agudos de la placa'." },
      { id: "c6-5", t: "Clase 6 · Acumulaciones", q: "Xantomas y colesterolosis: localización de cada uno.", a: "Xantomas: macrófagos cargados de colesterol en el tejido conjuntivo subepitelial de piel y tendones. Colesterolosis: macrófagos en la lámina propia de la vesícula biliar (patrón en fresa).", x: "Slides 'Xantomas' y 'Colesterolosis'." },
      { id: "c6-6", t: "Clase 6 · Riesgo", q: "Factores de riesgo modificables y no modificables de aterosclerosis.", a: "Modificables: hiperlipidemia (LDL alto, HDL bajo), HTA, tabaquismo, diabetes/síndrome metabólico, inflamación (PCR). No modificables: genética, antecedentes familiares, edad avanzada, sexo masculino.", x: "Slide 'Factores de riesgo'." },
      { id: "c7-1", t: "Clase 7 · Proteínas", q: "Gotículas hialinas en células tubulares proximales: mecanismo y reversibilidad.", a: "Reabsorción de proteínas filtradas por pinocitosis en el túbulo proximal, en exceso durante la proteinuria. Es reversible: las gotículas se metabolizan al disminuir la proteinuria.", x: "Slide 'Reabsorción de gotículas'." },
      { id: "c7-2", t: "Clase 7 · Proteínas", q: "Cuerpos de Russell: qué son y en qué células aparecen.", a: "Inclusiones eosinófilas homogéneas por distensión del RE de células plasmáticas que producen inmunoglobulinas en exceso.", x: "Slide 'Depósitos de inmunoglobulinas'." },
      { id: "c7-3", t: "Clase 7 · Proteínas", q: "Déficit de α1-antitripsina: qué se acumula en hepatocitos y qué enfermedad pulmonar produce.", a: "Agregados de proteína mal plegada en el RE de hepatocitos (glóbulos eosinófilos, no secretados). Pulmón: enfisema por falta de inhibición de enzimas proteolíticas.", x: "Slide 'Transporte intracelular defectuoso'." },
      { id: "c7-4", t: "Clase 7 · Inclusiones", q: "Hialina de Mallory y cuerpos de Lewy: filamento o proteína implicada y enfermedad.", a: "Mallory: filamentos intermedios de queratina en hepatopatía alcohólica. Cuerpos de Lewy: α-sinucleína en la demencia de cuerpos de Lewy (y Parkinson).", x: "Slide 'Acumulación de proteínas citoesqueléticas'." },
      { id: "c7-5", t: "Clase 7 · Inclusiones", q: "Ovillos neurofibrilares y placas en la enfermedad de Alzheimer: qué proteína forma cada uno.", a: "Ovillos neurofibrilares: proteína tau (filamentos intermedios neuronales). Placas: β-amiloide extracelular.", x: "Slides 'Acumulación de proteínas' y 'Amiloide'." },
      { id: "c7-6", t: "Clase 7 · Amiloidosis", q: "Amiloide: tinción, birrefringencia, localización y órgano más afectado.", a: "Rojo Congo con luz polarizada: verde manzana. Siempre extracelular, comienza entre las células. Riñón: el más frecuente y el más grave.", x: "Slide 'Amiloidosis'." },
      { id: "c7-7", t: "Clase 7 · Amiloidosis", q: "Asocie cada tipo de amiloide a su contexto: AL, AA, β2-microglobulina, amiloide senil.", a: "AL: discrasia de células plasmáticas (mieloma). AA: inflamación crónica (artritis reumatoide, EII). β2-microglobulina: hemodiálisis (túnel carpiano). Senil: corazón.", x: "Slides 'Las 3 formas más frecuentes' y 'Amiloidosis asociada a hemodiálisis'." },
      { id: "c7-8", t: "Clase 7 · Calcificación", q: "Calcificación distrófica frente a metastásica: calcemia, tejido afectado y reversibilidad.", a: "Distrófica: tejido lesionado o necrótico, calcemia normal (ateromas, válvulas, necrosis caseosa). Metastásica: tejido normal por hipercalcemia (hiperparatiroidismo, mieloma, hipervitaminosis D, IRC). La metastásica es reversible si se corrige la causa.", x: "Slide 'Calcificación patológica'." },
      { id: "c7-9", t: "Clase 7 · Calcificación", q: "Cuerpos de psamoma: qué son y dónde aparecen.", a: "Concreciones laminares de calcio por capas concéntricas, en cistoadenocarcinoma seroso papilar de ovario y carcinoma papilar de tiroides.", x: "Slide 'Calcificación distrófica' (cuerpos de psamoma)." },
      { id: "c7-10", t: "Clase 7 · Calcificación", q: "Paciente con mieloma y calcio sérico alto: ¿qué tipo de calcificación se espera en tejidos normales y por qué?", a: "Metastásica: el hipercalcio circulante deposita calcio en tejidos sanos (pulmón, riñón, mucosa gástrica, arterias).", x: "Slide 'Calcificación metastásica' (causa 2: resorción ósea)." }
    ]
  },
  "fisiopatologia/jorge": {
    nome: "Dr. Jorge Manuel Duarte (Fisiopatología I)", fonte: "Slides de Fisiopatología I, Unidad III (Shock), Clase 8, seção CT5E", area: "teoria",
    cartoes: [
      { id: "f8-1", t: "Shock · Concepto", q: "Defina choque circulatorio y diga cuál es su manifestación más frecuente.", a: "Insuficiencia circulatoria aguda que no suministra sangre suficiente a los tejidos, causando hipoxia celular. Se manifiesta como hipotensión e hipoperfusión, aunque los signos vitales pueden estar normales.", x: "Slide 2." },
      { id: "f8-2", t: "Shock · Clasificación", q: "Clasificación del choque y la alteración primaria de cada tipo.", a: "Cardiogénico: bomba (falla de la contractilidad). Hipovolémico: volumen. Distributivo: tono vascular (neurogénico, anafiláctico, séptico). Obstructivo: obstrucción mecánica (embolia pulmonar, taponamiento, neumotórax).", x: "Slide 4." },
      { id: "f8-3", t: "Shock · Metabolismo", q: "Vía aeróbica frente a anaeróbica durante el choque: destino del piruvato y producción de ATP.", a: "Con O2: piruvato → ciclo de Krebs en la mitocondria, mucho ATP. Sin O2: piruvato → lactato en el citoplasma, menos ATP y acumulación de lactato con acidosis.", x: "Slides 8 y 9." },
      { id: "f8-4", t: "Shock · Cascada celular", q: "Secuencia desde la hipoperfusión hasta la muerte celular.", a: "Hipoperfusión → hipoxia → caída de ATP → falla de la bomba Na/K y Ca → edema y mayor permeabilidad → acidosis, liberación de enzimas citotóxicas y mediadores inflamatorios y producción de radicales libres → muerte celular.", x: "Slide 10." },
      { id: "f8-5", t: "Shock · Receptores", q: "Efecto de los receptores α, β1 y β2 en el choque.", a: "α: vasoconstricción. β1: aumento de la frecuencia y de la contractilidad cardíaca. β2: vasodilatación en músculo esquelético y broncodilatación.", x: "Slides 4 y 5." },
      { id: "f8-6", t: "Shock · Compensación", q: "¿Por qué la vasoconstricción compensatoria primero sostiene la presión y luego agrava la hipoperfusión?", a: "Simpático y SRAA mantienen presión y gasto al inicio. Pero la vasoconstricción intensa reduce el flujo a tejidos y riñón, causa hipoxia y acidosis, y la retención de agua y sodio empeora la carga. Los mecanismos son ineficaces a largo plazo.", x: "Slides 6 y 7 (observación: 'se tornan perjudiciales')." },
      { id: "f8-7", t: "Shock · Cardiogénico", q: "Causa más frecuente del choque cardiogénico y ciclo de deterioro.", a: "Infarto agudo de miocardio. Menor contractilidad → ↓volumen sistólico → ↓gasto cardíaco → hipoperfusión coronaria → mayor precarga y poscarga, activación simpática y SRAA → retención de líquido y más vasoconstricción → peor función cardíaca.", x: "Slides 11 y 12." },
      { id: "f8-8", t: "Shock · Cardiogénico", q: "Relacione el choque cardiogénico con cianosis, oliguria, cognición, edema y arritmias.", a: "Hipotensión por bajo gasto; cianosis en labios, lechos ungueales y piel por baja perfusión; oliguria por menor perfusión renal; alteración cognitiva por baja perfusión cerebral; edema por retención; arritmias por el daño miocárdico.", x: "Slide 13." },
      { id: "f8-9", t: "Shock · Hipovolémico", q: "Choque hipovolémico: pérdida de volumen que lo produce y el punto en que cae el gasto.", a: "Pérdida aguda de 15–20% del volumen sanguíneo (sangre, plasma o líquido extracelular). Se mantiene el gasto hasta ~10%. Con 30–40% pérdida, gasto y presión caen a cero sin compensación.", x: "Slides 14 y 15." },
      { id: "f8-10", t: "Shock · Hipovolémico", q: "Signos clínicos del choque hipovolémico en orden de aparición aproximado.", a: "Taquicardia y vasoconstricción en segundos; sed (por ADH e hipotálamo); llenado capilar lento; piel fría y pegajosa; oliguria ≤20 mL/h; hipotensión tardía; alteración cognitiva; hipotermia; acidosis metabólica.", x: "Slide 16." },
      { id: "f8-11", t: "Shock · Distributivo", q: "Choque distributivo normovolémico: los dos mecanismos de pérdida del tono vascular y sus tres formas.", a: "Mecanismos: disminución del control simpático del tono o liberación excesiva de vasodilatadores. Formas: neurogénico, anafiláctico y séptico (y el hemorrágico tardío como complicación).", x: "Slides 17 y 18." },
      { id: "f8-12", t: "Shock · Obstructivo", q: "Causa más frecuente del choque obstructivo y cadena fisiopatológica hasta la muerte.", a: "Embolia pulmonar. Aumenta la presión del hemicardio derecho → presiones elevadas del retorno venoso → PVC alta y distensión yugular → cor pulmonale → muerte.", x: "Slides 19 y 20. Incluye también taponamiento, neumotórax y aneurisma aórtico." },
      { id: "f8-13", t: "Shock · Caso", q: "Varón de 45 años, accidente de moto con golpe abdominal. PA 80/50, FC 128, FR 26, T 35.8 °C, pH 7.28, lactato 4.2, Hb 8.5, FAST positivo. ¿Diagnóstico y justificación?", a: "Choque hipovolémico hemorrágico por ruptura de bazo (hemoperitoneo). Justificación: hipotensión, taquicardia severa, taquipnea, hipotermia, piel fría y pálida, llenado capilar lento, acidosis láctica y anemia aguda con FAST positivo.", x: "Slides 24 y 25 (caso clínico de la Clase 8)." }
    ]
  },
  "anatopato/coba": {
    nome: "Dra. Carmen Coba", fonte: "Prova P1 e Prova Comentada (2ª parcial) da Dra. Coba, Anatomía Patológica I", area: "teoria",
    cartoes: [
      { id: "co-1", t: "Coba · Necrosis", q: "¿Qué tipo de necrosis predomina en el infarto agudo de miocardio y por qué se conserva la arquitectura al inicio?", a: "Necrosis coagulativa: la desnaturalización de proteínas estructurales y enzimas bloquea la proteólisis de la célula muerta.", x: "P1 Coba, pregunta 1. Caso típico de necrosis coagulativa (no caseosa, no licuefactiva ni fibrinoide)." },
      { id: "co-2", t: "Coba · Necrosis", q: "Pancreatitis aguda: ¿qué patrón de necrosis y qué lo produce?", a: "Necrosis grasa, por acción de lipasas sobre el tejido adiposo peripancreático y peritoneal.", x: "P1 Coba, pregunta 2." },
      { id: "co-3", t: "Coba · Inflamación", q: "¿Qué alteración produce la inflamación aguda?", a: "Exudación de líquido y células inflamatorias (predominio de neutrófilos y edema). No produce granulomas ni apoptosis.", x: "P1 Coba, pregunta 3 y pregunta 7. Los granulomas son de la inflamación crónica." },
      { id: "co-4", t: "Coba · Inflamación", q: "¿Cuál es la principal característica histológica de la inflamación crónica?", a: "Predominio de linfocitos y macrófagos, con frecuencia asociada a fibrosis.", x: "P1 Coba, pregunta 6." },
      { id: "co-5", t: "Coba · Neoplasia", q: "Un tumor benigno puede alterar el tejido vecino. ¿Cómo lo hace y en qué se diferencia de uno maligno?", a: "Por compresión de estructuras vecinas, sin invasión ni metástasis. El maligno invade y destruye el tejido adyacente y da metástasis.", x: "P1 Coba, pregunta 4." },
      { id: "co-6", t: "Coba · Neoplasia", q: "Clasifique como benigno (B) o maligno (M): lipoma, carcinoma de piel, adenoma, adenocarcinoma, nefroblastoma.", a: "Lipoma: B. Carcinoma de piel: M. Adenoma: B. Adenocarcinoma: M. Nefroblastoma (tumor de Wilms): M.", x: "P1 Coba, sección de clasificación de neoplasias." },
      { id: "co-7", t: "Coba · Displasia", q: "¿Qué característica define a la displasia?", a: "Pérdida de la uniformidad celular y alteración de la arquitectura, con atipias y pleomorfismo. No es una adaptación de crecimiento ordenado.", x: "P1 Coba, pregunta 5. Recordar: la displasia es precursora de neoplasia." },
      { id: "co-8", t: "Coba · Adaptación", q: "V/F: la atrofia aumenta el volumen celular por aumento de síntesis proteica. Justifique.", a: "FALSO. La atrofia reduce volumen y función celular por disminución de componentes estructurales; la hipertrofia es la que aumenta el tamaño celular por mayor demanda funcional.", x: "P1 Coba, V/F." },
      { id: "co-9", t: "Coba · Muerte celular", q: "V/F: la necrosis es una muerte celular programada, controlada por la propia célula. Justifique.", a: "FALSO. Esa es la definición de apoptosis. La necrosis es descontrolada, asociada a lesión e inflamación.", x: "P1 Coba, V/F. Descriptor clave para el examen." },
      { id: "co-10", t: "Coba · Muerte celular", q: "¿Qué descripción caracteriza mejor a la apoptosis frente a la necrosis?", a: "Muerte celular programada sin inducir inflamación (apoptosis). Necrosis: desintegración celular con respuesta inflamatoria.", x: "P1 Coba, pregunta 8 y 9." },
      { id: "co-11", t: "Coba · Granulomas", q: "V/F: la tuberculosis se asocia a granulomas con células gigantes multinucleadas. Justifique.", a: "VERDADERO. Los granulomas tuberculosos tienen células gigantes tipo Langhans.", x: "P1 Coba, V/F." },
      { id: "co-12", t: "Coba · Metaplasia", q: "V/F: la metaplasia ocurre cuando un tipo celular diferenciado es reemplazado por otro más resistente al ambiente. Ejemplo clásico.", a: "VERDADERO. Ejemplo: epitelio respiratorio por escamoso en el fumador.", x: "P1 Coba, V/F." },
      { id: "co-13", t: "Coba · Recuperatoria", q: "Vías aéreas dilatadas hasta 4 veces su tamaño con cistas llenas de secreción mucopurulenta. ¿Diagnóstico?", a: "Bronquiectasia: dilatación anormal e irreversible de bronquios, frecuentemente con infección y pus.", x: "Prova Comentada, pregunta 1. El enfisema no tiene secreción purulenta." },
      { id: "co-14", t: "Coba · Recuperatoria", q: "¿Qué lesión crónica de la fiebre reumática es la más característica?", a: "Estenosis mitral, por fibrosis y calcificación valvar. Los cuerpos de Aschoff son de fase aguda.", x: "Prova Comentada, pregunta 4 y 18." },
      { id: "co-15", t: "Coba · Recuperatoria", q: "Microorganismo que causa la fiebre reumática. ¿Qué lesión cardíaca aguda es patognomónica?", a: "Streptococcus pyogenes grupo A beta-hemolítico (reacción autoinmune tras faringitis). Lesión: miocarditis con cuerpos de Aschoff, patognomónicos.", x: "Prova Comentada, preguntas 11 a 13." },
      { id: "co-16", t: "Coba · Recuperatoria", q: "Infarto agudo de miocardio: causa más común y arteria más afectada.", a: "Ruptura de placa aterosclerótica con trombosis aguda. La arteria descendente anterior es la más afectada.", x: "Prova Comentada, preguntas 19 y 20." },
      { id: "co-17", t: "Coba · Recuperatoria", q: "Muerte por IAM en la primera hora: ¿mecanismo más probable?", a: "Arritmia ventricular (fibrilación), más que la necrosis extensa.", x: "Prova Comentada, pregunta 3." },
      { id: "co-18", t: "Coba · Recuperatoria", q: "Endocarditis infecciosa: lesión típica y lesión diferencial con el trombo estéril.", a: "Vegetaciones valvulares con bacterias y fibrina. El trombo estéril corresponde a la endocarditis trombótica no bacteriana.", x: "Prova Comentada, pregunta 10." }
    ]
  },
  "anatopato/cielo": {
    nome: "Dra. Cielo Brizueña", fonte: "Slides de Anatomía Patológica I, Clase 1 (Introducción) y Clase 2 (Adaptación celular), secciones C y E", area: "teoria",
    cartoes: [
      { id: "ci-1", t: "Cielo · Clase 1", q: "Cite las seis ramas de la patología y qué estudia cada una. ¿En cuál se ubica la anatomía patológica?", a: "Etiología (causas), patogenia (mecanismos), fisiopatología (alteraciones funcionales), anatomía patológica (alteraciones morfológicas), semiología (signos y síntomas) y clínica (manejo integral). La AP es la cuarta.", x: "Tópico 2. La AP es el puente entre clínica y diagnóstico definitivo." },
      { id: "ci-2", t: "Cielo · Clase 1", q: "Diferencie anatomía patológica general de especial.", a: "General: principios y mecanismos generales (inflamación, neoplasias). Especial: aplicada a un órgano o aparato (patología cardíaca, pulmonar).", x: "Tópico 3." },
      { id: "ci-3", t: "Cielo · Clase 1", q: "Nódulo mamario extirpado completo con un margen de tejido sano, enviado al laboratorio. ¿Qué biopsia fue y qué es la pieza?", a: "Biopsia excisional. La pieza es operatoria: se mide, se pesa, se describe macroscópicamente y luego se toman cortes para microscopía.", x: "Caso de cierre de la Clase 1." },
      { id: "ci-4", t: "Cielo · Clase 1", q: "Biopsia extemporánea: ¿qué es y cuándo se usa?", a: "Biopsia durante el acto quirúrgico, por congelación, para diagnóstico inmediato y decidir la conducta quirúrgica.", x: "Tópico 6." },
      { id: "ci-5", t: "Cielo · Clase 1", q: "Autopsia clínica y médico-legal: ¿cuál es el objetivo en cada una?", a: "Determinar la causa de muerte, confrontando los hallazgos morfológicos con los clínicos. Se examinan todos los órganos y se toman muestras.", x: "Tópico 6, muestras tisulares." },
      { id: "ci-6", t: "Cielo · Clase 1", q: "¿Por qué la citología es útil en nódulos de mama y tiroides?", a: "Es un método mínimamente invasivo (punción, improntas, raspado, cepillado) para evaluar células sin necesidad de biopsia tisular extensa.", x: "Tópico 6, muestras celulares." },
      { id: "ci-7", t: "Cielo · Clase 1", q: "Hematoxilina y eosina: qué tiñe cada una.", a: "Hematoxilina (básica): núcleos en azul. Eosina (ácida): citoplasma y estructuras eosinófilas en rosado.", x: "Tópico 7." },
      { id: "ci-8", t: "Cielo · Clase 1", q: "Masson frente a Mallory: ¿cuál usar en la rutina y cuál en la investigación?", a: "Masson: rutina (fibrosis en hígado, pulmón, riñón); colágeno azul. Mallory: estudio fino de colágeno, para investigación.", x: "Tópico 7, tabla comparativa." },
      { id: "ci-9", t: "Cielo · Clase 1", q: "Tinciones: PAS y azul de metileno. ¿Para qué sirve cada una?", a: "PAS: hidratos de carbono y mucopolisacáridos (glucógeno), en púrpura o rosado. Azul de metileno: tiñe todo de azul, útil en metaplasia intestinal y H. pylori.", x: "Tópico 7." },
      { id: "ci-10", t: "Cielo · Clase 2", q: "Diferencie hipertrofia de hiperplasia en cuanto a qué cambia y en qué tipo celular ocurren.", a: "Hipertrofia: aumenta el tamaño celular, sin nuevas células, en células permanentes (miocardio, músculo esquelético). Hiperplasia: aumenta el número de células, en tejidos con capacidad de división (epidermis, endometrio, hígado).", x: "Clase 2, comparación final." },
      { id: "ci-11", t: "Cielo · Clase 2", q: "El útero en el embarazo: ¿hipertrofia, hiperplasia o ambas? Justifique.", a: "Ambas, combinadas. Aumenta el tamaño de las fibras musculares (hipertrofia) y el número de células (hiperplasia), y ambos mecanismos pueden coexistir.", x: "Pregunta de razonamiento de la Clase 2." },
      { id: "ci-12", t: "Cielo · Clase 2", q: "Hipertrofia fisiológica frente a patológica: ejemplo de cada una y evolución de la patológica.", a: "Fisiológica: ejercicio muscular, embarazo. Patológica: HTA o estenosis valvular → hipertrofia ventricular inicialmente compensadora, luego insuficiencia cardíaca, arritmias y muerte súbita.", x: "Clase 2, tabla hipertrofia fisiológica vs patológica." },
      { id: "ci-13", t: "Cielo · Clase 2", q: "Hiperplasia endometrial por exceso de estrógenos: riesgo y relación con cáncer.", a: "Sangrado uterino anormal. La hiperplasia no es cáncer, pero aumenta el riesgo de mutaciones y puede evolucionar a adenocarcinoma de endometrio.", x: "Clase 2, hiperplasia patológica." },
      { id: "ci-14", t: "Cielo · Clase 2", q: "Mecanismo molecular de la atrofia: ¿qué vías y qué pigmento se acumulan?", a: "Disminución de la síntesis proteica y aumento de su degradación por vía ubiquitina-proteosoma. Autofagia (vacuolas autofágicas). Lipofuscina como pigmento pardo de la autofagia incompleta.", x: "Clase 2, atrofia." },
      { id: "ci-15", t: "Cielo · Clase 2", q: "Atrofia: diferencie fisiológica y patológica y dé dos causas patológicas.", a: "Fisiológica: desarrollo (conducto tirogloso), posparto, menopausia, involución del timo. Patológica: desuso, isquemia, desnutrición, denervación, pérdida hormonal, compresión.", x: "Clase 2, causas de atrofia." },
      { id: "ci-16", t: "Cielo · Clase 2", q: "Metaplasia escamosa en el fumador: qué pierde la vía aérea y qué lleva al carcinoma.", a: "Pierde la función mucociliar (el epitelio escamoso no la tiene). Si el estímulo persiste: metaplasia → displasia → carcinoma in situ → carcinoma invasor.", x: "Clase 2, metaplasia más frecuente." },
      { id: "ci-17", t: "Cielo · Clase 2", q: "Atrofia frente a metaplasia: qué cambia en cada una.", a: "Atrofia: cambia el tamaño y la actividad de la célula, el tipo celular se mantiene. Metaplasia: cambia el tipo celular por otro más resistente.", x: "Clase 2, tabla comparativa." },
      { id: "ci-18", t: "Cielo · Clase 2", q: "Mujer de 45 años con sangrado uterino y endometrio con proliferación glandular exagerada sin atipia. ¿Por qué la ausencia de atipia es clínicamente relevante?", a: "Indica una hiperplasia aún sin atipia, con mayor potencial de reversibilidad al corregir el estímulo estrogénico. Si el estímulo persiste, puede progresar a neoplasia.", x: "Caso integrador de la Clase 2, pregunta 3." },
      { id: "ci-19", t: "Cielo · Clase 2", q: "¿Cuál es el límite entre adaptación, lesión reversible y muerte celular?", a: "La adaptación tiene un límite biológico. Si el estímulo es muy intenso, prolongado o supera la capacidad de respuesta, la célula pasa a lesión reversible, luego irreversible y muere.", x: "Clase 2, síntesis." }
    ]
  },
  "semiologia/geral": {
    nome: "Semiología Médica I (simulados y flashcards de la cátedra)", fonte: "Simulado Final Semiologia I (Dra. Natalia), Flashcard Semi Teórica P2 y Cuestionario de Semiología I", area: "teoria",
    cartoes: [
      { id: "se-1", t: "Semiología · Conceptos", q: "Defina semiología y semiotecnia.", a: "Semiología: ciencia que identifica las manifestaciones de enfermedades (signos, síntomas y síndromes). Semiotecnia: técnica para buscar esos signos.", x: "Simulado, preguntas 1 y 2." },
      { id: "se-2", t: "Semiología · Conceptos", q: "Sintoma, sinal y síndrome: dé un ejemplo de signo que no sea síntoma.", a: "Síntoma: manifestación subjetiva del paciente. Signo: hallazgo objetivo del examinador (ej.: petequias). Síndrome: conjunto de signos y síntomas relacionados.", x: "Simulado, preguntas 3 a 5." },
      { id: "se-3", t: "Semiología · Comunicación", q: "¿Cuándo la comunicación médica puede causar iatrogenia?", a: "Cuando el médico omite explicar los términos técnicos o los detalles importantes. Lo recomendable: lenguaje claro y coherente con la comunicación no verbal.", x: "Simulado, preguntas 6 a 8 y 17." },
      { id: "se-4", t: "Semiología · Disnea", q: "Ortopnea, bendopnea y platipnea: diferencie.", a: "Ortopnea: disnea al acostarse, mejora al sentarse (típica de IC). Bendopnea: disnea al inclinarse hacia adelante. Platipnea: disnea de pie que mejora al acostarse.", x: "Simulado, preguntas 9 y 12. Ortopnea clásica en insuficiencia cardíaca." },
      { id: "se-5", t: "Semiología · Disnea", q: "Disnea paroxística: ¿cómo comienza y cómo se distingue de la de reposo?", a: "Aparece y cesa de forma abrupta. La disnea de reposo está presente incluso en reposo.", x: "Simulado, pregunta 16." },
      { id: "se-6", t: "Semiología · Dolor", q: "Un dolor que se describe como descarga eléctrica: ¿cómo se llama y qué otro tipo de dolor es el contrario?", a: "Dolor fulgurante. Ejemplo de dolor psicogénico: dolor abdominal esporádico sin causa orgánica.", x: "Simulado, preguntas 10 y 20." },
      { id: "se-7", t: "Semiología · Fiebre", q: "Fiebre continua, Pel-Epstein e hiperpirexia: defina cada una.", a: "Continua: oscila menos de 0,6 °C por día. Pel-Epstein: alterna días febriles y afebriles en ciclos. Hiperpirexia: fiebre mayor de 41,5 °C.", x: "Simulado, preguntas 11, 15 y 19." },
      { id: "se-8", t: "Semiología · Fiebre", q: "¿Qué diferencia la hipertermia de la fiebre?", a: "En la hipertermia hay falla de los mecanismos reguladores térmicos. En la fiebre, el punto de regulación está elevado por mediadores (infección).", x: "Simulado, pregunta 18." },
      { id: "se-9", t: "Semiología · Presión arterial", q: "Presión de pulso: fórmula, valor normal y qué significa un valor menor de 25 mmHg.", a: "PAS − PAD. Normal: 25 a 50 mmHg. Menor de 25 mmHg: presión de pulso baja.", x: "Simulado, pregunta 8 y 9." },
      { id: "se-10", t: "Semiología · Presión arterial", q: "¿De qué depende la presión diastólica? ¿Y la sistólica?", a: "Diastólica: resistencia vascular periférica (y elasticidad, volumen). Sistólica: gasto cardíaco y volumen sistólico.", x: "Simulado, preguntas 3 y 5." },
      { id: "se-11", t: "Semiología · Presión arterial", q: "Hipertensión de bata blanca y poço auscultatório: ¿qué error de medición puede causar el segundo?", a: "Bata blanca: elevación transitoria en consultorio por ansiedad. Poço auscultatório: desaparición transitoria de los ruidos de Korotkoff, que puede confundir la sistólica.", x: "Simulado, preguntas 7 y 10. El manguito debe estar a la altura del corazón." },
      { id: "se-12", t: "Semiología · Presión arterial", q: "Fase de Korotkoff que indica la presión sistólica y diagnóstico de hipertensión en consultorio.", a: "Primera fase (inicio de los latidos). Hipertensión: sistólica ≥140 o diastólica ≥90 mmHg.", x: "Simulado, pregunta 4. Cuestionario de Semiología I." },
      { id: "se-13", t: "Semiología · Signos vitales", q: "Rango normal de saturación, frecuencia cardíaca, respiratoria y temperatura bucal media.", a: "SatO2: 95–100% (hipoxemia < 90%). FC: 60–100 lpm. FR: 12–20 rpm (la mayoría de los textos). Temperatura bucal media: 36,8 °C.", x: "Simulado, preguntas 13, 14, 19 y 20 del bloque de signos vitales." },
      { id: "se-14", t: "Semiología · Abdomen", q: "Secuencia correcta del examen físico abdominal y por qué.", a: "Inspección, auscultación, percusión y palpación. La auscultación antes de palpar evita alterar los ruidos intestinales naturales.", x: "Simulado, preguntas 1 de abdomen y 10 de la flashcard P2." },
      { id: "se-15", t: "Semiología · Abdomen", q: "Murphy, McBurney, Blumberg y Giordano: ¿qué patología sugiere cada uno?", a: "Murphy: colecistitis. McBurney: punto de apendicitis (entre la EIAS derecha y el ombligo). Blumberg: irritación peritoneal. Giordano: pielonefritis o cólico renal.", x: "Simulado de abdomen, preguntas 2, 4, 7 y 9." },
      { id: "se-16", t: "Semiología · Abdomen", q: "Ruidos hidroaéreos: frecuencia normal, y qué significan >30/min y silencio de más de 5 min.", a: "Normal: 5 a 30 por minuto. >30/min: peristaltismo aumentado (obstrucción o diarrea). Silencio abdominal de más de 5 minutos: sugiere íleo.", x: "Flashcard P2, preguntas 11 a 13 y simulado pregunta 3." },
      { id: "se-17", t: "Semiología · Abdomen", q: "Abdomen 'en batracio' y 'escavado': ¿qué condición representa cada uno?", a: "Batracio: ascitis antigua (líquido en flancos). Escavado: caquexia o desnutrición.", x: "Flashcard P2, preguntas 6 y 7." },
      { id: "se-18", t: "Semiología · Abdomen", q: "Signo de defensa abdominal voluntaria frente a involuntaria: ¿cuál es patológica y qué sugiere?", a: "La involuntaria (contractura refleja) indica irritación peritoneal. La voluntaria la controla el paciente.", x: "Simulado, pregunta 11 de palpación abdominal." },
      { id: "se-19", t: "Semiología · Estado general", q: "Ortopnea, decúbito pasivo y opistótonos: qué representa cada uno.", a: "Ortopnea: dificultad al acostarse, típica de IC. Decúbito pasivo: paciente inmóvil, inconsciente o en coma. Opistótonos: cuerpo arqueado con concavidad posterior.", x: "Simulado de estado general, preguntas 8, 9 y 10." },
      { id: "se-20", t: "Semiología · Marcha", q: "Marcha de pato, de steppage y cerebelosa: qué se debe a cada una.", a: "Pato: luxación congénita bilateral de cadera. Steppage: lesión de los dorsiflexores del pie. Cerebelosa: ataxia cerebelar con paso vacilante en zigzag.", x: "Simulado de estado general, preguntas 13, 15 y 17." },
      { id: "se-21", t: "Semiología · Historia clínica", q: "¿Cuál es la parte más importante de la historia clínica y qué significa FUM?", a: "La anamnesis, que orienta el razonamiento clínico. FUM: fecha de la última menstruación.", x: "Simulado de historia clínica, preguntas 2 y 5." },
      { id: "se-22", t: "Semiología · Cabeza y cuello", q: "Facies ictérica, hipertiroidea y estridor: ¿qué hallazgo caracteriza a cada uno?", a: "Ictérica: color amarillo en piel y conjuntiva. Hipertiroidea: ojos abiertos con expresión de sorpresa. Estridor: sonido inspiratorio agudo por obstrucción de la vía aérea superior.", x: "Simulado de cabeza y cuello, preguntas 4, 5 y 10 de tórax." }
    ]
  },
  "anatopato/p1": {
    nome: "Láminas de la P1", curto: "P1", ordem: 1, fonte: "Láminas de la P1: descripciones de la profesora en las clases prácticas y PDF oficial «Laminas Anatopato I - Practica P1_P2_Final»", area: "pratica",
    cartoes: [
      {"id":"lam-hipertrofia","t":"Láminas P1 · Hipertrofia cardíaca","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-02.jpg","a":"Órgano: Corazón. Proceso: Adaptativo. Alteraciones: Cardiomiocitos hipertróficos; Anormalmente ramificados; Núcleos hipercromáticos y agrandados; Disposición irregular; Fibrosis cicatricial; Lipofucsina. Dx: Hipertrofia cardíaca.","x":"Lámina de la P1 (descripción de la profesora en la práctica).","b":[{"o":"Corazón","p":"Adaptación celular (Hipertrofia)","d":["Cardiomiocitos hipertróficos","Anormalmente ramificados","Núcleos hipercromáticos y agrandados","Disposición irregular","Fibrosis cicatricial","Lipofucsina"],"x":"Hipertrofia cardíaca"}],"g":"Hipertrofia cardíaca"},
      {"id":"lam-hpb","t":"Láminas P1 · Hiperplasia prostática benigna","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-24.jpg","a":"Órgano: Próstata. Proceso: Adaptativo / inflamatorio crónico. Alteraciones: Proliferación de glándulas benignas (aumento del número de células); Dilataciones glandulares; Invaginaciones papilares; Áreas quísticas con cuerpos amiláceos; Infiltrado inflamatorio crónico sobreagregado. Dx: Hiperplasia prostática benigna; prostatitis crónica.","x":"Lámina de la P1 (descripción de la profesora en la práctica).","b":[{"o":"Próstata","p":"Adaptación Celular (hiperplasia)","d":["Proliferación de glándulas benignas (aumento del número de células)","Dilataciones glandulares","Invaginaciones papilares","Áreas quísticas con cuerpos amiláceos","Infiltrado inflamatorio crónico sobreagregado"],"x":"Hiperplasia prostática benigna; prostatitis crónica"}],"g":"Hiperplasia prostática benigna"},
      {"id":"lam-barret","t":"Láminas P1 · Esófago de Barrett","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-05.jpg","a":"Órgano: Esófago. Proceso: Adaptación celular (metaplasia). Alteraciones: Fragmentos de epitelio escamoso esofágico; Reemplazado por epitelio cilíndrico simple; Con microvellosidades; Células caliciformes. Dx: Esófago de Barrett.","x":"Lámina de la P1 (descripción de la profesora en la práctica).","b":[{"o":"Esófago","p":"Metaplasia intestinal","d":["Fragmentos de epitelio escamoso esofágico","Reemplazado por epitelio cilíndrico simple","Con microvellosidades","Células caliciformes"],"x":"Esófago de Barrett"}],"g":"Esófago de Barrett"},
      {"id":"lam-atrofia","t":"Láminas P1 · Atrofia testicular","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-23.jpg","a":"Órgano: Testículo. Proceso: Adaptativo. Alteraciones: Desaparición del epitelio tubular; Túbulos pequeños y escleróticos; Áreas de fibrosis intersticial; Aumento de células de Leydig. Dx: Atrofia testicular.","x":"Lámina de la P1 (descripción de la profesora en la práctica).","b":[{"o":"Testículo","p":"Adaptación Celular (atrofia)","d":["Desaparición del epitelio tubular","Túbulos pequeños y escleróticos","Áreas de fibrosis intersticial","Aumento de células de Leydig"],"x":"Atrofia testicular"}],"g":"Atrofia testicular"},
      {"id":"lam-bocio","t":"Láminas P1 · Bocio coloide multinodular","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=13MqqzQHnLrHwrdkyKca-RN2bfs8lh0aV&sz=w1000","a":"Órgano: Glándula tiroides. Proceso: Adaptativo. Alteraciones: Folículos dilatados de tamaño variable; Epitelio aplanado en sectores; Hiperplásico en otros sectores; Áreas de hemorragia. Dx: Bocio coloide multinodular.","x":"Lámina de la P1 (descripción de la profesora en la práctica).","b":[{"o":"Tiroides","p":"Adaptación celular (hiperplasia)","d":["Folículos dilatados de tamaño variable","Epitelio aplanado en sectores","Hiperplásico en otros sectores","Áreas de hemorragia"],"x":"Bocio coloide multinodular"}],"g":"Bocio coloide multinodular"}
    ]
  },
  "anatopato/p2": {
    nome: "Láminas de la P2 (pizarrón «Temas P2 Práctica»)", curto: "P2", ordem: 2, fonte: "Carpeta LAMINARIO P2 del Drive de la turma (133 fotos rotuladas) y 6 fotos del alumno; temas del pizarrón «Temas P2 Práctica»; descripciones de la profesora", area: "pratica",
    cartoes: [
      {"id":"lam-iam_f01","t":"Láminas P2 · Infarto agudo de miocardio","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=13sJUu_efGDfbFNlah2AeIRqe1pPAlWV6&sz=w1000","a":"Órgano: Corazón. Proceso: Necrosis coagulativa isquémica. Alteraciones: Cardiomiocitos anucleados por cariólisis; Infiltrado de neutrófilos; Áreas de hemorragia. Dx: Infarto agudo de miocardio.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 27. https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Fotografía de una proyección: haces musculares eosinófilos longitudinales y zonas más celulares. Reflejo y obstrucción parcial. No permite confirmar cariolisis ni identificar neutrófilos con seguridad.","b":[{"o":"Corazón","p":"Necrosis coagulativa isquémica","d":["Cardiomiocitos anucleados por cariólisis","Infiltrado de neutrófilos","Áreas de hemorragia"],"x":"Infarto agudo de miocardio"}],"g":"1 · IAM","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p38.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p39.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p40.jpg"]},
      {"id":"lam-iam_f02","t":"Láminas P2 · Infarto agudo de miocardio","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=14I5RPbo5uY4HdeQRT1lDWR2v4tldkyKs&sz=w1000","a":"Órgano: Corazón. Proceso: Necrosis coagulativa isquémica. Alteraciones: Cardiomiocitos anucleados por cariólisis; Infiltrado de neutrófilos; Áreas de hemorragia. Dx: Infarto agudo de miocardio.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 27. https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Zona eosinófila con numerosos núcleos pequeños y células de aspecto polimorfonuclear. Sustenta inflamación aguda asociada a lesión tisular; la cariolisis debe evaluarse en fibras bien enfocadas.","b":[{"o":"Corazón","p":"Necrosis coagulativa isquémica","d":["Cardiomiocitos anucleados por cariólisis","Infiltrado de neutrófilos","Áreas de hemorragia"],"x":"Infarto agudo de miocardio"}],"g":"1 · IAM","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p38.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p39.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p40.jpg"]},
      {"id":"lam-iam_f03","t":"Láminas P2 · Infarto agudo de miocardio","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=16M6-48bj9xbL9cl8ly33u96oJESx_yo4&sz=w1000","a":"Órgano: Corazón. Proceso: Necrosis coagulativa isquémica. Alteraciones: Cardiomiocitos anucleados por cariólisis; Infiltrado de neutrófilos; Áreas de hemorragia. Dx: Infarto agudo de miocardio.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 27. https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Campo con estructuras eosinófilas, espacios intersticiales y abundantes células. No todos los sectores permiten distinguir músculo de material hemorrágico; correlacionar con los campos de mayor detalle.","b":[{"o":"Corazón","p":"Necrosis coagulativa isquémica","d":["Cardiomiocitos anucleados por cariólisis","Infiltrado de neutrófilos","Áreas de hemorragia"],"x":"Infarto agudo de miocardio"}],"g":"1 · IAM","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p38.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p39.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p40.jpg"]},
      {"id":"lam-iam_f04","t":"Láminas P2 · Infarto agudo de miocardio","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1QrXE-DgNg71LEWDJrU3XaItozew0w-0h&sz=w1000","a":"Órgano: Corazón. Proceso: Necrosis coagulativa isquémica. Alteraciones: Cardiomiocitos anucleados por cariólisis; Infiltrado de neutrófilos; Áreas de hemorragia. Dx: Infarto agudo de miocardio.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 27. https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Campo general con transición entre una zona eosinófila de menor celularidad y otra más basófila. Compatible con lesión y reacción periférica; el aumento no permite tipificar las células inflamatorias.","b":[{"o":"Corazón","p":"Necrosis coagulativa isquémica","d":["Cardiomiocitos anucleados por cariólisis","Infiltrado de neutrófilos","Áreas de hemorragia"],"x":"Infarto agudo de miocardio"}],"g":"1 · IAM","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p38.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p39.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p40.jpg"]},
      {"id":"lam-iam_f05","t":"Láminas P2 · Infarto agudo de miocardio","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1XvREENEKrHUCyo8IULQo5VoGFAelP6yJ&sz=w1000","a":"Órgano: Corazón. Proceso: Necrosis coagulativa isquémica. Alteraciones: Cardiomiocitos anucleados por cariólisis; Infiltrado de neutrófilos; Áreas de hemorragia. Dx: Infarto agudo de miocardio.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 27. https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Campo general con haces eosinófilos, espacios claros e infiltrado aparente. La resolución limita el reconocimiento individual de cardiomiocitos y neutrófilos.","b":[{"o":"Corazón","p":"Necrosis coagulativa isquémica","d":["Cardiomiocitos anucleados por cariólisis","Infiltrado de neutrófilos","Áreas de hemorragia"],"x":"Infarto agudo de miocardio"}],"g":"1 · IAM","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p38.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p39.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p40.jpg"]},
      {"id":"lam-iam_f06","t":"Láminas P2 · Infarto agudo de miocardio","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1Y8FT-iEtjJoMauy2UJ3dK26KRcWXaUMe&sz=w1000","a":"Órgano: Corazón. Proceso: Necrosis coagulativa isquémica. Alteraciones: Cardiomiocitos anucleados por cariólisis; Infiltrado de neutrófilos; Áreas de hemorragia. Dx: Infarto agudo de miocardio.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 27. https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Campo general con distribución heterogénea de eosinofilia y celularidad. Compatible en conjunto con el material docente; requiere mayor aumento para documentar necrosis coagulativa.","b":[{"o":"Corazón","p":"Necrosis coagulativa isquémica","d":["Cardiomiocitos anucleados por cariólisis","Infiltrado de neutrófilos","Áreas de hemorragia"],"x":"Infarto agudo de miocardio"}],"g":"1 · IAM","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p38.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p39.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p40.jpg"]},
      {"id":"lam-iam_f07","t":"Láminas P2 · Infarto agudo de miocardio","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1ZOu8Ii0RXUWF-NFC_-jYyFVPJELMl_5m&sz=w1000","a":"Órgano: Corazón. Proceso: Necrosis coagulativa isquémica. Alteraciones: Cardiomiocitos anucleados por cariólisis; Infiltrado de neutrófilos; Áreas de hemorragia. Dx: Infarto agudo de miocardio.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 27. https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Abundantes eritrocitos entre haces eosinófilos y células inflamatorias dispersas. La hemorragia se aprecia; no demuestra por sí sola infarto, edad de lesión ni necrosis transmural.","b":[{"o":"Corazón","p":"Necrosis coagulativa isquémica","d":["Cardiomiocitos anucleados por cariólisis","Infiltrado de neutrófilos","Áreas de hemorragia"],"x":"Infarto agudo de miocardio"}],"g":"1 · IAM","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p38.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p39.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p40.jpg"]},
      {"id":"lam-iam_f08","t":"Láminas P2 · Infarto agudo de miocardio","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1ungSnk028EupDaP15nVaxXCMjucWf8g0&sz=w1000","a":"Órgano: Corazón. Proceso: Necrosis coagulativa isquémica. Alteraciones: Cardiomiocitos anucleados por cariólisis; Infiltrado de neutrófilos; Áreas de hemorragia. Dx: Infarto agudo de miocardio.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 27. https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Vista general de la misma distribución: sector más homogéneo eosinófilo y zona celular periférica. No afirmar edad del infarto ni ausencia nuclear a este aumento.","b":[{"o":"Corazón","p":"Necrosis coagulativa isquémica","d":["Cardiomiocitos anucleados por cariólisis","Infiltrado de neutrófilos","Áreas de hemorragia"],"x":"Infarto agudo de miocardio"}],"g":"1 · IAM","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p38.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p39.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p40.jpg"]},
      {"id":"lam-t1","t":"Láminas P2 · Infarto agudo de miocardio","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-01.jpg","a":"Órgano: Corazón. Proceso: Necrosis coagulativa isquémica. Alteraciones: Cardiomiocitos anucleados por cariólisis; Infiltrado de neutrófilos; Áreas de hemorragia. Dx: Infarto agudo de miocardio.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 27. https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Lámina del laminario (misma entidad que el tema 1 del pizarrón «Temas P2 Práctica»). Respuesta del laminario de referencia; la validación visual individual de esta imagen sigue pendiente.","b":[{"o":"Corazón","p":"Necrosis coagulativa isquémica","d":["Cardiomiocitos anucleados por cariólisis","Infiltrado de neutrófilos","Áreas de hemorragia"],"x":"Infarto agudo de miocardio"}],"g":"1 · IAM","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p38.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p39.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p40.jpg"]},
      {"id":"lam-tbc_f01","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=12y9IJ5fJ0LadJB6AyLU2vZKXvEcW4_RK&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Foto de la proyección microscópica. Se aprecia arquitectura general, pero la perspectiva, el reflejo y la distancia impiden validar el detalle celular del gabarito. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f02","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=15TNX1GMxWx54pogVi_rKtk-ofH_qGIau&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Fotografía de proyección con una estructura redondeada ampliada, reflejo y obstrucción. No permite confirmar una célula gigante ni un granuloma por sí sola. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f03","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=16RXB5Um2hIiBA1aF1BmFZNmuOeG-Wyk0&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Campo con múltiples estructuras redondeadas y estroma celular. La tinción azulada y el enfoque no permiten distinguir con seguridad folículos, granulomas o células gigantes. No se demuestra necrosis caseosa en este campo. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f04","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1M0-Ac9r3La3hAedb7iP7k3Ig4d2loxKD&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Vista panorámica con estructuras redondeadas y sectores homogéneos. Bajo aumento: no confirma células epitelioides, Langhans ni necrosis caseosa. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f05","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1VLF0wfGiIsph97GC1--z7QW2qQThBGbL&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Vista panorámica con grandes hendiduras blancas y tejido celular. Las hendiduras no son prueba de necrosis. La identificación de granulomas permanece pendiente. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f06","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1YSgRLxPN7on7MzPTLND9fNuqQRa7X3eV&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Campo atravesado por una separación blanca, con estructuras redondeadas a ambos lados. El artefacto limita la interpretación; no clasificar la zona blanca como caseificación. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f07","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1evIUbsdJ0Xm6EcbnD0cojnmUoxMJonuh&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Campo general con estructuras redondeadas, estroma y espacios claros. No es suficiente para afirmar la composición celular del granuloma ni caseificación. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f08","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1gkmPjgZ13xO-g3UvIc8ZmqLAOAmVAFbj&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Campo con estructuras redondeadas y estroma intensamente basófilo. No se individualizan con seguridad células gigantes de Langhans o centros caseosos. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f09","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1mdiLTa4vOFPUOaVFVJola4m6_xH_01fk&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Foto de proyección muy similar a A17. Posible repetición del mismo campo, no demostración de una lesión adicional; pendiente comparar originales antes de deduplicar. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f10","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1qZ4jfBDgD7Dfm5Zc3AMOof--To2AnUuP&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Revisión visual: Fotografía de proyección con una gran separación blanca del tejido. No interpretar esa separación como necrosis caseosa: puede corresponder a artefacto de corte o desgarro. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f11","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=133pmaWeWhhU3rI4_8vjzEX_41YnHUMpp&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f12","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1BH8qisdKS0i0PpQfjXBlXsrudVjaUZMk&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f13","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1BLrBxWr78rkQR1kjirZ2Y9hiBmMRMlfd&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f14","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1BofPyX0Xrbe-M2r_lIlsua0CG49EToQw&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f15","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1EwIqMUV3d1bEIscogJHlxdNMAuV7WY0Y&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Revisión visual: Campo con estructuras redondeadas, estroma celular y una hendidura amplia. Mayor detalle que las fotos de proyección, pero sin demostración inequívoca de los componentes del gabarito en este recorte. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f16","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1Kn5gT_H_-X1CAMaxb5xbw6YzaA2uRWIP&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f17","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1O4vo23fgpfdxzuAikr7bAAsXFSRL6mff&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Revisión visual: Archivo con estructuras vasculares/tubulares y algunas estructuras redondeadas que recuerdan glomérulos, junto a una banda periférica eosinófila. Discordancia de asignación posible: comprobar órgano y origen con la profesora. No validar como tuberculosis ovárica ni sustituir por otro diagnóstico sin confirmación. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f18","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1OxP9KuOMAgnIEcRXsi4m_SrWJ6J1TNCE&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f19","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1bHQyYrYxYUcvQMSkn-45S2xgA-olvxRf&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-tbc_f20","t":"Láminas P2 · Tuberculosis (ovario)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1d-l43wNTfl00cGu8k__sEPlXkbuKjno_&sz=w1000","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Fuente docente: Clase 2 · Lesión celular, diapositiva 30 (ovario). https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo. Órgano del gabarito actual: ovario (profesora). El PDF auxiliar muestra tuberculosis pulmonar y no identifica esta foto.","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}],"g":"2 · TBC","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p21.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p24.jpg"]},
      {"id":"lam-aterosclerosis_f01","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=12NIpNEu6NbOdTORz98fonRqoFpY_dT2n&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f02","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=19PGyfPa3_3Jwq1gL0VHV4vDkrMzb6Gf2&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f03","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1H5q1P35H5eFBcY04Rifa_6xeBnnyjc64&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f04","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1VcajfSJl5EaFrR33-Jjfr-DHvD4Jo8ui&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f05","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1VgNcQ1Y2HfIsXvkbMRch0kUFPZRvm4m0&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f06","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1ZFHPLdY3zS0y2ap5SDGooC2QyiPtD0CE&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f07","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1fj9u1oRqndijgdqQNzcdJHT4cn3nln6i&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f08","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1k9T7dKgjmi-JtXLcferXXQ9SuFeeCR-3&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f09","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1kBZRUBV_gguu6wtQeisuG7i_Cvi1-Tp9&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f10","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1-u0IlsAFSUFslKmSXd86W1nCIFjJ83bx&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f11","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1IU4xor21xB4XGXP_y76nNdrNX2hdgHmI&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f12","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1K0xjDjBVT9yUPRAHJZQzHLSlCRH8E_o_&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f13","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1_qcvJ3NJ0a_Y40xHsq0k8iHXebN4Y98J&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f14","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1erjrnCylABmPkOnBSsu5E-DMRRMakNyK&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f15","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1h6q3g7EpOqkdPgKefRLv0nwPZSSCP7Fe&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f16","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1oqALL1cCDq1BI-IP7Ps4ia9lciikBmZI&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f17","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1w_Sr_xSffRisFuVktu9R6q2hvDjmQkyA&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-aterosclerosis_f18","t":"Láminas P2 · Aterosclerosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1zDIqkow4her7pHKneUppvhM3PpUV_QPc&sz=w1000","a":"Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Fuente docente: Clase 3 · Acúmulos intracelulares, diapositivas 7 y 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis"}],"g":"3 · Aterosclerosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p42.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p43.jpg"]},
      {"id":"lam-colesterolosis_f01","t":"Láminas P2 · Colesterolosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1PVBqplZe0UIhCl6tDvbc5ssM73LG6pq6&sz=w1000","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis.","x":"Fuente docente: Clase 3, diapositiva 16; Clase 4, diapositiva 14: colecistitis crónica con colesterolosis (linfocitos, hipertrofia muscular, senos de Rokitansky-Aschoff y macrófagos espumosos en lámina propia). Son procesos distintos que pueden coexistir; no diagnosticar colecistitis solo por macrófagos espumosos. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis"}],"g":"4 · Vesícula biliar","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p08.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p09.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p11.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p12.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p13.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p14.jpg"]},
      {"id":"lam-colesterolosis_f02","t":"Láminas P2 · Colesterolosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1Xw2yEbbsj6NfDFKzOwbFGrFXMyGDxORo&sz=w1000","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis.","x":"Fuente docente: Clase 3, diapositiva 16; Clase 4, diapositiva 14: colecistitis crónica con colesterolosis (linfocitos, hipertrofia muscular, senos de Rokitansky-Aschoff y macrófagos espumosos en lámina propia). Son procesos distintos que pueden coexistir; no diagnosticar colecistitis solo por macrófagos espumosos. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis"}],"g":"4 · Vesícula biliar","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p08.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p09.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p11.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p12.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p13.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p14.jpg"]},
      {"id":"lam-colesterolosis_f03","t":"Láminas P2 · Colesterolosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1mItNKgsUqm9J0felHW6XHnvJyAkO9UmZ&sz=w1000","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis.","x":"Fuente docente: Clase 3, diapositiva 16; Clase 4, diapositiva 14: colecistitis crónica con colesterolosis (linfocitos, hipertrofia muscular, senos de Rokitansky-Aschoff y macrófagos espumosos en lámina propia). Son procesos distintos que pueden coexistir; no diagnosticar colecistitis solo por macrófagos espumosos. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis"}],"g":"4 · Vesícula biliar","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p08.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p09.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p11.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p12.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p13.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p14.jpg"]},
      {"id":"lam-colesterolosis_f04","t":"Láminas P2 · Colesterolosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1HLn5hrnWtxPhL3cQTJzjmpa0sB9orqHy&sz=w1000","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis.","x":"Fuente docente: Clase 3, diapositiva 16; Clase 4, diapositiva 14: colecistitis crónica con colesterolosis (linfocitos, hipertrofia muscular, senos de Rokitansky-Aschoff y macrófagos espumosos en lámina propia). Son procesos distintos que pueden coexistir; no diagnosticar colecistitis solo por macrófagos espumosos. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis"}],"g":"4 · Vesícula biliar","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p08.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p09.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p11.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p12.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p13.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p14.jpg"]},
      {"id":"lam-colesterolosis_f05","t":"Láminas P2 · Colesterolosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1J8numuo87wxxlZg73Bxq1nYEk-f0cmL1&sz=w1000","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis.","x":"Fuente docente: Clase 3, diapositiva 16; Clase 4, diapositiva 14: colecistitis crónica con colesterolosis (linfocitos, hipertrofia muscular, senos de Rokitansky-Aschoff y macrófagos espumosos en lámina propia). Son procesos distintos que pueden coexistir; no diagnosticar colecistitis solo por macrófagos espumosos. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis"}],"g":"4 · Vesícula biliar","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p08.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p09.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p11.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p12.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p13.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p14.jpg"]},
      {"id":"lam-colesterolosis_f06","t":"Láminas P2 · Colesterolosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1K5IS7Kqh6T8WYQNdfcHMMz48B7a8ZxnM&sz=w1000","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis.","x":"Fuente docente: Clase 3, diapositiva 16; Clase 4, diapositiva 14: colecistitis crónica con colesterolosis (linfocitos, hipertrofia muscular, senos de Rokitansky-Aschoff y macrófagos espumosos en lámina propia). Son procesos distintos que pueden coexistir; no diagnosticar colecistitis solo por macrófagos espumosos. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis"}],"g":"4 · Vesícula biliar","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p08.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p09.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p11.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p12.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p13.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p14.jpg"]},
      {"id":"lam-colesterolosis_f07","t":"Láminas P2 · Colesterolosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1b5BJ6fXE6YkY-OHOYdji4qL9Lc_j9bmf&sz=w1000","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis.","x":"Fuente docente: Clase 3, diapositiva 16; Clase 4, diapositiva 14: colecistitis crónica con colesterolosis (linfocitos, hipertrofia muscular, senos de Rokitansky-Aschoff y macrófagos espumosos en lámina propia). Son procesos distintos que pueden coexistir; no diagnosticar colecistitis solo por macrófagos espumosos. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis"}],"g":"4 · Vesícula biliar","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p08.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p09.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p11.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p12.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p13.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p14.jpg"]},
      {"id":"lam-colesterolosis_f08","t":"Láminas P2 · Colesterolosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1jxOWXfBRv80V0rYwwLn0iYQ5dFd80__c&sz=w1000","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis.","x":"Fuente docente: Clase 3, diapositiva 16; Clase 4, diapositiva 14: colecistitis crónica con colesterolosis (linfocitos, hipertrofia muscular, senos de Rokitansky-Aschoff y macrófagos espumosos en lámina propia). Son procesos distintos que pueden coexistir; no diagnosticar colecistitis solo por macrófagos espumosos. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis"}],"g":"4 · Vesícula biliar","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p08.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p09.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p11.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p12.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p13.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p14.jpg"]},
      {"id":"lam-colesterolosis_f09","t":"Láminas P2 · Colesterolosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1kXjYaRA3dZVMZo5NhMc6u4oTcoAdlOv3&sz=w1000","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis.","x":"Fuente docente: Clase 3, diapositiva 16; Clase 4, diapositiva 14: colecistitis crónica con colesterolosis (linfocitos, hipertrofia muscular, senos de Rokitansky-Aschoff y macrófagos espumosos en lámina propia). Son procesos distintos que pueden coexistir; no diagnosticar colecistitis solo por macrófagos espumosos. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis"}],"g":"4 · Vesícula biliar","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p08.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p09.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p11.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p12.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p13.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p14.jpg"]},
      {"id":"lam-colesterolosis_f10","t":"Láminas P2 · Colesterolosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1lqnLyCX-G55XZN01zXQP9x8TzRfC5Mxb&sz=w1000","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis.","x":"Fuente docente: Clase 3, diapositiva 16; Clase 4, diapositiva 14: colecistitis crónica con colesterolosis (linfocitos, hipertrofia muscular, senos de Rokitansky-Aschoff y macrófagos espumosos en lámina propia). Son procesos distintos que pueden coexistir; no diagnosticar colecistitis solo por macrófagos espumosos. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis"}],"g":"4 · Vesícula biliar","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p08.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p09.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p11.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p12.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p13.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p14.jpg"]},
      {"id":"lam-colesterolosis_f11","t":"Láminas P2 · Colesterolosis","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1uKoJeYztOj3L4yp8K7vrsb5byI1t2zsL&sz=w1000","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis.","x":"Fuente docente: Clase 3, diapositiva 16; Clase 4, diapositiva 14: colecistitis crónica con colesterolosis (linfocitos, hipertrofia muscular, senos de Rokitansky-Aschoff y macrófagos espumosos en lámina propia). Son procesos distintos que pueden coexistir; no diagnosticar colecistitis solo por macrófagos espumosos. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis"}],"g":"4 · Vesícula biliar","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p08.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p09.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p11.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p12.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p13.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p14.jpg"]},
      {"id":"lam-esteatosis_f01","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1--PR0AUrE4D-eYjcLbkZlK0ugOaEhvUD&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f02","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=13CRPod78gtvOe7WBX99HBK3u43yeJpmx&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f03","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=18RzZXelGobSC2k8KUyXzih9geTebnSw_&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f04","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1BJzemsmdbwp-hvUu9gxiYAm9spvs8Be-&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f05","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1DAOgwuB_hofntY2Dkxf4zYrHe4lct5aF&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f06","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1ExGcAo2inFYGtan99_RSoCR3TUWmKI23&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f07","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1NWWwocDjWIDivVJTeIeMoilMg1PFbKpZ&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f08","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=11sul5prd7aQext3WO6cO8mGKSo_saEsM&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f09","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1A2tKMdNFXf0S27qKi64m5HTHkOSOoNSp&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f10","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1He3EmD-4XNHfe_g7KN7Eyp5-lHJw8tcb&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f11","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1K4LqG_eAzY4v5OyvTh3b-2bRVMw3lFXv&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f12","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1TTWnTG0jjPeRfp7xyJxjsUAolaU7fArF&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f13","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1pxLnN5jRWvKxv3x-sssKffEjKXCbkU3v&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f14","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1uOmVx6D7tirkiqJ5-bbI2pF1yjJyvNBK&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f15","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1vYD3WDOzw7gHO8JDEnzybs6TU31nV6gs&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f16","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=11XihIRp7vFJIDficx92UG0OSM4vRi2aI&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f17","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1bR2_9vTZT9Ao_YPn4WpKsU9qaFEp0BVj&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f18","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1ea7ZguvqHeChpM_yLfsHgYOENyamnG14&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f19","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1SFG2UVnneKTe5hsrmEXKa0xxctqj6rxv&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f20","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1YpTJ_Mi7TeIHV8cChH8ZrUu-LQ0QAcMX&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-esteatosis_f21","t":"Láminas P2 · Esteatosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1hZ6GuXlAc7QkLLWyh8leLJZhytdkUdBJ&sz=w1000","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Fuente docente: Clase 3, diapositiva 17: esteatosis. Clase 4, diapositiva 19: cirrosis con esteatosis asociada (nódulos regenerativos, tabiques, vacuolas lipídicas e infiltrado crónico). La barra del diagnóstico docente no hace sinónimos a las dos lesiones. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Esteatosis y cirrosis no son sinónimos. La esteatosis muestra vacuolas lipídicas en hepatocitos; la cirrosis requiere fibrosis con nódulos regenerativos. Esta carpeta mezcla ambos temas: la asignación individual de esta foto está pendiente. El gabarito del grupo no certifica la imagen. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}],"g":"5 · Esteatosis hepática","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]},
      {"id":"lam-melanoma_f01","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1A742IpxVCRpRTUjX7p-Dxjaz92-Eo9TJ&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f02","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1C5Xh3ebXxSy_wm4epW0S0C41EzSAuSG8&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f03","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1G4RHlyhxsOQt_dEPZFrcQ9Lp3liAcrfV&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f04","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1GcCk92KK_mBeuSGnea1Kju-neEgNOiQ2&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f05","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1K9mv73DYescqP9UcaKsAcgzwfuL4RVOr&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f06","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1KL305S2qr5UHyNzwfVWkRkplcfwKlBls&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f07","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1MxpIWSkig8W738RRuvGo-LD0zmlQj8Vz&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f08","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1PU03s-Ea-ty9b85elNzRIu2w_J_VqPEe&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f09","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1UGwkjRsUAkVOJpEt8SZQILgy6_j3DOQJ&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f10","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1gTUydoh0TGBedU39fWQRhhteg92IF6Bb&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f11","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1tqtoiIyOt7FHE8HNYY9u-nc5O0vlYf-p&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f12","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=18xBMY7oDTyC5WtEFtvxwsa2pst_H4kMT&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f13","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1BFocHa5_FPaBFljO4lWOujp3zgjtX8Iw&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f14","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1OLMcIY7wQBk8Crs9KUwGH6SzpshWOiWD&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-melanoma_f15","t":"Láminas P2 · Melanoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1Tgq13miDf2rUbbh2cpiUwnzhlIy0cVtO&sz=w1000","a":"Órgano: Piel. Proceso: Acúmulos intracelulares. Alteraciones: Epidermis con acantosis; Papilomatosis; Células atípicas en la dermis superficial y profunda; Pigmento de melanina. Dx: Melanoma.","x":"Fuente docente: Clase 3, diapositivas 18–19: el cuadro usa acúmulos intracelulares por la melanina; la diapositiva siguiente define melanoma como tumor maligno del melanocito. Se conservan ambos contextos. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». El melanoma es una neoplasia maligna; la melanina no cambia esa clasificación. Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Piel","p":"Acúmulos intracelulares","d":["Epidermis con acantosis","Papilomatosis","Células atípicas en la dermis superficial y profunda","Pigmento de melanina"],"x":"Melanoma"}],"g":"6 · Melanoma"},
      {"id":"lam-apendicitis_f01","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=13P9Z5QUlzA7jFNvtH2arygnt2_TpLuC8&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Clase 4, parte 1, diapositiva del diagnóstico (apéndice cecal, inflamatorio agudo, necrosis transmural y apendicitis aguda gangrenosa con peri-apendicitis supurada). El cuadro del 30/09 lista hallazgos sin el subtipo. https://drive.google.com/file/d/1WXnfl7RRrIV2f6XOcx_3XD_qLpom2XPx/view https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f02","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=153KUKeyjQNfTxVf2mvh1ccN5aY2gefre&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f03","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=15yI546aF1_wwrXaO6fuS40hdENqDFwNg&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f04","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1B6B2wNJIFFnbq5cpCNESCn2tFV9KSv3M&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f05","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1dUMClFWqZL7d4-r4_F9evvKcDuK4jmUH&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f06","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1gGvVUKIBvQwhyjTjZAXaZOtuUXlzidvi&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f07","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1rYJud0LVUa0CDHUVsXnp54DOkxYo4Jgs&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f08","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1smoEI2p_yPtgOS4_ceObtZIJBWLrqWTY&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f09","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=10wtOsTkQUfkS2hxS3Xc1AyDPlGwgF49C&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f10","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=17RgfNzX1cKNALr1GZ7CDqGtCjSEe-CHy&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f11","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=18KPN0Hjmbfq_AuTX0q4mVMdKOzTnRzlH&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f12","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1JRqvRFYOvv8F_2UgW0vKY3kO4DkzjjHe&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f13","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1LZ404xy2Mubk3NA2DC0GXTz-YVQs-lEP&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f14","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1cQRMOBugGILmYR8WWkZprzxvD9WXe7_h&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f15","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1i1jY_rJ8PvhqGsygD2ZJALbuU1nZ4qvQ&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f16","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1jJJGtv-gr_aUrNFrLWxTWb9iqupA5X0d&sz=w1000","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f17","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/p2fotos/apendicitis-11.jpg","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto enviada por el alumno, con sus marcas. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f18","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/p2fotos/apendicitis-12.jpg","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto enviada por el alumno, con sus marcas. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f19","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/p2fotos/apendicitis-13.jpg","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto enviada por el alumno, con sus marcas. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f20","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/p2fotos/apendicitis-14.jpg","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto enviada por el alumno, con sus marcas. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f21","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/p2fotos/apendicitis-15.jpg","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto enviada por el alumno, con sus marcas. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-apendicitis_f22","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/p2fotos/apendicitis-16.jpg","a":"Órgano: Apéndice cecal (vermiforme). Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Foto enviada por el alumno, con sus marcas. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-t10","t":"Láminas P2 · Apendicitis aguda","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-10.jpg","a":"Órgano: Apéndice cecal. Proceso: Inflamatorio agudo. Alteraciones: Necrosis transmural, de la mucosa a la serosa; Abundantes neutrófilos en todas las capas; Hemorragia; Erosión y úlcera. Dx: Apendicitis aguda gangrenosa con periapendicitis supurada.","x":"Fuente docente: Cuadro de la Dra. Alicia González, 30/09: neutrófilos en la muscular, erosión/ulceración mucosa, hemorragia, necrosis, hiperemia y edema seroso. El subtipo gangrenoso exige correlación con necrosis de la pared. https://drive.google.com/file/d/1JgJiMrB_cOJCP7VI4SMa3km-vZZxLi1c/view Lámina del laminario (misma entidad que el tema 7 del pizarrón «Temas P2 Práctica»). Respuesta del laminario de referencia; la validación visual individual de esta imagen sigue pendiente.","b":[{"o":"Apéndice cecal","p":"Inflamatorio agudo","d":["Necrosis transmural, de la mucosa a la serosa","Abundantes neutrófilos en todas las capas","Hemorragia","Erosión y úlcera"],"x":"Apendicitis aguda gangrenosa con periapendicitis supurada"}],"g":"7 · Apendicitis aguda","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p15.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p19.jpg"]},
      {"id":"lam-pielonefritis_f01","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=12CgyChfi8v329fcGjzG1oFWnYIBPh_b5&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f02","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1FGOayff2qKUwy36sRG4U11wBuTDrvBo0&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f03","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1FsdWLm-tivu-RUia9QGr5DRexd1dBFTJ&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f04","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1Fy6Dqjp0Q6pTlH0lW07q8B9MdC3Rh3Vb&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f05","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1IAO4QJZmBaNyqc80AaxobPXPIV5pSyMG&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f06","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1RGJ1CHgAtm18KzH9HmjO5WsCcwh826Ty&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f07","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1h5zDu5mdJHvUqhoe85IBX_y-9WaE3-ek&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f08","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1jE48PUQhwTDicM9-da4srXSLgOVLd4aG&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f09","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1lBvfYywFBjIMJ-qfmgXcH8MI1-oUBiFG&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f10","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1t2c7FfvI9bkW1PhZKvH69zHNayRHTPiE&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto marcada o compartida por la profesora. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f11","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=12QRp7l6JR-gCnP7IRzbqi75nvWvSCH8Y&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f12","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=12paEcT6_f1Pe2auP39Xrm_Yl_hKnUH5-&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f13","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1J5ATOLcAQSUEZqytKTK0vp-CpbbKiwWB&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f14","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1LqXQvKD4z50hip5Z_rDV2hsGwdK91JAa&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f15","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1S3tIBPoQOGl2dwkBFHL7b77qHGEVDBVL&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f16","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1T0C3OlgqQwqaEvX0Q2X15iq_A6n1bXqQ&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f17","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1XIRUOqs64958dQiUIl_ozuqvn7zmdF3E&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f18","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1_qWz315TGrY5fP9ZXh-NlBgSoJlWcyeC&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f19","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1blji9JvQa2zam7iT6uZMqeCB3rgYcWaX&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f20","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1fn2cxySqBRPecCawYKTGXeOU_nWn8z2r&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f21","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1l7eG3n7pZBqwK64Z2-7GA8lkzyb-Kj8W&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f22","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1pZL3Wu1bGurE5_5PJ-Ul5I92GSlZzc3R&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f23","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1uBANMlyUf0jf3v13N9EO0_Qi1HGp_Yep&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-pielonefritis_f24","t":"Láminas P2 · Pielonefritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=1zoCN_Ee5tiotZMIqTRtTtO-jfsLpNd_c&sz=w1000","a":"Órgano: Riñón. Proceso: Inflamatorio crónico. Alteraciones: Inflamación crónica tubulointersticial; Atrofia tubular («tiroidización»); Áreas de fibrosis. Dx: Pielonefritis crónica.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Foto de la carpeta LAMINARIO P2 de la turma. Pizarrón «Temas P2 Práctica». Gabarito docente del grupo; la validación individual de esta fotografía está pendiente. Describa solo los hallazgos visibles en el campo.","b":[{"o":"Riñón","p":"Inflamatorio Crónico","d":["Inflamación crónica tubulointersticial","Atrofia tubular («tiroidización»)","Áreas de fibrosis"],"x":"Pielonefritis crónica"}],"g":"8 · Pielonefritis crónica","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p02.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p03.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p04.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p05.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p06.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p07.jpg"]},
      {"id":"lam-t15","t":"Láminas P2 · Tiroiditis de Hashimoto","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-15.jpg","a":"Órgano: Glándula tiroides. Proceso: Inflamatorio crónico. Alteraciones: Infiltrado inflamatorio crónico con formación de centros germinales; Folículos tiroideos atróficos y residuales; Áreas de fibrosis. Dx: Tiroiditis de Hashimoto.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 5. Las células de Hürthle son un hallazgo complementario, no listado en ese gabarito. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Lámina del laminario (tema 9 del pizarrón «Temas P2 Práctica»). Respuesta del laminario de referencia; la validación visual individual de esta imagen sigue pendiente.","b":[{"o":"Glándula tiroides","p":"Inflamatorio crónico","d":["Infiltrado inflamatorio crónico con formación de centros germinales","Folículos tiroideos atróficos y residuales","Áreas de fibrosis"],"x":"Tiroiditis de Hashimoto"}],"g":"9 · Hashimoto"},
      {"id":"lam-t13","t":"Láminas P2 · Cirrosis hepática","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-13.jpg","a":"Órgano: Hígado. Proceso: Inflamatorio crónico / Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada con nódulos regenerativos separados por tabiques de tejido conectivo; Hepatocitos con vacuolas lipídicas; Infiltrado inflamatorio crónico sobreagregado. Dx: Cirrosis hepática / Esteatosis hepática.","x":"Fuente docente: Clase 4 · Inflamación crónica, diapositiva 19: cirrosis hepática / esteatosis hepática; el texto describe ambas lesiones asociadas. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view Lámina del laminario (tema 10 del pizarrón «Temas P2 Práctica»). Respuesta del laminario de referencia; la validación visual individual de esta imagen sigue pendiente.","b":[{"o":"Hígado","p":"Inflamatorio crónico / Acúmulos intracelulares","d":["Histoarquitectura alterada con nódulos regenerativos separados por tabiques de tejido conectivo","Hepatocitos con vacuolas lipídicas","Infiltrado inflamatorio crónico sobreagregado"],"x":"Cirrosis hepática / Esteatosis hepática"}],"g":"10 · Cirrosis","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p44.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p45.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p46.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p47.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p48.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p49.jpg","/aulas/flashcards/img/final/repaso/repaso-final1-p50.jpg"]}
    ]
  },
  "anatopato/final": {"nome":"Láminas del Final","curto":"Final","ordem":3,"padrao":true,"fonte":"Carpeta pública de prácticas del 04/11 y 11/11/2026 (40 campos) y práctica del 18/11/2026 (6 campos de teratoma ovárico); 16 campos adicionales (leiomioma, adenoma pleomorfo, teratoma, lipoma y liposarcoma), 7 fotos de diapositivas y las diapositivas del «Repaso Final parte 2» de la Dra. Alicia González (PDF), enviados el 25/11/2026. Gabaritos leídos en las diapositivas proyectadas por la profesora: adenoma pleomorfo, adenocarcinoma de esófago, carcinoma escamoso de piel, lipoma, liposarcoma, leiomioma intramural, leiomiosarcoma y teratoma ovárico maduro; además 8 campos más, 1 foto de diapositiva y el «Repaso Final parte 1 · Turma G» (hiperplasia prostática benigna, bocio coloide multinodular e hipertrofia cardíaca). Además, 20 fotos de microscopio de la carpeta «Revisao prova final» del Drive de la turma G, agregadas el 30/11/2026.","area":"pratica","cartoes":[{"id":"lam-adenoma_pleomorfo_f01","t":"Láminas Final · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenoma_pleomorfo_f01.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide. Dx: Adenoma pleomorfo.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Glándula parótida","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide"],"x":"Adenoma pleomorfo"}],"g":"11 · Adenoma pleomorfo","fd":["/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo.jpg","/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p33.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p34.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p35.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p28.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p40.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p43.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/adenoma-pleomorfo.jpg"]},{"id":"lam-adenoma_pleomorfo_f02","t":"Láminas Final · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenoma_pleomorfo_f02.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide. Dx: Adenoma pleomorfo.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Glándula parótida","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide"],"x":"Adenoma pleomorfo"}],"g":"11 · Adenoma pleomorfo","fd":["/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo.jpg","/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p33.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p34.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p35.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p28.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p40.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p43.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/adenoma-pleomorfo.jpg"]},{"id":"lam-adenoma_pleomorfo_f03","t":"Láminas Final · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenoma_pleomorfo_f03.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide. Dx: Adenoma pleomorfo.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Glándula parótida","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide"],"x":"Adenoma pleomorfo"}],"g":"11 · Adenoma pleomorfo","fd":["/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo.jpg","/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p33.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p34.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p35.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p28.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p40.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p43.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/adenoma-pleomorfo.jpg"]},{"id":"lam-adenoma_pleomorfo_f04","t":"Láminas Final · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenoma_pleomorfo_f04.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide. Dx: Adenoma pleomorfo.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Glándula parótida","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide"],"x":"Adenoma pleomorfo"}],"g":"11 · Adenoma pleomorfo","fd":["/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo.jpg","/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p33.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p34.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p35.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p28.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p40.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p43.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/adenoma-pleomorfo.jpg"]},{"id":"lam-adenoma_pleomorfo_f05","t":"Láminas Final · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenoma_pleomorfo_f05.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide. Dx: Adenoma pleomorfo.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Glándula parótida","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide"],"x":"Adenoma pleomorfo"}],"g":"11 · Adenoma pleomorfo","fd":["/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo.jpg","/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p33.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p34.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p35.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p28.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p40.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p43.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/adenoma-pleomorfo.jpg"]},{"id":"lam-adenoma_pleomorfo_f06","t":"Láminas Final · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenoma_pleomorfo_f06.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide. Dx: Adenoma pleomorfo.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Glándula parótida","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide"],"x":"Adenoma pleomorfo"}],"g":"11 · Adenoma pleomorfo","fd":["/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo.jpg","/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p33.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p34.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p35.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p28.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p40.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p43.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/adenoma-pleomorfo.jpg"]},{"id":"lam-adenoma_pleomorfo_f07","t":"Láminas Final · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenoma_pleomorfo_f07.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide. Dx: Adenoma pleomorfo.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Glándula parótida","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide"],"x":"Adenoma pleomorfo"}],"g":"11 · Adenoma pleomorfo","fd":["/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo.jpg","/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p33.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p34.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p35.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p28.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p40.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p43.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/adenoma-pleomorfo.jpg"]},{"id":"lam-adenoma_pleomorfo_f08","t":"Láminas Final · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenoma_pleomorfo_f08.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide. Dx: Adenoma pleomorfo.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Glándula parótida","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide"],"x":"Adenoma pleomorfo"}],"g":"11 · Adenoma pleomorfo","fd":["/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo.jpg","/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p33.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p34.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p35.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p28.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p40.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p43.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/adenoma-pleomorfo.jpg"]},{"id":"lam-adenoma_pleomorfo_f09","t":"Láminas Final · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenoma_pleomorfo_f09.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide. Dx: Adenoma pleomorfo.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Glándula parótida","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide"],"x":"Adenoma pleomorfo"}],"g":"11 · Adenoma pleomorfo","fd":["/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo.jpg","/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p33.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p34.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p35.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p28.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p40.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p43.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/adenoma-pleomorfo.jpg"]},{"id":"lam-adenoma_pleomorfo_f10","t":"Láminas Final · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenoma_pleomorfo_f10.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide. Dx: Adenoma pleomorfo.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0787.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Glándula parótida","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide"],"x":"Adenoma pleomorfo"}],"g":"11 · Adenoma pleomorfo","fd":["/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo.jpg","/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p33.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p34.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p35.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p28.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p40.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p43.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/adenoma-pleomorfo.jpg"]},{"id":"lam-adenoma_pleomorfo_f11","t":"Láminas Final · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenoma_pleomorfo_f11.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide. Dx: Adenoma pleomorfo.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0788.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Glándula parótida","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide"],"x":"Adenoma pleomorfo"}],"g":"11 · Adenoma pleomorfo","fd":["/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo.jpg","/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p33.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p34.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p35.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p28.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p40.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p43.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/adenoma-pleomorfo.jpg"]},{"id":"lam-adenoma_pleomorfo_f12","t":"Láminas Final · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenoma_pleomorfo_f12.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide. Dx: Adenoma pleomorfo.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0789.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Glándula parótida","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por células epiteliales (ductales) y mioepiteliales, con estroma condromixoide"],"x":"Adenoma pleomorfo"}],"g":"11 · Adenoma pleomorfo","fd":["/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo.jpg","/aulas/flashcards/img/final/diapositivas/adenoma-pleomorfo-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p33.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p34.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p35.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p28.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p40.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p41.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p43.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/adenoma-pleomorfo.jpg"]},{"id":"lam-adenocarcinoma_esofago_f01","t":"Láminas Final · Adenocarcinoma esofágico bien diferenciado (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenocarcinoma_esofago_f01.jpg","a":"Órgano: Esófago. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna con atipia leve, constituida por glándulas bien formadas, infiltrante hasta la capa muscular. Dx: Adenocarcinoma bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Esófago","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna con atipia leve, constituida por glándulas bien formadas, infiltrante hasta la capa muscular"],"x":"Adenocarcinoma bien diferenciado Grado I"}],"g":"12 · Adenocarcinoma de esófago","fd":["/aulas/flashcards/img/final/diapositivas/adenocarcinoma-esofago.jpg","/aulas/flashcards/img/final/diapositivas/adenocarcinoma-esofago-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p58.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p59.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p60.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p61.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p62.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p64.jpg"]},{"id":"lam-adenocarcinoma_esofago_f02","t":"Láminas Final · Adenocarcinoma esofágico bien diferenciado (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenocarcinoma_esofago_f02.jpg","a":"Órgano: Esófago. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna con atipia leve, constituida por glándulas bien formadas, infiltrante hasta la capa muscular. Dx: Adenocarcinoma bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Esófago","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna con atipia leve, constituida por glándulas bien formadas, infiltrante hasta la capa muscular"],"x":"Adenocarcinoma bien diferenciado Grado I"}],"g":"12 · Adenocarcinoma de esófago","fd":["/aulas/flashcards/img/final/diapositivas/adenocarcinoma-esofago.jpg","/aulas/flashcards/img/final/diapositivas/adenocarcinoma-esofago-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p58.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p59.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p60.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p61.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p62.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p64.jpg"]},{"id":"lam-adenocarcinoma_esofago_f03","t":"Láminas Final · Adenocarcinoma esofágico bien diferenciado (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenocarcinoma_esofago_f03.jpg","a":"Órgano: Esófago. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna con atipia leve, constituida por glándulas bien formadas, infiltrante hasta la capa muscular. Dx: Adenocarcinoma bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Esófago","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna con atipia leve, constituida por glándulas bien formadas, infiltrante hasta la capa muscular"],"x":"Adenocarcinoma bien diferenciado Grado I"}],"g":"12 · Adenocarcinoma de esófago","fd":["/aulas/flashcards/img/final/diapositivas/adenocarcinoma-esofago.jpg","/aulas/flashcards/img/final/diapositivas/adenocarcinoma-esofago-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p58.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p59.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p60.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p61.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p62.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p64.jpg"]},{"id":"lam-adenocarcinoma_esofago_f04","t":"Láminas Final · Adenocarcinoma esofágico bien diferenciado (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenocarcinoma_esofago_f04.jpg","a":"Órgano: Esófago. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna con atipia leve, constituida por glándulas bien formadas, infiltrante hasta la capa muscular. Dx: Adenocarcinoma bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Esófago","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna con atipia leve, constituida por glándulas bien formadas, infiltrante hasta la capa muscular"],"x":"Adenocarcinoma bien diferenciado Grado I"}],"g":"12 · Adenocarcinoma de esófago","fd":["/aulas/flashcards/img/final/diapositivas/adenocarcinoma-esofago.jpg","/aulas/flashcards/img/final/diapositivas/adenocarcinoma-esofago-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p58.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p59.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p60.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p61.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p62.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p64.jpg"]},{"id":"lam-adenocarcinoma_esofago_f05","t":"Láminas Final · Adenocarcinoma esofágico bien diferenciado (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenocarcinoma_esofago_f05.jpg","a":"Órgano: Esófago. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna con atipia leve, constituida por glándulas bien formadas, infiltrante hasta la capa muscular. Dx: Adenocarcinoma bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Esófago","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna con atipia leve, constituida por glándulas bien formadas, infiltrante hasta la capa muscular"],"x":"Adenocarcinoma bien diferenciado Grado I"}],"g":"12 · Adenocarcinoma de esófago","fd":["/aulas/flashcards/img/final/diapositivas/adenocarcinoma-esofago.jpg","/aulas/flashcards/img/final/diapositivas/adenocarcinoma-esofago-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p58.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p59.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p60.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p61.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p62.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p64.jpg"]},{"id":"lam-adenocarcinoma_esofago_f06","t":"Láminas Final · Adenocarcinoma esofágico bien diferenciado (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/adenocarcinoma_esofago_f06.jpg","a":"Órgano: Esófago. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna con atipia leve, constituida por glándulas bien formadas, infiltrante hasta la capa muscular. Dx: Adenocarcinoma bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Esófago","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna con atipia leve, constituida por glándulas bien formadas, infiltrante hasta la capa muscular"],"x":"Adenocarcinoma bien diferenciado Grado I"}],"g":"12 · Adenocarcinoma de esófago","fd":["/aulas/flashcards/img/final/diapositivas/adenocarcinoma-esofago.jpg","/aulas/flashcards/img/final/diapositivas/adenocarcinoma-esofago-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p58.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p59.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p60.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p61.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p62.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p64.jpg"]},{"id":"lam-carcinoma_escamoso_piel_f01","t":"Láminas Final · Carcinoma escamoso bien diferenciado de piel (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/carcinoma_escamoso_piel_f01.jpg","a":"Órgano: Piel. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina. Dx: Carcinoma escamoso bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina"],"x":"Carcinoma escamoso bien diferenciado Grado I"}],"g":"13 · Carcinoma escamoso de piel","fd":["/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel.jpg","/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p54.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p55.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p56.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p57.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p63.jpg"]},{"id":"lam-carcinoma_escamoso_piel_f02","t":"Láminas Final · Carcinoma escamoso bien diferenciado de piel (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/carcinoma_escamoso_piel_f02.jpg","a":"Órgano: Piel. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina. Dx: Carcinoma escamoso bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina"],"x":"Carcinoma escamoso bien diferenciado Grado I"}],"g":"13 · Carcinoma escamoso de piel","fd":["/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel.jpg","/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p54.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p55.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p56.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p57.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p63.jpg"]},{"id":"lam-carcinoma_escamoso_piel_f03","t":"Láminas Final · Carcinoma escamoso bien diferenciado de piel (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/carcinoma_escamoso_piel_f03.jpg","a":"Órgano: Piel. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina. Dx: Carcinoma escamoso bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina"],"x":"Carcinoma escamoso bien diferenciado Grado I"}],"g":"13 · Carcinoma escamoso de piel","fd":["/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel.jpg","/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p54.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p55.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p56.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p57.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p63.jpg"]},{"id":"lam-carcinoma_escamoso_piel_f04","t":"Láminas Final · Carcinoma escamoso bien diferenciado de piel (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/carcinoma_escamoso_piel_f04.jpg","a":"Órgano: Piel. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina. Dx: Carcinoma escamoso bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina"],"x":"Carcinoma escamoso bien diferenciado Grado I"}],"g":"13 · Carcinoma escamoso de piel","fd":["/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel.jpg","/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p54.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p55.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p56.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p57.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p63.jpg"]},{"id":"lam-carcinoma_escamoso_piel_f05","t":"Láminas Final · Carcinoma escamoso bien diferenciado de piel (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/carcinoma_escamoso_piel_f05.jpg","a":"Órgano: Piel. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina. Dx: Carcinoma escamoso bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina"],"x":"Carcinoma escamoso bien diferenciado Grado I"}],"g":"13 · Carcinoma escamoso de piel","fd":["/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel.jpg","/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p54.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p55.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p56.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p57.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p63.jpg"]},{"id":"lam-carcinoma_escamoso_piel_f06","t":"Láminas Final · Carcinoma escamoso bien diferenciado de piel (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/carcinoma_escamoso_piel_f06.jpg","a":"Órgano: Piel. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina. Dx: Carcinoma escamoso bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina"],"x":"Carcinoma escamoso bien diferenciado Grado I"}],"g":"13 · Carcinoma escamoso de piel","fd":["/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel.jpg","/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p54.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p55.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p56.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p57.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p63.jpg"]},{"id":"lam-carcinoma_escamoso_piel_f07","t":"Láminas Final · Carcinoma escamoso bien diferenciado de piel (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/carcinoma_escamoso_piel_f07.jpg","a":"Órgano: Piel. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina. Dx: Carcinoma escamoso bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina"],"x":"Carcinoma escamoso bien diferenciado Grado I"}],"g":"13 · Carcinoma escamoso de piel","fd":["/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel.jpg","/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p54.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p55.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p56.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p57.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p63.jpg"]},{"id":"lam-carcinoma_escamoso_piel_f08","t":"Láminas Final · Carcinoma escamoso bien diferenciado de piel (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/carcinoma_escamoso_piel_f08.jpg","a":"Órgano: Piel. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina. Dx: Carcinoma escamoso bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina"],"x":"Carcinoma escamoso bien diferenciado Grado I"}],"g":"13 · Carcinoma escamoso de piel","fd":["/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel.jpg","/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p54.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p55.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p56.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p57.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p63.jpg"]},{"id":"lam-carcinoma_escamoso_piel_f09","t":"Láminas Final · Carcinoma escamoso bien diferenciado de piel (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/carcinoma_escamoso_piel_f09.jpg","a":"Órgano: Piel. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina. Dx: Carcinoma escamoso bien diferenciado Grado I.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 11/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina"],"x":"Carcinoma escamoso bien diferenciado Grado I"}],"g":"13 · Carcinoma escamoso de piel","fd":["/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel.jpg","/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p54.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p55.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p56.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p57.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p63.jpg"]},{"id":"lam-carcinoma_escamoso_piel_f10","t":"Láminas Final · Carcinoma escamoso bien diferenciado de piel (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/carcinoma_escamoso_piel_f10.jpg","a":"Órgano: Piel. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina. Dx: Carcinoma escamoso bien diferenciado Grado I.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0777.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Piel","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina"],"x":"Carcinoma escamoso bien diferenciado Grado I"}],"g":"13 · Carcinoma escamoso de piel","fd":["/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel.jpg","/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p54.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p55.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p56.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p57.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p63.jpg"]},{"id":"lam-carcinoma_escamoso_piel_f11","t":"Láminas Final · Carcinoma escamoso bien diferenciado de piel (Grado I)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/carcinoma_escamoso_piel_f11.jpg","a":"Órgano: Piel. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina. Dx: Carcinoma escamoso bien diferenciado Grado I.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0778.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Piel","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna constituida por células escamosas con atipia leve y numerosas perlas de queratina"],"x":"Carcinoma escamoso bien diferenciado Grado I"}],"g":"13 · Carcinoma escamoso de piel","fd":["/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel.jpg","/aulas/flashcards/img/final/diapositivas/carcinoma-escamoso-piel-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p54.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p55.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p56.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p57.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p63.jpg"]},{"id":"lam-lipoma_f01","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f01.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-lipoma_f02","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f02.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-lipoma_f03","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f03.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-lipoma_f04","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f04.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-lipoma_f05","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f05.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-lipoma_f06","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f06.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-lipoma_f07","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f07.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-lipoma_f08","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f08.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-lipoma_f09","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f09.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-lipoma_f10","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f10.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-lipoma_f11","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f11.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0795.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-lipoma_f12","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f12.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0796.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-lipoma_f13","t":"Láminas Final · Lipoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/lipoma_f13.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico benigno. Alteraciones: Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso. Dx: Lipoma.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo PHOTO-2024-05-09-09-21-55 2.JPG, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Piel/Partes blandas","p":"Neoplásico benigno","d":["Tejido adiposo maduro, unilocular, sin atipias, separados por tabiques de tejido fibroso"],"x":"Lipoma"}],"g":"14 · Lipoma","fd":["/aulas/flashcards/img/final/diapositivas/lipoma-1.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-2.jpg","/aulas/flashcards/img/final/diapositivas/lipoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p16.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p17.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p18.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p19.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p20.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p21.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/lipoma-1.jpg","/aulas/flashcards/img/final/orgaos/lipoma-2.jpg"]},{"id":"lam-liposarcoma_f01","t":"Láminas Final · Liposarcoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/liposarcoma_f01.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico maligno. Alteraciones: Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos. Dx: Liposarcoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico maligno","d":["Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos"],"x":"Liposarcoma"}],"g":"15 · Liposarcoma","fd":["/aulas/flashcards/img/final/diapositivas/liposarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p66.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p69.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p70.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p71.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p72.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p73.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p74.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p75.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p77.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p78.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p79.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p80.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p81.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/liposarcoma.jpg"]},{"id":"lam-liposarcoma_f02","t":"Láminas Final · Liposarcoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/liposarcoma_f02.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico maligno. Alteraciones: Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos. Dx: Liposarcoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico maligno","d":["Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos"],"x":"Liposarcoma"}],"g":"15 · Liposarcoma","fd":["/aulas/flashcards/img/final/diapositivas/liposarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p66.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p69.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p70.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p71.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p72.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p73.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p74.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p75.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p77.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p78.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p79.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p80.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p81.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/liposarcoma.jpg"]},{"id":"lam-liposarcoma_f03","t":"Láminas Final · Liposarcoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/liposarcoma_f03.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico maligno. Alteraciones: Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos. Dx: Liposarcoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico maligno","d":["Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos"],"x":"Liposarcoma"}],"g":"15 · Liposarcoma","fd":["/aulas/flashcards/img/final/diapositivas/liposarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p66.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p69.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p70.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p71.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p72.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p73.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p74.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p75.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p77.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p78.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p79.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p80.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p81.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/liposarcoma.jpg"]},{"id":"lam-liposarcoma_f04","t":"Láminas Final · Liposarcoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/liposarcoma_f04.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico maligno. Alteraciones: Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos. Dx: Liposarcoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico maligno","d":["Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos"],"x":"Liposarcoma"}],"g":"15 · Liposarcoma","fd":["/aulas/flashcards/img/final/diapositivas/liposarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p66.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p69.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p70.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p71.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p72.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p73.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p74.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p75.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p77.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p78.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p79.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p80.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p81.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/liposarcoma.jpg"]},{"id":"lam-liposarcoma_f05","t":"Láminas Final · Liposarcoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/liposarcoma_f05.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico maligno. Alteraciones: Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos. Dx: Liposarcoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico maligno","d":["Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos"],"x":"Liposarcoma"}],"g":"15 · Liposarcoma","fd":["/aulas/flashcards/img/final/diapositivas/liposarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p66.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p69.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p70.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p71.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p72.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p73.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p74.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p75.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p77.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p78.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p79.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p80.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p81.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/liposarcoma.jpg"]},{"id":"lam-liposarcoma_f06","t":"Láminas Final · Liposarcoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/liposarcoma_f06.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico maligno. Alteraciones: Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos. Dx: Liposarcoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico maligno","d":["Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos"],"x":"Liposarcoma"}],"g":"15 · Liposarcoma","fd":["/aulas/flashcards/img/final/diapositivas/liposarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p66.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p69.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p70.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p71.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p72.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p73.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p74.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p75.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p77.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p78.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p79.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p80.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p81.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/liposarcoma.jpg"]},{"id":"lam-liposarcoma_f07","t":"Láminas Final · Liposarcoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/liposarcoma_f07.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico maligno. Alteraciones: Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos. Dx: Liposarcoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico maligno","d":["Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos"],"x":"Liposarcoma"}],"g":"15 · Liposarcoma","fd":["/aulas/flashcards/img/final/diapositivas/liposarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p66.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p69.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p70.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p71.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p72.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p73.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p74.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p75.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p77.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p78.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p79.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p80.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p81.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/liposarcoma.jpg"]},{"id":"lam-liposarcoma_f08","t":"Láminas Final · Liposarcoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/liposarcoma_f08.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico maligno. Alteraciones: Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos. Dx: Liposarcoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico maligno","d":["Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos"],"x":"Liposarcoma"}],"g":"15 · Liposarcoma","fd":["/aulas/flashcards/img/final/diapositivas/liposarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p66.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p69.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p70.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p71.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p72.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p73.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p74.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p75.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p77.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p78.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p79.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p80.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p81.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/liposarcoma.jpg"]},{"id":"lam-liposarcoma_f09","t":"Láminas Final · Liposarcoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/liposarcoma_f09.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico maligno. Alteraciones: Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos. Dx: Liposarcoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Piel/Partes blandas","p":"Neoplásico maligno","d":["Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos"],"x":"Liposarcoma"}],"g":"15 · Liposarcoma","fd":["/aulas/flashcards/img/final/diapositivas/liposarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p66.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p69.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p70.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p71.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p72.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p73.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p74.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p75.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p77.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p78.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p79.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p80.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p81.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/liposarcoma.jpg"]},{"id":"lam-liposarcoma_f10","t":"Láminas Final · Liposarcoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/liposarcoma_f10.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico maligno. Alteraciones: Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos. Dx: Liposarcoma.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0791.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Piel/Partes blandas","p":"Neoplásico maligno","d":["Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos"],"x":"Liposarcoma"}],"g":"15 · Liposarcoma","fd":["/aulas/flashcards/img/final/diapositivas/liposarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p66.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p69.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p70.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p71.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p72.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p73.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p74.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p75.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p77.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p78.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p79.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p80.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p81.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/liposarcoma.jpg"]},{"id":"lam-liposarcoma_f11","t":"Láminas Final · Liposarcoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/liposarcoma_f11.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico maligno. Alteraciones: Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos. Dx: Liposarcoma.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0792.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Piel/Partes blandas","p":"Neoplásico maligno","d":["Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos"],"x":"Liposarcoma"}],"g":"15 · Liposarcoma","fd":["/aulas/flashcards/img/final/diapositivas/liposarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p66.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p69.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p70.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p71.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p72.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p73.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p74.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p75.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p77.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p78.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p79.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p80.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p81.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/liposarcoma.jpg"]},{"id":"lam-liposarcoma_f12","t":"Láminas Final · Liposarcoma de piel y partes blandas","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/liposarcoma_f12.jpg","a":"Órgano: Piel/Partes blandas. Proceso: Neoplásico maligno. Alteraciones: Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos. Dx: Liposarcoma.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0793.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Piel/Partes blandas","p":"Neoplásico maligno","d":["Tejido adiposo maduro con presencia de células fusiformes atípicas, pleomórficas, separados por tabiques fibrosos"],"x":"Liposarcoma"}],"g":"15 · Liposarcoma","fd":["/aulas/flashcards/img/final/diapositivas/liposarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/liposarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p66.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p69.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p70.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p71.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p72.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p73.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p74.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p75.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p77.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p78.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p79.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p80.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p81.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/liposarcoma.jpg"]},{"id":"lam-leiomioma_f01","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f01.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f02","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f02.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f03","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f03.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f04","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f04.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f05","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f05.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f06","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f06.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f07","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f07.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f08","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f08.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f09","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f09.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f10","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f10.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f11","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f11.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f12","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f12.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f13","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f13.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0802.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f14","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f14.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0803.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f15","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f15.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0804.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomioma_f16","t":"Láminas Final · Leiomioma intramural del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomioma_f16.jpg","a":"Órgano: Útero. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas. Dx: Leiomioma intramural.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0805.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Útero","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna del músculo liso constituida por células fusiformes, sin atipias, arremolinadas"],"x":"Leiomioma intramural"}],"g":"16 · Leiomioma intramural","fd":["/aulas/flashcards/img/final/diapositivas/leiomioma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomioma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p10.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p22.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p23.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p24.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p25.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p26.jpg"]},{"id":"lam-leiomiosarcoma_f01","t":"Láminas Final · Leiomiosarcoma del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomiosarcoma_f01.jpg","a":"Órgano: Útero. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna de patrón fusocelular constituida por células con pleomorfismo severo, hipercromasia, numerosas mitosis y áreas de necrosis. Dx: Leiomiosarcoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna de patrón fusocelular constituida por células con pleomorfismo severo, hipercromasia, numerosas mitosis y áreas de necrosis"],"x":"Leiomiosarcoma"}],"g":"17 · Leiomiosarcoma","fd":["/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p82.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p84.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p88.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p89.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p90.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p91.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/leiomiosarcoma.jpg"]},{"id":"lam-leiomiosarcoma_f02","t":"Láminas Final · Leiomiosarcoma del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomiosarcoma_f02.jpg","a":"Órgano: Útero. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna de patrón fusocelular constituida por células con pleomorfismo severo, hipercromasia, numerosas mitosis y áreas de necrosis. Dx: Leiomiosarcoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna de patrón fusocelular constituida por células con pleomorfismo severo, hipercromasia, numerosas mitosis y áreas de necrosis"],"x":"Leiomiosarcoma"}],"g":"17 · Leiomiosarcoma","fd":["/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p82.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p84.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p88.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p89.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p90.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p91.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/leiomiosarcoma.jpg"]},{"id":"lam-leiomiosarcoma_f03","t":"Láminas Final · Leiomiosarcoma del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomiosarcoma_f03.jpg","a":"Órgano: Útero. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna de patrón fusocelular constituida por células con pleomorfismo severo, hipercromasia, numerosas mitosis y áreas de necrosis. Dx: Leiomiosarcoma.","x":"Fuente docente: diapositiva proyectada por la profesora en la práctica del 04/11/2026 (carpeta pública de fotografías adicionales). El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la proyección se respetó, salvo erratas evidentes (por ejemplo «beningna» → benigna, «mitósis» → mitosis).","b":[{"o":"Útero","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna de patrón fusocelular constituida por células con pleomorfismo severo, hipercromasia, numerosas mitosis y áreas de necrosis"],"x":"Leiomiosarcoma"}],"g":"17 · Leiomiosarcoma","fd":["/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p82.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p84.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p88.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p89.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p90.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p91.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/leiomiosarcoma.jpg"]},{"id":"lam-leiomiosarcoma_f04","t":"Láminas Final · Leiomiosarcoma del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomiosarcoma_f04.jpg","a":"Órgano: Útero. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna de patrón fusocelular constituida por células con pleomorfismo severo, hipercromasia, numerosas mitosis y áreas de necrosis. Dx: Leiomiosarcoma.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0798.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Útero","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna de patrón fusocelular constituida por células con pleomorfismo severo, hipercromasia, numerosas mitosis y áreas de necrosis"],"x":"Leiomiosarcoma"}],"g":"17 · Leiomiosarcoma","fd":["/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p82.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p84.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p88.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p89.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p90.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p91.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/leiomiosarcoma.jpg"]},{"id":"lam-leiomiosarcoma_f05","t":"Láminas Final · Leiomiosarcoma del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomiosarcoma_f05.jpg","a":"Órgano: Útero. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna de patrón fusocelular constituida por células con pleomorfismo severo, hipercromasia, numerosas mitosis y áreas de necrosis. Dx: Leiomiosarcoma.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0799.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Útero","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna de patrón fusocelular constituida por células con pleomorfismo severo, hipercromasia, numerosas mitosis y áreas de necrosis"],"x":"Leiomiosarcoma"}],"g":"17 · Leiomiosarcoma","fd":["/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p82.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p84.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p88.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p89.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p90.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p91.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/leiomiosarcoma.jpg"]},{"id":"lam-leiomiosarcoma_f06","t":"Láminas Final · Leiomiosarcoma del útero","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/leiomiosarcoma_f06.jpg","a":"Órgano: Útero. Proceso: Neoplásico maligno. Alteraciones: Proliferación neoplásica maligna de patrón fusocelular constituida por células con pleomorfismo severo, hipercromasia, numerosas mitosis y áreas de necrosis. Dx: Leiomiosarcoma.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0800.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Útero","p":"Neoplásico maligno","d":["Proliferación neoplásica maligna de patrón fusocelular constituida por células con pleomorfismo severo, hipercromasia, numerosas mitosis y áreas de necrosis"],"x":"Leiomiosarcoma"}],"g":"17 · Leiomiosarcoma","fd":["/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-1.jpg","/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-2.jpg","/aulas/flashcards/img/final/diapositivas/leiomiosarcoma-3.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p82.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p84.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p88.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p89.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p90.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p91.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/leiomiosarcoma.jpg"]},{"id":"lam-teratoma_ovarico_f01","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f01.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Fuente docente: diapositiva de la profesora (Clase 6 · Neoplasias, práctica; diapositiva 42) y esquema del pizarrón de la práctica del 18/11/2026. El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la diapositiva se respetó, salvo erratas evidentes («Neoplasico» → Neoplásico). Estructura predominante en este campo (observación propia, pendiente de validación docente): epidermis queratinizada sobre dermis (aumento pequeño); tejido adiposo debajo.","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-teratoma_ovarico_f02","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f02.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Fuente docente: diapositiva de la profesora (Clase 6 · Neoplasias, práctica; diapositiva 42) y esquema del pizarrón de la práctica del 18/11/2026. El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la diapositiva se respetó, salvo erratas evidentes («Neoplasico» → Neoplásico). Estructura predominante en este campo (observación propia, pendiente de validación docente): epidermis, dermis con anexos pilosebáceos y tejido adiposo.","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-teratoma_ovarico_f03","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f03.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Fuente docente: diapositiva de la profesora (Clase 6 · Neoplasias, práctica; diapositiva 42) y esquema del pizarrón de la práctica del 18/11/2026. El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la diapositiva se respetó, salvo erratas evidentes («Neoplasico» → Neoplásico). Estructura predominante en este campo (observación propia, pendiente de validación docente): epidermis con infundíbulo folicular lleno de queratina y glándula sebácea en la dermis.","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-teratoma_ovarico_f04","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f04.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Fuente docente: diapositiva de la profesora (Clase 6 · Neoplasias, práctica; diapositiva 42) y esquema del pizarrón de la práctica del 18/11/2026. El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la diapositiva se respetó, salvo erratas evidentes («Neoplasico» → Neoplásico). Estructura predominante en este campo (observación propia, pendiente de validación docente): nódulo de cartílago rodeado de tejido fibroso/pericondrio y vasos (aumento pequeño).","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-teratoma_ovarico_f05","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f05.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Fuente docente: diapositiva de la profesora (Clase 6 · Neoplasias, práctica; diapositiva 42) y esquema del pizarrón de la práctica del 18/11/2026. El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la diapositiva se respetó, salvo erratas evidentes («Neoplasico» → Neoplásico). Estructura predominante en este campo (observación propia, pendiente de validación docente): cartílago con condrocitos en lagunas, rodeado de pericondrio fibroso; tejido adiposo a la izquierda.","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-teratoma_ovarico_f06","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f06.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Fuente docente: diapositiva de la profesora (Clase 6 · Neoplasias, práctica; diapositiva 42) y esquema del pizarrón de la práctica del 18/11/2026. El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la diapositiva se respetó, salvo erratas evidentes («Neoplasico» → Neoplásico). Estructura predominante en este campo (observación propia, pendiente de validación docente): tejido adiposo y tejido fibroso denso con glándulas (probablemente sudoríparas).","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-teratoma_ovarico_f07","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f07.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Fuente docente: diapositiva de la profesora (Clase 6 · Neoplasias, práctica; diapositiva 42) y esquema del pizarrón de la práctica del 18/11/2026. El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la diapositiva se respetó, salvo erratas evidentes («Neoplasico» → Neoplásico). Estructura predominante en este campo (observación propia, pendiente de validación docente): tejido adiposo y tejido fibroso denso con glándulas (probablemente sudoríparas).","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-teratoma_ovarico_f08","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f08.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Fuente docente: diapositiva de la profesora (Clase 6 · Neoplasias, práctica; diapositiva 42) y esquema del pizarrón de la práctica del 18/11/2026. El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la diapositiva se respetó, salvo erratas evidentes («Neoplasico» → Neoplásico). Estructura predominante en este campo (observación propia, pendiente de validación docente): tejido adiposo y tejido fibroso denso con glándulas (probablemente sudoríparas).","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-teratoma_ovarico_f09","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f09.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Fuente docente: diapositiva de la profesora (Clase 6 · Neoplasias, práctica; diapositiva 42) y esquema del pizarrón de la práctica del 18/11/2026. El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la diapositiva se respetó, salvo erratas evidentes («Neoplasico» → Neoplásico). Estructura predominante en este campo (observación propia, pendiente de validación docente): tejido adiposo y tejido fibroso denso con glándulas (probablemente sudoríparas).","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-teratoma_ovarico_f10","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f10.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Fuente docente: diapositiva de la profesora (Clase 6 · Neoplasias, práctica; diapositiva 42) y esquema del pizarrón de la práctica del 18/11/2026. El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la diapositiva se respetó, salvo erratas evidentes («Neoplasico» → Neoplásico). Estructura predominante en este campo (observación propia, pendiente de validación docente): tejido adiposo y tejido fibroso denso con glándulas (probablemente sudoríparas).","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-teratoma_ovarico_f11","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f11.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Fuente docente: diapositiva de la profesora (Clase 6 · Neoplasias, práctica; diapositiva 42) y esquema del pizarrón de la práctica del 18/11/2026. El gabarito es el del grupo; la diapositiva no describe cada campo por separado. La grafía de la diapositiva se respetó, salvo erratas evidentes («Neoplasico» → Neoplásico). Estructura predominante en este campo (observación propia, pendiente de validación docente): tejido adiposo y tejido fibroso denso con glándulas (probablemente sudoríparas).","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-teratoma_ovarico_f12","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f12.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0784.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-teratoma_ovarico_f13","t":"Láminas Final · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/teratoma_ovarico_f13.jpg","a":"Órgano: Ovario. Proceso: Neoplásico benigno. Alteraciones: Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago; No se observan elementos inmaduros. Dx: Teratoma ovárico maduro.","x":"Foto de microscopio de la carpeta «Revisao prova final» del Drive de la turma G (archivo IMG_0785.HEIC, subcarpeta de este tema), agregada el 30/11/2026. El gabarito es el mismo de las demás fotos de este tema, tomado de la diapositiva proyectada por la profesora.","b":[{"o":"Ovario","p":"Neoplásico benigno","d":["Proliferación neoplásica benigna constituida por epitelio plano estratificado queratinizado, folículos pilosos, glándulas sebáceas, glándulas sudoríparas y cartílago","No se observan elementos inmaduros"],"x":"Teratoma ovárico maduro"}],"g":"18 · Teratoma ovárico maduro","fd":["/aulas/flashcards/img/final/diapositivas/teratoma-ovarico.jpg","/aulas/flashcards/img/final/diapositivas/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p32.jpg","/aulas/flashcards/img/final/repaso/repaso-final-p42.jpg"],"fe":["/aulas/flashcards/img/final/esquemas/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/esquemas/teratoma-ovarico-2.jpg"],"fo":["/aulas/flashcards/img/final/orgaos/teratoma-ovarico-1.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-2.jpg","/aulas/flashcards/img/final/orgaos/teratoma-ovarico-3.jpg"]},{"id":"lam-hiperplasia_prostatica_f01","t":"Láminas Final · Hiperplasia prostática benigna","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/hiperplasia_prostatica_f01.jpg","a":"Órgano: Próstata. Proceso: Adaptativo / Inflamatorio crónico. Alteraciones: Proliferación de glándulas benignas, con aumento del número de células en sectores; Se observan además dilataciones glandulares, invaginaciones papilares y áreas quísticas con cuerpos amiláceos; Se observa además infiltrado inflamatorio crónico sobreagregado. Dx: Hiperplasia prostática benigna / Prostatitis crónica.","x":"Fuente docente: diapositiva del «Repaso Final parte 1 · Turma G» de la Dra. Alicia González (PDF enviado el 25/11/2026). La imagen es la propia lámina de la diapositiva; la grafía se respetó, salvo erratas evidentes.","b":[{"o":"Próstata","p":"Adaptativo / Inflamatorio crónico","d":["Proliferación de glándulas benignas, con aumento del número de células en sectores","Se observan además dilataciones glandulares, invaginaciones papilares y áreas quísticas con cuerpos amiláceos","Se observa además infiltrado inflamatorio crónico sobreagregado"],"x":"Hiperplasia prostática benigna / Prostatitis crónica"}],"g":"19 · Hiperplasia prostática benigna","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p25.jpg"]},{"id":"lam-hiperplasia_prostatica_f02","t":"Láminas Final · Hiperplasia prostática benigna","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/hiperplasia_prostatica_f02.jpg","a":"Órgano: Próstata. Proceso: Adaptativo / Inflamatorio crónico. Alteraciones: Proliferación de glándulas benignas, con aumento del número de células en sectores; Se observan además dilataciones glandulares, invaginaciones papilares y áreas quísticas con cuerpos amiláceos; Se observa además infiltrado inflamatorio crónico sobreagregado. Dx: Hiperplasia prostática benigna / Prostatitis crónica.","x":"Fuente docente: diapositiva del «Repaso Final parte 1 · Turma G» de la Dra. Alicia González (PDF enviado el 25/11/2026). La imagen es la propia lámina de la diapositiva; la grafía se respetó, salvo erratas evidentes.","b":[{"o":"Próstata","p":"Adaptativo / Inflamatorio crónico","d":["Proliferación de glándulas benignas, con aumento del número de células en sectores","Se observan además dilataciones glandulares, invaginaciones papilares y áreas quísticas con cuerpos amiláceos","Se observa además infiltrado inflamatorio crónico sobreagregado"],"x":"Hiperplasia prostática benigna / Prostatitis crónica"}],"g":"19 · Hiperplasia prostática benigna","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p25.jpg"]},{"id":"lam-hiperplasia_prostatica_f03","t":"Láminas Final · Hiperplasia prostática benigna","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/hiperplasia_prostatica_f03.jpg","a":"Órgano: Próstata. Proceso: Adaptativo / Inflamatorio crónico. Alteraciones: Proliferación de glándulas benignas, con aumento del número de células en sectores; Se observan además dilataciones glandulares, invaginaciones papilares y áreas quísticas con cuerpos amiláceos; Se observa además infiltrado inflamatorio crónico sobreagregado. Dx: Hiperplasia prostática benigna / Prostatitis crónica.","x":"Fuente docente: diapositiva del «Repaso Final parte 1 · Turma G» de la Dra. Alicia González (PDF enviado el 25/11/2026). La imagen es la propia lámina de la diapositiva; la grafía se respetó, salvo erratas evidentes.","b":[{"o":"Próstata","p":"Adaptativo / Inflamatorio crónico","d":["Proliferación de glándulas benignas, con aumento del número de células en sectores","Se observan además dilataciones glandulares, invaginaciones papilares y áreas quísticas con cuerpos amiláceos","Se observa además infiltrado inflamatorio crónico sobreagregado"],"x":"Hiperplasia prostática benigna / Prostatitis crónica"}],"g":"19 · Hiperplasia prostática benigna","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p25.jpg"]},{"id":"lam-hiperplasia_prostatica_f04","t":"Láminas Final · Hiperplasia prostática benigna","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/hiperplasia_prostatica_f04.jpg","a":"Órgano: Próstata. Proceso: Adaptativo / Inflamatorio crónico. Alteraciones: Proliferación de glándulas benignas, con aumento del número de células en sectores; Se observan además dilataciones glandulares, invaginaciones papilares y áreas quísticas con cuerpos amiláceos; Se observa además infiltrado inflamatorio crónico sobreagregado. Dx: Hiperplasia prostática benigna / Prostatitis crónica.","x":"Fuente docente: diapositiva del «Repaso Final parte 1 · Turma G» de la Dra. Alicia González (PDF enviado el 25/11/2026). La imagen es la propia lámina de la diapositiva; la grafía se respetó, salvo erratas evidentes.","b":[{"o":"Próstata","p":"Adaptativo / Inflamatorio crónico","d":["Proliferación de glándulas benignas, con aumento del número de células en sectores","Se observan además dilataciones glandulares, invaginaciones papilares y áreas quísticas con cuerpos amiláceos","Se observa además infiltrado inflamatorio crónico sobreagregado"],"x":"Hiperplasia prostática benigna / Prostatitis crónica"}],"g":"19 · Hiperplasia prostática benigna","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p25.jpg"]},{"id":"lam-hiperplasia_prostatica_f05","t":"Láminas Final · Hiperplasia prostática benigna","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/hiperplasia_prostatica_f05.jpg","a":"Órgano: Próstata. Proceso: Adaptativo / Inflamatorio crónico. Alteraciones: Proliferación de glándulas benignas, con aumento del número de células en sectores; Se observan además dilataciones glandulares, invaginaciones papilares y áreas quísticas con cuerpos amiláceos; Se observa además infiltrado inflamatorio crónico sobreagregado. Dx: Hiperplasia prostática benigna / Prostatitis crónica.","x":"Fuente docente: diapositiva del «Repaso Final parte 1 · Turma G» de la Dra. Alicia González (PDF enviado el 25/11/2026). La imagen es la propia lámina de la diapositiva; la grafía se respetó, salvo erratas evidentes.","b":[{"o":"Próstata","p":"Adaptativo / Inflamatorio crónico","d":["Proliferación de glándulas benignas, con aumento del número de células en sectores","Se observan además dilataciones glandulares, invaginaciones papilares y áreas quísticas con cuerpos amiláceos","Se observa además infiltrado inflamatorio crónico sobreagregado"],"x":"Hiperplasia prostática benigna / Prostatitis crónica"}],"g":"19 · Hiperplasia prostática benigna","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p25.jpg"]},{"id":"lam-bocio_coloide_f01","t":"Láminas Final · Bocio coloide multinodular de glándula tiroides","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/bocio_coloide_f01.jpg","a":"Órgano: Glándula tiroides. Proceso: Adaptativo. Alteraciones: Folículos dilatados de tamaño variable, aplanado en sectores e hiperplásico en otros; Se observa además áreas de hemorragia. Dx: Bocio coloide multinodular.","x":"Fuente docente: diapositiva del «Repaso Final parte 1 · Turma G» de la Dra. Alicia González (PDF enviado el 25/11/2026). La imagen es la propia lámina de la diapositiva; la grafía se respetó, salvo erratas evidentes.","b":[{"o":"Glándula tiroides","p":"Adaptativo","d":["Folículos dilatados de tamaño variable, aplanado en sectores e hiperplásico en otros","Se observa además áreas de hemorragia"],"x":"Bocio coloide multinodular"}],"g":"20 · Bocio coloide multinodular","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p31.jpg"]},{"id":"lam-bocio_coloide_f02","t":"Láminas Final · Bocio coloide multinodular de glándula tiroides","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/bocio_coloide_f02.jpg","a":"Órgano: Glándula tiroides. Proceso: Adaptativo. Alteraciones: Folículos dilatados de tamaño variable, aplanado en sectores e hiperplásico en otros; Se observa además áreas de hemorragia. Dx: Bocio coloide multinodular.","x":"Fuente docente: diapositiva del «Repaso Final parte 1 · Turma G» de la Dra. Alicia González (PDF enviado el 25/11/2026). La imagen es la propia lámina de la diapositiva; la grafía se respetó, salvo erratas evidentes.","b":[{"o":"Glándula tiroides","p":"Adaptativo","d":["Folículos dilatados de tamaño variable, aplanado en sectores e hiperplásico en otros","Se observa además áreas de hemorragia"],"x":"Bocio coloide multinodular"}],"g":"20 · Bocio coloide multinodular","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p31.jpg"]},{"id":"lam-hipertrofia_cardiaca_f01","t":"Láminas Final · Hipertrofia cardíaca","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/hipertrofia_cardiaca_f01.jpg","a":"Órgano: Corazón. Proceso: Adaptativo. Alteraciones: Tejido muscular cardíaco con células hipertróficas (cardiomiocitos), anormalmente ramificados, con núcleos hipercromáticos y agrandados, de disposición irregular; Se observan además áreas de fibrosis cicatricial y pigmentos de lipofucsina. Dx: Hipertrofia cardíaca.","x":"Fuente docente: diapositiva del «Repaso Final parte 1 · Turma G» de la Dra. Alicia González (PDF enviado el 25/11/2026). La imagen es la propia lámina de la diapositiva; la grafía se respetó, salvo erratas evidentes.","b":[{"o":"Corazón","p":"Adaptativo","d":["Tejido muscular cardíaco con células hipertróficas (cardiomiocitos), anormalmente ramificados, con núcleos hipercromáticos y agrandados, de disposición irregular","Se observan además áreas de fibrosis cicatricial y pigmentos de lipofucsina"],"x":"Hipertrofia cardíaca"}],"g":"21 · Hipertrofia cardíaca","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p34.jpg"]},{"id":"lam-hipertrofia_cardiaca_f02","t":"Láminas Final · Hipertrofia cardíaca","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/hipertrofia_cardiaca_f02.jpg","a":"Órgano: Corazón. Proceso: Adaptativo. Alteraciones: Tejido muscular cardíaco con células hipertróficas (cardiomiocitos), anormalmente ramificados, con núcleos hipercromáticos y agrandados, de disposición irregular; Se observan además áreas de fibrosis cicatricial y pigmentos de lipofucsina. Dx: Hipertrofia cardíaca.","x":"Fuente docente: diapositiva del «Repaso Final parte 1 · Turma G» de la Dra. Alicia González (PDF enviado el 25/11/2026). La imagen es la propia lámina de la diapositiva; la grafía se respetó, salvo erratas evidentes.","b":[{"o":"Corazón","p":"Adaptativo","d":["Tejido muscular cardíaco con células hipertróficas (cardiomiocitos), anormalmente ramificados, con núcleos hipercromáticos y agrandados, de disposición irregular","Se observan además áreas de fibrosis cicatricial y pigmentos de lipofucsina"],"x":"Hipertrofia cardíaca"}],"g":"21 · Hipertrofia cardíaca","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p34.jpg"]},{"id":"lam-hipertrofia_cardiaca_f03","t":"Láminas Final · Hipertrofia cardíaca","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/aulas/flashcards/img/final/hipertrofia_cardiaca_f03.jpg","a":"Órgano: Corazón. Proceso: Adaptativo. Alteraciones: Tejido muscular cardíaco con células hipertróficas (cardiomiocitos), anormalmente ramificados, con núcleos hipercromáticos y agrandados, de disposición irregular; Se observan además áreas de fibrosis cicatricial y pigmentos de lipofucsina. Dx: Hipertrofia cardíaca.","x":"Fuente docente: diapositiva del «Repaso Final parte 1 · Turma G» de la Dra. Alicia González (PDF enviado el 25/11/2026). La imagen es la propia lámina de la diapositiva; la grafía se respetó, salvo erratas evidentes.","b":[{"o":"Corazón","p":"Adaptativo","d":["Tejido muscular cardíaco con células hipertróficas (cardiomiocitos), anormalmente ramificados, con núcleos hipercromáticos y agrandados, de disposición irregular","Se observan además áreas de fibrosis cicatricial y pigmentos de lipofucsina"],"x":"Hipertrofia cardíaca"}],"g":"21 · Hipertrofia cardíaca","fd":["/aulas/flashcards/img/final/repaso/repaso-final1-p34.jpg"]}]},
  "anatopato/laminario": {
    nome: "Laminario completo (tabla de la cátedra)", curto: "Laminario", ordem: 3, fonte: "Tabla «LAMINARIOS TOTAL CORRIGIDO» (ÓRGANO, PROCESO, DESCRIPCIÓN, DX)", area: "pratica",
    cartoes: [
      {"id":"lam-t3","t":"Láminas Laminario · Adenoma pleomorfo de glándula parótida","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-03.jpg","a":"Órgano: Glándula parótida. Proceso: Neoplasia benigna. Alteraciones: Tejido mixoide, estroma, cápsulas fibrosas; Células epiteliales y mioepiteliales; Sin atipia; pseudoquistes. Dx: Adenoma pleomorfo de glándula parótida.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Glándula parótida","p":"Neoplasia benigna","d":["Tejido mixoide, estroma, cápsulas fibrosas","Células epiteliales y mioepiteliales","Sin atipia; pseudoquistes"],"x":"Adenoma pleomorfo de glándula parótida"}],"g":"Neoplasias"},
      {"id":"lam-t4","t":"Láminas Laminario · Carcinoma epidermoide de lengua","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-04.jpg","a":"Órgano: Lengua. Proceso: Neoplasia maligna. Alteraciones: Perlas de queratina, hiperqueratosis, acantosis; Rosetas de queratina (globos córneos), papilas filiformes; Nidos de células neoplásicas malignas con atipia. Dx: Carcinoma epidermoide de lengua.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Lengua","p":"Neoplasia maligna","d":["Perlas de queratina, hiperqueratosis, acantosis","Rosetas de queratina (globos córneos), papilas filiformes","Nidos de células neoplásicas malignas con atipia"],"x":"Carcinoma epidermoide de lengua"}],"g":"Neoplasias"},
      {"id":"lam-t6","t":"Láminas Laminario · Carcinoma epidermoide de esófago","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-06.jpg","a":"Órgano: Esófago. Proceso: Neoplasia maligna. Alteraciones: Proliferación neoplásica maligna agrupada; Nidos sólidos con atipias; coilocitos; Perlas de queratina, hiperqueratosis. Dx: Carcinoma epidermoide de esófago.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Esófago","p":"Neoplasia maligna","d":["Proliferación neoplásica maligna agrupada","Nidos sólidos con atipias; coilocitos","Perlas de queratina, hiperqueratosis"],"x":"Carcinoma epidermoide de esófago"}],"g":"Neoplasias"},
      {"id":"lam-t7","t":"Láminas Laminario · Carcinoma gástrico de tipo difuso (Lauren)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-07.jpg","a":"Órgano: Estómago. Proceso: Neoplasia maligna. Alteraciones: Células en anillo de sello, patrón difuso (pérdida de cadherina E); Desmoplasia (aumento del tejido conjuntivo, colágeno); Células neoplásicas difusas con pleomorfismo e hipercromasia. Dx: Carcinoma gástrico de tipo difuso (Lauren).","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Estómago","p":"Neoplasia maligna","d":["Células en anillo de sello, patrón difuso (pérdida de cadherina E)","Desmoplasia (aumento del tejido conjuntivo, colágeno)","Células neoplásicas difusas con pleomorfismo e hipercromasia"],"x":"Carcinoma gástrico de tipo difuso (Lauren)"}],"g":"Neoplasias"},
      {"id":"lam-t8","t":"Láminas Laminario · Gastritis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-08.jpg","a":"Órgano: Estómago. Proceso: Inflamación crónica. Alteraciones: Atrofia de la mucosa, submucosa y glándulas gástricas; Infiltrado linfocitario, angiogénesis y fibrosis; Células parietales; ulceración o erosión. Dx: Gastritis crónica.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Estómago","p":"Inflamación crónica","d":["Atrofia de la mucosa, submucosa y glándulas gástricas","Infiltrado linfocitario, angiogénesis y fibrosis","Células parietales; ulceración o erosión"],"x":"Gastritis crónica"}],"g":"Inflamaciones"},
      {"id":"lam-t9","t":"Láminas Laminario · Enfermedad de Crohn","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-09.jpg","a":"Órgano: Intestino delgado (íleon). Proceso: Inflamación crónica granulomatosa. Alteraciones: Afectación transmural de todas las capas; fibrosis; Úlcera «en cuchillo», infiltrado linfocitario, distorsión de las criptas; Linfangiectasia; hiperplasia de células de Paneth. Dx: Enfermedad de Crohn.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Intestino delgado (íleon)","p":"Inflamación crónica granulomatosa","d":["Afectación transmural de todas las capas; fibrosis","Úlcera «en cuchillo», infiltrado linfocitario, distorsión de las criptas","Linfangiectasia; hiperplasia de células de Paneth"],"x":"Enfermedad de Crohn"}],"g":"Inflamaciones"},
      {"id":"lam-t11","t":"Láminas Laminario · Pancreatitis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-11.jpg","a":"Órgano: Páncreas. Proceso: Inflamación crónica. Alteraciones: Atrofia y pérdida acinar; fibrosis; Infiltrado de linfocitos (nidos de linfocitos); Islotes de Langerhans hipertrofiados; angiogénesis. Dx: Pancreatitis crónica.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Páncreas","p":"Inflamación crónica","d":["Atrofia y pérdida acinar; fibrosis","Infiltrado de linfocitos (nidos de linfocitos)","Islotes de Langerhans hipertrofiados; angiogénesis"],"x":"Pancreatitis crónica"}],"g":"Inflamaciones"},
      {"id":"lam-t12","t":"Láminas Laminario · Adenocarcinoma de páncreas moderadamente diferenciado (grado II)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-12.jpg","a":"Órgano: Páncreas. Proceso: Neoplasia maligna. Alteraciones: Infiltrado inflamatorio; Fibrosis, angiogénesis; Glándulas malignas con proyección. Dx: Adenocarcinoma de páncreas moderadamente diferenciado (grado II).","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Páncreas","p":"Neoplasia maligna","d":["Infiltrado inflamatorio","Fibrosis, angiogénesis","Glándulas malignas con proyección"],"x":"Adenocarcinoma de páncreas moderadamente diferenciado (grado II)"}],"g":"Neoplasias"},
      {"id":"lam-t14","t":"Láminas Laminario · Hepatocarcinoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-14.jpg","a":"Órgano: Hígado. Proceso: Neoplasia maligna. Alteraciones: Hepatocitos con atipias; Patrón de crecimiento en cordones; Células eosinófilas. Dx: Hepatocarcinoma.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Hígado","p":"Neoplasia maligna","d":["Hepatocitos con atipias","Patrón de crecimiento en cordones","Células eosinófilas"],"x":"Hepatocarcinoma"}],"g":"Neoplasias"},
      {"id":"lam-t16","t":"Láminas Laminario · Tumor de Wilms (nefroblastoma)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-16.jpg","a":"Órgano: Riñón. Proceso: Neoplasia maligna. Alteraciones: Componente blastematoso; Componente epitelial; Componente estromal. Dx: Tumor de Wilms (nefroblastoma).","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Riñón","p":"Neoplasia maligna","d":["Componente blastematoso","Componente epitelial","Componente estromal"],"x":"Tumor de Wilms (nefroblastoma)"}],"g":"Neoplasias"},
      {"id":"lam-t17","t":"Láminas Laminario · Endometriosis en trompa uterina","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-17.jpg","a":"Órgano: Trompa uterina. Proceso: Inflamación crónica. Alteraciones: Glándulas endometriales benignas; Estroma denso. Dx: Endometriosis en trompa uterina.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Trompa uterina","p":"Inflamación crónica","d":["Glándulas endometriales benignas","Estroma denso"],"x":"Endometriosis en trompa uterina"}],"g":"Inflamaciones"},
      {"id":"lam-t18","t":"Láminas Laminario · Cistoadenoma mucinoso","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-18.jpg","a":"Órgano: Ovario. Proceso: Neoplasia benigna. Alteraciones: Dilataciones quísticas; Epitelio cilíndrico ciliado; Componente homogéneo que corresponde a mucina. Dx: Cistoadenoma mucinoso.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Ovario","p":"Neoplasia benigna","d":["Dilataciones quísticas","Epitelio cilíndrico ciliado","Componente homogéneo que corresponde a mucina"],"x":"Cistoadenoma mucinoso"}],"g":"Neoplasias"},
      {"id":"lam-t19","t":"Láminas Laminario · Cervicitis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-19.jpg","a":"Órgano: Cérvix (cuello uterino). Proceso: Inflamación crónica. Alteraciones: Atipia o cambios citopáticos (coilocitos); Abundante infiltrado inflamatorio crónico. Dx: Cervicitis crónica.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Cérvix (cuello uterino)","p":"Inflamación crónica","d":["Atipia o cambios citopáticos (coilocitos)","Abundante infiltrado inflamatorio crónico"],"x":"Cervicitis crónica"}],"g":"Inflamaciones"},
      {"id":"lam-t20","t":"Láminas Laminario · Condiloma acuminado","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-20.jpg","a":"Órgano: Vulva. Proceso: Neoplasia benigna. Alteraciones: Arquitectura verrugosa; Acantosis, papilomatosis, hiperqueratosis; Células con cambios citopáticos (coilocitos). Dx: Condiloma acuminado.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Vulva","p":"Neoplasia benigna","d":["Arquitectura verrugosa","Acantosis, papilomatosis, hiperqueratosis","Células con cambios citopáticos (coilocitos)"],"x":"Condiloma acuminado"}],"g":"Neoplasias"},
      {"id":"lam-t21","t":"Láminas Laminario · Carcinoma escamoso de cuello uterino","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-21.jpg","a":"Órgano: Cérvix (cuello uterino). Proceso: Neoplasia maligna. Alteraciones: Proliferación celular maligna en nidos; Escasos puentes intercelulares; Pleomorfismo marcado; No se observa queratinización. Dx: Carcinoma escamoso de cuello uterino.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Cérvix (cuello uterino)","p":"Neoplasia maligna","d":["Proliferación celular maligna en nidos","Escasos puentes intercelulares","Pleomorfismo marcado","No se observa queratinización"],"x":"Carcinoma escamoso de cuello uterino"}],"g":"Neoplasias"},
      {"id":"lam-t22","t":"Láminas Laminario · Teratoma ovárico maduro","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-22.jpg","a":"Órgano: Ovario. Proceso: Neoplasia benigna (mixta). Alteraciones: Tejido epitelial; Glándulas sebáceas; Glándulas sudoríparas; Folículos pilosos; Tejido adiposo. Dx: Teratoma ovárico maduro.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Ovario","p":"Neoplasia benigna-mixta","d":["Tejido epitelial","Glándulas sebáceas","Glándulas sudoríparas","Folículos pilosos","Tejido adiposo"],"x":"Teratoma ovárico maduro"}],"g":"Neoplasias"},
      {"id":"lam-t25","t":"Láminas Laminario · Seminoma","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario/lam-25.jpg","a":"Órgano: Testículo. Proceso: Neoplasia maligna. Alteraciones: Proliferación neoplásica de tipo germinal, en nidos; Células cúbicas a poliédricas de citoplasma claro, nucléolos grandes; Tabiques de tejido conectivo con linfocitos. Dx: Seminoma.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Testículo","p":"Neoplasia maligna","d":["Proliferación neoplásica de tipo germinal, en nidos","Células cúbicas a poliédricas de citoplasma claro, nucléolos grandes","Tabiques de tejido conectivo con linfocitos"],"x":"Seminoma"}],"g":"Neoplasias"},
      {"id":"lam-t26","t":"Láminas Laminario · Duodenitis crónica","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario2/nuevo-01.jpg","a":"Órgano: Duodeno. Proceso: Inflamación crónica. Alteraciones: Erosión del epitelio; Infiltrado linfoplasmocitario en la lámina propia; Hiperplasia de las glándulas de Brunner. Dx: Duodenitis crónica.","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Duodeno","p":"Inflamación cronica","d":["Erosión del epitelio","Infiltrado linfoplasmocitario en la lámina propia","Hiperplasia de las glándulas de Brunner"],"x":"Duodenitis crónica"}],"g":"Inflamaciones"},
      {"id":"lam-t27","t":"Láminas Laminario · Enfermedad celíaca (Marsh tipo 2)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario2/nuevo-02.jpg","a":"Órgano: Duodeno. Proceso: Inflamación crónica. Alteraciones: Mucosa duodenal conservada; Numerosos linfocitos intraepiteliales; Proceso inflamatorio crónico en la lámina propia. Dx: Enfermedad celíaca (Marsh tipo 2).","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Duodeno","p":"Inflamación crónica","d":["Mucosa duodenal conservada","Numerosos linfocitos intraepiteliales","Proceso inflamatorio crónico en la lámina propia"],"x":"Enfermedad celíaca (Marsh tipo 2)"}],"g":"Inflamaciones"},
      {"id":"lam-t28","t":"Láminas Laminario · Adenocarcinoma gástrico de tipo intestinal (Lauren)","q":"Observe la lámina y diga: órgano, proceso, alteraciones (descripción) y diagnóstico presuntivo.","img":"/mapas/img/laminario2/nuevo-03.jpg","a":"Órgano: Estómago. Proceso: Neoplasia maligna. Alteraciones: Proliferación de células neoplásicas malignas con atipia moderada; Patrón glandular. Dx: Adenocarcinoma gástrico de tipo intestinal (Lauren).","x":"Tabla «Laminarios total corregido» de la cátedra.","b":[{"o":"Estómago","p":"Neoplasia maligna","d":["Proliferación de células neoplásicas malignas con atipia moderada","Patrón glandular"],"x":"Adenocarcinoma gástrico de tipo intestinal (Lauren)"}],"g":"Neoplasias"}
    ]
  },
  "anatopato/p2-videos": {
    nome: "Videos de la práctica (P2)", curto: "Videos P2", ordem: 4, fonte: "Videos de la carpeta LAMINARIO P2 del Drive de la turma", area: "pratica",
    cartoes: [
      {"id":"video-1","t":"Video P2 · ESTEATOSE – lámina recorrida (video 1)","q":"Mire el video de la práctica y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","video":"11Pv0klDME1wl_mRF_rV7IJDRrbZIVLit","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Video de la carpeta LAMINARIO P2 (se abre desde Drive; puede demorar en cargar).","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}]},
      {"id":"video-2","t":"Video P2 · ESTEATOSE – lámina recorrida (video 2)","q":"Mire el video de la práctica y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","video":"17mOKWoRdG8Wnpsu2kP5onr2q-n-KYTeF","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Video de la carpeta LAMINARIO P2 (se abre desde Drive; puede demorar en cargar).","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}]},
      {"id":"video-3","t":"Video P2 · ESTEATOSE – lámina recorrida (video 3)","q":"Mire el video de la práctica y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","video":"1cKjA68jYLtcz80S4FALHxlDDrUdxW-EN","a":"Órgano: Hígado. Proceso: Acúmulos intracelulares. Alteraciones: Histoarquitectura alterada; Hepatocitos con vacuolas lipídicas; Triglicéridos. Dx: Esteatosis hepática.","x":"Video de la carpeta LAMINARIO P2 (se abre desde Drive; puede demorar en cargar).","b":[{"o":"Hígado","p":"Acúmulos Intracelulares","d":["Histoarquitectura alterada","Hepatocitos con vacuolas lipídicas","Triglicéridos"],"x":"Esteatosis hepática"}]},
      {"id":"video-4","t":"Video P2 · Explicación: colesterolosis y aterosclerosis","q":"Mire el video de la práctica y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","video":"1E4XHJockCiHiuyt9vDUKKvmxSpEmWvui","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis. // Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Video de la carpeta LAMINARIO P2 (se abre desde Drive; puede demorar en cargar). Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis","t":"Colesterolosis"},{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis","t":"Aterosclerosis"}]},
      {"id":"video-5","t":"Video P2 · Colesterolosis y aterosclerosis (video de la práctica)","q":"Mire el video de la práctica y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","video":"11DKZNlgJfMARsz5pQp2wazxekpYrBVFL","a":"Órgano: Vesícula biliar. Proceso: Acúmulos intracelulares. Alteraciones: Macrófagos espumosos cargados de colesterol; En la lámina propia. Dx: Colesterolosis. // Órgano: Vaso sanguíneo (arteria). Proceso: Acúmulos intracelulares. Alteraciones: Hendiduras de colesterol; Macrófagos espumosos cargados de lípidos; Áreas de calcificación distrófica. Dx: Aterosclerosis.","x":"Video de la carpeta LAMINARIO P2 (se abre desde Drive; puede demorar en cargar). Placa de la íntima arterial con lípidos intra y extracelulares e inflamación crónica; verificar calcificación en cada campo.","b":[{"o":"Vesícula Biliar","p":"Acúmulos Intracelulares","d":["Macrófagos espumosos cargados de colesterol","En la lámina propia"],"x":"Colesterolosis","t":"Colesterolosis"},{"o":"Vaso sanguíneo","p":"Acúmulos intracelulares","d":["Hendiduras de colesterol","Macrófagos espumosos cargados de lípidos","Áreas de calcificación distrófica"],"x":"Aterosclerosis","t":"Aterosclerosis"}]},
      {"id":"video-6","t":"Video P2 · CORAZÓN – IAM – NECROSIS (video)","q":"Mire el video de la práctica y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","video":"1zqo3FkeiglNwm3Ue2EvU9R47xowP5T_6","a":"Órgano: Corazón. Proceso: Necrosis coagulativa isquémica. Alteraciones: Cardiomiocitos anucleados por cariólisis; Infiltrado de neutrófilos; Áreas de hemorragia. Dx: Infarto agudo de miocardio.","x":"Video de la carpeta LAMINARIO P2 (se abre desde Drive; puede demorar en cargar).","b":[{"o":"Corazón","p":"Necrosis coagulativa isquémica","d":["Cardiomiocitos anucleados por cariólisis","Infiltrado de neutrófilos","Áreas de hemorragia"],"x":"Infarto agudo de miocardio"}]},
      {"id":"video-7","t":"Video P2 · OVARIO – TUBERCULOSIS – NECROSIS (video)","q":"Mire el video de la práctica y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","video":"1aM877JMpAhGOu8A4IJeEGsqiqzp6ixch","a":"Órgano: Ovario. Proceso: Inflamatorio crónico granulomatoso / necrosis caseosa. Alteraciones: Linfocitos; Células epitelioides; Células plasmáticas; Fibroblastos; Células gigantes multinucleadas de tipo Langhans; Necrosis caseosa. Dx: Tuberculosis.","x":"Video de la carpeta LAMINARIO P2 (se abre desde Drive; puede demorar en cargar).","b":[{"o":"Ovario","p":"Inflamatorio Crónico granulomatoso/necrosis caseosa","d":["Linfocitos","Células epitelioides","Células plasmáticas","Fibroblastos","Células gigantes multinucleadas de tipo Langhans","Necrosis caseosa"],"x":"Tuberculosis"}]}
    ]
  },
  "anatopato/p2-sin-rotulo": {
    nome: "Fotos sin rótulo (a identificar)", curto: "Sin rótulo", ordem: 5, fonte: "Fotos de la carpeta LAMINARIO P2 sin nombre de lámina (IMG_xxxx y FullSizeRender); no hay respuesta oficial", area: "pratica",
    cartoes: [
      {"id":"sr-1","t":"Foto sin rótulo · 1c1i8HZGJT4hEcOaXGxC8vyIkUnxuu5a9","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1c1i8HZGJT4hEcOaXGxC8vyIkUnxuu5a9."},
      {"id":"sr-2","t":"Foto sin rótulo · 14fr2pC9Wn3GpgVx-TyPkluZ_K0dnby_u","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 14fr2pC9Wn3GpgVx-TyPkluZ_K0dnby_u."},
      {"id":"sr-3","t":"Foto sin rótulo · 19U7nWrM9YZgx5QOprxcst-vaMJkpYW6Z","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 19U7nWrM9YZgx5QOprxcst-vaMJkpYW6Z."},
      {"id":"sr-4","t":"Foto sin rótulo · 1I1wQ6lnQLxMC7sjvObxUp9UZwUMJFM8u","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1I1wQ6lnQLxMC7sjvObxUp9UZwUMJFM8u."},
      {"id":"sr-5","t":"Foto sin rótulo · 1Rb_ANbxCi8n1E4XPQoDx3QurCmDqvJIX","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1Rb_ANbxCi8n1E4XPQoDx3QurCmDqvJIX."},
      {"id":"sr-6","t":"Foto sin rótulo · 1MHrRhT_d59S9mY31gz9iMJ-Y2BguFBzb","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1MHrRhT_d59S9mY31gz9iMJ-Y2BguFBzb."},
      {"id":"sr-7","t":"Foto sin rótulo · 1xNmZWmnxE4LmzJzMMcDmCAMCGgMWmo3L","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1xNmZWmnxE4LmzJzMMcDmCAMCGgMWmo3L."},
      {"id":"sr-8","t":"Foto sin rótulo · 16bEerQlm3hNdNv3Vbu490QgemMkHctI9","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 16bEerQlm3hNdNv3Vbu490QgemMkHctI9."},
      {"id":"sr-9","t":"Foto sin rótulo · 1Jqxwir5bUIMqWuatZdum97wM_-cFMWV5","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1Jqxwir5bUIMqWuatZdum97wM_-cFMWV5."},
      {"id":"sr-10","t":"Foto sin rótulo · 1BoBmo8_s8whrgoXnVOkQ1n76K2i6D98N","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1BoBmo8_s8whrgoXnVOkQ1n76K2i6D98N."},
      {"id":"sr-11","t":"Foto sin rótulo · 1-3YhaNKUMOaqN8PY6SXhq2X8Qz8nfgeM","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1-3YhaNKUMOaqN8PY6SXhq2X8Qz8nfgeM."},
      {"id":"sr-12","t":"Foto sin rótulo · 1M1BbTnTJ8oPAciUqB0glD8MtVPqZ1n4j","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1M1BbTnTJ8oPAciUqB0glD8MtVPqZ1n4j."},
      {"id":"sr-13","t":"Foto sin rótulo · 1TKT9jow2092wZ3tv_SCrF30Q2QA6Krka","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1TKT9jow2092wZ3tv_SCrF30Q2QA6Krka."},
      {"id":"sr-14","t":"Foto sin rótulo · 1qWFICYGAdvGjkDtPmtlORfsT5wT2Xye3","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1qWFICYGAdvGjkDtPmtlORfsT5wT2Xye3."},
      {"id":"sr-15","t":"Foto sin rótulo · 1H10RSCk0LOw_kDpo7LByzViuzgGErU7v","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1H10RSCk0LOw_kDpo7LByzViuzgGErU7v."},
      {"id":"sr-16","t":"Foto sin rótulo · 1OkXY7kiDz08ui71J88qmRANA7WbLtiK1","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1OkXY7kiDz08ui71J88qmRANA7WbLtiK1."},
      {"id":"sr-17","t":"Foto sin rótulo · 18I8bJKSwI-HeBiMaYZrKJm87sqxaOjLH","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 18I8bJKSwI-HeBiMaYZrKJm87sqxaOjLH."},
      {"id":"sr-18","t":"Foto sin rótulo · 1-gSyEhb0gbsTu2NSEYZqFmO7FEAJGSZ4","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1-gSyEhb0gbsTu2NSEYZqFmO7FEAJGSZ4."},
      {"id":"sr-19","t":"Foto sin rótulo · 1dHFvMNiVfLbAVKWoetvdpZr_f4eflVrP","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1dHFvMNiVfLbAVKWoetvdpZr_f4eflVrP."},
      {"id":"sr-20","t":"Foto sin rótulo · 1CYSsC_ahfkZUndwwae28JOpiE44qODbs","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1CYSsC_ahfkZUndwwae28JOpiE44qODbs."},
      {"id":"sr-21","t":"Foto sin rótulo · 1g6ljPvPa4wyk0Rvz-ahTFvmTx1c7bJWn","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1g6ljPvPa4wyk0Rvz-ahTFvmTx1c7bJWn."},
      {"id":"sr-22","t":"Foto sin rótulo · 1kVC2LXPehOpEdG9249KZV-1ASVZgLbyN","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1kVC2LXPehOpEdG9249KZV-1ASVZgLbyN."},
      {"id":"sr-23","t":"Foto sin rótulo · 1_Z_8gXF-sIsZahui4eOXZvOO1Irr455o","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1_Z_8gXF-sIsZahui4eOXZvOO1Irr455o."},
      {"id":"sr-24","t":"Foto sin rótulo · 1W55XFzIQI6FmN5IHcuXXCLKurETp2eg3","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1W55XFzIQI6FmN5IHcuXXCLKurETp2eg3."},
      {"id":"sr-25","t":"Foto sin rótulo · 1LrfY0J21CflYZfQ7CbDbEpA11z-k9YgE","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1LrfY0J21CflYZfQ7CbDbEpA11z-k9YgE."},
      {"id":"sr-26","t":"Foto sin rótulo · 1u_StlMYYTJxSwDfs2OTAk-egI9oYysAq","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1u_StlMYYTJxSwDfs2OTAk-egI9oYysAq."},
      {"id":"sr-27","t":"Foto sin rótulo · 1SFLMrniIyCDwvTaLAznxC1KyLGTl-_GS","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1SFLMrniIyCDwvTaLAznxC1KyLGTl-_GS."},
      {"id":"sr-28","t":"Foto sin rótulo · 1suWgt0UGogOyrpy4u52wHbMAW9kL5oTo","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1suWgt0UGogOyrpy4u52wHbMAW9kL5oTo."},
      {"id":"sr-29","t":"Foto sin rótulo · 1v4CkDeiEwTslN1gNYcZVjKsoSWk50lRO","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1v4CkDeiEwTslN1gNYcZVjKsoSWk50lRO."},
      {"id":"sr-30","t":"Foto sin rótulo · 1i8pI_kdF-neEjuLrn8xiexzC_xTn81zp","q":"Esta foto no tiene rótulo en la carpeta. Mírela y diga: órgano, proceso, alteraciones y diagnóstico presuntivo.","img":"https://drive.google.com/thumbnail?id=undefined&sz=w1000","a":"No hay respuesta oficial: la carpeta LAMINARIO P2 no dice qué lámina es esta foto. Compárela con las demás láminas o pregunte a la cátedra.","x":"Archivo: 1i8pI_kdF-neEjuLrn8xiexzC_xTn81zp."}
    ]
  }
};

/* Referencias visuales P2: separadas de las 143 fichas originales. */
window.SINUS_CARTOES["anatopato/p2-referencias"] = {
  "nome": "P2 · Referencias visuales y slides",
  "curto": "P2 · Imágenes",
  "area": "pratica",
  "ordem": 3,
  "fonte": "Slides de la Dra. Alicia González (Drive docente) y PDF complementario enviado por el alumno. Las páginas ilustradas no equivalen a nuevas preparaciones histológicas.",
  "cartoes": [
    {
      "id": "p2ref-p02",
      "t": "Cirrosis y esteatosis",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p02.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "Compare órgano, proceso y alteraciones; priorice el gabarito de la profesora para la P2. La imagen reproduce una página de referencia, no una validación individual de las fotos del Drive.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 2, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2ref-p03",
      "t": "IAM y tuberculosis pulmonar",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p03.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "La tuberculosis de esta página está rotulada PULMÓN. La Clase 2, diapositiva 30, identifica OVARIO. Son materiales distintos: no trasladar el órgano de una referencia a la otra.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 3, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2ref-p04",
      "t": "Melanoma y colesterolosis",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p04.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "Compare órgano, proceso y alteraciones; priorice el gabarito de la profesora para la P2. La imagen reproduce una página de referencia, no una validación individual de las fotos del Drive.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 4, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2ref-p05",
      "t": "Apendicitis y pancreatitis crónica",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p05.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "La pancreatitis crónica aparece en este PDF auxiliar, pero no en la lista de diez temas del cuadro de P2. Se conserva como referencia complementaria.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 5, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2ref-p06",
      "t": "Pielonefritis crónica",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p06.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "Compare órgano, proceso y alteraciones; priorice el gabarito de la profesora para la P2. La imagen reproduce una página de referencia, no una validación individual de las fotos del Drive.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 6, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2ref-p07",
      "t": "Colecistitis crónica y Hashimoto",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p07.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "Compare órgano, proceso y alteraciones; priorice el gabarito de la profesora para la P2. La imagen reproduce una página de referencia, no una validación individual de las fotos del Drive.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 7, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2ref-p08",
      "t": "Aterosclerosis",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p08.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "La placa ateromatosa se forma en la íntima arterial; la expresión del PDF «entre íntima y media» no debe sustituir esa localización.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 8, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2ref-p09",
      "t": "Macroscopia: infartos renal, cardíaco e intestinal",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p09.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "Compare órgano, proceso y alteraciones; priorice el gabarito de la profesora para la P2. La imagen reproduce una página de referencia, no una validación individual de las fotos del Drive.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 9, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2ref-p10",
      "t": "Macroscopia: necrosis licuefactiva y gangrena",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p10.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "Compare órgano, proceso y alteraciones; priorice el gabarito de la profesora para la P2. La imagen reproduce una página de referencia, no una validación individual de las fotos del Drive.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 10, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2ref-p11",
      "t": "Macroscopia: necrosis caseosa y grasa",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p11.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "Compare órgano, proceso y alteraciones; priorice el gabarito de la profesora para la P2. La imagen reproduce una página de referencia, no una validación individual de las fotos del Drive.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 11, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2ref-p12",
      "t": "Macroscopia: colesterolosis, esteatosis y apendicitis",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p12.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "Compare órgano, proceso y alteraciones; priorice el gabarito de la profesora para la P2. La imagen reproduce una página de referencia, no una validación individual de las fotos del Drive.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 12, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2ref-p13",
      "t": "Pigmentos: xantelasma, antracosis y melanoma",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p13.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "La lesión palpebral amarillenta ilustrada corresponde a un xantelasma (tipo de xantoma). No confundir pigmentación exógena por carbón con melanina.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 13, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2ref-p14",
      "t": "Cirrosis: patrones micro y macronodular",
      "g": "1 · PDF complementar · Imágenes",
      "img": "/aulas/flashcards/img/p2/p2ref-p14.jpg",
      "q": "Referencia visual con rótulos: compare las imágenes con la descripción. No es una lámina nueva de evaluación.",
      "a": "El tamaño nodular describe un patrón morfológico; por sí solo no demuestra alcoholismo ni hepatitis vírica como causa.",
      "x": "Fuente: Anatopato 5° P2.pdf, página 14, enviado por el alumno. Material complementario; autoría docente no confirmada."
    },
    {
      "id": "p2doc-c2-p27",
      "t": "Gabarito docente · Clase 2 · diapositiva 27",
      "g": "2 · Slides da professora · Gabaritos",
      "img": "/aulas/flashcards/img/p2/p2doc-c2-p27.jpg",
      "q": "Lea la respuesta original de la profesora y compárela con las notas de revisión.",
      "a": "La descripción docente corresponde a la preparación de clase; no prueba que todos sus hallazgos sean visibles en cada fotografía.",
      "x": "Fuente primaria: Dra. Alicia González, Clase 2, diapositiva 27. https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view"
    },
    {
      "id": "p2doc-c2-p30",
      "t": "Gabarito docente · Clase 2 · diapositiva 30",
      "g": "2 · Slides da professora · Gabaritos",
      "img": "/aulas/flashcards/img/p2/p2doc-c2-p30.jpg",
      "q": "Lea la respuesta original de la profesora y compárela con las notas de revisión.",
      "a": "La descripción docente corresponde a la preparación de clase; no prueba que todos sus hallazgos sean visibles en cada fotografía.",
      "x": "Fuente primaria: Dra. Alicia González, Clase 2, diapositiva 30. https://drive.google.com/file/d/1RfsKKB8cX2BCq202hgTqJbbVRjUlae9y/view"
    },
    {
      "id": "p2doc-c3-p15",
      "t": "Gabarito docente · Clase 3 · diapositiva 15",
      "g": "2 · Slides da professora · Gabaritos",
      "img": "/aulas/flashcards/img/p2/p2doc-c3-p15.jpg",
      "q": "Lea la respuesta original de la profesora y compárela con las notas de revisión.",
      "a": "La descripción docente corresponde a la preparación de clase; no prueba que todos sus hallazgos sean visibles en cada fotografía.",
      "x": "Fuente primaria: Dra. Alicia González, Clase 3, diapositiva 15. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view"
    },
    {
      "id": "p2doc-c3-p16",
      "t": "Gabarito docente · Clase 3 · diapositiva 16",
      "g": "2 · Slides da professora · Gabaritos",
      "img": "/aulas/flashcards/img/p2/p2doc-c3-p16.jpg",
      "q": "Lea la respuesta original de la profesora y compárela con las notas de revisión.",
      "a": "La descripción docente corresponde a la preparación de clase; no prueba que todos sus hallazgos sean visibles en cada fotografía.",
      "x": "Fuente primaria: Dra. Alicia González, Clase 3, diapositiva 16. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view"
    },
    {
      "id": "p2doc-c3-p17",
      "t": "Gabarito docente · Clase 3 · diapositiva 17",
      "g": "2 · Slides da professora · Gabaritos",
      "img": "/aulas/flashcards/img/p2/p2doc-c3-p17.jpg",
      "q": "Lea la respuesta original de la profesora y compárela con las notas de revisión.",
      "a": "La descripción docente corresponde a la preparación de clase; no prueba que todos sus hallazgos sean visibles en cada fotografía.",
      "x": "Fuente primaria: Dra. Alicia González, Clase 3, diapositiva 17. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view"
    },
    {
      "id": "p2doc-c3-p18",
      "t": "Gabarito docente · Clase 3 · diapositiva 18",
      "g": "2 · Slides da professora · Gabaritos",
      "img": "/aulas/flashcards/img/p2/p2doc-c3-p18.jpg",
      "q": "Lea la respuesta original de la profesora y compárela con las notas de revisión.",
      "a": "El cuadro usa acúmulos intracelulares por la melanina; la diapositiva 19 define melanoma como tumor maligno del melanocito.",
      "x": "Fuente primaria: Dra. Alicia González, Clase 3, diapositiva 18. https://drive.google.com/file/d/1UBffITbLRxYZstiZlVTuhNQrt4FWtt_2/view"
    },
    {
      "id": "p2doc-c4-p5",
      "t": "Gabarito docente · Clase 4 · diapositiva 5",
      "g": "2 · Slides da professora · Gabaritos",
      "img": "/aulas/flashcards/img/p2/p2doc-c4-p5.jpg",
      "q": "Lea la respuesta original de la profesora y compárela con las notas de revisión.",
      "a": "La descripción docente corresponde a la preparación de clase; no prueba que todos sus hallazgos sean visibles en cada fotografía.",
      "x": "Fuente primaria: Dra. Alicia González, Clase 4, diapositiva 5. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view"
    },
    {
      "id": "p2doc-c4-p9",
      "t": "Gabarito docente · Clase 4 · diapositiva 9",
      "g": "2 · Slides da professora · Gabaritos",
      "img": "/aulas/flashcards/img/p2/p2doc-c4-p9.jpg",
      "q": "Lea la respuesta original de la profesora y compárela con las notas de revisión.",
      "a": "La descripción docente corresponde a la preparación de clase; no prueba que todos sus hallazgos sean visibles en cada fotografía.",
      "x": "Fuente primaria: Dra. Alicia González, Clase 4, diapositiva 9. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view"
    },
    {
      "id": "p2doc-c4-p14",
      "t": "Gabarito docente · Clase 4 · diapositiva 14",
      "g": "2 · Slides da professora · Gabaritos",
      "img": "/aulas/flashcards/img/p2/p2doc-c4-p14.jpg",
      "q": "Lea la respuesta original de la profesora y compárela con las notas de revisión.",
      "a": "La descripción docente corresponde a la preparación de clase; no prueba que todos sus hallazgos sean visibles en cada fotografía.",
      "x": "Fuente primaria: Dra. Alicia González, Clase 4, diapositiva 14. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view"
    },
    {
      "id": "p2doc-c4-p19",
      "t": "Gabarito docente · Clase 4 · diapositiva 19",
      "g": "2 · Slides da professora · Gabaritos",
      "img": "/aulas/flashcards/img/p2/p2doc-c4-p19.jpg",
      "q": "Lea la respuesta original de la profesora y compárela con las notas de revisión.",
      "a": "La descripción docente corresponde a la preparación de clase; no prueba que todos sus hallazgos sean visibles en cada fotografía.",
      "x": "Fuente primaria: Dra. Alicia González, Clase 4, diapositiva 19. https://drive.google.com/file/d/1LLXnUTHG9aku2ynPLAkP7NU7kryi7slk/view"
    }
  ]
};

/* SINUS: integração Laminário — vídeos e referências dentro da experiência principal, sem categorias separadas */
(function () {
  var D = window.SINUS_CARTOES;
  if (!D || !D['anatopato/p2']) return;
  var p2 = D['anatopato/p2'];
  var vids = (D['anatopato/p2-videos'] && D['anatopato/p2-videos'].cartoes) || [];
  vids.forEach(function (v) {
    if (!p2.cartoes.some(function (c) { return c.id === v.id; })) {
      var copy = Object.assign({}, v, { g: 'Vídeos' });
      p2.cartoes.push(copy);
    }
  });
  // Esconde categorias separadas da navegação (conteúdo preservado nos dados)
  ['anatopato/p2-videos', 'anatopato/p2-referencias', 'anatopato/p2-sin-rotulo'].forEach(function (k) {
    if (D[k]) D[k]._oculto = true;
  });
  // P2 segue como período dentro do Laminário. Os vídeos não entram na contagem de fotos.
  p2.curto = 'P2';
  var fotosP2 = p2.cartoes.filter(function (c) { return !c.video && c.g !== 'Vídeos'; }).length;
  p2.nome = 'Lâminas da P2 · ' + fotosP2 + ' fotos';
  if (D['anatopato/final']) {
    D['anatopato/final'].curto = 'Final';
    D['anatopato/final'].ordem = 3;
  }
  if (D['anatopato/laminario']) D['anatopato/laminario'].ordem = 4;
})();
/* >>> farmacologia/gimenez · gerado por gerar.mjs (Apostila SINUS P2) */
window.SINUS_CARTOES = window.SINUS_CARTOES || {};
window.SINUS_CARTOES["farmacologia/gimenez"] = {
 "nome": "Dr. Cristhiam Giménez · Apostila P2",
 "fonte": "Apostila SINUS · Farmacologia P2 (Clases 6 a 9)",
 "area": "teoria",
 "cartoes": [
  {
   "id": "ap-m1-1",
   "g": "SNA e receptores",
   "t": "Clase 6 · SNA e receptores",
   "q": "Qual é o neurotransmissor das fibras pré-ganglionares de simpático e parassimpático?",
   "a": "Acetilcolina (ACh), que atua em receptores nicotínicos neuronais (Nn) no gânglio.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m1-2",
   "g": "SNA e receptores",
   "t": "Clase 6 · SNA e receptores",
   "q": "Qual é a origem toracolombar e a craneossacra?",
   "a": "Simpático: T1–L2. Parassimpático: III, VII, IX, X e S2–S4.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m1-3",
   "g": "SNA e receptores",
   "t": "Clase 6 · SNA e receptores",
   "q": "Qual a exceção do circuito simpático?",
   "a": "Glândulas sudoríparas écrinas: pós-ganglionar libera ACh e age em receptor muscarínico.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m1-4",
   "g": "SNA e receptores",
   "t": "Clase 6 · SNA e receptores",
   "q": "Qual enzima sintetiza a ACh?",
   "a": "Colina acetiltransferase (ChAT), a partir de colina + acetil-CoA.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m1-5",
   "g": "SNA e receptores",
   "t": "Clase 6 · SNA e receptores",
   "q": "Qual enzima degrada a ACh na fenda sináptica?",
   "a": "Acetilcolinesterase (AChE): ACh → colina + acetato.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m1-6",
   "g": "SNA e receptores",
   "t": "Clase 6 · SNA e receptores",
   "q": "O que o hemicolínio faz?",
   "a": "Reduz a captação de colina, diminuindo a síntese de ACh.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m1-7",
   "g": "SNA e receptores",
   "t": "Clase 6 · SNA e receptores",
   "q": "Qual o efeito da toxina botulínica?",
   "a": "Impede a exocitose (liberação) de ACh.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m1-8",
   "g": "SNA e receptores",
   "t": "Clase 6 · SNA e receptores",
   "q": "Qual é o mecanismo do receptor M2?",
   "a": "Acoplado a Gi: reduz AMPc. No coração: freio cardíaco, menor FC e condução AV.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m1-9",
   "g": "SNA e receptores",
   "t": "Clase 6 · SNA e receptores",
   "q": "Receptores nicotínicos são canais iônicos ou acoplados a proteína G?",
   "a": "Canais iônicos: a ligação de ACh abre o canal e causa despolarização rápida.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m1-10",
   "g": "SNA e receptores",
   "t": "Clase 6 · SNA e receptores",
   "q": "Quais são as vias dos receptores M1, M3 e M5?",
   "a": "Gq → fosfolipase C → IP3 e DAG → aumento de Ca²⁺ intracelular.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-1",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "Quais são os 3 ramos dos antagonistas colinérgicos pela estrutura química?",
   "a": "Alcaloides naturais (atropina, escopolamina), aminas terciárias (cruzam a BHE) e aminas quaternárias (não cruzam a BHE).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-2",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "Por que benzotropina e triexifenidila ajudam no Parkinson?",
   "a": "São antimuscarínicos terciários (centrais): reduzem o excesso relativo de ACh frente à falta de dopamina, aliviando o tremor.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-3",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "Para que serve o glicopirrolato?",
   "a": "Antimuscarínico quaternário: reduz sialorreia e secreção respiratória no pré-operatório / pré-intubação.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-4",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "Qual é o agonista direto resistente à AChE, seletivo para M3 em bexiga?",
   "a": "Betanecol (éster carbâmico). Não cruza a BHE.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-5",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "Qual é a diferença entre neostigmina e fisostigmina?",
   "a": "Neostigmina: quaternária, não atravessa a BHE (ação periférica). Fisostigmina: terciária, atravessa a BHE.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-6",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "Para que serve a piridostigmina na miastenia?",
   "a": "Aumenta a ACh disponível na placa motora. Trata sintomas; não elimina a autoimunidade.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-7",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "Qual é o tripé do tratamento da intoxicação por organofosforados?",
   "a": "1) Suporte e descontaminação; 2) atropina (antagonizar M); 3) oximas (pralidoxima) para reativar AChE, dependendo do caso.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-8",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "Por que a atropina não corrige a fraqueza nicotínica?",
   "a": "Ela bloqueia muscarínicos. Não reativa AChE nem repõe ACh; o Nm continua com excesso de ACh.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-9",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "O que é o envelhecimento da AChE?",
   "a": "Perda de um grupo alquil do complexo fosforilado. Torna a inibição permanente e reduz a reativação por oximas.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-10",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "Quais são as aminas terciárias antimuscarínicas que cruzam a BHE?",
   "a": "Atropina, escopolamina, oxibutinina e biperideno (alguns são lipossolúveis e centrais).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-11",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "Qual a síndrome cardinal do excesso antimuscarínico?",
   "a": "Boca seca, midríase, pele seca e quente, taquicardia, retenção urinária e íleo, delírio nos casos graves.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-12",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "Qual é o \"DUMBBELSS\" dos efeitos muscarínicos?",
   "a": "Diarreia, Urinária, Miose, Bronquiolar/broncoespasmo, Bradicardia, Emese, Lacrimejamento, Salivação, Sudorese.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m2-13",
   "g": "Colinérgicos",
   "t": "Clase 6 · Colinérgicos",
   "q": "Fisostigmina é antídoto universal da síndrome anticolinérgica?",
   "a": "Não. Uso selecionado. Em suspeita de tricíclicos ou alteração de condução, exige avaliação especializada.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-1",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Quais são os 5 destinos da noradrenalina na fenda?",
   "a": "1) receptor pós-sináptico; 2) autorreceptor α2 (feedback); 3) recaptação NET (principal); 4) MAO intraneuronal; 5) COMT.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-2",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Qual metabólito urinário de MAO + COMT ajuda no diagnóstico do feocromocitoma?",
   "a": "Ácido vanilmandélico (VMA).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-3",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Qual fármaco inibe a tirosina hidroxilase?",
   "a": "Metirosina (passo limitante da síntese de catecolaminas).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-4",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Selegilina e entacapona: que enzimas inibem?",
   "a": "Selegilina: MAO-B (IMAO). Entacapona: COMT (ICOMT). São agonistas indiretos por enzima.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-5",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Por que tiramina + IMAO causa crise hipertensiva?",
   "a": "A tiramina dos alimentos fermentados não é degradada pela MAO e libera grande quantidade de noradrenalina.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-6",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Por que α-bloqueador dá taquicardia e β-bloqueador dá bradicardia?",
   "a": "α1 bloqueado → vasodilatação → ↓ PA → barorreflexo estimula β1 livre (taquicardia reflexa). β1 bloqueado → ação direta nos nodos SA e AV (bradicardia).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-7",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Quais β-bloqueadores aparecem na hipertensão portal?",
   "a": "Não seletivos como propranolol (e nadolol), e o misto carvedilol: profilaxia de varizes esofágicas.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-8",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Qual enzima converte NA em adrenalina na medula suprarrenal?",
   "a": "Feniletanolamina N-metiltransferase (PNMT).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-9",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Onde ocorre a conversão dopamina → noradrenalina?",
   "a": "Dentro da vesícula sináptica, pela dopamina β-hidroxilase (DBH).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-10",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "O que a reserpina faz e por que o efeito é lento?",
   "a": "Bloqueia o transportador vesicular de monoaminas e esgota os estoques de NA, dopamina e serotonina. Início lento.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-11",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Qual o efeito de um agonista α2 pré-sináptico?",
   "a": "Feedback negativo: reduz a liberação adicional de noradrenalina.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-12",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Qual o mecanismo da cocaína?",
   "a": "Inibe a recaptação de monoaminas (NET). Não é inibição da MAO.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-13",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Qual o mecanismo da anfetamina e da tiramina?",
   "a": "Aumentam a liberação de monoaminas (dopamina e NA). Agonistas indiretos de liberação.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-14",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Por que a clonidina não deve ser suspensa de repente?",
   "a": "Reduz o comando simpático central; a retirada abrupta causa hiperatividade simpática e hipertensão de rebote.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-15",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Em que dose a dopamina ativa D1 renal?",
   "a": "Doses baixas: vasodilatação renal e esplâncnica. Doses médias: β1. Doses altas: α1.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-16",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Por que a adrenalina pode baixar a pressão após fenoxibenzamina?",
   "a": "Reversão da epinefrina: α1 bloqueado, β2 vasodilatador permanece. A pressão pode cair.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m3-17",
   "g": "Adrenérgicos",
   "t": "Clase 7 · Adrenérgicos",
   "q": "Qual o uso do esmolol?",
   "a": "β1 seletivo, ultracurto, IV, para ajuste rápido em emergências.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m4-1",
   "g": "AINEs",
   "t": "Clase 8 · AINEs",
   "q": "Qual é a enzima inibida pelos AINEs?",
   "a": "Ciclo-oxigenase (COX-1 e COX-2).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m4-2",
   "g": "AINEs",
   "t": "Clase 8 · AINEs",
   "q": "O que são os \"4 A\" dos AINEs?",
   "a": "Antipirético, analgésico, anti-inflamatório e antiagregante plaquetário. Não são iguais para todos os fármacos.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m4-3",
   "g": "AINEs",
   "t": "Clase 8 · AINEs",
   "q": "Qual o papel do PGE2 e PGI2 no estômago?",
   "a": "Citoproteção: aumentam muco e bicarbonato e reduzem a secreção ácida. Via COX-1.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m4-4",
   "g": "AINEs",
   "t": "Clase 8 · AINEs",
   "q": "Por que o AAS tem efeito antiagregante prolongado?",
   "a": "Acetilação irreversível da COX-1. Plaquetas são anucleadas e não repõem a enzima (7 a 10 dias).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m4-5",
   "g": "AINEs",
   "t": "Clase 8 · AINEs",
   "q": "O que é o efeito \"teto\" dos AINEs?",
   "a": "Aumentar a dose além de certo ponto não aumenta a analgesia; o risco segue crescendo.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m4-6",
   "g": "AINEs",
   "t": "Clase 8 · AINEs",
   "q": "Qual o risco específico importante da dipirona?",
   "a": "Agranulocitose. Também hipersensibilidade e hipotensão em certos contextos.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m4-7",
   "g": "AINEs",
   "t": "Clase 8 · AINEs",
   "q": "Qual o mecanismo da toxicidade do paracetamol?",
   "a": "Metabólito NAPQI, normalmente neutralizado por glutationa. Em excesso: necrose hepática centrolobular.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m4-8",
   "g": "AINEs",
   "t": "Clase 8 · AINEs",
   "q": "Qual o papel da NAC?",
   "a": "Repõe glutationa e neutraliza o NAPQI. O benefício é maior quando iniciado cedo.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m4-9",
   "g": "AINEs",
   "t": "Clase 8 · AINEs",
   "q": "Por que o AAS causa alcalose respiratória inicial?",
   "a": "Estimula o centro respiratório bulbar: hiperventilação → queda de CO₂ → alcalose respiratória.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m4-10",
   "g": "AINEs",
   "t": "Clase 8 · AINEs",
   "q": "Qual o coxib retirado do mercado por risco cardiovascular?",
   "a": "Rofecoxibe (referência histórica, não opção atual).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m5-1",
   "g": "Opioides",
   "t": "Clase 8 · Opioides",
   "q": "Qual é o receptor opioide ligado à depressão respiratória?",
   "a": "μ, especialmente o subtipo μ2.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m5-2",
   "g": "Opioides",
   "t": "Clase 8 · Opioides",
   "q": "Qual é a diferença entre opiáceo e opioide?",
   "a": "Opiáceo: derivado do ópio (morfina, codeína). Opioide: qualquer substância com ação tipo morfina, incluindo sintéticos e endógenos.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m5-3",
   "g": "Opioides",
   "t": "Clase 8 · Opioides",
   "q": "Quais são as três famílias de peptídeos opioides endógenos?",
   "a": "Encefalinas, endorfinas e dinorfinas.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m5-4",
   "g": "Opioides",
   "t": "Clase 8 · Opioides",
   "q": "O que é a escada analgésica da OMS?",
   "a": "Degrau 1: AINEs/paracetamol ± adjuvantes. Degrau 2: opioides fracos. Degrau 3: opioides fortes. Degrau 4: técnicas intervencionistas.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m5-5",
   "g": "Opioides",
   "t": "Clase 8 · Opioides",
   "q": "Qual a diferença entre agonista puro e parcial?",
   "a": "Puro: alta atividade intrínseca (morfina). Parcial: menor atividade intrínseca (buprenorfina).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m5-6",
   "g": "Opioides",
   "t": "Clase 8 · Opioides",
   "q": "O que faz a naloxona?",
   "a": "Antagonista puro de receptores opioides. Reverte intoxicação e depressão respiratória.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m5-7",
   "g": "Opioides",
   "t": "Clase 8 · Opioides",
   "q": "Qual a ação presináptica dos opioides?",
   "a": "Reduz a entrada de Ca²⁺ e a liberação de transmissores excitatórios.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m5-8",
   "g": "Opioides",
   "t": "Clase 8 · Opioides",
   "q": "Qual a ação pós-sináptica dos opioides?",
   "a": "Aumenta a condutância de K⁺ e causa hiperpolarização.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m5-9",
   "g": "Opioides",
   "t": "Clase 8 · Opioides",
   "q": "Qual o risco do tramadol?",
   "a": "Convulsões e síndrome serotoninérgica, sobretudo com outros serotoninérgicos. Contraindicado em epilepsia não controlada.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m5-10",
   "g": "Opioides",
   "t": "Clase 8 · Opioides",
   "q": "Por que a constipação é efeito característico dos opioides?",
   "a": "Reduzem a propulsão intestinal e aumentam o tônus do esfíncter de Oddi.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m6-1",
   "g": "Corticoides",
   "t": "Clase 9 · Corticoides",
   "q": "Quais são os dois grupos principais de corticoides?",
   "a": "Glicocorticoides (cortisol, prednisona, dexametasona) e mineralocorticoides (aldosterona, fludrocortisona).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m6-2",
   "g": "Corticoides",
   "t": "Clase 9 · Corticoides",
   "q": "Quais zonas da suprarrenal produzem aldosterona e cortisol?",
   "a": "Glomerulosa: aldosterona. Fasciculada: cortisol. Reticular: andrógenos.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m6-3",
   "g": "Corticoides",
   "t": "Clase 9 · Corticoides",
   "q": "Qual é o eixo de regulação do cortisol?",
   "a": "CRH (hipotálamo) → ACTH (hipófise) → cortisol. Retroalimentação negativa sobre hipotálamo e hipófise.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m6-4",
   "g": "Corticoides",
   "t": "Clase 9 · Corticoides",
   "q": "Quais são os pró-fármacos corticoides?",
   "a": "Cortisona (→ cortisol) e prednisona (→ prednisolona), que precisam de conversão hepática.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m6-5",
   "g": "Corticoides",
   "t": "Clase 9 · Corticoides",
   "q": "Qual corticoide é de primeira escolha em crianças?",
   "a": "Deflazacorte, por menor impacto sobre crescimento e osso.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m6-6",
   "g": "Corticoides",
   "t": "Clase 9 · Corticoides",
   "q": "Qual o mecanismo genômico dos glicocorticoides?",
   "a": "Ligação ao GR, translocação ao núcleo, ligação ao GRE. Induz lipocortina (inibe PLA2) e reduz NF-κB, COX-2 e citocinas.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m6-7",
   "g": "Corticoides",
   "t": "Clase 9 · Corticoides",
   "q": "Por que o corticoide não substitui adrenalina na anafilaxia?",
   "a": "Não reproduz a resposta imediata. A adrenalina intramuscular é a primeira linha.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m6-8",
   "g": "Corticoides",
   "t": "Clase 9 · Corticoides",
   "q": "Qual o risco de suspender bruscamente um tratamento crônico?",
   "a": "Insuficiência suprarrenal aguda, porque o eixo HHA fica suprimido e o cortisol endógeno não repõe.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m6-9",
   "g": "Corticoides",
   "t": "Clase 9 · Corticoides",
   "q": "Qual é o efeito metabólico dos glicocorticoides sobre a glicose?",
   "a": "Gliconeogênese hepática aumentada e captação periférica reduzida: hiperglicemia e resistência à insulina.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m6-10",
   "g": "Corticoides",
   "t": "Clase 9 · Corticoides",
   "q": "O que é a síndrome de Cushing iatrogênica?",
   "a": "Excesso de ação glicocorticoide exógena. Sinais: face em lua cheia, obesidade central, giba, estrias violáceas.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m7-1",
   "g": "Integração",
   "t": "Clases 6 a 9 · Integração",
   "q": "A ACh age apenas no parassimpático?",
   "a": "Não. Atua também em gânglios autonômicos (Nn) e na junção neuromuscular (Nm).",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m7-2",
   "g": "Integração",
   "t": "Clases 6 a 9 · Integração",
   "q": "Por que a atropina acelera o coração?",
   "a": "Bloqueia M2 cardíaco e remove o freio vagal. Em doses muito baixas, pode causar bradicardia paradoxal transitória.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m7-3",
   "g": "Integração",
   "t": "Clases 6 a 9 · Integração",
   "q": "O que é \"agonista\" de receptor?",
   "a": "Um fármaco que ativa o receptor. Não significa aumento obrigatório da função do órgão.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m7-4",
   "g": "Integração",
   "t": "Clases 6 a 9 · Integração",
   "q": "Qual o raciocínio para a reversão de adrenalina?",
   "a": "α bloqueado + β2 vasodilatador permanecendo = pressão que cai, em vez de subir.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m7-5",
   "g": "Integração",
   "t": "Clases 6 a 9 · Integração",
   "q": "Qual a diferença entre dor aguda e crônica?",
   "a": "Aguda: limitada no tempo, pouco componente psicológico. Crônica: prolongada, forte componente psicossocial.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m7-6",
   "g": "Integração",
   "t": "Clases 6 a 9 · Integração",
   "q": "Em que casos AINEs e corticoides combinados aumentam o risco digestivo?",
   "a": "Somam agressões à mucosa gástrica. Aumentam risco de úlcera e sangramento.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m7-7",
   "g": "Integração",
   "t": "Clases 6 a 9 · Integração",
   "q": "Que elo registrar quando errar uma questão de mecanismo?",
   "a": "O elo que falhou: receptor, mecanismo, órgão, indicação ou reação adversa. Releia esse elo e explique sem olhar.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-m7-8",
   "g": "Integração",
   "t": "Clases 6 a 9 · Integração",
   "q": "Como separar mg e µg ao ler doses de corticoides inalados?",
   "a": "Mg e µg diferem por um fator de mil. Confira a unidade antes de qualquer conclusão.",
   "x": "Apostila SINUS P2"
  },
  {
   "id": "ap-ab-m1-1",
   "g": "Respostas abertas",
   "t": "Clase 6 · resposta aberta",
   "q": "Explique, em uma frase, por que a atropina pode acelerar o coração e, ao mesmo tempo, secar a boca.",
   "a": "Ela bloqueia receptores muscarínicos. No coração, retira o freio vagal (M2), por isso há taquicardia. Nas glândulas, reduz a resposta secretora (M3), por isso há boca seca.",
   "x": "Responda em voz alta antes de virar. Apostila SINUS P2."
  },
  {
   "id": "ap-ab-m2-1",
   "g": "Respostas abertas",
   "t": "Clase 6 · resposta aberta",
   "q": "Como diferenciar excesso colinérgico de bloqueio antimuscarínico pelo quadro (pupila, pele e secreções)?",
   "a": "Excesso colinérgico: miose, sudorese e secreções abundantes. Bloqueio antimuscarínico: midríase, pele e boca secas, e retenção urinária. Note que o quadro deve ser lido em conjunto, não só pela pupila.",
   "x": "Responda em voz alta antes de virar. Apostila SINUS P2."
  },
  {
   "id": "ap-ab-m3-1",
   "g": "Respostas abertas",
   "t": "Clase 7 · resposta aberta",
   "q": "Explique por que um β2 e um β1 usam Gs, mas não produzem a mesma resposta no coração e no bronquíolo.",
   "a": "O segundo mensageiro (AMPc) é o mesmo, mas o tecido determina a resposta. No coração, o AMPc favorece entrada de Ca²⁺ e aumenta trabalho. No músculo liso bronquial, favorece relaxamento.",
   "x": "Responda em voz alta antes de virar. Apostila SINUS P2."
  },
  {
   "id": "ap-ab-m4-1",
   "g": "Respostas abertas",
   "t": "Clase 8 · resposta aberta",
   "q": "Explique febre e dor separadamente, mostrando o mecanismo de cada efeito de um AINE.",
   "a": "Febre: a PGE2 hipotalâmica eleva o ponto de ajuste térmico; o AINE reduz essa sinalização e a temperatura cai. Dor: a PGE2 sensibiliza nociceptores; o AINE reduz a sensibilização, mas não zera a dor. Uma pessoa sem febre não precisa de queda de temperatura.",
   "x": "Responda em voz alta antes de virar. Apostila SINUS P2."
  },
  {
   "id": "ap-ab-m5-1",
   "g": "Respostas abertas",
   "t": "Clase 8 · resposta aberta",
   "q": "Explique as duas membranas que a ativação opioide modifica: presináptica e pós-sináptica.",
   "a": "Presináptica: menor entrada de Ca²⁺ reduz a liberação de transmissores excitatórios. Pós-sináptica: maior condutância de K⁺ leva à hiperpolarização e à menor excitabilidade.",
   "x": "Responda em voz alta antes de virar. Apostila SINUS P2."
  },
  {
   "id": "ap-ab-m6-1",
   "g": "Respostas abertas",
   "t": "Clase 9 · resposta aberta",
   "q": "Por que não se deve suspender bruscamente um tratamento crônico com corticoide?",
   "a": "O uso exógeno suprime o eixo hipotálamo-hipófise-suprarrenal. Sem ACTH, a produção endógena de cortisol fica insuficiente, e a retirada abrupta pode causar insuficiência suprarrenal aguda.",
   "x": "Responda em voz alta antes de virar. Apostila SINUS P2."
  },
  {
   "id": "ap-ab-treino-1",
   "g": "Respostas abertas",
   "t": "Clases 6 a 9 · treino de mecanismos",
   "q": "Um fármaco aumenta ACh na sinapse. Ele age só no parassimpático?",
   "a": "Não. ACh também participa de gânglios autonômicos e da junção neuromuscular. Um anticolinesterásico pode intensificar respostas muscarínicas e nicotínicas; alguns chegam ao SNC.",
   "x": "Treino de mecanismos da Apostila SINUS P2."
  },
  {
   "id": "ap-ab-treino-2",
   "g": "Respostas abertas",
   "t": "Clases 6 a 9 · treino de mecanismos",
   "q": "Por que a atropina pode acelerar o coração e secar a boca?",
   "a": "Ela bloqueia receptores muscarínicos. No coração retira o freio vagal, sobretudo M2; nas glândulas reduz a resposta secretora.",
   "x": "Treino de mecanismos da Apostila SINUS P2."
  },
  {
   "id": "ap-ab-treino-3",
   "g": "Respostas abertas",
   "t": "Clases 6 a 9 · treino de mecanismos",
   "q": "Por que a clonidina reduz pressão sendo agonista adrenérgico?",
   "a": "Ativa α2 em circuitos centrais inibitórios, reduzindo a saída simpática. Agonismo descreve ativação do receptor, não a direção final da pressão.",
   "x": "Treino de mecanismos da Apostila SINUS P2."
  },
  {
   "id": "ap-ab-treino-4",
   "g": "Respostas abertas",
   "t": "Clases 6 a 9 · treino de mecanismos",
   "q": "Por que bloquear β2 pode piorar broncoespasmo?",
   "a": "β2 participa do relaxamento do músculo liso brônquico. Seu bloqueio reduz esse mecanismo broncodilatador em pessoas suscetíveis.",
   "x": "Treino de mecanismos da Apostila SINUS P2."
  },
  {
   "id": "ap-ab-treino-5",
   "g": "Respostas abertas",
   "t": "Clases 6 a 9 · treino de mecanismos",
   "q": "Como um AINE pode aliviar dor e prejudicar o rim?",
   "a": "A redução de prostaglandinas diminui a sensibilização dolorosa, mas pode retirar a vasodilatação compensatória que sustenta a perfusão renal.",
   "x": "Treino de mecanismos da Apostila SINUS P2."
  },
  {
   "id": "ap-ab-treino-6",
   "g": "Respostas abertas",
   "t": "Clases 6 a 9 · treino de mecanismos",
   "q": "Paracetamol é antiinflamatório como diclofenaco?",
   "a": "Não. Tem efeito analgésico e antipirético, com pouca ação antiinflamatória periférica. Seu risco característico em excesso é hepatotoxicidade.",
   "x": "Treino de mecanismos da Apostila SINUS P2."
  },
  {
   "id": "ap-ab-treino-7",
   "g": "Respostas abertas",
   "t": "Clases 6 a 9 · treino de mecanismos",
   "q": "Por que o opioide reduz liberação de neurotransmissor?",
   "a": "A ativação presináptica reduz entrada de Ca²⁺; a ativação postsináptica favorece hiperpolarização por K⁺. Ambas diminuem a transmissão excitatória.",
   "x": "Treino de mecanismos da Apostila SINUS P2."
  },
  {
   "id": "ap-ab-treino-8",
   "g": "Respostas abertas",
   "t": "Clases 6 a 9 · treino de mecanismos",
   "q": "Como Cushing iatrogênico e supressão do eixo coexistem?",
   "a": "O medicamento produz excesso de ação glicocorticoide, enquanto a retroalimentação negativa reduz CRH/ACTH e a produção endógena.",
   "x": "Treino de mecanismos da Apostila SINUS P2."
  },
  {
   "id": "ap-ab-c9-1",
   "g": "Respostas abertas",
   "t": "Clase 9 · questionário da aula",
   "q": "¿Qué son los corticoides?",
   "a": "São hormônios esteroides da corteza suprarrenal e fármacos sintéticos que reproduzem suas ações. Incluem glicocorticoides e mineralocorticoides.",
   "x": "Pergunta oficial da Clase 9 (páginas 44 e 46)."
  },
  {
   "id": "ap-ab-c9-2",
   "g": "Respostas abertas",
   "t": "Clase 9 · questionário da aula",
   "q": "¿Cómo se clasifican los corticoides?",
   "a": "Pela ação predominante: glicocorticoides (cortisol, prednisona, dexametasona) e mineralocorticoides (aldosterona, fludrocortisona). Também é útil comparar potência, duração biológica e atividade mineralocorticoide.",
   "x": "Pergunta oficial da Clase 9 (páginas 44 e 46)."
  },
  {
   "id": "ap-ab-c9-3",
   "g": "Respostas abertas",
   "t": "Clase 9 · questionário da aula",
   "q": "¿Cuál es la función principal de los glucocorticoides?",
   "a": "Participam da regulação metabólica (carboidratos, proteínas e lipídios) e da resposta ao estresse; em uso farmacológico, têm potente efeito antiinflamatório e imunossupressor.",
   "x": "Pergunta oficial da Clase 9 (páginas 44 e 46)."
  },
  {
   "id": "ap-ab-c9-4",
   "g": "Respostas abertas",
   "t": "Clase 9 · questionário da aula",
   "q": "¿Cuál es la función de los mineralocorticoides?",
   "a": "Regulam o equilíbrio hidroeletrolítico: reabsorção de sódio e água e excreção de potássio e H⁺, especialmente no néfron distal, aumentando volume intravascular e pressão arterial.",
   "x": "Pergunta oficial da Clase 9 (páginas 44 e 46)."
  },
  {
   "id": "ap-ab-c9-5",
   "g": "Respostas abertas",
   "t": "Clase 9 · questionário da aula",
   "q": "¿Cuál es el mecanismo de acción de los corticoides?",
   "a": "Ligam-se a receptores intracelulares (GR citoplasmático), translocam-se ao núcleo e modificam a expressão gênica: inibem NF-κB, COX-2 e citocinas e induzem lipocortina, que inibe a fosfolipase A2. Há também mecanismos não genômicos; a resposta não é idêntica à inibição direta de COX pelos AINEs.",
   "x": "Pergunta oficial da Clase 9 (páginas 44 e 46)."
  },
  {
   "id": "ap-ab-c9-6",
   "g": "Respostas abertas",
   "t": "Clase 9 · questionário da aula",
   "q": "¿Qué efectos tienen sobre el sistema inmunológico?",
   "a": "Imunossupressão: reduzem mediadores e funções leucocitárias (macrófagos, citocinas IL-1, IL-2, IL-6, TNF-α) e induzem apoptose de linfócitos. Isso controla inflamação, mas aumenta a suscetibilidade a infecções.",
   "x": "Pergunta oficial da Clase 9 (páginas 44 e 46)."
  },
  {
   "id": "ap-ab-c9-7",
   "g": "Respostas abertas",
   "t": "Clase 9 · questionário da aula",
   "q": "¿Cuáles son los efectos adversos de los corticoides?",
   "a": "Aumento de peso, hiperglicemia, Cushing iatrogênico, osteoporose, miopatia, hipertensão, alcalose hipocalêmica, alterações de humor/sono, infecções, catarata, glaucoma, úlcera péptica e supressão do eixo; a retenção hidrossalina varia conforme o fármaco.",
   "x": "Pergunta oficial da Clase 9 (páginas 44 e 46)."
  },
  {
   "id": "ap-ab-c9-8",
   "g": "Respostas abertas",
   "t": "Clase 9 · questionário da aula",
   "q": "¿Qué es el síndrome de Cushing iatrogénico?",
   "a": "É o conjunto de manifestações (face em lua cheia, obesidade central, giba dorsal, estrias violáceas) causado pelo excesso de ação glicocorticoide administrada como medicamento.",
   "x": "Pergunta oficial da Clase 9 (páginas 44 e 46)."
  },
  {
   "id": "ap-ab-c9-9",
   "g": "Respostas abertas",
   "t": "Clase 9 · questionário da aula",
   "q": "¿Por qué no se deben suspender bruscamente los corticoides?",
   "a": "Após exposição prolongada, o eixo hipotálamo–hipófise–suprarrenal fica suprimido e a produção endógena de cortisol pode estar insuficiente: a retirada abrupta pode causar insuficiência suprarrenal aguda. Tratamentos curtos (&lt; 3–4 semanas) nem sempre exigem desmame (R12).",
   "x": "Pergunta oficial da Clase 9 (páginas 44 e 46)."
  },
  {
   "id": "qp-1",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · Feocromocitoma · β-bloqueador isolado",
   "q": "Paciente com feocromocitoma em crise hipertensiva recebe propranolol isolado e a pressão sobe ainda mais. Qual explicação mecanística é a mais adequada?",
   "a": "C) Ao bloquear β2 vasculares, retira a vasodilatação que se opunha ao efeito α1 do excesso de catecolaminas, deixando a vasoconstricción sem oposição. Nos feocromocitomas o bloqueio α (fenoxibenzamina, fentolamina) vem primeiro. O β-bloqueador isolado remove o componente β2 vasodilatador e deixa o α1 agir livremente. O propranolol não tem atividade simpaticomimética intrínseca.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-2",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · α-bloqueadores · taquicardia reflexa",
   "q": "Dois pacientes hipertensos recebem fentolamina e prazosina. Por que a taquicardia reflexa tende a ser mais intensa com a fentolamina?",
   "a": "D) A fentolamina bloqueia também α2 pré-sinápticos, perde-se o feedback negativo, aumenta a liberação de noradrenalina sobre β1 cardíacos e isso soma-se ao barorreflexo. Antagonistas α1 e α2 (fentolamina, fenoxibenzamina) somam o reflexo barorreceptor ao aumento de liberação de noradrenalina por perda do autorreceptor α2. A prazosina (α1 seletivo) também causa taquicardia reflexa, sem esse componente extra. A fentolamina é competitiva e de ação breve.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-3",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · Extravasação de noradrenalina",
   "q": "Durante infusão periférica de noradrenalina ocorre extravasação com palidez local e risco de necrose dérmica. Qual conduta farmacológica é conceitualmente a mais adequada?",
   "a": "D) Fentolamina, antagonista α competitivo de ação breve, para reverter a vasoconstricção local. As anotações listam a necrose dérmica por extravasación de noradrenalina entre as indicações da fentolamina; a apostila a descreve como competitiva, de ação mais breve, usada em crises específicas. A fenoxibenzamina é irreversível e associada ao feocromocitoma.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-4",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Noradrenalina · barorreflexo",
   "q": "No choque séptico, a noradrenalina eleva a pressão arterial, mas a frequência cardíaca pode não aumentar e até cair, apesar de a noradrenalina ser agonista β1. Qual é a melhor explicação?",
   "a": "B) A elevação pressórica mediada por α1 ativa barorreceptores, e o reflexo vagal supera o efeito β1 direto. Alta afinidade por α (como nas anotações) significa aumento de resistência vascular e pressão. O barorreflexo, com ativação vagal, pode compensar ou superar o efeito β1 direto sobre o coração.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-5",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Catecolaminas · choque e bradicardia",
   "q": "Associe cada situação ao fármaco com melhor racional: (I) choque séptico com vasodilatação; (II) baixo débito com choque cardiogênico selecionado; (III) bradicardia ou distúrbio de condução selecionado.",
   "a": "C) I noradrenalina; II dobutamina; III isoproterenol Noradrenalina aumenta resistência vascular (choque com vasodilatação); dobutamina aumenta a força contrátil (baixo débito, choque cardiogênico); isoproterenol (β1 e β2, sem α) é usado em bradicardia e distúrbios de condução.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-6",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Anafilaxia · adrenalina",
   "q": "Por que a adrenalina, e não o salbutamol, é a primeira escolha na anafilaxia grave?",
   "a": "B) Porque a adrenalina combina α1 (vasoconstricción e correção da hipotensão), β1 (efeito cardíaco) e β2 (broncodilatación), enquanto o salbutamol atua essencialmente em β2. A anafilaxia combina colapso vascular, edema, broncoespasmo e comprometimento cardíaco; só um agonista de amplo espectro cobre todos. Mapa da apostila: \"Anafilaxia: adrenalina primeiro\".",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-7",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Oximetazolina · rebote",
   "q": "Paciente usa oximetazolina nasal há três semanas e, ao suspender de golpe, a congestão piora. Qual é a interpretação correta?",
   "a": "A) É efeito de rebote do uso prolongado de vasoconstritor α tópico, o risco já descrito para o descongestionante. A apostila destaca descongestão com risco de rebote; as anotações listam congestão de rebote ao suspender de golpe. Uso repetido de vasoconstritor tópico gera dessensibilização e vasodilatação compensatória.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-8",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Midriasis × cicloplejía",
   "q": "Um oftalmologista precisa de midriasis sem perda de acomodação. Qual afirmação é correta?",
   "a": "A) A fenilefrina contrai o músculo dilatador radial da íris (α1) e produz midriasis sem bloqueio muscarínico, ao contrário da tropicamida e da atropina, que bloqueiam o esfíncter e o músculo ciliar e causam também cicloplejía. A apostila distingue midriasis (dilatação pupilar) de cicloplejía (perda de acomodação por bloqueio do ciliar). A fenilefrina é citada como midriasis sem bloqueio muscarínico. Em olhos predispostos ao cierre angular, qualquer midriasis pode elevar a pressão intraocular.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-9",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · IMAO e tiramina",
   "q": "Paciente em uso de IMAO ingere queijo curado e desenvolve crise hipertensiva. Qual é o mecanismo?",
   "a": "C) Sem MAO funcional, a tiramina ingerida escapa da degradação e chega às terminações, deslocando noradrenalina e liberando-a em excesso (agonista indireto). A tiramina é substrato da MAO. Com a enzima inibida, aumenta sua disponibilidade sistêmica e, como agonista indireto, amplia a disponibilidade de noradrenalina: vasoconstricción e crise hipertensiva.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-10",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Agonistas indiretos · precisão",
   "q": "A anotação diz que os agonistas indiretos (anfetamina, cocaína, tiramina) \"evitam a degradação da noradrenalina ao inibir a MAO e a COMT\". Comparando com a apostila, qual descrição é mais precisa?",
   "a": "B) Anfetamina e tiramina aumentam a disponibilidade/liberação de noradrenalina e a cocaína inibe a recaptação; a inibição da MAO é o mecanismo dos IMAO, não o desses agonistas. A apostila organiza a sinapse em etapas: armazenamento (reserpina), liberação (anfetamina, tiramina), recaptação (cocaína) e degradação (IMAO). Em prova, descreva o ponto de ação de cada fármaco.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-11",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Clonidina e alfametildopa",
   "q": "Sobre clonidina e alfametildopa, qual afirmação é correta?",
   "a": "C) Atuam em receptores α2 (Gi): a clonidina age centralmente e a alfametildopa forma um metabólito de ação central; ambas reduzem a saída simpática, e a alfametildopa foi lembrada em contexto obstétrico. As anotações listam clonidina e alfametildopa entre os α2-agonistas (hipertensão, TDAH; hipertensão na gravidez). α2 é Gi: menor liberação de noradrenalina e menor saída simpática central.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-12",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · β-bloqueador tópico · glaucoma e asma",
   "q": "Paciente com glaucoma de ângulo aberto e asma leve precisa de β-bloqueador tópico. Qual escolha é conceitualmente mais adequada, e com que ressalva?",
   "a": "D) Betaxolol, predominantemente β1, com a ressalva de que a seletividade é relativa e o uso exige cautela em asma. A apostila alerta para o broncoespasmo dos não seletivos (timolol tópico reduz humor acuoso, mas pode ter efeito sistêmico). O betaxolol está entre os predominantemente β1, e a seletividade é relativa. As anotações registram asma como contraindicação dos não seletivos.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-13",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · Seletividade β1 dose-dependente",
   "q": "Paciente em uso de atenolol em dose alta apresenta sibilância. Qual é a explicação mais coerente?",
   "a": "B) A seletividade β1 é relativa e diminui em doses altas, com bloqueio β2 bronquial e risco de broncoespasmo. A apostila descreve os predominantemente β1 (atenolol, bisoprolol, metoprolol, betaxolol) como de seletividade relativa, menor em doses altas. O β2 bronquial medeia relaxamento; bloqueá-lo favorece broncoespasmo.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-14",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · β-bloqueadores · vasodilatação adicional",
   "q": "Qual associação entre β-bloqueador e mecanismo adicional de vasodilatação está correta?",
   "a": "A) Carvedilol e labetalol: bloqueio α1 associado ao bloqueio β; nebivolol: participação do óxido nítrico. A apostila separa \"β1/β2 + α1\" (carvedilol, labetalol) de \"β1 com vasodilatação\" (nebivolol: óxido nítrico). Nas anotações, carvedilol e labetalol são antagonistas mistos α e β, com hipotensión ortostática entre as RAM.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-15",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Antimuscarínicos · BHE",
   "q": "Idoso de 78 anos, com leve declínio cognitivo, tem bexiga hiperativa. Para reduzir o risco de efeitos centrais, qual antimuscarínico é o racional mais adequado?",
   "a": "B) Trospio, amina quaternária hidrofílica que não atravessa a barreira hematoencefálica. Segundo as anotações, aminas terciárias (oxibutinina, tolterodina, solifenacina, benztropina) atravessam a BHE por serem lipofílicas; as quaternárias (trospio, glicopirrolato, ipratrópio, tiotrópio) não. A passagem pela BHE explica delirium, ansiedade e convulsões.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-16",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Intoxicação antimuscarínica · antídoto",
   "q": "Paciente com intoxicação por antimuscarínico apresenta boca seca, pele quente e seca, midriasis, retención urinaria e delirium. Por que a fisostigmina, e não a neostigmina, é a escolha conceitual para os sintomas centrais?",
   "a": "C) A fisostigmina é amina terciária e atinge o SNC, enquanto a neostigmina é de ação periférica por ser amônio quaternário; ambas elevam a ACh por inibir a colinesterase. A anotação do professor registra a fisostigmina como antídoto. A apostila a descreve como amina terciária que chega ao SNC, de uso selecionado, e a neostigmina como periférica (amônio quaternário). Aumentar a ACh permite competir com o antagonista.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-17",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Organofosforados · atropina",
   "q": "Na intoxicação grave por organofosforado, a atropina reverte qual conjunto de manifestações?",
   "a": "C) Miosis, sialorrea, broncorrea, broncoespasmo, diarrea e bradicardia, mas não a paralisia nicotínica da placa motora. A atropina bloqueia receptores muscarínicos. Fraqueza e paralisia dependem de receptores nicotínicos musculares (Nm), que ela não bloqueia. Por isso a apostila separa os componentes em muscarínico, nicotínico e central, e cita o envejecimiento da enzima fosforilada.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-18",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Escopolamina × butilbromuro",
   "q": "Sobre escopolamina (hioscina) e butilbromuro de hioscina, qual afirmação é correta?",
   "a": "C) A escopolamina é alcaloide natural com ação central (inclui efeito antiemético), enquanto o butilbromuro, quaternário hidrofílico, é usado como antiespasmódico em cólicas intestinais e colon irritable. As anotações mostram os dois lados: escopolamina com efeito antiemético; butilbromuro de hioscina indicado em cólicas intestinais, colon irritable e diarrea severa, no grupo das aminas quaternárias. Apostila: moléculas diferentes, mesmo propósito antiespasmódico.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-19",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Glaucoma e cirurgia ocular",
   "q": "Sobre fármacos usados em glaucoma e cirurgia ocular, qual afirmação é correta?",
   "a": "A) Pilocarpina (agonista muscarínico) causa miosis e favorece a drenagem do humor acuoso; timolol reduz a produção de humor acuoso; atropina e outros midriáticos são contraindicados em predisposição a ângulo fechado. A apostila cita a pilocarpina (miosis, drenagem do humor acuoso, saliva) e o timolol tópico (reduz humor acuoso). As anotações listam o glaucoma como contraindicação dos antimuscarínicos, pelo aumento da pressão intraocular.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-20",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Atropina × agonista β1 no coração",
   "q": "A atropina e um agonista β1 podem aumentar a frequência cardíaca. Qual afirmação descreve corretamente a diferença de mecanismo?",
   "a": "D) A atropina bloqueia M2 (Gi) e retira o freio vagal, enquanto o agonista β1 ativa receptores acoplados a Gs, com aumento de frequência, força e condução. A apostila descreve M2 como Gi nos nodos SA e AV (menor frequência e condução) e β1 como Gs (maior frequência, força e condução). Um efeito parte de retirar o freio vagal; o outro estimula diretamente o coração.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-21",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Farmacocinética · profármaco",
   "q": "Paciente do sexo feminino, 37 años, com dolor en epigastrio de intensidad moderada. Indica-se um analgésico opioide em comprimido (codeína). Horas depois, apresenta somnolencia e náuseas. Descobre-se que ela possui uma enzima que lhe confere metabolismo rápido. 1) Qual é o fármaco e qual a sua natureza farmacológica?",
   "a": "Codeína: analgésico opioide, agonista de receptores opioides, que atua como profármaco (precisa ser metabolizada para a forma ativa, a morfina).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-22",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Farmacocinética · profármaco",
   "q": "Paciente do sexo feminino, 37 años, com dolor en epigastrio de intensidad moderada. Indica-se um analgésico opioide em comprimido (codeína). Horas depois, apresenta somnolencia e náuseas. Descobre-se que ela possui uma enzima que lhe confere metabolismo rápido. 2) Qual é a forma de presentación do medicamento?",
   "a": "Forma sólida: comprimido.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-23",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Farmacocinética · profármaco",
   "q": "Paciente do sexo feminino, 37 años, com dolor en epigastrio de intensidad moderada. Indica-se um analgésico opioide em comprimido (codeína). Horas depois, apresenta somnolencia e náuseas. Descobre-se que ela possui uma enzima que lhe confere metabolismo rápido. 3) Qual é a via de administración e quais características dela são relevantes?",
   "a": "Via oral. Depende de absorção no tracto gastrointestinal e de passagem pelo fígado antes da circulação sistêmica, o que torna o metabolismo hepático determinante para o efeito.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-24",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Farmacocinética · profármaco",
   "q": "Paciente do sexo feminino, 37 años, com dolor en epigastrio de intensidad moderada. Indica-se um analgésico opioide em comprimido (codeína). Horas depois, apresenta somnolencia e náuseas. Descobre-se que ela possui uma enzima que lhe confere metabolismo rápido. 4) Onde ocorre o metabolismo e qual enzima é afetada?",
   "a": "No hígado, pelo sistema do citocromo P450 (CYP450, principal enzima do metabolismo); para a codeína, a conversão em morfina depende sobretudo da isoforma CYP2D6.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-25",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Farmacocinética · profármaco",
   "q": "Paciente do sexo feminino, 37 años, com dolor en epigastrio de intensidad moderada. Indica-se um analgésico opioide em comprimido (codeína). Horas depois, apresenta somnolencia e náuseas. Descobre-se que ela possui uma enzima que lhe confere metabolismo rápido. 5) Como o metabolismo rápido explica a somnolencia e as náuseas?",
   "a": "Mais codeína é convertida em morfina em menos tempo, o que aumenta o efeito opioide no SNC (sedação, náusea e, nos casos graves, depressión respiratoria).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-26",
   "g": "Casos clínicos (quadro)",
   "t": "Quadros do professor · Farmacocinética · profármaco",
   "q": "No caso da codeína, o quadro inicialmente registrava \"metabolismo lento\" e foi corrigido para \"metabolismo rápido\". Qual leitura é coerente com somnolencia e náuseas após o comprimido?",
   "a": "B) Metabolismo rápido: maior e mais rápida conversão em morfina, com efeito opioide exagerado. Em um profármaco, a enzima gera a forma ativa. Metabolismo rápido aumenta a formação de morfina e a toxicidade (sedação, náusea). Metabolismo lento tenderia a falha analgésica por pouca morfina.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-27",
   "g": "Casos clínicos (quadro)",
   "t": "Quadros do professor · Farmacocinética · profármaco",
   "q": "Verdadeiro ou falso? Em um metabolizador lento da enzima que ativa a codeína, espera-se menor analgesia por menor formação de morfina.",
   "a": "Verdadeiro. Menos conversão em forma ativa significa menos efeito analgésico.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-28",
   "g": "Casos clínicos (quadro)",
   "t": "Quadros do professor · Farmacocinética · profármaco",
   "q": "Verdadeiro ou falso? Como a codeína é profármaco, o metabolismo rápido sempre reduz o seu efeito.",
   "a": "Falso. Em profármacos, metabolismo rápido aumenta a formação do metabólito ativo; reduziria o efeito só em fármacos ativos que são inativados pelo fígado.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-29",
   "g": "Casos clínicos (quadro)",
   "t": "Quadros do professor · Farmacocinética · profármaco",
   "q": "Verdadeiro ou falso? O metabolismo hepático da codeína ocorre predominantemente pelo sistema CYP450.",
   "a": "Verdadeiro. O quadro destaca o CYP450 como principal enzima do metabolismo.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-30",
   "g": "Casos clínicos (quadro)",
   "t": "Quadros do professor · Dor epigástrica e AINEs",
   "q": "Na paciente com dolor en epigastrio, por que o uso de AINE exigiria especial cautela conceitual, segundo a apostila?",
   "a": "B) AINEs reduzem a proteção da mucosa mediada por prostaglandinas, com risco de úlcera, sangramento ou perfuração. Menor proteção por PG na mucosa gastrointestinal: úlcera, sangramento ou perfuração (apostila §21).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-31",
   "g": "Casos clínicos (quadro)",
   "t": "Quadros do professor · Semiologia · regiões abdominais",
   "q": "Semiologia · regiões abdominais: Epigastrio",
   "a": "Linha superior, central",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-32",
   "g": "Casos clínicos (quadro)",
   "t": "Quadros do professor · Semiologia · regiões abdominais",
   "q": "Semiologia · regiões abdominais: Hipogastrio",
   "a": "Linha inferior, central",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-33",
   "g": "Casos clínicos (quadro)",
   "t": "Quadros do professor · Semiologia · regiões abdominais",
   "q": "Semiologia · regiões abdominais: Flanco derecho",
   "a": "Linha média, lateral direita",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-34",
   "g": "Casos clínicos (quadro)",
   "t": "Quadros do professor · Semiologia · regiões abdominais",
   "q": "Semiologia · regiões abdominais: Mesogastrio (periumbilical)",
   "a": "Linha média, central",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-35",
   "g": "Casos clínicos (quadro)",
   "t": "Quadros do professor · Semiologia · regiões abdominais",
   "q": "Semiologia · regiões abdominais: Fosa ilíaca derecha (FID)",
   "a": "Linha inferior, lateral direita",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-36",
   "g": "Casos clínicos (quadro)",
   "t": "Quadros do professor · Semiologia · regiões abdominais",
   "q": "Semiologia · regiões abdominais: Fosa ilíaca izquierda (FII)",
   "a": "Linha inferior, lateral esquerda",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-37",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Farmacocinética · profármaco",
   "q": "Explique, em espanhol e em até cinco linhas, por que a velocidade de metabolismo hepático muda o efeito da codeína, usando o conceito de profármaco.",
   "a": "La codeína es un profármaco opioide: necesita ser metabolizada en el hígado por enzimas del citocromo P450 (CYP2D6) para formar morfina, que es la responsable principal de la analgesia. En un metabolizador rápido se forma más morfina y con mayor rapidez, por lo que aparecen somnolencia, náuseas y riesgo de depresión respiratoria. En un metabolizador lento se forma poca morfina y la analgesia puede ser insuficiente.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-38",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Agonistas colinérgicos · classificação",
   "q": "Agonistas colinérgicos · classificação: Pilocarpina, betanecol, carbacol, metacolina",
   "a": "Agonistas colinérgicos de ação direta",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-39",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Agonistas colinérgicos · classificação",
   "q": "Agonistas colinérgicos · classificação: Ecotiofato, paratión, malatión",
   "a": "Indiretos irreversíveis",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-40",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Agonistas colinérgicos · classificação",
   "q": "Agonistas colinérgicos · classificação: Edrofonio",
   "a": "Indireto reversível de ação curta",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-41",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Agonistas colinérgicos · classificação",
   "q": "Agonistas colinérgicos · classificação: Neostigmina, piridostigmina, fisostigmina",
   "a": "Indiretos reversíveis de ação intermediária",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-42",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Agonistas colinérgicos · classificação",
   "q": "Agonistas colinérgicos · classificação: Donepezilo, rivastigmina, galantamina",
   "a": "Indiretos reversíveis usados na enfermedad de Alzheimer",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-43",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Agonistas colinérgicos · mecanismo",
   "q": "Por que a toxicidade dos organofosforados (ecotiofato, paratión, malatión) persiste mais que a de um inibidor reversível como a neostigmina?",
   "a": "A) Porque fosforilam a acetilcolinesterase, e a enzima pode sofrer envejecimiento, o que dificulta a sua recuperação. A apostila descreve fosforilação da enzima e envejecimiento, com toxicidade muscarínica, nicotínica e central.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-44",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Sinapse colinérgica · síntese e liberação",
   "q": "Coloque na ordem as etapas da síntese e liberação da acetilcolina desenhadas no quadro.",
   "a": "1) A colina entra no terminal nervioso por um transportador dependente de Na⁺ → 2) Colina + acetil-CoA formam acetilcolina pela colina acetiltransferasa → 3) A acetilcolina é armazenada em vesículas → 4) A despolarização abre canais de Ca²⁺ dependentes de voltagem → 5) As vesículas liberam a acetilcolina na fenda sináptica → 6) A acetilcolina atua em receptores nicotínicos ou muscarínicos → 7) A acetilcolinesterasa hidrolisa a acetilcolina e a colina é recaptada",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-45",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Sinapse colinérgica · feedback",
   "q": "No desenho da sinapse colinérgica, o professor indicou \"receptor M2\" com a seta de \"feedback negativo\" no terminal pré-sináptico. Qual é a interpretação correta?",
   "a": "B) É um autorreceptor acoplado a Gi que reconhece a própria acetilcolina e reduz a sua liberação. A apostila define autorreceptor pré-sináptico como o que reconhece o transmissor da própria neurona e frequentemente reduz a sua liberação; M2 é Gi.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-46",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Receptores colinérgicos · proteína G",
   "q": "Receptores colinérgicos · proteína G: M1, M3, M5",
   "a": "Gq (ativadores)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-47",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Receptores colinérgicos · proteína G",
   "q": "Receptores colinérgicos · proteína G: M2, M4",
   "a": "Gi (inibidores)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-48",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Receptores colinérgicos · proteína G",
   "q": "Receptores colinérgicos · proteína G: Nicotínico neuronal (Nn)",
   "a": "Canal iônico (receptor ionotrópico)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-49",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Receptores colinérgicos · proteína G",
   "q": "Receptores colinérgicos · proteína G: Nicotínico muscular (Nm)",
   "a": "Canal iônico (receptor ionotrópico)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-50",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Receptores colinérgicos",
   "q": "Verdadeiro ou falso? Os receptores nicotínicos pertencem à família de receptores acoplados à proteína G.",
   "a": "Falso. São receptores iônicos (canais); só os muscarínicos são acoplados a proteína G.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-51",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Receptores colinérgicos",
   "q": "Verdadeiro ou falso? M2 está associado à redução de frequência e velocidade de condução nos nodos SA e AV.",
   "a": "Verdadeiro. M2 (Gi) nos nodos SA e AV: menor frequência e menor velocidade de condução.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-52",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Receptores colinérgicos",
   "q": "Verdadeiro ou falso? M3 (Gq) participa de secreções glandulares, contração de músculo liso e vasodilatação endotelial.",
   "a": "Verdadeiro. Descrição da apostila para M3.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-53",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Receptores colinérgicos",
   "q": "Verdadeiro ou falso? M1, M3 e M5 compartilham a via Gi.",
   "a": "Falso. M1, M3 e M5 são Gq; M2 e M4 são Gi.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-54",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Agonistas colinérgicos · aplicação",
   "q": "Paciente com retención urinaria. Antes de considerar um agonista muscarínico como o betanecol, qual condição precisa ser excluída?",
   "a": "A) Obstrução mecânica, pois contrair o detrusor contra uma obstrução é inadequado e perigoso. A apostila lista o betanecol para retención urinaria não obstrutiva; é preciso excluir obstrução mecânica.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-55",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Colinérgicos · síntese",
   "q": "A acetilcolina é sintetizada a partir de ___ e acetil-CoA pela enzima ___, e é degradada na fenda pela ___.",
   "a": "colina · colina acetiltransferasa · acetilcolinesterasa",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-56",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Inibidores da colinesterase",
   "q": "Diferencie, em português com termos em espanhol, inibidores reversíveis e irreversíveis da colinesterase, citando um exemplo do quadro para cada grupo e uma aplicação clínica de um reversível.",
   "a": "Reversibles inhiben temporalmente la acetilcolinesterasa (edrofonio de acción corta; neostigmina, piridostigmina y fisostigmina de acción intermedia; donepezilo, rivastigmina y galantamina en Alzheimer). Irreversibles, como ecotiofato, paratión y malatión, fosforilan la enzima y pueden provocar envejecimiento. Aplicación: piridostigmina en miastenia gravis, para mejorar la transmisión neuromuscular.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-57",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Alzheimer · inibidores centrais",
   "q": "Donepezilo, rivastigmina e galantamina são usados na enfermedad de Alzheimer. Qual raciocínio e qual cuidado estão corretos?",
   "a": "A) Aumentam a ACh central remanescente (benefício sintomático); náuseas, bradicardia e síncope exigem atenção pela intensificação colinérgica. Tratamento sintomático por aumento da sinalização colinérgica; a apostila alerta que não regeneram neuronas nem curam, e que bradicardia e síncope devem ser ligadas à intensificação colinérgica.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-58",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Síntese de catecolaminas",
   "q": "Ordene as etapas da síntese de catecolaminas esquematizadas no quadro.",
   "a": "1) Tirosina entra no terminal pelo transportador (com Na⁺) → 2) Tirosina → L-DOPA (tirosina hidroxilasa) → 3) L-DOPA → dopamina (DOPA descarboxilasa) → 4) Dopamina → noradrenalina, nas vesículas (dopamina β-hidroxilasa) → 5) Noradrenalina → adrenalina (feniletanolamina N-metiltransferasa, na medula suprarrenal)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-59",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Síntese de catecolaminas · enzimas",
   "q": "Síntese de catecolaminas · enzimas: Tirosina hidroxilasa",
   "a": "Tirosina → L-DOPA",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-60",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Síntese de catecolaminas · enzimas",
   "q": "Síntese de catecolaminas · enzimas: DOPA descarboxilasa",
   "a": "L-DOPA → dopamina",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-61",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Síntese de catecolaminas · enzimas",
   "q": "Síntese de catecolaminas · enzimas: Dopamina β-hidroxilasa",
   "a": "Dopamina → noradrenalina",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-62",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Síntese de catecolaminas · enzimas",
   "q": "Síntese de catecolaminas · enzimas: Feniletanolamina N-metiltransferasa",
   "a": "Noradrenalina → adrenalina",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-63",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Adrenoceptores · proteína G",
   "q": "Adrenoceptores · proteína G: α1",
   "a": "Gq: ativador",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-64",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Adrenoceptores · proteína G",
   "q": "Adrenoceptores · proteína G: α2",
   "a": "Gi: inibidor",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-65",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Adrenoceptores · proteína G",
   "q": "Adrenoceptores · proteína G: β1",
   "a": "Gs: estimulador",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-66",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Adrenoceptores · proteína G",
   "q": "Adrenoceptores · proteína G: β2",
   "a": "Gs: estimulador",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-67",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Adrenoceptores · proteína G",
   "q": "Adrenoceptores · proteína G: β3",
   "a": "Gs: estimulador",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-68",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Metabolismo da noradrenalina",
   "q": "Quais enzimas degradam a noradrenalina e qual é o metabólito final comum citado?",
   "a": "A) MAO (intraneuronal, mitocondrial) e COMT (na fenda), com formação de ácido vanilmandélico. As anotações indicam que a MAO degrada a NA dentro da neurona e a COMT, no espaço sináptico; o resultado final é o ácido vanilmandélico.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-69",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Sinapse noradrenérgica",
   "q": "Verdadeiro ou falso? A ligação da NA ao receptor α2 pré-sináptico produz feedback negativo direto.",
   "a": "Verdadeiro. α2 (Gi) reduz a liberação de noradrenalina.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-70",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Sinapse noradrenérgica",
   "q": "Verdadeiro ou falso? A angiotensina II atua como feedback negativo direto sobre a liberação de noradrenalina.",
   "a": "Falso. As anotações a descrevem como feedback negativo indireto; o direto é pelo α2.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-71",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Sinapse noradrenérgica",
   "q": "Verdadeiro ou falso? A reserpina bloqueia o transporte de monoaminas para as vesículas.",
   "a": "Verdadeiro. Etapa de armazenamento vesicular (apostila §12).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-72",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Sinapse noradrenérgica",
   "q": "Verdadeiro ou falso? A cocaína inibe a recaptação de monoaminas.",
   "a": "Verdadeiro. Etapa de recaptação (apostila §12).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-73",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Adrenoceptores",
   "q": "O receptor α1 acopla-se a ___ (ativador), o α2 a ___ (inibidor) e os receptores β1, β2 e β3 a ___ (estimulador).",
   "a": "Gq · Gi · Gs",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-74",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Vesículas e feniletanolamina N-metiltransferase",
   "q": "Segundo as anotações, onde a dopamina é convertida em noradrenalina e como a adrenalina se forma?",
   "a": "A) A dopamina é convertida em NA nas vesículas; parte da NA é convertida em adrenalina pela feniletanolamina N-metiltransferasa, e a adrenalina também se acumula em vesículas. Conforme as notas de aula: a NA se acumula nas vesículas e, com a enzima feniletanolamina N-metiltransferasa, forma a adrenalina, que também se acumula em vesículas.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-75",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema simpático · efeitos por órgão",
   "q": "Sistema simpático · efeitos por órgão: Olho",
   "a": "Midriasis (contração do músculo radial)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-76",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema simpático · efeitos por órgão",
   "q": "Sistema simpático · efeitos por órgão: Coração",
   "a": "Aumento de FC (cronotropismo +), débito cardíaco e pressão arterial",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-77",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema simpático · efeitos por órgão",
   "q": "Sistema simpático · efeitos por órgão: Bronquios",
   "a": "Broncodilatación e menor secreção",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-78",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema simpático · efeitos por órgão",
   "q": "Sistema simpático · efeitos por órgão: Intestino",
   "a": "Menos peristaltismo, secreção e absorção",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-79",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema simpático · efeitos por órgão",
   "q": "Sistema simpático · efeitos por órgão: Páncreas",
   "a": "Menos insulina e mais glucagon",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-80",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema simpático · efeitos por órgão",
   "q": "Sistema simpático · efeitos por órgão: Hígado",
   "a": "Aumento da glicogenólise e menor fluxo biliar",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-81",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema simpático · efeitos por órgão",
   "q": "Sistema simpático · efeitos por órgão: Riñón",
   "a": "Menos produção de orina e fluxo sanguíneo; maior liberação de renina",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-82",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema simpático · efeitos por órgão",
   "q": "Sistema simpático · efeitos por órgão: Vejiga",
   "a": "Menor contração do detrusor e maior contração do esfínter",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-83",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema parasimpático · efeitos por órgão",
   "q": "Sistema parasimpático · efeitos por órgão: Olho",
   "a": "Miosis (esfíncter pupilar) e contração do músculo ciliar",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-84",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema parasimpático · efeitos por órgão",
   "q": "Sistema parasimpático · efeitos por órgão: Coração",
   "a": "Menor FC (cronotropismo negativo) e menor PA",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-85",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema parasimpático · efeitos por órgão",
   "q": "Sistema parasimpático · efeitos por órgão: Bronquios",
   "a": "Broncoconstricción e maior secreção",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-86",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema parasimpático · efeitos por órgão",
   "q": "Sistema parasimpático · efeitos por órgão: Intestino",
   "a": "Maior peristaltismo, secreção e absorção",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-87",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema parasimpático · efeitos por órgão",
   "q": "Sistema parasimpático · efeitos por órgão: Páncreas",
   "a": "Maior secreção de insulina",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-88",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema parasimpático · efeitos por órgão",
   "q": "Sistema parasimpático · efeitos por órgão: Vejiga",
   "a": "Contração do detrusor e relaxamento do esfíncter",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-89",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema parasimpático · efeitos por órgão",
   "q": "Sistema parasimpático · efeitos por órgão: Vía biliar",
   "a": "Contração da vesícula e relaxamento do esfíncter de Oddi",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-90",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Sistema parasimpático · efeitos por órgão",
   "q": "Sistema parasimpático · efeitos por órgão: Genitais",
   "a": "Erección e ingurgitamiento del clítoris",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-91",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Organização do sistema nervioso",
   "q": "Verdadeiro ou falso? O SNC inclui encéfalo e médula espinal.",
   "a": "Verdadeiro. Organização do quadro: SNC (encéfalo e médula).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-92",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Organização do sistema nervioso",
   "q": "Verdadeiro ou falso? O sistema nervioso somático (SNS) é voluntário e o autônomo (SNA) é involuntário.",
   "a": "Verdadeiro. SNS: nervos espinais e pares cranianos; SNA: simpático e parassimpático.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-93",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Organização do sistema nervioso",
   "q": "Verdadeiro ou falso? O simpático tem origem craneosacra e o parassimpático, toracolumbar.",
   "a": "Falso. O contrário: simpático toracolumbar (T1–L2) e parassimpático craneosacro.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-94",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Organização do sistema nervioso",
   "q": "Verdadeiro ou falso? A medula suprarrenal libera adrenalina e noradrenalina.",
   "a": "Verdadeiro. Células cromafins, estimuladas por acetilcolina em receptor nicotínico (apostila §02).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-95",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pupila · semiologia e SNA",
   "q": "Paciente apresenta pupila direita em midriasis e esquerda normal. Qual termo descreve o achado e qual influência autonômica gera midriasis?",
   "a": "B) Anisocoria; ativação simpática α1 do músculo radial (ou bloqueio muscarínico do esfíncter). Anisocoria é a diferença de diâmetro pupilar. A midriasis resulta de contração do dilatador radial (simpático, α1) ou de relaxamento do esfíncter por bloqueio muscarínico (ex.: atropina).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-96",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Glândulas e SNA",
   "q": "As glândulas sudoríparas ecrinas recebem via simpática, mas o neurotransmissor é diferente da maioria das terminações simpáticas. Qual é a combinação correta?",
   "a": "B) Acetilcolina em receptor muscarínico. Apostila §02: acetilcolina, apesar da via simpática, com receptor muscarínico.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-97",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Integração autonômica · efeitos do bloqueio",
   "q": "Paciente intoxicado por antimuscarínico apresenta boca seca, pele quente e seca, midriasis, taquicardia e retención urinaria. 1) Qual efeito parassimpático foi bloqueado em cada achado (olho, glândulas, coração, vejiga)?",
   "a": "Olho: perda da miosis e da contração ciliar (midriasis, cicloplejía). Glândulas: menos secreção. Coração: perda do freio vagal M2 (taquicardia). Vejiga: menor contração do detrusor (retención).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-98",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Integração autonômica · efeitos do bloqueio",
   "q": "Paciente intoxicado por antimuscarínico apresenta boca seca, pele quente e seca, midriasis, taquicardia e retención urinaria. 2) Por que a pele fica seca se as sudoríparas ecrinas têm via simpática?",
   "a": "Porque o transmissor delas é acetilcolina em receptor muscarínico; o antimuscarínico bloqueia a sudoración.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-99",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Integração autonômica · efeitos do bloqueio",
   "q": "Paciente intoxicado por antimuscarínico apresenta boca seca, pele quente e seca, midriasis, taquicardia e retención urinaria. 3) Qual antídoto foi citado nas anotações e por que ele alcança o SNC?",
   "a": "Fisostigmina, por ser amina terciária que atravessa a barreira hematoencefálica e aumenta a ACh para competir com o antagonista.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-100",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · mnemônica",
   "q": "Pares cranianos · mnemônica: Mamá",
   "a": "III · Motor ocular común (oculomotor)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-101",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · mnemônica",
   "q": "Pares cranianos · mnemônica: Papá",
   "a": "IV · Patético (troclear)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-102",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · mnemônica",
   "q": "Pares cranianos · mnemônica: Traigo",
   "a": "V · Trigémino",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-103",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · mnemônica",
   "q": "Pares cranianos · mnemônica: Mini",
   "a": "VI · Motor ocular externo (abducens)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-104",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · mnemônica",
   "q": "Pares cranianos · mnemônica: Falda",
   "a": "VII · Facial",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-105",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · mnemônica",
   "q": "Pares cranianos · mnemônica: Ahora",
   "a": "VIII · Auditivo (vestibulococlear)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-106",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · mnemônica",
   "q": "Pares cranianos · mnemônica: Glúteos",
   "a": "IX · Glosofaríngeo",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-107",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · mnemônica",
   "q": "Pares cranianos · mnemônica: Van",
   "a": "X · Vago",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-108",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · mnemônica",
   "q": "Pares cranianos · mnemônica: Helados",
   "a": "XII · Hipogloso",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-109",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · parassimpático",
   "q": "Quais pares cranianos fazem parte da saída parassimpática craneosacra e quais deles têm relação com miosis e com a desaceleração cardíaca?",
   "a": "A) III, VII, IX e X; o III participa da miosis (esfíncter pupilar) e o X (vago) da redução da frequência cardíaca. A apostila §01 indica origem craneosacra em III, VII, IX, X e S2–S4. O oculomotor (III) leva a via pupilar parassimpática e o vago (X), a via cardíaca (M2).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-110",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · mnemônica",
   "q": "Verdadeiro ou falso? Na mnemônica, \"Van\" corresponde ao par X (vago).",
   "a": "Verdadeiro. X · Vago.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-111",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · mnemônica",
   "q": "Verdadeiro ou falso? O par VII é o glosofaríngeo.",
   "a": "Falso. VII é o facial (\"Falda\"); o glosofaríngeo é o IX (\"Glúteos\").",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-112",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pares cranianos · mnemônica",
   "q": "Verdadeiro ou falso? O par XI (acessório) e o XII (hipogloso) fecham a sequência.",
   "a": "Verdadeiro. XI Accesorio, XII Hipogloso.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-113",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Integração SNA · simpático × parasimpático",
   "q": "Compare, em espanhol e em até seis linhas, simpático e parasimpático quanto a origem, neurotransmissor principal e efeito sobre coração, bronquios e intestino. Aponte uma exceção ao padrão.",
   "a": "El simpático nace en la región toracolumbar y su neurotransmisor principal en los órganos efectores es la noradrenalina; aumenta la frecuencia cardíaca, produce broncodilatación y disminuye el peristaltismo. El parasimpático tiene origen craneosacro y usa acetilcolina; disminuye la frecuencia cardíaca, produce broncoconstricción y aumenta el peristaltismo. Excepción: las glándulas sudoríparas ecrinas reciben vía simpática pero liberan acetilcolina sobre receptores muscarínicos.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-114",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · Antagonistas adrenérgicos · HTA",
   "q": "O professor listou, para HTA de 1ª línea, IECA (enalapril), ARA II (losartán), tiazídicos (hidroclorotiazida) e BCC (amlodipino). O que isso implica para antagonistas α1 e β-bloqueadores?",
   "a": "B) Não estão entre os grupos de 1ª línea citados no quadro; as anotações dizem que os α1 tratam HTA \"pero no son de 1ª línea\", e os β-bloqueadores têm indicações específicas (angina, IC, pós-IAM, etc.). O quadro lista as 4 classes de 1ª línea; as anotações dos α1 registram \"pero no son de 1ª línea\". O uso dos β-bloqueadores é guiado pela comorbidade.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-115",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · HTA · primeira linha",
   "q": "HTA · primeira linha: IECA",
   "a": "Enalapril",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-116",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · HTA · primeira linha",
   "q": "HTA · primeira linha: ARA II",
   "a": "Losartán",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-117",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · HTA · primeira linha",
   "q": "HTA · primeira linha: Tiazídicos",
   "a": "Hidroclorotiazida",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-118",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · HTA · primeira linha",
   "q": "HTA · primeira linha: BCC (bloqueadores de canal de cálcio)",
   "a": "Amlodipino",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-119",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · Antagonistas · vasos",
   "q": "No desenho do vaso, o professor marcou β2 (vasodilatação) e α1 (vasoconstricción) com setas para RVP e PA. Qual interpretação é coerente?",
   "a": "A) O bloqueio de α1 reduz a vasoconstricción, com queda de RVP e PA; o bloqueio de β2 vascular retira a vasodilatação e tende a aumentar a RVP. α1 (Gq) contrai o músculo liso vascular; β2 (Gs) relaxa. Bloquear α1 reduz RVP e PA; bloquear β2 retira um mecanismo vasodilatador (relevante em crises catecolaminérgicas).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-120",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · β-bloqueadores · oferta e demanda de O₂",
   "q": "O professor desenhou uma balança \"oferta × demanda de O₂\". Qual raciocínio os β-bloqueadores usam na angina de pecho e na enfermedad de la arteria coronaria?",
   "a": "B) Reduzem a demanda miocárdica de O₂ ao diminuir frequência e força de contração, reequilibrando a balança. β1 bloqueado: menor frequência, força e condução (apostila §13); menor trabalho cardíaco e menor consumo de O₂.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-121",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · Antagonistas adrenérgicos · classificação",
   "q": "Antagonistas adrenérgicos · classificação: α1 e α2 (não seletivos)",
   "a": "Fentolamina, fenoxibenzamina",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-122",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · Antagonistas adrenérgicos · classificação",
   "q": "Antagonistas adrenérgicos · classificação: α1 seletivos",
   "a": "Prazosina, terazosina, tamsulosina, doxazosina",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-123",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · Antagonistas adrenérgicos · classificação",
   "q": "Antagonistas adrenérgicos · classificação: α2 seletivo",
   "a": "Yohimbina",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-124",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · Antagonistas adrenérgicos · classificação",
   "q": "Antagonistas adrenérgicos · classificação: β1 e β2 (não seletivos)",
   "a": "Propranolol, nadolol, timolol",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-125",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · Antagonistas adrenérgicos · classificação",
   "q": "Antagonistas adrenérgicos · classificação: β1 seletivos",
   "a": "Atenolol, bisoprolol, esmolol, metoprolol, nebivolol",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-126",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · Antagonistas adrenérgicos · classificação",
   "q": "Antagonistas adrenérgicos · classificação: Mistos α e β",
   "a": "Carvedilol, labetalol",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-127",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · α1 antagonistas · cautelas",
   "q": "Paciente com hiperplasia prostática benigna (HPB) e planejamento de cirurgia de cataratas. O que as anotações destacam sobre o grupo α1 (tamsulosina, doxazosina…)?",
   "a": "A) São indicados na HPB, por relaxarem próstata e cuello vesical, mas \"cirugía de cataratas\" aparece como contraindicação/cautela e há risco de hipotensión ortostática. Anotações: α1 tratam HTA (não de 1ª línea) e HPB; contraindicação: cirugía de cataratas; hipotensión ortostática. Apostila: preferência funcional urinária (tamsulosina) com relaxamento da próstata e do cuello vesical.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-128",
   "g": "Antagonistas adrenérgicos (quadro)",
   "t": "Quadros do professor · α2 antagonista",
   "q": "Sobre a yohimbina, assinale a opção correta.",
   "a": "A) α2-antagonista natural, aumenta a saída simpática e foi usada como estimulante sexual; a sua recomendação é limitada por falta de eficácia demonstrada. Anotações: α2, natural, estimulante sexual, não recomendada por falta de eficácia. Apostila: aumenta a saída simpática; utilidade limitada.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-129",
   "g": "Respostas abertas",
   "t": "Quadros do professor · α1 antagonistas · HPB e HTA",
   "q": "Homem de 66 años com hiperplasia prostática benigna e hipertensión, iniciando doxazosina. Na primeira semana refere tontura ao levantar e batimentos acelerados. 1) Qual é a classe e o receptor-alvo do fármaco?",
   "a": "Antagonista α1 seletivo (Gq), com efeito vascular e urinário.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-130",
   "g": "Respostas abertas",
   "t": "Quadros do professor · α1 antagonistas · HPB e HTA",
   "q": "Homem de 66 años com hiperplasia prostática benigna e hipertensión, iniciando doxazosina. Na primeira semana refere tontura ao levantar e batimentos acelerados. 2) Por que ele pode melhorar o fluxo urinário?",
   "a": "Relaxa a musculatura lisa da próstata e do cuello vesical.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-131",
   "g": "Respostas abertas",
   "t": "Quadros do professor · α1 antagonistas · HPB e HTA",
   "q": "Homem de 66 años com hiperplasia prostática benigna e hipertensión, iniciando doxazosina. Na primeira semana refere tontura ao levantar e batimentos acelerados. 3) Explique a tontura postural.",
   "a": "Menos vasoconstricción α1 ao levantar: hipotensión ortostática.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-132",
   "g": "Respostas abertas",
   "t": "Quadros do professor · α1 antagonistas · HPB e HTA",
   "q": "Homem de 66 años com hiperplasia prostática benigna e hipertensión, iniciando doxazosina. Na primeira semana refere tontura ao levantar e batimentos acelerados. 4) Explique a taquicardia.",
   "a": "Taquicardia reflexa (barorreflejo) por queda de PA.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-133",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Agonistas adrenérgicos · receptor e ação",
   "q": "Agonistas adrenérgicos · receptor e ação: Fenilefrina, midodrina",
   "a": "Agonistas α1",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-134",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Agonistas adrenérgicos · receptor e ação",
   "q": "Agonistas adrenérgicos · receptor e ação: Clonidina, alfametildopa",
   "a": "Agonistas α2 (ação central)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-135",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Agonistas adrenérgicos · receptor e ação",
   "q": "Agonistas adrenérgicos · receptor e ação: Dobutamina",
   "a": "Agonista β1",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-136",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Agonistas adrenérgicos · receptor e ação",
   "q": "Agonistas adrenérgicos · receptor e ação: Salbutamol, terbutalina, salmeterol",
   "a": "Agonistas β2",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-137",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Agonistas adrenérgicos · receptor e ação",
   "q": "Agonistas adrenérgicos · receptor e ação: Mirabegrón",
   "a": "Agonista β3",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-138",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Agonistas adrenérgicos · receptor e ação",
   "q": "Agonistas adrenérgicos · receptor e ação: Isoproterenol",
   "a": "β1 e β2 (sem α)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-139",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Agonistas adrenérgicos · receptor e ação",
   "q": "Agonistas adrenérgicos · receptor e ação: Efedrina, pseudoefedrina",
   "a": "Ação mista",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-140",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Agonistas adrenérgicos · receptor e ação",
   "q": "Agonistas adrenérgicos · receptor e ação: Anfetamina, cocaína, tiramina",
   "a": "Ação indireta",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-141",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Agonistas adrenérgicos · ação mista",
   "q": "Durante uma cirurgia, a paciente apresenta hipotensión inducida por anestesia. O anestesiologista usa efedrina. 1) Como a efedrina se classifica quanto ao mecanismo?",
   "a": "Acción mixta: combina ação direta sobre receptores e indireta, aumentando a disponibilidade de catecolaminas.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-142",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Agonistas adrenérgicos · ação mista",
   "q": "Durante uma cirurgia, a paciente apresenta hipotensión inducida por anestesia. O anestesiologista usa efedrina. 2) Que receptores participam do efeito pressor?",
   "a": "α1 (vasoconstricción) e β1 (efeito cardíaco), pelo perfil α1, α2, β1 e β2 descrito no quadro.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-143",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Agonistas adrenérgicos · ação mista",
   "q": "Durante uma cirurgia, a paciente apresenta hipotensión inducida por anestesia. O anestesiologista usa efedrina. 3) Qual a diferença conceitual para a fenilefrina?",
   "a": "A fenilefrina é um agonista direto predominantemente α1, sem componente indireto relevante; a efedrina tem componente de liberação.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-144",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Anafilaxia · adrenalina",
   "q": "Paciente com urticária, edema de lábios, broncoespasmo e hipotensión poucos minutos após exposição a alérgeno. A primeira escolha é adrenalina (epinefrina). 1) Em quais receptores a adrenalina atua e com qual afinidade relativa?",
   "a": "α1, α2, β1 e β2; nas anotações, mayor afinidad sobre β.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-145",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Anafilaxia · adrenalina",
   "q": "Paciente com urticária, edema de lábios, broncoespasmo e hipotensión poucos minutos após exposição a alérgeno. A primeira escolha é adrenalina (epinefrina). 2) Qual efeito corrige a hipotensão? E o broncoespasmo?",
   "a": "Vasoconstricción α1 corrige a hipotensão; β2 produz broncodilatación.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-146",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Anafilaxia · adrenalina",
   "q": "Paciente com urticária, edema de lábios, broncoespasmo e hipotensión poucos minutos após exposição a alérgeno. A primeira escolha é adrenalina (epinefrina). 3) Por que um β2-agonista isolado não basta?",
   "a": "Não corrige o colapso vascular nem o componente cardíaco; só relaxa a musculatura bronquial.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-147",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Choque séptico · noradrenalina",
   "q": "Paciente em choque séptico, com vasodilatação e hipotensión persistente. Indica-se noradrenalina (norepinefrina). 1) Qual a afinidade principal da noradrenalina?",
   "a": "Mayor afinidad sobre α (α1, α2 e β1 no esquema do quadro).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-148",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Choque séptico · noradrenalina",
   "q": "Paciente em choque séptico, com vasodilatação e hipotensión persistente. Indica-se noradrenalina (norepinefrina). 2) Que efeito hemodinâmico se espera?",
   "a": "Aumento da resistência vascular periférica e da pressão arterial.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-149",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Choque séptico · noradrenalina",
   "q": "Paciente em choque séptico, com vasodilatação e hipotensión persistente. Indica-se noradrenalina (norepinefrina). 3) Por que a FC pode não subir?",
   "a": "O aumento da pressão ativa barorreceptores e o reflexo vagal compete com o efeito β1.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-150",
   "g": "Casos clínicos (quadro)",
   "t": "Quadros do professor · Profármacos e variabilidade enzimática",
   "q": "Codeína, midodrina e alfametildopa compartilham, nos materiais, a ideia de metabólito ativo. Qual consequência é coerente?",
   "a": "A) A resposta ao fármaco pode variar com a atividade enzimática que gera o metabólito ativo (ex.: CYP em hepatócitos), e isso importa tanto em metabolismo lento quanto rápido. A apostila descreve a midodrina (ação α1 por metabólito ativo) e a alfametildopa (formação de metabólito de ação central); a codeína depende de CYP2D6. A atividade enzimática modifica a magnitude do efeito.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-151",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Sinalização Gq",
   "q": "Ordene a cascata de um receptor acoplado a Gq (como α1 e M3).",
   "a": "1) Agonista liga-se ao receptor → 2) Ativação da proteína Gq → 3) Ativação da fosfolipase C → 4) Formação de IP₃ e DAG → 5) Aumento de Ca²⁺ intracelular → 6) Resposta celular (ex.: contração de músculo liso)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-152",
   "g": "Adrenérgicos (quadro)",
   "t": "Quadros do professor · Sinalização Gs e Gi",
   "q": "Receptores β ativam ___, estimulando a adenilil ciclase e elevando o ___; receptores α2 e M2 ativam ___, o que ___ esse segundo mensageiro.",
   "a": "Gs · AMPc · Gi · reduz",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-153",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Sítios de ação na sinapse colinérgica",
   "q": "Sítios de ação na sinapse colinérgica: Hemicolinio",
   "a": "Reduz a captação de colina",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-154",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Sítios de ação na sinapse colinérgica",
   "q": "Sítios de ação na sinapse colinérgica: Toxina botulínica",
   "a": "Impede a liberação de acetilcolina",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-155",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Sítios de ação na sinapse colinérgica",
   "q": "Sítios de ação na sinapse colinérgica: Neostigmina / organofosforados",
   "a": "Inibem a degradação (acetilcolinesterase)",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-156",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Sítios de ação na sinapse colinérgica",
   "q": "Sítios de ação na sinapse colinérgica: Atropina",
   "a": "Bloqueia receptores muscarínicos",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-157",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Sítios de ação na sinapse colinérgica",
   "q": "Sítios de ação na sinapse colinérgica: Tubocurarina / atracúrio",
   "a": "Bloqueiam a transmissão neuromuscular nicotínica",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-158",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Pilocarpina",
   "q": "Quais efeitos explicam o uso da pilocarpina?",
   "a": "A) Agonismo muscarínico com miosis, aumento da drenagem do humor acuoso e aumento de saliva. Apostila §05: agonista muscarínico que atravessa membranas; miosis, drenagem do humor acuoso e aumento de saliva.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-159",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Metacolina",
   "q": "A metacolina tem qual papel citado na apostila?",
   "a": "A) Prueba de provocación bronquial em ambiente controlado, pelo efeito muscarínico nos bronquios. Metacolina: efeito muscarínico bronquial; usada em prueba de provocación em ambiente controlado.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-160",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Miastenia gravis · inibidores da colinesterase",
   "q": "Paciente com miastenia gravis refere fraqueza fatigável. Discutem-se edrofonio, neostigmina e piridostigmina. 1) Qual a base fisiopatológica da fraqueza?",
   "a": "Transmissão comprometida na unión neuromuscular por processo autoimune (anticorpos contra receptores de ACh).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-161",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Miastenia gravis · inibidores da colinesterase",
   "q": "Paciente com miastenia gravis refere fraqueza fatigável. Discutem-se edrofonio, neostigmina e piridostigmina. 2) Por que aumentar ACh ajuda?",
   "a": "Mais ACh na sinapse ajuda a aproveitar os receptores funcionais restantes.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-162",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Miastenia gravis · inibidores da colinesterase",
   "q": "Paciente com miastenia gravis refere fraqueza fatigável. Discutem-se edrofonio, neostigmina e piridostigmina. 3) Qual dos três é mais associado ao controle sintomático e por quê?",
   "a": "A piridostigmina: ação periférica mais prolongada.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-163",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Miastenia gravis · inibidores da colinesterase",
   "q": "Paciente com miastenia gravis refere fraqueza fatigável. Discutem-se edrofonio, neostigmina e piridostigmina. 4) Qual o papel histórico do edrofonio?",
   "a": "Teste diagnóstico histórico, de ação muito breve, hoje com uso limitado.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-164",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Inibidores da colinesterase",
   "q": "Verdadeiro ou falso? A neostigmina é amônio quaternário e age sobretudo na periferia.",
   "a": "Verdadeiro. Apostila §06.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-165",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Inibidores da colinesterase",
   "q": "Verdadeiro ou falso? A fisostigmina, amina terciária, não chega ao SNC.",
   "a": "Falso. Ela chega ao SNC.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-166",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Inibidores da colinesterase",
   "q": "Verdadeiro ou falso? Edrofonio é de ação intermediária, junto de neostigmina e piridostigmina.",
   "a": "Falso. No quadro, o edrofonio é de ação curta.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-167",
   "g": "Colinérgicos (quadro)",
   "t": "Quadros do professor · Inibidores da colinesterase",
   "q": "Verdadeiro ou falso? Donepezilo, rivastigmina e galantamina têm ação colinérgica central.",
   "a": "Verdadeiro. Tratamento sintomático de demências selecionadas.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-168",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Caso autoral no formato do professor · piridostigmina oral",
   "q": "Mulher de 41 años com miastenia gravis recebe piridostigmina em comprimido, por via oral. 1) Qual é o fármaco e o grupo?",
   "a": "Piridostigmina: inibidor reversível da acetilcolinesterase, ação intermediária.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-169",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Caso autoral no formato do professor · piridostigmina oral",
   "q": "Mulher de 41 años com miastenia gravis recebe piridostigmina em comprimido, por via oral. 2) Forma de presentación e via?",
   "a": "Sólida (comprimido), via oral.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-170",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Caso autoral no formato do professor · piridostigmina oral",
   "q": "Mulher de 41 años com miastenia gravis recebe piridostigmina em comprimido, por via oral. 3) Que característica química limita efeitos centrais?",
   "a": "É amônio quaternário, de ação periférica; não atravessa a BHE.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-171",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Caso autoral no formato do professor · piridostigmina oral",
   "q": "Mulher de 41 años com miastenia gravis recebe piridostigmina em comprimido, por via oral. 4) Que efeitos colinérgicos periféricos se esperam?",
   "a": "Maior ACh em receptores muscarínicos: salivação, cólicas, diarrea, bradicardia, miosis.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-172",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Caso autoral no formato do professor · salbutamol inalado",
   "q": "Homem de 22 años com crise de asma recebe salbutamol por inalador. 1) Qual o fármaco e o receptor?",
   "a": "Salbutamol: agonista β2 (Gs).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-173",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Caso autoral no formato do professor · salbutamol inalado",
   "q": "Homem de 22 años com crise de asma recebe salbutamol por inalador. 2) Forma de presentación e via?",
   "a": "Aerossol/solução inalatória, via inalatória.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-174",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Caso autoral no formato do professor · salbutamol inalado",
   "q": "Homem de 22 años com crise de asma recebe salbutamol por inalador. 3) Por que a via inalatória é conveniente?",
   "a": "Ação local rápida nos bronquios com menor exposição sistêmica.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-175",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Caso autoral no formato do professor · salbutamol inalado",
   "q": "Homem de 22 años com crise de asma recebe salbutamol por inalador. 4) Que efeito sistêmico pode surgir e por quê?",
   "a": "Tremor e taquicardia, por exposição de β2 musculares e estimulação cardíaca.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-176",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Caso autoral no formato do professor · salbutamol inalado",
   "q": "Homem de 22 años com crise de asma recebe salbutamol por inalador. 5) O salbutamol é profármaco?",
   "a": "Não; não depende de ativação enzimática, ao contrário da codeína.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-177",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · SNA · ereção e ejaculação",
   "q": "Qual associação entre divisão autonômica e função sexual está registrada no quadro?",
   "a": "A) Parassimpático: erección e ingurgitamiento del clítoris; simpático: eyaculación e contração uterina. O quadro registra erección/ingurgitamiento no parassimpático e eyaculación/contração uterina no simpático.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-178",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · SNA · rim e renina",
   "q": "No simpático, o rim apresenta menor produção de orina, menor fluxo sanguíneo, menor peristaltismo do ureter e maior liberação de renina. Qual receptor está associado à renina?",
   "a": "A) β1 (Gs) Apostila §13: β1 está ligado a frequência, força e condução cardíaca e à renina.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-179",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · SNA · glândulas e secreções",
   "q": "Verdadeiro ou falso? No simpático, as glândulas lagrimais reduzem lágrimas e a salival aumenta a espessura do muco.",
   "a": "Verdadeiro. Registro do quadro.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-180",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · SNA · glândulas e secreções",
   "q": "Verdadeiro ou falso? No parassimpático, glândulas lagrimais, salivais e nasais aumentam a secreção.",
   "a": "Verdadeiro. Registro do quadro.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-181",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · SNA · glândulas e secreções",
   "q": "Verdadeiro ou falso? O parassimpático contrai o músculo ciliar e produz miosis.",
   "a": "Verdadeiro. Registro do quadro.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-182",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · SNA · glândulas e secreções",
   "q": "Verdadeiro ou falso? O simpático aumenta o peristaltismo, a secreção e a absorção intestinal.",
   "a": "Falso. O simpático diminui peristaltismo, secreção e absorção.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-183",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pupila · terminologia",
   "q": "Pupila · terminologia: Isocoria",
   "a": "Pupilas de tamanhos iguais",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-184",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pupila · terminologia",
   "q": "Pupila · terminologia: Anisocoria",
   "a": "Pupilas de tamanhos diferentes",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-185",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pupila · terminologia",
   "q": "Pupila · terminologia: Miosis",
   "a": "Constrição pupilar",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-186",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Pupila · terminologia",
   "q": "Pupila · terminologia: Midriasis",
   "a": "Dilatação pupilar",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-187",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Reflexo pupilar · pares cranianos",
   "q": "No reflexo fotomotor, qual par craniano leva a via aferente e qual leva a eferente parassimpática?",
   "a": "A) Aferente: II (óptico); eferente parassimpática: III (oculomotor). A visão chega por II; a miosis é mediada por fibras parassimpáticas do III, com receptor M3 no esfíncter pupilar.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-188",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · Receptores no ojo e SNA",
   "q": "A midriasis pode surgir por mecanismos opostos. Qual afirmação está correta?",
   "a": "A) Por ativação simpática α1 do músculo radial ou por bloqueio muscarínico M3 do esfíncter pupilar. α1 contrai o radial; o bloqueio de M3 no esfíncter também produz midriasis (cicloplejía se bloquear o ciliar).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-189",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · SNA · origem e transmissores",
   "q": "Verdadeiro ou falso? Todos os ganglios autonómicos utilizam acetilcolina em receptor nicotínico neuronal (Nn).",
   "a": "Verdadeiro. Apostila §02.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-190",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · SNA · origem e transmissores",
   "q": "Verdadeiro ou falso? A medula suprarrenal é inervada por fibra simpática pré-ganglionar que libera ACh sobre célula cromafín.",
   "a": "Verdadeiro. Apostila §02.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-191",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · SNA · origem e transmissores",
   "q": "Verdadeiro ou falso? A fibra pré-ganglionar simpática é geralmente longa e a pós-ganglionar, curta.",
   "a": "Falso. No simpático a pré é curta e a pós é longa.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-192",
   "g": "SNA e pares cranianos (quadro)",
   "t": "Quadros do professor · SNA · origem e transmissores",
   "q": "Verdadeiro ou falso? O parassimpático tem gânglios próximos ou dentro do órgão.",
   "a": "Verdadeiro. Apostila §01.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-193",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Agonistas adrenérgicos · classificação",
   "q": "Classifique os agonistas adrenérgicos como o professor (ação direta seletiva/não seletiva, mista e indireta), com um exemplo e a indicação principal de cada grupo.",
   "a": "Acción directa selectiva: α1 (fenilefrina, midodrina), α2 (clonidina, alfametildopa), β1 (dobutamina), β2 (salbutamol, terbutalina, salmeterol), β3 (mirabegrón). No selectiva: oximetazolina (α1 y α2), isoproterenol (β1 y β2), adrenalina/dopamina (α1-α2-β1-β2), noradrenalina (α1, α2, β1). Acción mixta: efedrina y pseudoefedrina (hipotensión inducida por anestesia). Acción indirecta: anfetamina, cocaína y tiramina (aumentan la disponibilidad de noradrenalina).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-194",
   "g": "Respostas abertas",
   "t": "Quadros do professor · Síntese de NA e sítios de ação",
   "q": "Descreva a síntese da noradrenalina e indique em quais etapas atuam reserpina, anfetamina, cocaína e IMAO.",
   "a": "Tirosina → L-DOPA (tirosina hidroxilasa) → dopamina (DOPA descarboxilasa) → noradrenalina en las vesículas (dopamina β-hidroxilasa). Reserpina: bloquea el transporte de monoaminas a las vesículas (almacenamiento). Anfetamina y tiramina: aumentan la disponibilidad de noradrenalina (liberación). Cocaína: inhibe la recaptación. IMAO: reducen el metabolismo de monoaminas (degradación).",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-195",
   "g": "Respostas abertas",
   "t": "Quadros do professor · β-bloqueadores · classificação e indicações",
   "q": "Classifique os β-bloqueadores em não seletivos, β1-seletivos e mistos; cite exemplos, uma indicação característica e uma contraindicação ou RAM de cada grupo.",
   "a": "No selectivos (propranolol, nadolol, timolol): migraña, hipertensión portal, temblor/hipertiroidismo, glaucoma (timolol); contraindicado en asma. Selectivos β1 (atenolol, bisoprolol, esmolol, metoprolol, nebivolol): fibrilación auricular, angina, post-IAM, insuficiencia cardíaca; contraindicado en IC descompensada; RAM bradicardia. Mixtos α-β (carvedilol, labetalol): IC, crisis hipertensiva; RAM hipotensión ortostática y bradicardia.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  },
  {
   "id": "qp-196",
   "g": "Respostas abertas",
   "t": "Quadros do professor · HTA e antagonistas",
   "q": "Explique por que α1 e β-bloqueadores não são a primeira linha da hipertensão, e quais classes são, segundo o quadro.",
   "a": "La primera línea citada incluye IECA (enalapril), ARA II (losartán), tiazídicos (hidroclorotiazida) y BCC (amlodipino). Los α1 tratan HTA pero no son de primera línea, y se destacan en HPB; los β-bloqueadores se eligen según comorbilidades (angina, IC, post-IAM, FA). Además, α1 causan hipotensión ortostática y taquicardia refleja.",
   "x": "Questão autoral baseada nos quadros do professor e na apostila SINUS P2"
  }
 ]
};
/* <<< farmacologia/gimenez */
