import { Flashcard, QuizQuestion, MnemonicItem } from '../types';

export const flashcards: Flashcard[] = [
  // Blood
  {
    id: 'fc-blood-1',
    topic: 'blood',
    question: '¿Cuáles son los valores normales promedio de Hematocrito en hombres y mujeres?',
    answer: 'Hombres: 47% (rango 42-52%). Mujeres: 41% (rango 37-48%).',
    category: 'Hematología',
    difficulty: 'fácil',
    explanation: 'El hematocrito mide el porcentaje de volumen de eritrocitos empaquetados respecto al volumen total de sangre.'
  },
  {
    id: 'fc-blood-2',
    topic: 'blood',
    question: '¿Qué es el suero sanguíneo y en qué se diferencia del plasma?',
    answer: 'El suero es el plasma al cual se le han eliminado los factores de coagulación (especialmente el fibrinógeno).',
    category: 'Bioquímica Clínica',
    difficulty: 'fácil',
    explanation: 'El plasma contiene fibrinógeno; al coagularse la sangre, la fibrina consume el fibrinógeno y el líquido resultante es suero.'
  },
  {
    id: 'fc-blood-3',
    topic: 'blood',
    question: '¿Cuáles son las proteínas plasmáticas más abundantes y sus porcentajes?',
    answer: '1. Albúmina (54%). 2. Globinas (38% - Alfa, Beta y Gamma). 3. Fibrinógeno (7%).',
    category: 'Proteínas Plasmáticas',
    difficulty: 'medio',
    explanation: 'La albúmina es clave en la presión coloidosmótica; las alfa/beta globinas en transporte de Fe/lípidos; gamma en anticuerpos; fibrinógeno en coagulación.'
  },
  {
    id: 'fc-blood-4',
    topic: 'blood',
    question: '¿Cuál es la vida media, diámetro y función principal del Neutrófilo?',
    answer: 'Abundancia: 60-70%. Diámetro: 10 µm. Vida media: 6 horas a pocos días. Función: Primera línea frente a infecciones BACTERIANAS.',
    category: 'Leucocitos',
    difficulty: 'medio',
    explanation: 'Presenta núcleo multilobulado y gránulos específicos con lisozima y lactoferrina; al morir forma el pus.'
  },
  {
    id: 'fc-blood-5',
    topic: 'blood',
    question: '¿Cuál es la función específica de los gránulos de los Eosinófilos?',
    answer: 'Contienen Proteína Básica Mayor (MBP) y ECP contra parásitos, e HISTAMINASAS para degradar histamina en alergias.',
    category: 'Leucocitos',
    difficulty: 'examen',
    explanation: 'Los eosinófilos representan del 2 al 5% y su núcleo es bilobulado en forma de anteojos.'
  },
  {
    id: 'fc-blood-6',
    topic: 'blood',
    question: '¿En qué orden evoluciona la localización de la hematopoyesis durante el desarrollo embrionario y fetal?',
    answer: '1. Saco Vitelino (Embrión) -> 2. Hígado y Bazo (Etapa fetal) -> 3. Médula Ósea Roja (Fetal tardío y adulto).',
    category: 'Hematopoyesis',
    difficulty: 'examen',
    explanation: 'Fase mesoblástica (saco vitelino) -> Fase hepática/esplénica -> Fase mieloide (médula ósea).'
  },

  // Connective
  {
    id: 'fc-conn-1',
    topic: 'connective',
    question: '¿Cuáles son los 3 componentes esenciales de todo tejido conectivo?',
    answer: '1. Células (fijas y móviles). 2. Fibras (colágenas, elásticas, reticulares). 3. Sustancia fundamental amorfa / matriz.',
    category: 'Histología General',
    difficulty: 'fácil',
    explanation: 'La relación cuantitativa entre estos tres componentes determina la clasificación del tejido.'
  },
  {
    id: 'fc-conn-2',
    topic: 'connective',
    question: '¿Cuál es la composición bioquímica de aminoácidos de la fibra colágena?',
    answer: 'Glicina: 33.5%, Prolina: 12%, Hidroxiprolina: 10%. Representa el 30% del total de proteína corporal.',
    category: 'Fibras',
    difficulty: 'examen',
    explanation: 'La repetición de la secuencia Glicina-X-Y otorga la estructura en triple hélice de la tropocolágena.'
  },
  {
    id: 'fc-conn-3',
    topic: 'connective',
    question: '¿Qué proteínas componen las fibras elásticas y cuánto pueden estirarse?',
    answer: 'Compuestas por ELASTINA y FIBRILINA. Pueden estirarse hasta 1,5 veces (150%) su longitud original.',
    category: 'Fibras',
    difficulty: 'medio',
    explanation: 'Se encuentran en aorta, tráquea, cuerdas vocales y ligamentos amarillos de la columna.'
  },
  {
    id: 'fc-conn-4',
    topic: 'connective',
    question: '¿Dónde se encuentra la Gelatina de Wharton y qué tipo de tejido conectivo es?',
    answer: 'Se encuentra en el CORDÓN UMBILICAL y corresponde a Tejido Conjuntivo Mucoso embrionario.',
    category: 'Embriología Histológica',
    difficulty: 'medio',
    explanation: 'Es una matriz muy gelificada rica en ácido hialurónico que protege los vasos umbilicales.'
  },
  {
    id: 'fc-conn-5',
    topic: 'connective',
    question: 'Nombre la localización específica de los macrófagos en Hígado, Pulmón, Piel y Hueso.',
    answer: 'Hígado: Células de Kupffer. Pulmón: Célula de Polvo/Alveolar. Piel: Célula de Langerhans. Hueso: Osteoclasto.',
    category: 'Células Fijas',
    difficulty: 'examen',
    explanation: 'Todas derivan de monocitos de la médula ósea y forman el Sistema Fagocítico Mononuclear.'
  },
  {
    id: 'fc-conn-6',
    topic: 'connective',
    question: '¿Qué diferencia histológica existe entre Tejido Denso Regular y Tejido Denso Irregular?',
    answer: 'Regular: Haces paralelos ordenados (tendones, ligamentos). Irregular: Red entretejida multidireccional (dermis reticular, submucosa).',
    category: 'Tejido Adulto',
    difficulty: 'fácil',
    explanation: 'El denso regular resiste tracción en un solo plano; el denso irregular en múltiples planos.'
  },

  // Nervous
  {
    id: 'fc-nerv-1',
    topic: 'nervous',
    question: '¿Cuál es la proporción numérica relativa entre neuronas y células gliales?',
    answer: 'Proporción de 1 neurona por cada 10 células gliales (1:10).',
    category: 'Neurohistología',
    difficulty: 'fácil',
    explanation: 'Las células gliales sustentan, nutren y aíslan metabólicamente a las neuronas.'
  },
  {
    id: 'fc-nerv-2',
    topic: 'nervous',
    question: '¿Dónde se encuentran las neuronas Bipolares en el cuerpo humano?',
    answer: 'Retina, Ganglio Espiral de la Cóclea y Ganglio Vestibular del oído interno.',
    category: 'Clasificación Neuronal',
    difficulty: 'examen',
    explanation: 'Tienen una prolongación axonal y una dendrítica en extremos opuestos del soma.'
  },
  {
    id: 'fc-nerv-3',
    topic: 'nervous',
    question: '¿Cuál es la diferencia estructural entre neuronas Golgi Tipo I y Golgi Tipo II?',
    answer: 'Golgi I: Axón largo de proyección (ej. piramidales). Golgi II: Axón corto de circuito local (interneuronas).',
    category: 'Clasificación Neuronal',
    difficulty: 'medio',
    explanation: 'Las Golgi I comunican áreas distantes del SNC; las Golgi II procesan señales locales.'
  },
  {
    id: 'fc-nerv-4',
    topic: 'nervous',
    question: '¿Cuáles son las 3 capas conjuntivas de un nervio periférico y qué rodea cada una?',
    answer: '1. Endoneuro (rodea a CADA FIBRA). 2. Perineuro (rodea a CADA FASCÍCULO). 3. Epineuro (rodea a TODO EL NERVIO).',
    category: 'SNP',
    difficulty: 'medio',
    explanation: 'El perineuro forma la vaina perineural que constituye la barrera hematoneural.'
  },
  {
    id: 'fc-nerv-5',
    topic: 'nervous',
    question: '¿Cuáles son las 2 únicas zonas conocidas del cerebro adulto mamífero donde ocurre neurogénesis?',
    answer: '1. Bulbo Olfatorio (de la Zona Subventricular ZSV). 2. Giro Dentado del Hipocampo (de la Zona Subgranular ZSG).',
    category: 'Neurogénesis',
    difficulty: 'examen',
    explanation: 'En estas zonas persisten células madre neurales con capacidad de proliferación y migración.'
  },
  {
    id: 'fc-nerv-6',
    topic: 'nervous',
    question: '¿Por qué la regeneración axonal es posible en el SNP pero nula en el SNC?',
    answer: 'En SNP la Reacción Axónica cuenta con tubos guía de Células de Schwann; en el SNC la Microglia fagocita y los Astrocitos forman una Cicatriz Glial insuperable.',
    category: 'Regeneración',
    difficulty: 'examen',
    explanation: 'La cicatriz glial libera moléculas inhibitorias del crecimiento axonal en el SNC.'
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'blood',
    question: 'Un paciente masculino acude a urgencias y se reporta un Hematocrito del 47% y un recuento de leucocitos de 14.500 / µL con 80% de neutrófilos multilobulados. ¿Cómo se interpreta esta fórmula?',
    options: [
      'Hematocrito normal y Leucopenia por infección viral.',
      'Hematocrito normal y Leucocitosis con neutrofilia (probable infección bacteriana).',
      'Hematocrito disminuido y Anemia aplásica.',
      'Hematocrito elevado y Basofilia por shock anafiláctico.'
    ],
    correctAnswer: 1,
    rationale: 'El hematocrito normal masculino es ~47%. Un recuento de GB > 11.000 (14.500/µL) define Leucocitosis, y el aumento de neutrófilos multilobulados indica respuesta aguda bacteriana.',
    clinicalContext: 'Caso Clínico Hematológico - Tecnología Médica'
  },
  {
    id: 'q2',
    topic: 'blood',
    question: '¿Qué componente proteico del plasma es el principal responsable del mantenimiento de la presión coloidosmótica (oncótica) de la sangre?',
    options: [
      'Fibrinógeno',
      'Gamma-Globinas',
      'Albúmina',
      'Alfa-1-Antitripsina'
    ],
    correctAnswer: 2,
    rationale: 'La albúmina representa el 54% de las proteínas plasmáticas y retiene el agua dentro del lecho vascular por presión oncótica.',
    clinicalContext: 'Bioquímica e Histología Sanguínea'
  },
  {
    id: 'q3',
    topic: 'connective',
    question: 'Durante la preparación histológica de una muestra de tendón calcáneo, ¿qué tipo de tejido conectivo y disposición celular se observa bajo el microscopio?',
    options: [
      'Tejido conectivo denso irregular con mastocitos dispersos.',
      'Tejido conectivo denso regular colagenoso con tenocitos en filas entre haces paralelos.',
      'Tejido conectivo laxo areolar rico en sustancia fundamental.',
      'Tejido conectivo elástico amorfo con abundantes adipocitos.'
    ],
    correctAnswer: 1,
    rationale: 'Los tendones están constituidos por tejido denso regular de tipo colágenoso con fibras dispuestas en haces paralelos muy apretados y núcleos delgados de fibrocitos/tenocitos.',
    clinicalContext: 'Histología del Sistema Musculoesquelético'
  },
  {
    id: 'q4',
    topic: 'connective',
    question: '¿Cuál de las siguientes células NO es una célula fija o residente del tejido conectivo?',
    options: [
      'Fibroblasto',
      'Mastocito',
      'Plasmocito (Célula Plasmática)',
      'Adipocito'
    ],
    correctAnswer: 2,
    rationale: 'Los plasmocitos son células móviles o errantes que derivan de la activación e inmigración de linfocitos B en sitios de antígenos.',
    clinicalContext: 'Clasificación de Células Conjuntivas'
  },
  {
    id: 'q5',
    topic: 'nervous',
    question: '¿En qué estructura específica de la neurona están AUSENTES los corpúsculos de Nissl (RER y ribosomas)?',
    options: [
      'Pericarión del soma',
      'Dendritas proximales',
      'Cono Axónico y Axón',
      'Núcleo vesiculoso'
    ],
    correctAnswer: 2,
    rationale: 'El cono axónico y el axón carecen completamente de grumos de Nissl, por lo cual el axón no sintetiza sus propias proteínas y depende metabólicamente del soma.',
    clinicalContext: 'Ultraestructura Neuronal'
  },
  {
    id: 'q6',
    topic: 'nervous',
    question: 'Un tecnólogo médico analiza un corte de nervio periférico y observa una envoltura de células aplanadas unidas por uniones oclusivas que forma la barrera hematoneural alrededor de un fascículo. ¿A qué capa corresponde?',
    options: [
      'Endoneuro',
      'Perineuro / Vaina Perineural',
      'Epineuro',
      'Duramadre'
    ],
    correctAnswer: 1,
    rationale: 'El perineuro rodea cada fascículo de fibras nerviosas y sus células aplanadas en laminillas concéntricas constituyen la vaina perineural (barrera de difusión hematoneural).',
    clinicalContext: 'Histología del Sistema Nervioso Periférico'
  }
];

