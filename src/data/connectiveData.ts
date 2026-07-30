import { SubTopic, ConceptNode } from '../types';

export const connectiveSubtopics: SubTopic[] = [
  {
    id: 'conn-generalidades',
    title: 'Generalidades y Funciones',
    iconName: 'Layers',
    description: 'Definición, funciones biológicas principales, origen mesenquimático y los 3 componentes esenciales.',
    slides: [
      {
        slideNumber: 1,
        title: 'Tejido Conectivo (Conjuntivo)',
        subtitle: 'Prof. Rosa Guerra',
        keyPoints: [
          'Visión microfotográfica de cortes histológicos de tejido conectivo.',
          'Diversidad de subconjuntos tisulares en la economía corporal.'
        ],
        detailedContent: 'El tejido conectivo o conjuntivo integra una amplia familia de tejidos que conectan, sostienen y protegen los órganos del cuerpo humano.',
        tags: ['Introducción', 'Histología General']
      },
      {
        slideNumber: 2,
        title: 'Definición e Identidad Tisular',
        subtitle: 'Grupo Diversificado con Funciones Compartidas',
        keyPoints: [
          'Grupo de tejidos muy diversos que comparten características estructurales.',
          'Función de Relleno: Ocupa los espacios libres entre otros tejidos y entre órganos.',
          'Función de Sostén: Proporciona el soporte material y mecánico del cuerpo.'
        ],
        detailedContent: 'A diferencia del tejido epitelial, las células del tejido conectivo están ampliamente separadas entre sí por una abundante matriz extracelular.',
        tags: ['Relleno', 'Sostén', 'Espacio Intersticial']
      },
      {
        slideNumber: 3,
        title: 'Ejemplos Anatómicos de Tejido Conectivo',
        subtitle: 'Distribución en el Organismo',
        keyPoints: [
          'Tejido conectivo laxo (bajo la piel / dermis papilar).',
          'Tejido adiposo (grasa subcutánea y visceral).',
          'Tejido conectivo fibroso denso (ligamentos y tendones).',
          'Tejido cartilaginoso (articulaciones y tráquea).',
          'Tejido óseo (sistema esquelético).',
          'Sangre (componente celular y plasma).'
        ],
        detailedContent: 'La distribución anatómica abarca desde las vainas que envuelven los nervios hasta la matriz rígida calcificada de las trabéculas óseas.',
        tags: ['Anatomía', 'Distribución', 'Ejemplos']
      },
      {
        slideNumber: 4,
        title: 'Origen de las Células del Tejido Conectivo',
        subtitle: 'Diferenciación Mesenquimática Indiferenciada',
        keyPoints: [
          'Todas las células del tejido conectivo derivan de la Célula Mesenquimática Indiferenciada.',
          'Línea Condrogénica: Condroblasto -> Condrocito (Tejido Cartilaginoso).',
          'Línea Adipogénica: Adipocito (Tejido Adiposo).',
          'Línea Fibroblástica: Fibroblasto -> Fibrocito (Tejido Conectivo propiamente dicho).',
          'Línea Osteogénica: Osteoblasto -> Osteocito (Tejido Óseo).',
          'Línea Hematopoyética: Célula madre hemopoyética -> Linfocitos, Plasmocitos, Monocitos (Macrófagos, Osteoclastos), Eritrocitos, Granulocitos, Mastocitos.'
        ],
        detailedContent: 'El mesénquima embrionario es la reserva plástica pluripotencial que da origen a todos los elementos celulares conjuntivos fijos y migratorios.',
        tags: ['Mesénquima', 'Ontogenia', 'Diferenciación'],
        visualType: 'lineage'
      },
      {
        slideNumber: 5,
        title: 'Las 6 Funciones Clave del Tejido Conectivo',
        subtitle: 'Aportes Fisiológicos Esenciales',
        keyPoints: [
          '1. Mantener la integridad estructural del organismo.',
          '2. Constituir el armazón o estroma sobre el cual las células especializadas forman órganos parenquimatosos.',
          '3. Proporcionar soporte mecánico y estructural.',
          '4. Servir como medio de intercambio de desechos metabólicos, nutrientes y O₂ entre la sangre y las células.',
          '5. Contribuir activa y decisivamente a la defensa y protección del cuerpo.',
          '6. Crear un sitio de depósito y reserva energética de grasa.'
        ],
        detailedContent: 'El tejido conectivo no solo es una estructura pasiva de sostén, sino un compartimento metabólicamente activo clave en la inmunidad e inflamación.',
        tags: ['Funciones', 'Estroma', 'Nutrición', 'Defensa']
      },
      {
        slideNumber: 6,
        title: 'Funciones Mecánicas, Metabólicas, Regenerativas y de Defensa',
        subtitle: 'Resumen Funcional Integrado',
        keyPoints: [
          'Mecánica: Sostén estructural, metabólico, nutricional y relleno.',
          'Regeneración: Reparación del tejido que no se regenera (cicatrices) y reemplazo del tejido destruido por lesiones o inflamación.',
          'Metabólica: Intercambio de nutrientes y desechos entre sangre y tejidos + Almacén de sustancias.',
          'Defensa: Frente a virus, bacterias, células tumorales, desechos y partículas extrañas.'
        ],
        detailedContent: 'Cuando un tejido parenquimatoso no tiene capacidad regenerativa (como el miocardio), el tejido conectivo prolifera formando una cicatriz fibrosa permanente.',
        tags: ['Cicatrizaicón', 'Regeneración', 'Mecánica']
      },
      {
        slideNumber: 7,
        title: 'Los 3 Elementos Constitutivos del Tejido Conectivo',
        subtitle: 'Tríada Histológica Fundamental',
        keyPoints: [
          '1. Células del tejido conectivo (fijas y móviles).',
          '2. Fibras del tejido conectivo (colágenas, elásticas y reticulares).',
          '3. Matriz extracelular o sustancia fundamental amorfa.'
        ],
        detailedContent: 'Las propiedades biomecánicas de cada subconjunto conectivo dependen de la proporción relativa entre células, matriz gelatinosa y tipo de fibras.',
        parameters: [
          { label: 'Componente 1', value: 'Células (Residentes y Libres)' },
          { label: 'Componente 2', value: 'Fibras (Colágenas, Elásticas, Reticulares)' },
          { label: 'Componente 3', value: 'Sustancia Fundamental Amorfa / Matriz' }
        ],
        tags: ['Tríada Histológica', 'Células', 'Fibras', 'Matriz']
      }
    ]
  },
  {
    id: 'conn-clasificacion',
    title: 'Clasificación General y Células Fijas',
    iconName: 'Grid',
    description: 'División en embrionario, adulto y especializado. Células fijas (fibroblastos, pericitos, mastocitos, adipocitos, macrófagos).',
    slides: [
      {
        slideNumber: 8,
        title: 'Clasificación General del Tejido Conjuntivo',
        subtitle: 'Jerarquía Histológica Oficial',
        keyPoints: [
          'Tejido Conjuntivo Embrionario: Tejido mesenquimático y Tejido mucoso.',
          'Tejido Conjuntivo del Adulto (Propiamente Dicho): Tejido laxo y Tejido denso (Modelado/Regular y No modelado/Irregular).',
          'Tejido Conjuntivo Especializado: Cartilaginoso, Óseo, Sanguíneo, Hematopoyético, Linfático.'
        ],
        detailedContent: 'Esta clasificación se basa en la madurez del tejido, la cantidad de fibra vs sustancia fundamental y la densidad de empaquetamiento.',
        tags: ['Clasificación', 'Embrionario', 'Adulto', 'Especializado']
      },
      {
        slideNumber: 9,
        title: 'Estructura General: Terminología Celular y Fibras',
        subtitle: 'Reglas Nombrales de Maduración',
        keyPoints: [
          'Células separadas entre sí.',
          'Sufijo "-blasto": Célula inmadura activa con capacidad de división celular que fabrica matriz intercelular.',
          'Sufijo "-cito": Célula madura que ha perdido o disminuido su capacidad de división.',
          'Tipos de Fibras: Colágeno (resistencia a la tracción), Elastina (elasticidad) y Reticulina (unión a estructuras).',
          'Matriz Intercelular: Consistencia variable (agua, sales, polipéptidos, azúcares) que determina la rigidez y clasificación.'
        ],
        detailedContent: 'La consistencia de la matriz varía desde líquida en la sangre, gelatinosa en el tejido laxo, hasta rígida calcificada en el hueso.',
        parameters: [
          { label: 'Sufijo "-blasto"', value: 'Activo / Sintético / En división' },
          { label: 'Sufijo "-cito"', value: 'Maduro / Inactivo / Reposo' }
        ],
        tags: ['Nomenclatura', 'Blasto', 'Cito', 'Fibras']
      },
      {
        slideNumber: 10,
        title: 'Esquema de Matriz y Células (Fijas vs Móviles)',
        subtitle: 'Organización del Compartimento Celular',
        keyPoints: [
          'Células Fijas / Propias / Residentes: Fibroblastos, Adipocitos, Mastocitos, Pericitos, Macrófagos, Células madres mesenquimáticas.',
          'Células Móviles / Libres / Transitorias: Neutrófilos, Eosinófilos, Basófilos, Linfocitos, Monocitos, Plasmocitos.',
          'Componente Extracelular: Fibras (Colágenas, Elásticas, Reticulares) + Sustancia Fundamental (Glucosaminoglucanos, Proteoglicanos, Glicoproteínas).'
        ],
        detailedContent: 'Las células fijas nacen y permanecen en el tejido conectivo toda su vida. Las móviles emigran desde el torrente sanguíneo ante estímulos inflamatorios.',
        tags: ['Células Fijas', 'Células Móviles', 'Esquema']
      },
      {
        slideNumber: 11,
        title: 'Células Fijas I: Clasificación y Visión General',
        subtitle: 'Población Celular Residente',
        keyPoints: [
          'Células fijas o residentes: permanecen en el tejido conectivo cumpliendo su función.',
          '4 Tipos principales de células fijas presentes:',
          '1) Fibroblastos',
          '2) Fibrocitos',
          '3) Células adiposas',
          '4) Células mesenquimatosas'
        ],
        detailedContent: 'Las células residentes forman una red celular interconectada encargada de la homeostasis local de la matriz.',
        tags: ['Células Residentes', 'Fibroblastos', 'Adipocitos']
      },
      {
        slideNumber: 12,
        title: 'Poblaciones Residentes vs Errantes (Móviles)',
        subtitle: 'Diferenciación de Origen y Movilidad',
        keyPoints: [
          'Población residente: Relativamente estable, poco movimiento (fibroblastos, miofibroblastos, macrófagos fijos, adipocitos, mastocitos, células madre adultas).',
          'Población errante o transitoria: Emigra desde la sangre en respuesta a estímulos (linfocitos, células plasmáticas, neutrófilos, eosinófilos, basófilos, monocitos).',
          'Citoplasma basófilo, eucromatina y núcleo ovalado caracterizan a los fibroblastos activos.'
        ],
        detailedContent: 'El fibroblasto activo muestra un retículo endoplásmico rugoso muy desarrollado y aparato de Golgi prominente para la exportación masiva de procolágeno.',
        tags: ['Citoplasma Basófilo', 'Eucromatina', 'Fibroblasto Activo']
      },
      {
        slideNumber: 13,
        title: 'Células Fijas: Fibroblastos y Miofibroblastos',
        subtitle: 'Sintetizadores Principales de Matriz',
        keyPoints: [
          'Célula MÁS ABUNDANTE del tejido conectivo.',
          'Sintetiza casi toda la matriz extracelular (fibras y sustancia fundamental).',
          'Derivan de células mesenquimatosas.',
          'Inactivo = Fibrocito; Activo = Fibroblasto.',
          'Casi no sufren división celular en condiciones normales, pero aumentan drásticamente en la cicatrización de heridas.',
          'Fibroblastos Modificados: MIOFIBROBLASTOS (contienen miofilamentos de actina y miosina con capacidad contráctil para aproximar bordes de heridas).'
        ],
        detailedContent: 'Los miofibroblastos son indispensables en la fase de retracción de la cicatriz quirúrgica o traumática.',
        parameters: [
          { label: 'Célula más abundante', value: 'Fibroblasto' },
          { label: 'Fibroblasto Inactivo', value: 'Fibrocito' },
          { label: 'Fibroblasto Contráctil', value: 'Miofibroblasto' }
        ],
        tags: ['Fibroblasto', 'Miofibroblasto', 'Cicatrización']
      },
      {
        slideNumber: 14,
        title: 'Células Fijas: Pericitos',
        subtitle: 'Células Murales Vascular-Asociadas',
        keyPoints: [
          'Denominadas células de Rouget o células murales.',
          'Derivan de células mesenquimatosas.',
          'Rodean a las células endoteliales de los capilares sanguíneos y vénulas pequeñas.',
          'Poseen características intermedias de células musculares lisas y endoteliales.',
          'Participan en el flujo microvascular y pueden diferenciarse a fibroblastos o músculo liso tras lesiones.'
        ],
        detailedContent: 'Los pericitos están abrazados por la misma lámina basal que envuelve a las células endoteliales de los capilares.',
        tags: ['Pericitos', 'Capilares', 'Células Murales']
      },
      {
        slideNumber: 15,
        title: 'Células Fijas: Mastocitos (Células Cebadas)',
        subtitle: 'Mediadores de Inflamación y Alergia',
        keyPoints: [
          'Mediación de procesos inflamatorios y reacciones de hipersensibilidad inmediata (alergias).',
          'Derivan de precursores de la médula ósea.',
          'Contienen gránulos citoplasmáticos con mediadores:',
          '1) Mediadores Primarios Preformados: Heparina (anticoagulante), Histamina (vasodilatador y aumenta permeabilidad), Factores Quimiotácticos de Eosinófilos (ECF-A) y Neutrófilos (NCF).',
          '2) Mediadores Secundarios Neosintetizados: Leucotrienos, Prostaglandinas, Citocinas e Interleucinas.'
        ],
        detailedContent: 'La desgranulación de los mastocitos provoca broncoconstricción, eritema y edema en respuestas alérgicas sistémicas o cutáneas.',
        parameters: [
          { label: 'Mediadores Primarios', value: 'Histamina, Heparina, ECF-A, NCF' },
          { label: 'Mediadores Secundarios', value: 'Leucotrienos, Prostaglandinas, Citocinas' }
        ],
        tags: ['Mastocito', 'Histamina', 'Heparina', 'Leucotrienos']
      },
      {
        slideNumber: 16,
        title: 'Células Fijas: Adipocitos',
        subtitle: 'Almacenamiento de Lípidos',
        keyPoints: [
          'Especializadas en la síntesis, almacenamiento y liberación de grasas (triglicéridos).',
          'Derivan de células mesenquimatosas.',
          'Plenamente diferenciadas: NO se dividen.',
          'Se encuentran dispersas en el tejido conectivo laxo o agrupadas formando tejido adiposo.',
          'Morfología unilocular: Una sola gran gota lipídica que desplaza al núcleo y citoplasma a la periferia ("anillo de sello").'
        ],
        detailedContent: 'El tejido adiposo actúa además como un órgano endocrino activo secretando adipoquinas como la leptina.',
        tags: ['Adipocito', 'Triglicéridos', 'Anillo de Sello']
      },
      {
        slideNumber: 17,
        title: 'Células Fijas: Macrófagos (Sistema Fagocítico Mononuclear)',
        subtitle: 'Fagocitosis y Presentación de Antígenos',
        keyPoints: [
          'Componentes del Sistema Fagocítico Mononuclear (SFM).',
          'Célula Presentadora de Antígeno (CPA).',
          'Se originan a partir de monocitos formados en la médula ósea que migran al tejido conectivo.',
          'Poseen abundantes lisosomas en su citoplasma.',
          'Desarrollo: Monocito en médula ósea/sangre -> Recibe señales -> Migra por endotelio -> Llega a tejido conectivo y madura a Macrófago.'
        ],
        detailedContent: 'Los macrófagos fagocitan material extraño, microorganismos y eritrocitos senescentes, procesando los péptidos para presentarlos a los linfocitos T.',
        tags: ['Macrófago', 'Sistema Fagocítico Mononuclear', 'CPA', 'Lisosomas']
      },
      {
        slideNumber: 18,
        title: 'Macrófagos Localizados Tisulares',
        subtitle: 'Nomenclatura Histológica Específica de Macrófagos',
        keyPoints: [
          'Hígado: Células de Kupffer (en los sinusoides hepáticos).',
          'Pulmón: Célula de Polvo / Macrófago Alveolar (en los alvéolos).',
          'Piel: Célula de Langerhans (en la epidermis).',
          'Sangre: Monocitos (precursores circulantes).',
          'Tejido Conectivo Laxo: Macrófagos / Histiocitos.',
          'Hueso: Osteoclasto (resorción ósea).'
        ],
        detailedContent: 'Cada órgano posee una población residente de macrófagos adaptada anatómicamente a las exigencias microambientales de su estroma.',
        parameters: [
          { label: 'Macrófago Hepático', value: 'Célula de Kupffer' },
          { label: 'Macrófago Pulmonar', value: 'Célula de Polvo / Alveolar' },
          { label: 'Macrófago Cutáneo', value: 'Célula de Langerhans' },
          { label: 'Macrófago Óseo', value: 'Osteoclasto' }
        ],
        tags: ['Célula de Kupffer', 'Célula de Polvo', 'Langerhans', 'Osteoclasto']
      }
    ]
  },
  {
    id: 'conn-moviles-fibras',
    title: 'Células Móviles y Fibras Conectivas',
    iconName: 'Activity',
    description: 'Plasmocitos y leucocitos. Fibras colágenas, elásticas y reticulares (composición, propiedades y ubicación).',
    slides: [
      {
        slideNumber: 19,
        title: 'Células Móviles / Transitorias',
        subtitle: 'Población Errante en el Tejido Conjuntivo',
        keyPoints: [
          '1) Células Plasmáticas (Plasmocitos): Derivan de linfocitos B que interactuaron con antígenos. Producen y secretan anticuerpos. Núcleo en "rueda de carro" o esfera de reloj.',
          '2) Linfocitos: Se encuentran en pequeñas cantidades en estado normal; abundantes en inflamación crónica.',
          '3) Neutrófilos: Fagocitan y digieren bacterias en inflamación aguda. Forman el pus (acumulación de neutrófilos muertos y desechos).',
          '4) Eosinófilos: Combaten parásitos y actúan en sitios de inflamación alérgica.',
          '5) Basófilos: Liberan sustancias que inician, conservan y controlan el proceso inflamatorio.'
        ],
        detailedContent: 'La presencia masiva de neutrófilos en una biopsia tisular indica inflamación aguda, mientras que el predominio de linfocitos y plasmocitos señala inflamación crónica.',
        tags: ['Plasmocito', 'Inflamación Aguda', 'Inflamación Crónica', 'Pus']
      },
      {
        slideNumber: 20,
        title: 'Red de Fibras y Células Conectivas',
        subtitle: 'Esquema Integrado de la Matriz Extracelular',
        keyPoints: [
          'Interacción entre Fibras de Colágeno, Fibras Elásticas, Célula madre mesenquimática, Macrófago, Capilar, Célula Adiposa, Fibroblasto y Linfocito.'
        ],
        detailedContent: 'Representación visual de la arquitectura tridimensional donde las fibras forman un entramado que soporta a las células fiduciarias y la red microvascular.',
        tags: ['Matriz Extracelular', 'Interacción Fibras']
      },
      {
        slideNumber: 21,
        title: 'Detalle de Fibroblastos y Síntesis Extracelular',
        subtitle: 'Productos de Exportación del Fibroblasto',
        keyPoints: [
          'Células que producen el componente fibroso y la matriz extracelular.',
          'Producen:',
          ' - Colágeno',
          ' - Fibras elásticas',
          ' - Fibras reticulares',
          ' - Glucosaminoglucanos (GAGs)',
          ' - Glicoproteínas'
        ],
        detailedContent: 'El fibroblasto es la fábrica metabólica central del tejido conectivo, coordinando tanto la síntesis como el recambio de la matriz.',
        tags: ['Síntesis', 'Colágeno', 'Glucosaminoglucanos']
      },
      {
        slideNumber: 22,
        title: 'Fibrocitos y Células Adiposas',
        subtitle: 'Reposo y Reserva Lipídica',
        keyPoints: [
          'Fibrocitos: Forma inactiva o madura de los fibroblastos. Células más pequeñas y delgadas. Su capacidad de división se activa cuando se necesita reparar un tejido dañado.',
          'Células Adiposas: Especializadas en la síntesis y almacenamiento de lípidos (especialmente triglicéridos).'
        ],
        detailedContent: 'El fibrocito reactivado revierte a fibroblasto pleno reanudando la transcripción de genes de colágeno tipo I.',
        tags: ['Fibrocito', 'Capacidad Mítica', 'Lípidos']
      },
      {
        slideNumber: 23,
        title: 'Células Mesenquimatosas Adultas',
        subtitle: 'Reserva Pluripotencial Perivascular',
        keyPoints: [
          'Ubicadas alrededor de los vasos sanguíneos (adventicia).',
          'Son células pluripotenciales e indiferenciadas.',
          'Tienen la capacidad de transformarse o convertirse en cualquiera de las diferentes células del tejido conectivo (fibroblastos, condroblastos, osteoblastos, adipocitos).'
        ],
        detailedContent: 'Aseguran el reemplazo celular a largo plazo e intervienen en la reparación tisular adulta.',
        tags: ['Mesenquimáticas', 'Pluripotenciales', 'Perivasculares']
      },
      {
        slideNumber: 24,
        title: 'Detalle de Células Transitorias: Linfocitos',
        subtitle: 'Migración Tisular desde Sangre y Linfa',
        keyPoints: [
          'Se encuentran en gran número en el tejido conectivo laxo.',
          'Parte de los glóbulos blancos que migran hacia áreas afectadas desde el tejido linfático o sangre.',
          'Núcleo heterocromático grande que se tiñe fuertemente, muy poco citoplasma.'
        ],
        detailedContent: 'Los linfocitos patrullan activamente la lámina propia de las mucosas en busca de antígenos procesados.',
        tags: ['Linfocito', 'Laxo', 'Heterocromatina']
      },
      {
        slideNumber: 25,
        title: 'Subtipos de Linfocitos B y T',
        subtitle: 'Ontogenia y Destrucción Celular',
        keyPoints: [
          'Linfocitos B: Se originan en la médula ósea, migran al tejido linfoide donde residen y se multiplican (diferencian a plasmocitos).',
          'Linfocitos T: Surgen en la médula ósea y durante los primeros años hasta la pubertad migran al TIMO para su maduración.',
          'Funciones Linfocitos T: Identifican y destruyen células infectadas por virus y hongos, identifican y destruyen células tumorales y participan en el rechazo de trasplantes de órganos.'
        ],
        detailedContent: 'El timo provee la selección positiva y negativa que garantiza que los linfocitos T reconozcan HLA propio sin causar autoinmunidad.',
        tags: ['Linfocito B', 'Linfocito T', 'Timo', 'Rechazo Órganos']
      },
      {
        slideNumber: 26,
        title: 'Detalle de Macrófagos',
        subtitle: 'Origen Monocítico y Lugares de Residencia',
        keyPoints: [
          'Se originan de precursores en médula ósea (monocitos).',
          'Difieren en apariencia pero TODOS poseen elevada capacidad fagocítica.',
          'Lugares donde reside el macrófago: Tejido conectivo laxo, bazo, pleura, peritoneo, ganglios linfáticos.'
        ],
        detailedContent: 'La activación del macrófago por interferón-gamma incrementa drásticamente su capacidad microbicida e hidrolítica.',
        tags: ['Macrófagos', 'Fagocitosis', 'Pleura', 'Peritoneo']
      },
      {
        slideNumber: 27,
        title: 'Detalle de Células Plasmáticas',
        subtitle: 'Fábrica de Inmunoglobulinas',
        keyPoints: [
          'Diseminadas en el tejido conectivo. NO tienen capacidad fagocítica.',
          'Abundantes en zonas de inflamación crónica y áreas invadidas por microorganismos o antígenos.',
          'Se originan de Linfocitos B que han contactado con antígenos.',
          'Función: Sintetizar y secretar anticuerpos (inmunoglobulinas).'
        ],
        detailedContent: 'Su citoplasma basófilo refleja la enorme densidad de retículo endoplásmico rugoso dedicado a producir anticuerpos.',
        tags: ['Plasmocito', 'Anticuerpos', 'Sin Fagocitosis']
      },
      {
        slideNumber: 28,
        title: 'Detalle de Mastocitos',
        subtitle: 'Localizaciones Anatómicas Principales',
        keyPoints: [
          'Células más grandes del tejido conectivo, repletas de numerosos gránulos.',
          'Derivan de precursores medulares.',
          'Contienen Factor Quimiotáctico de Eosinófilos (ECF) y de Neutrófilos (NCF).',
          'Ubicación principal: Tejido conectivo de la piel, glándula mamaria, submucosa intestinal y ganglios linfáticos axilares.'
        ],
        detailedContent: 'Ubicados estratégicamente en las interfaces piel-ambiente y submucosa digestiva para detectar invasores.',
        tags: ['Mastocito', 'Piel', 'Submucosa Intestinal']
      },
      {
        slideNumber: 29,
        title: 'Fibras del Tejido Conectivo - Función General',
        subtitle: 'Soporte Mecánico y Elasticidad',
        keyPoints: [
          'Función: Proporcionan resistencia a la tracción, elasticidad y soporte mecánico.',
          'Tres tipos principales: Elásticas, Reticulares, Colágenas.'
        ],
        detailedContent: 'La resistencia del tendón, la elasticidad de las arterias y la malla de soporte del bazo reflejan las propiedades de sus fibras dominantes.',
        tags: ['Fibras', 'Tracción', 'Elasticidad']
      },
      {
        slideNumber: 30,
        title: '1. Fibras Colágenas - Características Generales',
        subtitle: 'Fibras Más Abundantes',
        keyPoints: [
          'Producidas por los fibroblastos.',
          'Tipo MÁS ABUNDANTE de fibras del tejido conjuntivo.',
          'Son flexibles y poseen una NOTABLE RESISTENCIA TENSORA a la tracción.',
          'Microscopía Óptica: Estructuras onduladas de espesor variable y longitud indeterminada. Se tiñen de rosa claro con eosina y otros colorantes ácidos.'
        ],
        detailedContent: 'El colágeno es prácticamente inextensible, soportando cargas mecánicas enormes sin deformación permanente.',
        parameters: [
          { label: 'Productor Primary', value: 'Fibroblasto' },
          { label: 'Propiedad Clave', value: 'Resistencia a la Tracción' },
          { label: 'Coloración H&E', value: 'Eosinófila (Rosa Claro)' }
        ],
        tags: ['Fibras Colágenas', 'Resistencia Tensora', 'Eosina']
      },
      {
        slideNumber: 31,
        title: 'Corte Histológico de Fibras Colágenas',
        subtitle: 'Tejido Conjuntivo Denso en Tendón',
        keyPoints: [
          'Haces gruesos de fibras colágenas paralelas en tejido conjuntivo denso regular (tendón).',
          'Los núcleos aplanados de los fibrocitos se disponen entre los haces de fibras.'
        ],
        detailedContent: 'Corte histológico clásico que demuestra la alineación paralela perfecta para soportar fuerzas unidireccionales.',
        tags: ['Tendón', 'Denso Regular', 'Histología']
      },
      {
        slideNumber: 32,
        title: 'Composición Bioquímica del Colágeno',
        subtitle: 'Aminoácidos y Estriación Longitudinal',
        keyPoints: [
          'En muchos tejidos aparecen agrupadas en distribución paralela formando haces de fibras colágenas.',
          'Presentan estriación longitudinal por estar constituidas por fibrillas.',
          'Composición Bioquímica de la Escleroproteína Colágena:',
          ' - GLICINA: 33.5%',
          ' - PROLINA: 12%',
          ' - HIDROXIPROLINA: 10%',
          ' - Otros aminoácidos constitutivos.',
          'La colágena es la PROTEÍNA MÁS ABUNDANTE del cuerpo humano (representa el 30% del total proteico corporal).',
          'Resisten potentes fuerzas de tracción.'
        ],
        detailedContent: 'La repetición de la secuencia Glicina-X-Y (donde X suele ser prolina e Y hidroxiprolina) permite el empaquetamiento en triple hélice de la tropocolágena.',
        parameters: [
          { label: 'Glicina', value: '33.5%' },
          { label: 'Prolina', value: '12%' },
          { label: 'Hidroxiprolina', value: '10%' },
          { label: '% Proteína Corporal', value: '30% del total corporal' }
        ],
        tags: ['Glicina', 'Prolina', 'Hidroxiprolina', 'Triple Hélice']
      },
      {
        slideNumber: 33,
        title: '2. Fibras Elásticas - Estructura y Composición',
        subtitle: 'Propiedad Físico-Mecánica de Recobro',
        keyPoints: [
          'Compuestas por DOS TIPOS DE PROTEÍNAS: LA ELASTINA y LA FIBRILINA.',
          'Son fibras MÁS DELGADAS que las fibras colágenas y abundan en tejidos conectivos laxos.',
          'Extremadamente elásticas y adaptadas al estiramiento: Pueden incrementar HASTA 1,5 VECES (150%) SU LONGITUD frente a tracción y volver a su posición normal sin deformación.',
          'Ubicación en tejidos donde se necesita esta propiedad física: Tráquea, Cuerdas Vocales y Paredes de Grandes Vasos Sanguíneos (Aorta).'
        ],
        detailedContent: 'La fibrilina forma microfibrillas periféricas que sirven de andamio para el depósito central de elastina amorfa.',
        parameters: [
          { label: 'Proteínas Constitutivas', value: 'Elastina + Fibrilina' },
          { label: 'Estiramiento Máximo', value: '1.5 veces su longitud (150%)' },
          { label: 'Ejemplos Anatómicos', value: 'Aorta, Tráquea, Cuerdas Vocales' }
        ],
        tags: ['Fibras Elásticas', 'Elastina', 'Fibrilina', 'Aorta']
      },
      {
        slideNumber: 34,
        title: 'Localización Tisular de Fibras Elásticas',
        subtitle: 'Distribución en Ligamentos y Cartílago',
        keyPoints: [
          '¿Dónde se encuentran?',
          ' - Ligamento amarillo de la columna vertebral.',
          ' - Ligamento cervical posterior (nucal).',
          ' - Ligamentos elásticos de los pliegues (cuerdas) vocales de la laringe.',
          ' - Arterias elásticas (Aorta y ramas mayores).',
          ' - Cartílago elástico (Pabellón auricular, epiglotis).'
        ],
        detailedContent: 'En la aorta, las fibras elásticas se organizan en láminas fenestradas concéntricas en la túnica media.',
        tags: ['Ligamento Amarillo', 'Cartílago Elástico', 'Laringe']
      },
      {
        slideNumber: 35,
        title: '3. Fibras Reticulares - Estructura y Armazón',
        subtitle: 'Mallas Estromales de Colágeno Tipo III',
        keyPoints: [
          'Son fibras MUY DELICADAS.',
          'Formadas por Colágeno (tipo III) con un revestimiento glicoproteico.',
          'Especialmente abundantes formando el ARMAZÓN o ESTROMA de órganos hemocitopoyéticos (Bazo, Ganglios Linfáticos, Médula Ósea Roja).',
          'Forman redes y mallas estromales en torno a las células musculares y de muchos órganos epiteliales (Hígado, Riñones, Glándulas Endocrinas).'
        ],
        detailedContent: 'Al ser argirófilas, las fibras reticulares se tiñen intensamente de negro con impregnación de sales de plata.',
        parameters: [
          { label: 'Tipo de Colágeno', value: 'Colágeno Tipo III + Revestimiento Glicoproteico' },
          { label: 'Propiedad Tintorial', value: 'Argirófilas (Impregnación Argéntica / Plata)' },
          { label: 'Ubicación Principal', value: 'Estroma de Bazo, Ganglios, Médula Ósea, Hígado' }
        ],
        tags: ['Fibras Reticulares', 'Colágeno III', 'Argirófilas', 'Estroma']
      },
      {
        slideNumber: 36,
        title: 'Síntesis y Excepciones de Fibras Reticulares',
        subtitle: 'Células Productoras Tisulares',
        keyPoints: [
          '¿Dónde se encuentran?: Tejido conjuntivo laxo en el límite con epitelios, alrededor de adipocitos, pequeños vasos, nervios, tejido embrionario, cicatrices iniciales.',
          '¿Quién las sintetiza?: La mayor parte es producida por los FIBROBLASTOS.',
          'EXCEPCIONES de células productoras:',
          ' 1) Endoneuro de nervios periféricos: Las CÉLULAS DE SCHWANN secretan las fibras reticulares.',
          ' 2) Túnica media de vasos y capa muscular digestiva: Las CÉLULAS MUSCULARES LISAS secretan fibras reticulares y colágenas.'
        ],
        detailedContent: 'Dato de examen clave: Células no fibroblásticas (Schwann y Músculo Liso) sintetizan fibras reticulares en sus nichos específicos.',
        parameters: [
          { label: 'Sintetizador Principal', value: 'Fibroblastos' },
          { label: 'Excepción 1 (Endoneuro)', value: 'Células de Schwann' },
          { label: 'Excepción 2 (Vasos/Digestivo)', value: 'Células Musculares Lisas' }
        ],
        tags: ['Schwann', 'Músculo Liso', 'Síntesis Reticular']
      }
    ]
  },
  {
    id: 'conn-matriz-tipos',
    title: 'Sustancia Fundamental y Tipos Tisulares',
    iconName: 'FileText',
    description: 'GAGs, proteoglicanos, glicoproteínas de adhesión. Variedades de Tejido Conectivo Laxo, Denso y Especializado.',
    slides: [
      {
        slideNumber: 37,
        title: 'Sustancia Fundamental Amorfa',
        subtitle: 'Gel Extracelular Hidratado y GAGs',
        keyPoints: [
          'La Sustancia Fundamental (SF) es un material traslúcido, extensamente hidratado y de consistencia gelatinosa.',
          'En ella están inmersas las células, fibras tisulares y componentes en solución.',
          'Composición Físico-Química: Proteínas y Glucosaminoglucanos (GAGs) asociados a ejes proteicos (PROTEOGLICANOS).',
          'Principales GAGs presentes:',
          ' - Condroitín Sulfato',
          ' - Heparán Sulfato',
          ' - Queratán Sulfato',
          ' - ÁCIDO HIALURÓNICO (no sulfatado, el más largo).'
        ],
        detailedContent: 'Los GAGs sulfatados poseen abundante carga negativa (polianiones) que atrae cationes de Na+ y agua, creando la turgencia del gel.',
        parameters: [
          { label: 'Consistencia', value: 'Gel traslúcido altamente hidratado' },
          { label: 'GAGs Sulfatados', value: 'Condroitín, Heparán, Queratán Sulfato' },
          { label: 'GAG No Sulfatado', value: 'Ácido Hialurónico' }
        ],
        tags: ['Sustancia Fundamental', 'GAGs', 'Ácido Hialurónico', 'Proteoglicanos']
      },
      {
        slideNumber: 38,
        title: 'Glicoproteínas de Adhesión',
        subtitle: 'Anclaje e Interacción Célula-Matriz',
        keyPoints: [
          'Interacción simultánea con componentes de la matriz extracelular y receptores celulares (integrinas).',
          'Funciones:',
          ' - Anclaje de los epitelios a la matriz extracelular.',
          ' - Unión de componentes del tejido conjuntivo -> Aseguran la estructura de la matriz.',
          ' - Organización del citoesqueleto celular.',
          ' - Orientación y guía de células migratorias.',
          ' - Forman parte fundamental de las láminas basales.',
          'Glicoproteínas Clave: FIBRONECTINA, LAMININA, TENASCINA, ENTACTINA (Nidógeno).'
        ],
        detailedContent: 'La laminina es el componente organizador primario de la lámina basal epitelial, uniendo integrinas de la membrana basal con colágeno IV.',
        parameters: [
          { label: 'Glicoproteínas Clave', value: 'Fibronectina, Laminina, Tenascina, Entactina' },
          { label: 'Función Principal', value: 'Adhesión y Anclaje Epitelio-Matriz' }
        ],
        tags: ['Fibronectina', 'Laminina', 'Tenascina', 'Lámina Basal']
      },
      {
        slideNumber: 39,
        title: 'Mapa Conceptual Jerárquico Completo de Tejido Conectivo',
        subtitle: 'Estructura Completa No Especializado vs Especializado',
        keyPoints: [
          'Tejido Conectivo ->',
          '1. NO ESPECIALIZADO:',
          '   a) Laxo (Areolar, Mucoso/Gelatinoso, Reticular, Mesenquimático).',
          '   b) Denso -> Denso Regular (Colagenoso, Elástico) y Denso Irregular.',
          '2. ESPECIALIZADO:',
          '   a) Adiposo',
          '   b) Cartilaginoso',
          '   c) Óseo',
          '   d) Hematopoyético / Sangre'
        ],
        detailedContent: 'Esquema sinóptico oficial del curso que categoriza las variedades conectivas según su composición y función.',
        tags: ['Mapa Conceptual', 'No Especializado', 'Especializado']
      },
      {
        slideNumber: 40,
        title: 'Tejido Conjuntivo Embrionario: Mesenquimático y Mucoso',
        subtitle: 'Gelatina de Wharton y Cordón Umbilical',
        keyPoints: [
          '1) Tejido Conjuntivo Mesenquimático: En el embrión. Células mesenquimatosas en sustancia fundamental amorfa gel con fibras reticulares dispersas.',
          '2) Tejido Conjuntivo Mucoso: En cordón umbilical y tejido subdérmico del embrión.',
          '   - Denominado GELATINA DE WHARTON.',
          '   - Tejido amorfo y laxo, matriz gelatinosa rica en ácido hialurónico con fibroblastos y fibras colágenas/elásticas.'
        ],
        detailedContent: 'La turgencia hídrica de la Gelatina de Wharton evita la compresión de los vasos sanguíneos umbilicales (2 arterias y 1 vena).',
        parameters: [
          { label: 'Gelatina de Wharton', value: 'Tejido Mucoso del Cordón Umbilical' },
          { label: 'Componente Dominante', value: 'Ácido Hialurónico (Matriz Turgente)' }
        ],
        tags: ['Mesenquimático', 'Mucoso', 'Gelatina de Wharton', 'Cordón Umbilical']
      },
      {
        slideNumber: 41,
        title: 'Tejido Conjuntivo del Adulto I: Laxo vs Denso',
        subtitle: 'División por Cantidad de Fibras',
        keyPoints: [
          'Tejido Conjuntivo Laxo: También llamado Tejido Areolar.',
          'Tejido Conjuntivo Denso: Predominio de fibras colágenas.',
          ' - Denso No Modelado (Irregular).',
          ' - Denso Modelado (Regular).'
        ],
        detailedContent: 'El tejido laxo tiene abundantes células y sustancia fundamental pero pocas fibras. El tejido denso tiene abundantes fibras colágenas empaquetadas.',
        tags: ['Laxo', 'Areolar', 'Denso']
      },
      {
        slideNumber: 42,
        title: 'Tejido Conjuntivo Laxo (Areolar)',
        subtitle: 'Composición y Localización Anatómica',
        keyPoints: [
          'Fibras delgadas + Abundantes Células + Sustancia Fundamental gel turgente.',
          'Difusión rápida de oxígeno, nutrientes, CO₂ y desechos metabólicos.',
          '¿Dónde se encuentra?:',
          ' - Bajo los epitelios que tapizan la superficie externa del cuerpo y cavidades internas.',
          ' - Relleno asociado a glándulas.',
          ' - Rodea los vasos sanguíneos más pequeños.',
          ' - LAMINA PROPIA de mucosas digestivas y respiratorias.'
        ],
        detailedContent: 'Es el primer sitio donde los patógenos que cruzan un epitelio son interceptados por células del sistema inmunitario.',
        tags: ['Tejido Laxo', 'Lámina Propia', 'Areolar', 'Difusión']
      },
      {
        slideNumber: 43,
        title: 'Tejido Conjuntivo Denso - Generalidades',
        subtitle: 'Abundancia de Fibras Colágenas',
        keyPoints: [
          '+ Fibras | - Células | - Sustancia Fundamental.',
          'Clasificación según la organización de sus fibras colágenas:',
          ' 1) Denso No Modelado (Irregular): Fibras orientadas en múltiples direcciones.',
          ' 2) Denso Modelado (Regular): Fibras orientadas en haces paralelos.'
        ],
        detailedContent: 'Su función primaria es ofrecer resistencia física mecánica frente a tensiones y estiramientos.',
        tags: ['Tejido Denso', 'Modelado', 'No Modelado']
      },
      {
        slideNumber: 44,
        title: 'Tejido Conectivo Denso Irregular (No Modelado)',
        subtitle: 'Resistencia Multidireccional',
        keyPoints: [
          'Contiene fibras de colágeno entretejidas en una red que resiste la tensión desde TODAS LAS DIRECCIONES.',
          'Haces de colágeno empacados de manera tan apretada que el espacio para sustancia básica y células es muy limitado.',
          'Los FIBROBLASTOS son las células más abundantes y se ubican aprisionados entre los haces de fibras colágenas.'
        ],
        detailedContent: 'Ideal para órganos sometidos a estiramiento en múltiples planos como la dermis profunda y cápsulas de órganos.',
        tags: ['Denso Irregular', 'Tensión Multidireccional', 'Dermis']
      },
      {
        slideNumber: 45,
        title: 'Localización del Tejido Denso Irregular',
        subtitle: 'Órganos Huecos y Dermis',
        keyPoints: [
          '+ Fibras | - Células (Fibroblastos) | Cantidad escasa de Sustancia Fundamental.',
          'Fibras orientadas en haces varias direcciones (irregular).',
          'Resisten fuerzas tensoras que actúan sobre órganos y estructuras.',
          '¿Dónde se encuentra?:',
          ' - SUBMUCOSA de órganos huecos (ej. intestino).',
          ' - DERMIS de la piel (Capa reticular profunda).'
        ],
        detailedContent: 'La submucosa intestinal resiste la distensión por el bolo alimenticio mediante este entramado irregular.',
        parameters: [
          { label: 'Ubicación 1', value: 'Submucosa digestiva (Intestino)' },
          { label: 'Ubicación 2', value: 'Dermis reticular profunda' }
        ],
        tags: ['Submucosa', 'Dermis Reticular', 'Intestino']
      },
      {
        slideNumber: 46,
        title: 'Tejido Conectivo Denso Regular (Modelado)',
        subtitle: 'Resistencia Unidireccional Máxima',
        keyPoints: [
          'Compuesto por fibras de colágeno gruesas DENSAMENTE EMPACADAS y ORIENTADAS en cilindros o láminas paralelas.',
          'Resisten potentes fuerzas de tensión ejercidas en una sola dirección.',
          'Sus fibras se orientan exactamente hacia los lugares de mayor tensión mecánica.',
          '¿Dónde se encuentra?: TENDONES, APONEUROSIS Y LIGAMENTOS.'
        ],
        detailedContent: 'El tendón transmite la fuerza generada por la contracción muscular hacia la palanca ósea con mínima deformación.',
        tags: ['Denso Regular', 'Tendones', 'Ligamentos', 'Aponeurosis']
      },
      {
        slideNumber: 47,
        title: 'Detalle de Tejido Denso Regular Modelado',
        subtitle: 'Histología Tendinosa',
        keyPoints: [
          '+ Fibras | Células escasas (Fibroblastos) | Escasa SF.',
          'Fibras dispuestas en haces paralelos muy juntos para proveer resistencia máxima.',
          'Ubicación: Tendones, Ligamentos, Aponeurosis.'
        ],
        detailedContent: 'Los núcleos de los tenocitos (fibroblastos del tendón) aparecen ordenados en filas indias entre los paquetes colágenos.',
        tags: ['Tenocitos', 'Haces Paralelos', 'Resistencia Máxima']
      },
      {
        slideNumber: 48,
        title: 'Variedades del Tejido Denso Regular: Colagenoso vs Elástico',
        subtitle: 'Predominio de Tipo de Fibra',
        keyPoints: [
          'De acuerdo al predominio de sus fibras, el tejido denso regular puede ser de 2 tipos:',
          ' 1) DE TIPO COLÁGENOSO: Si las fibras que predominan son fibras de colágeno (tendones y aponeurosis).',
          ' 2) DE TIPO ELÁSTICO: Cuando predominan las fibras elásticas paralelas. Se encuentran en GRANDES VASOS SANGUÍNEOS (Aorta) y LIGAMENTO BLANCO / AMARILLO DE LA COLUMNA VERTEBRAL.'
        ],
        detailedContent: 'El tejido denso regular elástico permite la amortiguación del flujo sanguíneo pulsátil sistólico en la pared aórtica.',
        parameters: [
          { label: 'Tipo Colágenoso', value: 'Tendones, Aponeurosis, Ligamentos comunes' },
          { label: 'Tipo Elástico', value: 'Aorta, Ligamento Amarillo Columna Vertebral' }
        ],
        tags: ['Denso Colagenoso', 'Denso Elástico', 'Ligamento Amarillo']
      },
      {
        slideNumber: 49,
        title: 'Tabla Comparativa Maestra de Tejidos Conectivos',
        subtitle: 'Resumen de Estructura, Función y Localización',
        keyPoints: [
          'T.C. Laxo: Abundantes fibroblastos, fibras elásticas -> Apoya y nutre células -> Entre fibras musculares, lámina propia.',
          'T.C. Denso: Escasos fibroblastos, abundante sustancia intercelular y fibras colágenas -> Forma redes y resistencia -> Dermis, tendones.',
          'T.C. Adiposo: Adipocitos, fibras reticulares escasas -> Reserva energía, termorregulador, sostén -> Peso corporal, almohadilla órganos.',
          'T.C. Elástico: Abundantes fibras elásticas paralelas -> Formar ligamentos y pared de vasos -> Arterias, pulmones, ligamentos.',
          'T.C. Reticular: Pocos fibroblastos, fibras colágenas/reticulares -> Soporte estromal -> Ganglios, bazo, médula ósea.',
          'T.C. Mucoso: Fibroblastos, gelatina -> Forma gelatina de Wharton -> Cordón umbilical, pulpa dental.',
          'T.C. Cartilaginoso: Condrina, condroplastos, condrocitos -> Sostén y superficie articular -> Nariz, oreja, traquea.',
          'T.C. Óseo: Sistemas de Havers, osteína, osteocitos -> Sostén esquelético y palanca motora -> Huesos.'
        ],
        detailedContent: 'Tabla comparativa definitiva para memorización acelerada en exámenes de tecnología médica.',
        parameters: [
          { label: 'T.C. Laxo', value: 'Abundante SF y células | Entre fibras musculares, papilas cutáneas' },
          { label: 'T.C. Denso', value: 'Abundante colágeno | Dermis, tendones, córnea' },
          { label: 'T.C. Adiposo', value: 'Adipocitos uniloculares/multiloculares | Subcutáneo, perirrenal' },
          { label: 'T.C. Elástico', value: 'Fibras elásticas paralelas | Aorta, ligamento nucal/amarillo' },
          { label: 'T.C. Reticular', value: 'Colágeno III | Bazo, ganglios, médula ósea' },
          { label: 'T.C. Mucoso', value: 'Gelatina de Wharton | Cordón umbilical, pulpa dental' },
          { label: 'T.C. Cartilaginoso', value: 'Condrocitos en lagunas condroplastos | Traquea, cartílago articular' },
          { label: 'T.C. Óseo', value: 'Sistemas de Havers y osteocitos | Esqueleto óseo' }
        ],
        tags: ['Tabla Comparativa', 'Resumen Maestro', 'Estructura Función Localización'],
        visualType: 'table'
      }
    ]
  }
];

