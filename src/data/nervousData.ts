import { SubTopic, ConceptNode } from '../types';

export const nervousSubtopics: SubTopic[] = [
  {
    id: 'nervous-generalidades',
    title: 'Generalidades y Divisiones (SNC vs SNP)',
    iconName: 'Brain',
    description: 'Proporción 1:10 neuronas-glía, divisiones anatómicas y función comunicativa primaria.',
    slides: [
      {
        slideNumber: 1,
        title: 'Tejido Nervioso',
        subtitle: 'Prof. Rosa María Guerra',
        keyPoints: [
          'Visión histológica del tejido nervioso teñido con H&E.',
          'Identificación de cuerpos neuronales, axones y núcleos gliales.'
        ],
        detailedContent: 'El tejido nervioso integra la red de comunicación del organismo, coordinando funciones motoras, sensitivas y cognitivas superiores.',
        tags: ['Introducción', 'Tejido Nervioso', 'Histología']
      },
      {
        slideNumber: 2,
        title: 'Sistema Nervioso y Proporción Celular 1:10',
        subtitle: 'Base Estructural del Sistema Nervioso',
        keyPoints: [
          'El tejido nervioso constituye la base estructural del sistema nervioso.',
          'Está constituido por NEURONAS y CÉLULAS GLIALES en una proporción de 1:10 (1 neurona por cada 10 células gliales).',
          'División Tradicional:',
          ' - Sistema Nervioso Central (SNC).',
          ' - Sistema Nervioso Periférico (SNP).'
        ],
        detailedContent: 'Aunque las neuronas son las unidades funcionales generadoras de impulsos, las células gliales superan en número por diez veces sosteniendo el microambiente.',
        parameters: [
          { label: 'Proporción Neurona : Glía', value: '1 : 10' },
          { label: 'División Anatómica', value: 'SNC (Encéfalo/Médula) vs SNP (Nervios/Ganglios)' }
        ],
        tags: ['Proporción 1:10', 'SNC', 'SNP', 'Glía']
      },
      {
        slideNumber: 3,
        title: 'El Sistema Nervioso Periférico (SNP)',
        subtitle: 'Vías Nerviosas Sensitivas y Motoras',
        keyPoints: [
          'El SNP está formado por los NERVIOS que se reparten por todo el cuerpo.',
          'Llevan información desde los órganos de los sentidos al SNC y del SNC a los órganos efectores.',
          'División de los nervios:',
          ' 1) Nervios Sensitivos (Aferentes): Llevan información desde los órganos de los sentidos al SNC.',
          ' 2) Nervios Motores (Eferentes): Llevan órdenes desde el SNC hasta los músculos y otros órganos.'
        ],
        detailedContent: 'Los nervios aferentes ingresan por las raíces dorsales a la médula, mientras que las eferentes emergen por las raíces ventrales.',
        tags: ['SNP', 'Nervios Sensitivos', 'Nervios Motores', 'Aferente', 'Eferente']
      },
      {
        slideNumber: 4,
        title: 'Anatomía Comparativa SNC vs SNP',
        subtitle: 'Encéfalo y Médula vs Red Nerviosa Periférica',
        keyPoints: [
          'SNC: Cerebro, Cerebelo, Bulbo raquídeo, Puente/Protuberancia, Médula espinal.',
          'SNP: Nervios craneales, Nervios cervicales, torácicos, lumbares, sacros, nervios de las extremidades (radial, mediano, cubital, femoral, ciático, tibial).'
        ],
        detailedContent: 'El SNC está protegido por envolturas óseas (cráneo y columna) y meninges, mientras que el SNP se distribuye de forma periférica.',
        tags: ['Anatomía', 'Cerebro', 'Médula Espinal', 'Nervios']
      },
      {
        slideNumber: 5,
        title: 'El Sistema Nervioso Central (SNC)',
        subtitle: 'Sustancia Gris vs Sustancia Blanca',
        keyPoints: [
          'Compuesto por el ENCÉFALO (encerrado en el cráneo) y la MÉDULA ESPINAL (en el conducto raquídeo).',
          'SUSTANCIA GRIS: Formada fundamentalmente por los SOMAS NEURONALES y CÉLULAS GLIALES.',
          'SUSTANCIA BLANCA: Recibe su nombre por las FIBRAS NERVIOSAS MIELÍNICAS que la conforman (la mielina le da el color blanquecino).'
        ],
        detailedContent: 'La mielina es una vaina lipídica aislante producida por oligodendrocitos en el SNC y por células de Schwann en el SNP.',
        parameters: [
          { label: 'Sustancia Gris', value: 'Somas neuronales, dendritas y glía' },
          { label: 'Sustancia Blanca', value: 'Axones mielínicos' }
        ],
        tags: ['SNC', 'Sustancia Gris', 'Sustancia Blanca', 'Mielina']
      },
      {
        slideNumber: 6,
        title: 'Células Gliales - Funciones de Soporte',
        subtitle: 'Células de Apoyo No Conductoras',
        keyPoints: [
          'Células de soporte y protección.',
          'NO conducen impulsos nerviosos.',
          'Regulan, nutren y apoyan activamente el funcionamiento de las neuronas.',
          'Mantienen la homeostasis iónica (K+), sintetizan mielina y forman la barrera hematoencefálica.'
        ],
        detailedContent: 'Sin el soporte neuroglial (astrocitos, oligodendrocitos, microglia), la neurona moriría en minutos por acumulación de potasio extracelular o excitotoxicidad por glutamato.',
        tags: ['Células Gliales', 'Soporte', 'Sin Conducción']
      },
      {
        slideNumber: 7,
        title: 'Microscopía Histológica del Tejido Nervioso',
        subtitle: 'Somas, Axones, Glía y Grumos de Nissl',
        keyPoints: [
          'Identificación en microscopio óptico:',
          ' - Axones en la sustancia blanca/gris.',
          ' - Glía (núcleos pequeños y oscuros condensados).',
          ' - Neuronas (somas prominentes con eucromatina).',
          ' - Grumos de Nissl (retículo endoplásmico rugoso en pericarión).'
        ],
        detailedContent: 'Los grumos de Nissl son aglomeraciones de RER y ribosomas libres altamente basófilos presentes en el soma y dendritas pero ausentes en el axón.',
        tags: ['Microscopía', 'Grumos de Nissl', 'Pericarión']
      },
      {
        slideNumber: 8,
        title: 'Histología del Sistema Nervioso Periférico (SNP)',
        subtitle: 'Ganglios, Plexos y Nervios',
        keyPoints: [
          'El SNP comprende todo el tejido nervioso fuera del encéfalo y médula espinal.',
          'Constituido por:',
          ' 1) Cuerpos neuronales organizados en GANGLIOS (ganglios sensitivos y autonómicos).',
          ' 2) Entrecruzamientos de fibras nerviosas en PLEXOS.',
          ' 3) Haces de fibras nerviosas paralelas organizadas en NERVIOS.'
        ],
        detailedContent: 'Los ganglios sensitivos dorsales alojan cuerpos de neuronas pseudounipolares rodeados por células satélite.',
        tags: ['SNP', 'Ganglios', 'Plexos', 'Nervios']
      }
    ]
  },
  {
    id: 'nervous-clasificacion',
    title: 'Clasificación Exhaustiva de Neuronas',
    iconName: 'GitCommit',
    description: 'Clasificación por tipo de prolongaciones, número, morfología del soma, longitud axonal (Golgi I/II) y rol.',
    slides: [
      {
        slideNumber: 9,
        title: 'Función Principal: Irritabilidad, Excitabilidad y Conductibilidad',
        subtitle: 'Propiedades Fisiológicas Neuronales',
        keyPoints: [
          'Función principal del tejido nervioso: COMUNICACIÓN.',
          'IRRITABILIDAD: Capacidad de las neuronas de modificarse frente a cambios ambientales (estímulos) y transmitir dicha modificación.',
          'EXCITABILIDAD: Reaccionar ante estímulos físicos o químicos y generar un potencial de acción o impulso nervioso.',
          'CONDUCTIBILIDAD: Transmitir el potencial de acción resultante a lo largo de su membrana.'
        ],
        detailedContent: 'El potencial de acción es un fenómeno de todo o nada generado por la apertura masiva de canales de Na+ dependientes de voltaje.',
        parameters: [
          { label: 'Irritabilidad', value: 'Capacidad de respuesta a cambios' },
          { label: 'Excitabilidad', value: 'Generación de potencial de acción' },
          { label: 'Conductibilidad', value: 'Propagación del impulso' }
        ],
        tags: ['Irritabilidad', 'Excitabilidad', 'Conductibilidad', 'Potencial de Acción']
      },
      {
        slideNumber: 10,
        title: 'Tríada Funcional: Sensitiva, Asociación y Motora',
        subtitle: 'Funciones Integradoras del Pensamiento',
        keyPoints: [
          'Función Sensitiva: Reciben el impulso originado en las células receptoras.',
          'Neuronas Conectivas o de Asociación (Interneuronas): Vinculan la actividad de neuronas sensitivas y motoras. Base estructural de las funciones superiores del pensamiento.',
          'Función Motora: Transmiten el impulso recibido al órgano efector (células musculares y glandulares/hormonas).'
        ],
        detailedContent: 'El 99% de las neuronas del SNC humano son interneuronas dedicadas al procesamiento e integración de información.',
        tags: ['Sensitiva', 'Asociación', 'Motora', 'Efectores']
      },
      {
        slideNumber: 11,
        title: 'Resumen Integrado del Tejido Nervioso',
        subtitle: 'Control y Ejecución',
        keyPoints: [
          'Controla músculos, glándulas y otros órganos.',
          'Las neuronas transmiten impulsos nerviosos.',
          'Las células gliales sostienen y nutren a las neuronas.'
        ],
        detailedContent: 'El funcionamiento coordinado garantiza la rápida adaptación biológica frente a amenazas del entorno.',
        tags: ['Resumen', 'Integración']
      },
      {
        slideNumber: 12,
        title: 'La Neurona - Características y Número',
        subtitle: 'Unidad Postmitótica de la Red',
        keyPoints: [
          'Tamaño: Varía entre 4 µm (células en grano del cerebelo) y algunos centímetros.',
          'Número en cerebro humano: Asciende a aproximadamente 14 BILLONES (ó ~86 mil millones en encéfalo completo).',
          'La neurona es una CÉLULA INCAPAZ DE DIVIDIRSE (postmitótica, detenida en G0).',
          'Morfología: Cuerpo o soma (alrededor del 10% de la superficie neuroniana) + Prolongaciones (dendritas y axón).'
        ],
        detailedContent: 'Al ser postmitóticas, las lesiones destructivas en el soma neuronal resultan en pérdida celular irreversible en el SNC.',
        parameters: [
          { label: 'Tamaño de Soma', value: '4 µm a 150 µm' },
          { label: 'División Celular', value: 'INCAPAZ DE DIVIDIRSE (Postmitótica)' },
          { label: 'Superficie Soma', value: '~10% de la superficie total' }
        ],
        tags: ['Neurona', 'Postmitótica', 'Soma', '14 Billones']
      },
      {
        slideNumber: 13,
        title: 'Estructura Microscópica de la Neurona',
        subtitle: 'Identificación de Regiones en Corte',
        keyPoints: [
          'Soma: Núcleo vesiculoso pálido con nucleolo prominente.',
          'Sustancia de Nissl (RER): Agrupaciones basófilas en soma y dendritas.',
          'Dendritas: Prolongaciones ramificadas que emergen del soma.',
          'Cono Axónico: Región cónica clara sin sustancia de Nissl donde se origina el axón.'
        ],
        detailedContent: 'El cono axónico actúa como la zona gatillo (trigger zone) para sumar los potenciales postsinápticos e iniciar el potencial de acción.',
        tags: ['Cono Axónico', 'Nucleolo Prominente', 'Sustancia Nissl']
      },
      {
        slideNumber: 14,
        title: 'Anatomía de la Neurona Bipolar/Multipolar',
        subtitle: 'Axón, Mielina y Nódulos de Ranvier',
        keyPoints: [
          'Partes principales: Dendritas -> Cuerpo celular -> Cono axónico -> Axón -> Vaina de mielina -> Nódulos de Ranvier -> Células de Schwann -> Terminal del axón (Teledendrón).'
        ],
        detailedContent: 'La conducción saltatoria entre nódulos de Ranvier incrementa la velocidad del impulso hasta 120 m/s.',
        tags: ['Axón', 'Nódulos de Ranvier', 'Schwann', 'Teledendrón']
      },
      {
        slideNumber: 15,
        title: 'Corte Histológico de Neuronas Motoras',
        subtitle: 'Tejido Nervioso de Asta Anterior',
        keyPoints: [
          'Grandes cuerpos de neuronas motoras multipolares en asta anterior de médula espinal con dendritas radiantes y axón.',
          'Células gliales salpicadas alrededor del neuropilo.'
        ],
        detailedContent: 'El neuropilo es la compleja maraña de dendritas, axones y prolongaciones gliales que llena el espacio interneuronal.',
        tags: ['Neuropilo', 'Neurona Motora', 'Asta Anterior']
      },
      {
        slideNumber: 16,
        title: 'Clasificación 1: Según el Tipo de Prolongaciones',
        subtitle: 'Homópodas vs Heterópodas',
        keyPoints: [
          'a) Homópodas: Poseen UN SOLO TIPO de prolongación (solo axones o solo dendritas).',
          'b) Heterópodas: Poseen LOS DOS TIPOS de prolongaciones diferenciadas: un axón y varias dendritas.'
        ],
        detailedContent: 'La mayoría de las neuronas de los mamíferos son de tipo heterópoda.',
        tags: ['Homópodas', 'Heterópodas']
      },
      {
        slideNumber: 17,
        title: 'Clasificación 2: Según el Número de Prolongaciones (A)',
        subtitle: 'Neuronas Unipolares',
        keyPoints: [
          'A. Neuronas Unipolares: Tienen UNA SOLA prolongación (el axón).',
          'Ubicación: Ganglios espinales y craneales DURANTE EL DESARROLLO EMBRIONARIO (luego se transforman en pseudounipolares).'
        ],
        detailedContent: 'En la madurez, la única prolongación bifurca en T con una rama periférica receptora y una rama central que ingresa al SNC.',
        tags: ['Unipolares', 'Ganglios Espinales', 'Embrión']
      },
      {
        slideNumber: 18,
        title: 'Diagrama de Neuronas Unipolar, Bipolar y Multipolar',
        subtitle: 'Variaciones de Polaridad',
        keyPoints: [
          'Unipolar / Pseudounipolar: Una sola prolongación elongada con el cuerpo celular a un lado.',
          'Bipolar: Dos prolongaciones separadas saliendo de extremos opuestos del cuerpo celular.',
          'Multipolar: Múltiples dendritas saliendo del soma y un solo axón largo.'
        ],
        detailedContent: 'Ilustración comparativa de la entrada de señal sensitiva vs procesamiento multipolar.',
        tags: ['Unipolar', 'Bipolar', 'Multipolar']
      },
      {
        slideNumber: 19,
        title: 'Clasificación 2: Según el Número de Prolongaciones (B y C)',
        subtitle: 'Neuronas Bipolares y Multipolares',
        keyPoints: [
          'b. Neuronas Bipolares: Con una prolongación en cada extremo del cuerpo celular (ambas se consideran axones desde el punto de vista estructural y funcional). Ubicación: RETINA, GANGLIO ESPIRAL en la cóclea y GANGLIO VESTIBULAR del oído interno.',
          'c. Neuronas Multipolares: Con más de dos prolongaciones: un axón y varias docenas de dendritas. Son las más abundantes en el encéfalo y médula espinal.'
        ],
        detailedContent: 'Las neuronas bipolares están especializadas en la transmisión de estímulos sensoriales específicos (vista, audición y equilibrio).',
        parameters: [
          { label: 'Neurona Bipolar Localización', value: 'Retina, Ganglio Espiral Coclear, Ganglio Vestibular' },
          { label: 'Neurona Multipolar Localización', value: 'SNC (Encéfalo y Médula Espinal)' }
        ],
        tags: ['Bipolares', 'Retina', 'Cóclea', 'Multipolares']
      },
      {
        slideNumber: 20,
        title: 'Clasificación 3: Según su Morfología del Soma',
        subtitle: 'Formas del Cuerpo Celular',
        keyPoints: [
          'a. Piramidales y Fusiformes: En la CORTEZA CEREBRAL.',
          'b. Piriformes (forma de pera): CÉLULAS DE PURKINJE en la CORTEZA CEREBELOSA.',
          'c. Estrelladas: En el TÁLAMO y ASTAS ANTERIORES de la médula espinal.',
          'd. Globosas: En los GANGLIOS RAQUÍDEOS y de GASSER (trigémino).'
        ],
        detailedContent: 'La forma del soma refleja la geometría de sus arborizaciones dendríticas y la densidad de entradas sinápticas recibidas.',
        parameters: [
          { label: 'Piramidales / Fusiformes', value: 'Corteza Cerebral' },
          { label: 'Piriformes (Purkinje)', value: 'Corteza Cerebelosa' },
          { label: 'Estrelladas', value: 'Tálamo y Astas Anteriores Médula' },
          { label: 'Globosas', value: 'Ganglios Raquídeos y de Gasser' }
        ],
        tags: ['Piramidales', 'Purkinje', 'Estrelladas', 'Globosas']
      },
      {
        slideNumber: 21,
        title: 'Diagrama Resumen de Morfología Neuronal',
        subtitle: 'Forma, Tamaño y Bipolaridad',
        keyPoints: [
          'Forma: Estrelladas, Fusiformes, Ovoides, Piramidales, Esféricas.',
          'Función: Sensitivas, Motoras, Interneuronas.',
          'Bipolaridad / Número: Unipolar, Pseudounipolar, Bipolar, Multipolar.'
        ],
        detailedContent: 'Integración esquemática de la tipología neuronal.',
        tags: ['Morfología', 'Resumen']
      },
      {
        slideNumber: 22,
        title: 'Clasificación 4: Según la Longitud del Axón (Golgi I vs Golgi II)',
        subtitle: 'Proyección Distal vs Interneurona Local',
        keyPoints: [
          'a. Tipo Golgi I: Poseen AXÓN LARGO (de centímetros hasta más de un metro). Proyectan su señal a zonas distantes del SNC. Ej: Neuronas piramidales de la corteza cerebral, células de Purkinje, neuronas motoras medulares.',
          'b. Tipo Golgi II: Poseen AXÓN CORTO. El axón se ramifica cerca del soma. Funcionan como interneuronas locales. Ej: Neuronas retinianas, neuronas de asociación de la corteza.'
        ],
        detailedContent: 'Dato de examen clave: Golgi I = Proyección axonal larga; Golgi II = Axón corto/interneurona de circuito local.',
        parameters: [
          { label: 'Golgi Tipo I', value: 'Axón largo de proyección (Piramidales, Motoras)' },
          { label: 'Golgi Tipo II', value: 'Axón corto local (Retinianas, Interneuronas)' }
        ],
        tags: ['Golgi I', 'Golgi II', 'Axón Largo', 'Axón Corto']
      },
      {
        slideNumber: 23,
        title: 'Mapa Sinóptico de Clasificación Neuronal',
        subtitle: 'Árbol Jerárquico de Tipos Neuronales',
        keyPoints: [
          'Clasificación por: 1) Número de prolongaciones (Unipolar, Bipolar, Pseudounipolar, Multipolar) 2) Forma del cuerpo (Piramidal, Piriforme) 3) Longitud del axón (Golgi Tipo I, Golgi Tipo II).'
        ],
        detailedContent: 'Resumen estructural para el análisis diagnóstico microscópico.',
        tags: ['Clasificación', 'Sinopsis']
      },
      {
        slideNumber: 24,
        title: 'Clasificación 5: Según el Rol Fisiológico',
        subtitle: 'Sensitivas, Motoras e Interneuronas',
        keyPoints: [
          'a. Sensitivas (Aferentes): Conducen impulsos hacia el SNC.',
          'b. Motoras (Eferentes): Conducen impulsos desde el SNC hacia músculos/glándulas.',
          'c. De Asociación (Interneuronas): Procesan e integran información dentro del SNC.'
        ],
        detailedContent: 'Permiten la formación de arcos reflejos monosinápticos y polisinápticos.',
        tags: ['Sensitivas', 'Motoras', 'Interneuronas']
      }
    ]
  },
  {
    id: 'nervous-ultraestructura',
    title: 'Ultraestructura Neuronal: Soma, Dendritas, Axón y Sinapsis',
    iconName: 'Zap',
    description: 'Soma/Pericarión, dendritas y espinas sinápticas, axón, sinapsis químicas/eléctricas y neurotransmisores.',
    slides: [
      {
        slideNumber: 25,
        title: 'Estructura del Soma (Cuerpo Celular)',
        subtitle: 'Núcleo, Pericarión y Axoplasma',
        keyPoints: [
          'El NÚCLEO: Único, grande, esférico a ovoide, vesiculoso, de posición central y coloración pálida.',
          'Cromatina fina uniformemente dispersa (eucromática) con un NUCLEOLO GRANDE Y CENTRAL ("ojo de búho").',
          'CITOPLASMA:',
          ' - PERICARIÓN: Citoplasma que rodea al soma (rico en Nissl/RER, mitocondrias, microtúbulos, neurofilamentos).',
          ' - AXOPLASMA: Citoplasma contenido dentro del axón.'
        ],
        detailedContent: 'El aspecto pálido (eucromático) del núcleo refleja una intensa actividad transcripcional de ARN de cara a la síntesis proteica.',
        parameters: [
          { label: 'Núcleo', value: 'Grande, vesiculoso, pálido, eucromático' },
          { label: 'Nucleolo', value: 'Prominente y central' },
          { label: 'Pericarión', value: 'Citoplasma somático' },
          { label: 'Axoplasma', value: 'Citoplasma axonal' }
        ],
        tags: ['Soma', 'Pericarión', 'Axoplasma', 'Eucromatina']
      },
      {
        slideNumber: 26,
        title: 'Diagrama Ultrastructural de la Neurona',
        subtitle: 'Organelos y Terminales Axónicos',
        keyPoints: [
          'Componentes visibles: Núcleo, nucleolo, corpúsculos de Nissl, dendritas, axón, cono axónico, vaina de mielina, células de Schwann, nódulos de Ranvier, teledendrón y botones sinápticos.'
        ],
        detailedContent: 'Demostración gráfica de la compartimentación subcelular de la neurona.',
        tags: ['Ultraestructura', 'Organelos']
      },
      {
        slideNumber: 27,
        title: 'Neuropilo e Identificación Glial en Tejido Central',
        subtitle: 'Astrocitos, Oligodendrocitos y Microglia',
        keyPoints: [
          'Neuronas rodeadas por neuropilo (red densa de axones, dendritas y chispas gliales).',
          'Astrocitos: Núcleos ovoides más claros.',
          'Oligodendrocitos: Núcleos redondos pequeños y oscuros con halo claro.',
          'Microglia: Núcleos alargados y pequeños de croma densa.'
        ],
        detailedContent: 'Corte histológico de tinción silver o H&E para el reconocimiento diferencial neuroglial.',
        tags: ['Neuropilo', 'Astrocitos', 'Oligodendrocitos', 'Microglia']
      },
      {
        slideNumber: 28,
        title: 'Las Dendritas - Características Estructurales',
        subtitle: 'Superficie Receptora Anisodiamétrica',
        keyPoints: [
          'Extensiones protoplasmáticas CORTAS del soma con el mismo patrón constitutivo y funcional de este.',
          'Constituyen una GRAN SUPERFICIE DE RECEPCIÓN para la neurona.',
          'Característica clave: Son ANISODIAMÉTRICAS (se van adelgazando progresivamente hacia sus extremos a diferencia del axón que es de diámetro uniforme).'
        ],
        detailedContent: 'Contienen corpúsculos de Nissl en sus segmentos proximales y están especializadas en conducir impulsos en dirección centrípeta (hacia el soma).',
        parameters: [
          { label: 'Morfología Extrema', value: 'Anisodiamétricas (se adelgazan distalmente)' },
          { label: 'Conducción', value: 'Centrípeta (hacia el soma)' }
        ],
        tags: ['Dendritas', 'Anisodiamétricas', 'Recepción', 'Centrípeta']
      },
      {
        slideNumber: 29,
        title: 'Dendritas y Espinas Dendríticas',
        subtitle: 'Puntos de Contacto Sináptico y Plasticidad',
        keyPoints: [
          'Las dendritas permiten integrar información y recibir impulsos nerviosos desde otras neuronas.',
          'ESPINAS DENDRÍTICAS: Pequeñas protuberancias o evaginaciones en la membrana dendrítica que AUMENTAN LA SUPERFICIE DE RECEPCIÓN y corresponden exactamente al PUNTO DE CONTACTO SINÁPTICO.',
          'La plasticidad sináptica modifica la forma y densidad de las espinas dendríticas durante el aprendizaje y la memoria.'
        ],
        detailedContent: 'Las espinas dendríticas aíslan químicamente las microzonas de entrada de Ca2+ durante la potenciación a largo plazo (LTP).',
        tags: ['Espinas Dendríticas', 'Contactos Sinápticos', 'Plasticidad']
      },
      {
        slideNumber: 30,
        title: 'El Axón (Cilindro Eje o Neurito)',
        subtitle: 'Prolongación Conductora Única',
        keyPoints: [
          'Se denomina axón, cilindro eje o neurito.',
          'Se origina en el CONO AXÓNICO y generalmente es ÚNICO, LARGO y DELGADO (diámetro uniforme o isodiamétrico).',
          'Puede llegar a medir hasta 100 cm (1 metro) de longitud en neuronas motoras humanas.',
          'CARECE DE CUERPOS DE NISSL (RER): Por lo tanto, el axón depende totalmente del soma metabólicamente (requiere transporte axónico anterógrado y retrógrado).'
        ],
        detailedContent: 'El transporte axónico rápido (400 mm/día) utiliza cinesina para el flujo anterógrado y dineína para el flujo retrógrado.',
        parameters: [
          { label: 'Origen', value: 'Cono axónico' },
          { label: 'Diámetro', value: 'Isodiamétrico (Uniforme)' },
          { label: 'Cuerpos de Nissl', value: 'AUSENTES (depende del soma)' },
          { label: 'Longitud Máxima', value: 'Hasta 100 cm en motoras' }
        ],
        tags: ['Axón', 'Cilindro Eje', 'Cono Axónico', 'Sin Nissl']
      },
      {
        slideNumber: 31,
        title: 'Sinapsis - Eléctricas vs Químicas',
        subtitle: 'Contacto y Transmisión Neuroquímica',
        keyPoints: [
          'Las sinapsis pueden ser ELÉCTRICAS o QUÍMICAS.',
          'Sinapsis Eléctricas: Transmisión directa por uniones comunicantes (gap junctions); NO SON COMUNES en el SN de mamíferos.',
          'Sinapsis Químicas: Región especializada de contacto en donde se libera un NEUROTRANSMISOR entre la célula presináptica y la célula postsináptica.'
        ],
        detailedContent: 'La hendidura sináptica de 20-30 nm separa las membranas, requiriendo difusión química de neurotransmisores.',
        parameters: [
          { label: 'Sinapsis Eléctricas', value: 'Uniones comunicantes (Poco comunes en mamíferos)' },
          { label: 'Sinapsis Químicas', value: 'Mediadas por liberación de Neurotransmisores (Predominantes)' }
        ],
        tags: ['Sinapsis', 'Química', 'Eléctrica', 'Presináptica', 'Postsináptica']
      },
      {
        slideNumber: 32,
        title: 'Los Neurotransmisores',
        subtitle: 'Moléculas de Señalización Química',
        keyPoints: [
          'Son moléculas de señalización liberadas desde las membranas presinápticas que activan receptores en membranas postsinápticas.',
          'Los neurotransmisores más comunes mencionados:',
          ' - ACETILCOLINA (ACh)',
          ' - CATECOLAMINAS (Dopamina, Noradrenalina, Adrenalina)',
          ' - SEROTONINA (5-HT)'
        ],
        detailedContent: 'La eliminación del neurotransmisor de la hendidura por degradación enzimática (ej. acetilcolinesterasa) o recaptación finaliza la señal.',
        tags: ['Neurotransmisores', 'Acetilcolina', 'Catecolaminas', 'Serotonina']
      },
      {
        slideNumber: 33,
        title: 'Mielinización y Conducción Saltatoria',
        subtitle: 'Aislamiento Lipídico y Células de Schwann',
        keyPoints: [
          'Vaina de mielina envolviendo al axón.',
          'Nódulos de Ranvier (espacios amielínicos entre células de Schwann adyacentes donde se regenera el potencial de acción).',
          'Vía del impulso: Dirección de señal desde dendritas -> Soma -> Axón -> Botones sinápticos.'
        ],
        detailedContent: 'La alta resistencia eléctrica de la mielina impide la fuga de corriente, obligando al impulso a "saltar" de nódulo en nódulo.',
        tags: ['Mielina', 'Nódulos Ranvier', 'Conducción Saltatoria']
      },
      {
        slideNumber: 34,
        title: 'Esquema Integrado de la Neurona Motora y Sensorial',
        subtitle: 'Relaciones Interneurales y Músculo',
        keyPoints: [
          'Neurona motora: soma central con placas motoras terminando en músculo.',
          'Neurona sensorial: cuerpo en ganglio con corpúsculo receptor periférico.',
          'Relación interneuronal en el tejido nervioso.'
        ],
        detailedContent: 'Demostración de la placa motora terminal (unión neuromuscular).',
        tags: ['Unión Neuromuscular', 'Placa Motora']
      }
    ]
  },
  {
    id: 'nervous-snc-snp',
    title: 'Histología SNC/SNP, Neurogénesis y Reacción Axónica',
    iconName: 'Cpu',
    description: 'Sustancia gris/blanca, cicatriz glial, neurogénesis adulta, endoneuro/perineuro/epineuro y reacción axónica.',
    slides: [
      {
        slideNumber: 35,
        title: 'Organización Histológica en el SNC',
        subtitle: 'Distribución Anatómica de Sustancia Gris y Blanca',
        keyPoints: [
          'En el SNC se distinguen la SUSTANCIA GRIS y la SUSTANCIA BLANCA.',
          'SUSTANCIA GRIS: Se ubica en la PORCIÓN CENTRAL de la médula espinal (forma de H o mariposa) y en la CORTEZA de los hemisferios cerebrales y cerebelosos.',
          'SUSTANCIA BLANCA: Se distribuye en la PERIFERIA de la médula espinal y en la PORCIÓN PROFUNDA de los hemisferios cerebrales y cerebelosos.'
        ],
        detailedContent: 'En la médula espinal la sustancia gris es central; en el cerebro y cerebelo se invierte, siendo periférica cortical.',
        parameters: [
          { label: 'Médula Espinal', value: 'Sustancia Gris CENTRAL | Sustancia Blanca PERIFÉRICA' },
          { label: 'Cerebro / Cerebelo', value: 'Sustancia Gris CORTICAL/PERIFÉRICA | Blanca PROFUNDA' }
        ],
        tags: ['SNC', 'Sustancia Gris', 'Sustancia Blanca', 'Corteza']
      },
      {
        slideNumber: 36,
        title: 'Microfotografía de Sustancia Gris vs Blanca',
        subtitle: 'Diferenciación por Mielinización',
        keyPoints: [
          'Diferenciación histológica macro y microscópica de zonas mielinizadas (blanca) vs cuerpos celulares (gris).'
        ],
        detailedContent: 'El alto contenido de lípidos en las capas concéntricas de mielina repele las tinciones acuosas dando aspecto claro.',
        tags: ['Histología', 'Mielinizados']
      },
      {
        slideNumber: 37,
        title: 'Constitución Detallada de la Sustancia Gris',
        subtitle: 'Somas, Dendritas, Glía y Amielínicos',
        keyPoints: [
          'La SUSTANCIA GRIS está constituida por:',
          ' - Somas neuronales.',
          ' - Terminales axónicos y dendritas.',
          ' - Células gliales (astrocitos protoplasmáticos, microglia).',
          ' - Vasos sanguíneos.',
          'Las fibras nerviosas CARECEN DE MIELINA (son amielínicas), lo que le da el color grisáceo característico al tejido.'
        ],
        detailedContent: 'Es el lugar donde se producen los procesamientos e integraciones de contactos sinápticos.',
        tags: ['Sustancia Gris', 'Amielínica', 'Somas']
      },
      {
        slideNumber: 38,
        title: 'Constitución Detallada de la Sustancia Blanca',
        subtitle: 'Axones Mielínicos de Proyección',
        keyPoints: [
          'La SUSTANCIA BLANCA está en gran parte DESPROVISTA DE CUERPOS NEURONALES.',
          'Se compone fundamentalmente de AXONES MIELÍNICOS que le dan el color blanquecino característico.',
          'Células gliales asociadas: Oligodendrocitos (formadores de mielina) y astrocitos fibrosos.',
          'También pueden encontrarse "núcleos" de sustancia gris inmersos en la sustancia blanca profunda (núcleos basales).'
        ],
        detailedContent: 'Los oligodendrocitos extienden prolongaciones que mielinizan hasta 50 axones adyacentes en la sustancia blanca.',
        tags: ['Sustancia Blanca', 'Axones Mielínicos', 'Oligodendrocitos']
      },
      {
        slideNumber: 39,
        title: 'Regeneración en el SNC - Cicatriz Glial',
        subtitle: 'Imposibilidad de Reparación Axonal Central',
        keyPoints: [
          'Debido a que en el SNC NO EXISTEN LAS CUBIERTAS CONECTIVAS del SNP (falta de lámina basal y tubos de Schwann), la regeneración axonal parece IMPROBABLE o nula.',
          'Las células injuriadas en el SNC son fagocitadas por macrófagos específicos conocidos como MICROGLIA.',
          'El espacio que queda es ocupado por una proliferación masiva de células gliales (astrocitos) que forman una masa conocida como CICATRIZ GLIAL.'
        ],
        detailedContent: 'La cicatriz glial libera factores inhibitorios como Nogo-A y condroitín sulfato proteoglicanos que bloquean mecánicamente el brote axonal.',
        parameters: [
          { label: 'Fagocitosis Central', value: 'Microglia' },
          { label: 'Tejido Reparador', value: 'Cicatriz Glial (Astrocitosis reactiva)' },
          { label: 'Regeneración Axonal SNC', value: 'Improbable / Nula' }
        ],
        tags: ['Regeneración SNC', 'Microglia', 'Cicatriz Glial', 'Astrocitosis']
      },
      {
        slideNumber: 40,
        title: 'Irreparabilidad del Daño Neuronal Central',
        subtitle: 'Bloqueo Glial Mecánico y Químico',
        keyPoints: [
          'Se piensa que las masas de células gliales (cicatriz astrocitaria) impiden físicamente el proceso de reparación.',
          'Por este motivo, el daño neuronal dentro del SNC parece ser IRREPARABLE.'
        ],
        detailedContent: 'A diferencia del SNP, la falta de túbulos guía de Schwann orientados impide el crecimiento dirigido del axón.',
        tags: ['Daño Irreparable', 'Bloqueo Glial']
      },
      {
        slideNumber: 41,
        title: 'Neurogénesis en el Cerebro Adulto Mamífero',
        subtitle: 'Las 2 Áreas de Reserva de Células Madre Neurales',
        keyPoints: [
          'La NEUROGÉNESIS es el proceso que implica la proliferación, migración y diferenciación a partir de células madre neurales.',
          'Actualmente se sabe que ocurre activamente en DOS ÁREAS del cerebro adulto mamífero:',
          ' 1. BULBO OLFATORIO: A partir de células precursoras provenientes de la ZONA SUBVENTRICULAR (ZSV) de los ventrículos laterales.',
          ' 2. GIRO DENTADO DEL HÍPOCAMPO: A partir de células precursoras de la ZONA SUBGRANULAR (ZSG) del mismo.'
        ],
        detailedContent: 'Pregunta de examen frecuente: Las 2 únicas zonas con neurogénesis adulta demostrada son el Bulbo Olfatorio (vía ZSV) y el Giro Dentado del Hipocampo (vía ZSG).',
        parameters: [
          { label: 'Zona 1 de Neurogénesis', value: 'Bulbo Olfatorio (de Zona Subventricular ZSV)' },
          { label: 'Zona 2 de Neurogénesis', value: 'Giro Dentado del Hipocampo (de Zona Subgranular ZSG)' }
        ],
        tags: ['Neurogénesis', 'Bulbo Olfatorio', 'Hipocampo', 'ZSV', 'ZSG']
      },
      {
        slideNumber: 42,
        title: 'Organización Histológica en el SNP - Nervios',
        subtitle: 'Envolturas Conjuntivas Exclusivas del SNP',
        keyPoints: [
          'En el SNP las fibras nerviosas están organizadas en NERVIOS.',
          'Un NERVIO corresponde a un conjunto de fibras nerviosas (mielínicas o amielínicas) ubicadas fuera del SNC, envueltas y organizadas por CAPAS DE TEJIDO CONJUNTIVO.'
        ],
        detailedContent: 'El tejido conjuntivo provee sostén mecánico, vasovascularización (vasa nervorum) y protección elástica.',
        tags: ['SNP', 'Nervio', 'Capas Conjuntivas']
      },
      {
        slideNumber: 43,
        title: 'Las Capas Conjuntivas del Nervio Periférico',
        subtitle: 'Endoneuro, Perineuro y Vaina Perineural',
        keyPoints: [
          'La presencia de tejido conjuntivo es una CARACTERÍSTICA EXCLUSIVA DEL SNP (ausente en SNC).',
          '1) ENDONEURO: Cada fibra nerviosa individual se encuentra rodeada de una delgada capa de tejido conectivo llamada ENDONEURO.',
          '2) PERINEURO: Cada grupo de fibras nerviosas con sus respectivos endoneuros están rodeadas por el PERINEURO, constituyendo un FASCÍCULO NERVIOSO.'
        ],
        detailedContent: 'El perineuro está formado por células perineurales aplanadas unidas por uniones estrechas que forman la barrera hematoneural.',
        parameters: [
          { label: 'Endoneuro', value: 'Rodea a CADA FIBRA NERVIOSA individual' },
          { label: 'Perineuro', value: 'Rodea a CADA FASCÍCULO de fibras' },
          { label: 'Epineuro', value: 'Rodea a TODO EL NERVIO' }
        ],
        tags: ['Endoneuro', 'Perineuro', 'Epineuro', 'Fascículo']
      },
      {
        slideNumber: 44,
        title: 'Vaina Perineural y Barrera Hematoneural',
        subtitle: 'Vascularización y Nutrición del Nervio',
        keyPoints: [
          'El tejido conjuntivo periférico contiene vasos sanguíneos y linfáticos aportando los requerimientos metabólicos de la fibra nerviosa (vasa nervorum).',
          'Las fibras colágenas y elásticas le confieren firmeza y flexibilidad.',
          'Las CÉLULAS DEL PERINEURO son aplanadas y se relacionan mediante complejos de contacto (uniones oclusivas), formando capas de laminillas concéntricas que constituyen una BARRERA DE DIFUSIÓN conocida como VAINA PERINEURAL (barrera hematoneural).'
        ],
        detailedContent: 'La vaina perineural protege el microambiente del fascículo frente a toxinas e variaciones osmóticas.',
        tags: ['Vaina Perineural', 'Barrera Hematoneural', 'Vasa Nervorum']
      },
      {
        slideNumber: 45,
        title: 'Clasificación Funcional de Nervios',
        subtitle: 'Vías de Comunicación Central-Periféricas',
        keyPoints: [
          'Los nervios son las vías de comunicación entre los centros cerebrales/medulares y el resto del cuerpo.',
          'Pueden ser:',
          ' 1) Sensitivos (Aferentes).',
          ' 2) Motores (Eferentes).',
          ' 3) MIXTOS (contienen tanto fibras sensitivas como motoras, la mayoría de nervios espinales).'
        ],
        detailedContent: 'Los 31 pares de nervios espinales son todos nervios mixtos.',
        tags: ['Nervios Mixtos', 'Aferente', 'Eferente']
      },
      {
        slideNumber: 46,
        title: 'Regeneración Nerviosa en el SNP: Reacción Axónica',
        subtitle: 'Capacidad de Reparación Axonal Periférica',
        keyPoints: [
          'Las neuronas, a diferencia de la neuroglia, NO pueden proliferar.',
          'Sin embargo, SÍ PUEDEN REGENERAR SUS AXONES localizados en el SNP.',
          'REACCIÓN AXÓNICA: Si un nervio sufre una injuria o es seccionado, la neurona tiende a reparar el daño, regenerar su proceso y restaurar su función mediante una serie de eventos metabólicos y funcionales.',
          'Secuencia: Degeneración walleriana distal -> Proliferación de Células de Schwann formando tubos de Guía (bandas de Büngner) -> Brote axonal anterógrado (~1-3 mm/día) -> Re-mielinización.'
        ],
        detailedContent: 'Dato de examen clave: En el SNP la regeneración axonal es posible gracias a los tubos guía formados por las Células de Schwann y la lámina basal endoneural.',
        parameters: [
          { label: 'Regeneración Axonal SNP', value: 'POSIBLE (vía Reacción Axónica)' },
          { label: 'Célula Guía Clave', value: 'Célula de Schwann (Bandas de Büngner)' },
          { label: 'Velocidad de Crecimiento', value: '1 a 3 mm / día' }
        ],
        tags: ['Regeneración SNP', 'Reacción Axónica', 'Schwann', 'Büngner']
      }
    ]
  }
];