export const mnemonics: MnemonicItem[] = [
  {
    id: 'm1',
    title: 'Prevalencia de Leucocitos en Sangre (de mayor a menor %)',
    phrase: 'Never Let Monkeys Eat Bananas',
    meaning: 'Neutrófilos (60-70%) > Linfocitos (20-35%) > Monocitos (3-8%) > Eosinófilos (2-5%) > Basófilos (0.5%)',
    topic: 'blood'
  },
  {
    id: 'm2',
    title: 'Proteínas del Plasma por % Abundancia',
    phrase: 'Al-Glo-Fi',
    meaning: 'Albúmina (54%) > Globinas (38%) > Fibrinógeno (7%)',
    topic: 'blood'
  },
  {
    id: 'm3',
    title: 'Nombres de Macrófagos por Órgano',
    phrase: 'Kup-Pol-Lan-Ost',
    meaning: 'Kupffer (Hígado) - Polvo (Pulmón) - Langerhans (Piel) - Osteoclasto (Hueso)',
    topic: 'connective'
  },
  {
    id: 'm4',
    title: 'Aminoácidos del Colágeno',
    phrase: 'Gli-Pro-Hi',
    meaning: 'Glicina (33.5%) - Prolina (12%) - Hidroxiprolina (10%)',
    topic: 'connective'
  },
  {
    id: 'm5',
    title: 'Capas del Nervio de dentro hacia afuera',
    phrase: 'En-Per-Epi',
    meaning: 'Endoneuro (fibra) -> Perineuro (fascículo) -> Epineuro (nervio completo)',
    topic: 'nervous'
  },
  {
    id: 'm6',
    title: 'Localización de Neuronas Bipolares',
    phrase: 'Re-Co-Vest',
    meaning: 'Retina, Cóclea (Ganglio espiral) y Vestibular (Oído interno)',
    topic: 'nervous'
  }
];