export const connectiveConceptMap: ConceptNode = {
  id: 'conectivo-root',
  label: 'TEJIDO CONECTIVO',
  subtitle: 'Sostén, Relleno e Integridad Estructural',
  color: '#059669',
  children: [
    {
      id: 'componentes-node',
      label: '3 Componentes Esenciales',
      color: '#10b981',
      children: [
        {
          id: 'celulas-node',
          label: 'Células',
          color: '#34d399',
          children: [
            { id: 'fijas', label: 'Células Fijas (Residentes)', subtitle: 'Fibroblastos, Fibrocitos, Adipocitos, Pericitos, Mastocitos, Macrófagos', color: '#059669' },
            { id: 'moviles', label: 'Células Móviles (Libres)', subtitle: 'Plasmocitos, Linfocitos, Neutrófilos, Eosinófilos, Basófilos', color: '#047857' }
          ]
        },
        {
          id: 'fibras-node',
          label: 'Fibras Extracelulares',
          color: '#34d399',
          children: [
            { id: 'colageno', label: 'Colágenas (30% proteína corporal)', subtitle: 'Glicina (33.5%), Prolina (12%), Hidroxiprolina (10%)', color: '#059669' },
            { id: 'elastina', label: 'Elásticas (1.5x estiramiento)', subtitle: 'Elastina + Fibrilina (Aorta, Tráquea)', color: '#047857' },
            { id: 'reticulina', label: 'Reticulares (Colágeno III)', subtitle: 'Argirófilas | Estroma de Bazo y Ganglios', color: '#065f46' }
          ]
        },
        {
          id: 'matriz-node',
          label: 'Matriz Extracelular / Sustancia Fundamental',
          color: '#34d399',
          children: [
            { id: 'gags', label: 'GAGs & Proteoglicanos', subtitle: 'Condroitín, Heparán, Queratán, Ácido Hialurónico', color: '#059669' },
            { id: 'adhesion', label: 'Glicoproteínas de Adhesión', subtitle: 'Fibronectina, Laminina, Tenascina, Entactina', color: '#047857' }
          ]
        }
      ]
    },
    {
      id: 'clasificacion-node',
      label: 'Clasificación Histológica',
      color: '#10b981',
      children: [
        {
          id: 'no-especializado',
          label: 'No Especializado (Propiamente Dicho)',
          color: '#059669',
          children: [
            { id: 'laxo', label: 'Tejido Laxo / Areolar', subtitle: 'Abundantes células, poco colágeno | Lámina propia mucosas', color: '#34d399' },
            { id: 'denso-irr', label: 'Denso Irregular (No Modelado)', subtitle: 'Resistencia multidireccional | Dermis, Submucosa digestiva', color: '#059669' },
            { id: 'denso-reg', label: 'Denso Regular (Modelado)', subtitle: 'Haces paralelos | Tendones, Ligamentos, Aponeurosis', color: '#047857' },
            { id: 'embrionario-node', label: 'Embrionario', subtitle: 'Mesenquimático y Mucoso (Gelatina de Wharton)', color: '#065f46' }
          ]
        },
        {
          id: 'especializado-node',
          label: 'Especializado',
          color: '#047857',
          children: [
            { id: 'adiposo-node', label: 'Tejido Adiposo', subtitle: 'Unilocular y Multilocular', color: '#34d399' },
            { id: 'cartilago-node', label: 'Tejido Cartilaginoso', subtitle: 'Condrocitos en lagunas condroplastos', color: '#059669' },
            { id: 'oseo-node', label: 'Tejido Óseo', subtitle: 'Osteocitos y Osteonas / Havers', color: '#047857' },
            { id: 'sangre-conn', label: 'Tejido Sanguíneo', subtitle: 'Matriz líquida (Plasma)', color: '#065f46' }
          ]
        }
      ]
    }
  ]
};