export const nervousConceptMap: ConceptNode = {
  id: 'nervioso-root',
  label: 'TEJIDO NERVIOSO',
  subtitle: 'Comunicación, Integración y Control',
  color: '#4f46e5',
  children: [
    {
      id: 'divisiones-node',
      label: 'Divisiones Anatómicas',
      color: '#6366f1',
      children: [
        {
          id: 'snc-node',
          label: 'SNC (Central)',
          subtitle: 'Encéfalo y Médula Espinal',
          color: '#818cf8',
          children: [
            { id: 'gris', label: 'Sustancia Gris', subtitle: 'Somas, Dendritas, Amielínico | Protoplasmáticos', color: '#4f46e5' },
            { id: 'blanca', label: 'Sustancia Blanca', subtitle: 'Axones Mielínicos | Oligodendrocitos', color: '#4338ca' },
            { id: 'reparacion-snc', label: 'Cicatriz Glial & Neurogénesis', subtitle: 'Microglia fagocita | ZSV (Bulbo) y ZSG (Giro Dentado)', color: '#3730a3' }
          ]
        },
        {
          id: 'snp-node',
          label: 'SNP (Periférico)',
          subtitle: 'Nervios y Ganglios',
          color: '#818cf8',
          children: [
            { id: 'envolturas', label: 'Envolturas Conjuntivas', subtitle: 'Endoneuro (fibra), Perineuro (fascículo), Epineuro (nervio)', color: '#4f46e5' },
            { id: 'reaccion-axonica', label: 'Reacción Axónica', subtitle: 'Regeneración Axonal Periférica Guiada por Schwann', color: '#4338ca' }
          ]
        }
      ]
    },
    {
      id: 'celulas-nerviosas',
      label: 'Células (Proporción 1:10)',
      color: '#6366f1',
      children: [
        {
          id: 'neurona-node',
          label: 'Neuronas (Postmitóticas)',
          subtitle: 'Irritabilidad, Excitabilidad, Conductibilidad',
          color: '#4f46e5',
          children: [
            { id: 'soma-part', label: 'Soma / Pericarión', subtitle: 'Núcleo vesiculoso pálido, Nissl, Eucromático', color: '#6366f1' },
            { id: 'dendrita-part', label: 'Dendritas', subtitle: 'Anisodiamétricas | Espinas sinápticas | Centrípeta', color: '#4f46e5' },
            { id: 'axon-part', label: 'Axón / Cilindro Eje', subtitle: 'Isodiamétrico | Cono axónico | Sin Nissl | Centrifuga', color: '#4338ca' }
          ]
        },
        {
          id: 'glia-node',
          label: 'Células Gliales (x10)',
          subtitle: 'Soporte y Nutrición',
          color: '#3730a3',
          children: [
            { id: 'astro', label: 'Astrocitos', subtitle: 'Sostén y BHE', color: '#4f46e5' },
            { id: 'oligo', label: 'Oligodendrocitos', subtitle: 'Mielina en SNC', color: '#4338ca' },
            { id: 'schwann', label: 'Células de Schwann', subtitle: 'Mielina en SNP', color: '#3730a3' },
            { id: 'micro', label: 'Microglia', subtitle: 'Macrófagos del SNC', color: '#312e81' }
          ]
        }
      ]
    },
    {
      id: 'clasificacion-neuronal-node',
      label: 'Clasificaciones Neuronal',
      color: '#6366f1',
      children: [
        { id: 'num-prol', label: 'Por Prolongaciones', subtitle: 'Unipolar, Bipolar (Retina/Cóclea), Multipolar (SNC)', color: '#4f46e5' },
        { id: 'morf-soma', label: 'Por Morfología', subtitle: 'Piramidal (Corteza), Piriforme (Purkinje), Estrellada (Tálamo)', color: '#4338ca' },
        { id: 'long-axon', label: 'Por Longitud Axón', subtitle: 'Golgi I (Largo) vs Golgi II (Corto/Interneurona)', color: '#3730a3' },
        { id: 'rol-fisiol', label: 'Por Rol', subtitle: 'Sensitiva (Aferente), Motora (Eferente), Interneurona', color: '#312e81' }
      ]
    }
  ]
};
