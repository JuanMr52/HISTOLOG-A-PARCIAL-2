import { SubTopic, ConceptNode } from '../types';

export const bloodSubtopics: SubTopic[] = [
  {
    id: 'blood-generalidades',
    title: 'Generalidades y Matriz Extracelular',
    iconName: 'Droplet',
    description: 'Definición, volumen, matriz extracelular líquida (plasma) y características anatómicas.',
    slides: [
      {
        slideNumber: 1,
        title: 'Tejido Sanguíneo - Introducción y Cátedra',
        subtitle: 'Prof. Rosa María Guerra (Julio 2024)',
        keyPoints: [
          'Visión general del linaje hematopoyético.',
          'Bifurcación primaria en Célula Madre Mieloide y Célula Madre Linfoide.'
        ],
        detailedContent: 'El tejido sanguíneo es un tejido conectivo altamente especializado que circula a través del sistema cardiovascular. Su origen embrionario responde a la diferenciación hematopoyética a partir de la célula madre sanguínea totipotencial.',
        tags: ['Introducción', 'Hematopoyesis', 'Histología Sanguínea'],
        visualType: 'lineage'
      },
      {
        slideNumber: 2,
        title: 'Definición y Componentes Principales',
        subtitle: 'Estructura Fundamental de la Sangre',
        keyPoints: [
          'Tipo especializado de tejido conectivo.',
          '1. Elementos celulares (células verdaderas y fragmentos celulares).',
          '2. Matriz extracelular líquida denominada plasma sanguíneo.'
        ],
        detailedContent: 'A diferencia de otros tejidos conectivos con matriz sólida o gelatinosa, la sangre presenta una matriz extracelular completamente líquida (plasma), en la cual están suspendidos los elementos figurados o formados.',
        parameters: [
          { label: 'Componente Celular', value: 'Eritrocitos, Leucocitos y Plaquetas' },
          { label: 'Matriz Extracelular', value: 'Plasma Sanguíneo (Fluido)' }
        ],
        tags: ['Definición', 'Elementos Celulares', 'Plasma'],
        visualType: 'matrix'
      },
      {
        slideNumber: 3,
        title: 'Ubicación y Dinámica de Circulación',
        subtitle: 'Distribución Vascular',
        keyPoints: [
          'Se encuentra confinada en el interior de los vasos sanguíneos y del corazón.',
          'Circula impulsada por contracciones cardíacas (sístole) y movimientos corporales.',
          'La cantidad total de sangre (volemia) depende directamente del tamaño y peso corporal.'
        ],
        detailedContent: 'El volumen sanguíneo total en un adulto promedio representa aproximadamente el 7-8% del peso corporal total (aprox. 5 litros en adultos).',
        parameters: [
          { label: 'Volemia promedio', value: '5 Litros (7-8% peso corporal)' }
        ],
        tags: ['Volemia', 'Circulación', 'Vasos Sanguíneos']
      },
      {
        slideNumber: 4,
        title: 'Funciones Clave I: Vía de Comunicación',
        subtitle: 'Transporte e Intercambio de Señales',
        keyPoints: [
          'Transporte de nutrientes (glucosa, aminoácidos, lípidos) desde el aparato digestivo a todas las células.',
          'Transporte de oxígeno (O₂) desde los pulmones a los tejidos corporal e intercelulares.',
          'Transporte de desechos metabólicos (CO₂, urea) desde las células hasta los órganos excretores (riñones y pulmones).',
          'Principal vía de comunicación humoral mediante el transporte de hormonas y mediadores químicos.'
        ],
        detailedContent: 'Actúa como el autopista de transporte del organismo, integrando el sistema digestivo, respiratorio, renal y endocrino en una red continua de intercambio.',
        tags: ['Nutrición', 'Respiración', 'Hormonas', 'Excreción']
      },
      {
        slideNumber: 5,
        title: 'Funciones Clave II: Homeostasis',
        subtitle: 'Regulación del Medio Interno',
        keyPoints: [
          'Mantenimiento de una temperatura corporal homogénea (distribución de calor).',
          'Mantenimiento de un pH estable (sistemas tampón/buffer sanguíneos como el bicarbonato).'
        ],
        detailedContent: 'La sangre disipa el calor generado por los órganos metabólicamente activos (como el hígado y músculos) hacia la superficie corporal y amortigua las variaciones ácidobásicas.',
        parameters: [
          { label: 'pH Sanguíneo Normal', value: '7.35 - 7.45' },
          { label: 'Temperatura Térmica', value: '37.5 °C' }
        ],
        tags: ['Homeostasis', 'pH', 'Termorregulación']
      },
      {
        slideNumber: 6,
        title: 'Funciones Clave III: Defensa y Protección',
        subtitle: 'Inmunidad y Hemostasia',
        keyPoints: [
          'Protección frente a heridas y pérdida de sangre mediante la capacidad de coagulación (hemostasia).',
          'Defensa frente a patógenos externos (bacterias, virus, parásitos) y células malignas internas.',
          'Las células del sistema inmunitario utilizan la red vascular como ruta de desplazamiento rápido a cualquier tejido dañado.'
        ],
        detailedContent: 'Contiene tanto elementos celulares de la respuesta inmune innata y adaptativa como factores solubles (inmunoglobulinas, sistema del complemento, cascada de coagulación).',
        tags: ['Defensa', 'Coagulación', 'Inmunidad']
      }
    ]
  },
  {
    id: 'blood-celulas',
    title: 'Elementos Celulares y Hematocrito',
    iconName: 'Activity',
    description: 'Eritrocitos, leucocitos granulares y agranulares, plaquetas y separación por centrifugación.',
    slides: [
      {
        slideNumber: 7,
        title: 'Clasificación de Elementos Celulares',
        subtitle: 'Composición Figurada de la Sangre',
        keyPoints: [
          'Se clasifican en: Eritrocitos (glóbulos rojos) y Leucocitos (glóbulos blancos).',
          'Fragmentos celulares especializados: Plaquetas (trombocitos).',
          'Leucocitos Granulares: Neutrófilos, Eosinófilos y Basófilos.',
          'Leucocitos Agranulares: Linfocitos y Monocitos.',
          'Proporción: 99% de las células son eritrocitos; leucocitos y plaquetas constituyen el 1% restante.'
        ],
        detailedContent: 'La abrumadora mayoría de los elementos formes corresponde a los glóbulos rojos, optimizados exclusivamente para el transporte de gases sanguíneos.',
        parameters: [
          { label: 'Proporción Eritrocitaria', value: '99% del total celular' },
          { label: 'Resto (Leucocitos + Plaquetas)', value: '< 1%' }
        ],
        tags: ['Eritrocitos', 'Leucocitos', 'Plaquetas', 'Clasificación']
      },
      {
        slideNumber: 8,
        title: 'Origen Celular y Separación por Centrifugación',
        subtitle: 'Gradiente de Densidad en Tubo de Sangre',
        keyPoints: [
          'Todas las células sanguíneas derivan de una célula madre adulta común en la médula ósea.',
          'Al centrifugar sangre anticoagulada, los elementos se separan estrictamente por densidad:',
          'Fondo (Capa Inferior): Eritrocitos (componente más pesado).',
          'Banda Blanquecina Intermedia (Buffy Coat): Linfocitos, leucocitos totales y plaquetas.',
          'Capa Superior (Sobrenadante): Plasma (componente más ligero).'
        ],
        detailedContent: 'La prueba de sedimentación y centrifugación permite aislar cuantitativamente cada fase. El empaquetamiento globular del fondo representa el hematocrito.',
        tags: ['Centrifugación', 'Densidad', 'Médula Ósea'],
        visualType: 'centrifuge'
      },
      {
        slideNumber: 9,
        title: 'Hematocrito, Color y Suero',
        subtitle: 'Parámetros Hematológicos Clínicos',
        keyPoints: [
          'Hematocrito: Porcentaje de volumen de glóbulos rojos respecto al volumen total sanguíneo.',
          'Promedio Hematocrito Hombres: 47%.',
          'Promedio Hematocrito Mujeres: 41%.',
          'Leucocitos y plaquetas representan menos del 1%. El resto es plasma.',
          'El color rojo se debe a la alta concentración de hemoglobina (rojo oscuro cuando está desoxigenada).',
          'Diferencia Suero vs Plasma: El Suero es el plasma al que se le han eliminado los agentes de coagulación (fibrinógeno).'
        ],
        detailedContent: 'El valor de hematocrito es un pilar diagnóstico primario en tecnología médica para evaluar anemicas, policitemias y estados de deshidratación.',
        parameters: [
          { label: 'Hematocrito Hombre', value: '47% (Rango normal: 42-52%)' },
          { label: 'Hematocrito Mujer', value: '41% (Rango normal: 37-48%)' },
          { label: 'Suero Sanguíneo', value: 'Plasma SIN fibrinógeno/factores de coagulación' }
        ],
        tags: ['Hematocrito', 'Suero', 'Hemoglobina']
      },
      {
        slideNumber: 10,
        title: 'Eritrocitos (Glóbulos Rojos) - Propiedades I',
        subtitle: 'Morfología y Adaptación Funcional',
        keyPoints: [
          'Responsables del color rojo por alto contenido en hemoglobina (proteína con hierro).',
          'Misión principal: Transporte de O₂ y CO₂.',
          'En mamíferos es una célula altamente modificada: ANUCLEADA (sin núcleo), carece de mitocondrias y de otros orgánulos.',
          'Forma: Disco bicóncavo con un diámetro característico de unas 7,5 µm.',
          'La forma bicóncava aumenta significativamente la relación superficie/volumen para el intercambio gaseoso.'
        ],
        detailedContent: 'Al carecer de mitocondrias, el eritrocito no consume el oxígeno que transporta, obteniendo su energía exclusivamente mediante la glucólisis anaeróbica.',
        parameters: [
          { label: 'Diámetro Promedio', value: '7.5 µm' },
          { label: 'Forma', value: 'Disco Bicóncavo' },
          { label: 'Organelos', value: 'Ausentes (Anucleado, sin mitocondrias)' }
        ],
        tags: ['Eritrocito', 'Bicóncavo', 'Anucleado']
      },
      {
        slideNumber: 11,
        title: 'Eritrocitos - Propiedades Ultraestructurales y Estreses',
        subtitle: 'Composición Proteica y Fragilidad Osmótica',
        keyPoints: [
          'Esfera aplanada y bicóncava de 7.8 µm de diámetro.',
          'Alta plasticidad y deformabilidad para atravesar capilares estrechos (3-5 µm).',
          'Pierde mitocondrias, aparato de Golgi y ribosomas residuales en los primeros días tras abandonar la médula ósea (como reticulocito).',
          'Composición proteica: 95% es Hemoglobina, 5% son enzimas de sistemas energéticos.',
          'Lisis y Fragilidad: Se hemolizan por daño mecánico, congelamiento, calor, detergentes y shock hiposmótico.',
          'Comportamiento Osmótico: Se contraen y deshidratan (crenación) en soluciones hiperosmóticas.'
        ],
        detailedContent: 'La membrana eritrocitaria está sostenida por una red citoesquelética de espectrina y anquirina que le confiere una plasticidad extraordinaria frente al cizallamiento vascular.',
        parameters: [
          { label: 'Hemoglobina intracelular', value: '95% de la proteína soluble' },
          { label: 'Solución Hiposmótica', value: 'Hemólisis (hinchamiento y ruptura)' },
          { label: 'Solución Hiperosmótica', value: 'Crenación (deshidratación y arrugamiento)' }
        ],
        tags: ['Hemólisis', 'Crenación', 'Espectrina', 'Plasticidad']
      },
      {
        slideNumber: 12,
        title: 'Plaquetas (Trombocitos)',
        subtitle: 'Fragmentos Citoplasmáticos Hemostáticos',
        keyPoints: [
          'Son pequeñas porciones de citoplasma SIN núcleo.',
          'Estructuras pequeñas de 2 a 5 µm de diámetro, incoloras o ligeramente basófilas.',
          'Compartimentos membranosos internos: Gránulos específicos azurófilos densos, mitocondrias (1-2 por plaqueta), vesículas y túbulos claros.',
          'Contienen gránulos de glucógeno.',
          'Misión principal: Cooperar en la aglutinación y coagulación sanguínea (presentes en mamíferos, ausentes en vertebrados inferiores).',
          'Origen: Se forman mediante "desgajes" o fragmentación citoplasmática de los Megacariocitos en la médula ósea.'
        ],
        detailedContent: 'Las plaquetas responden a lesiones endoteliales adhiriéndose al colágeno expuesto, desgranándose y formando el tapón hemostático primario.',
        parameters: [
          { label: 'Diámetro Plaquetario', value: '2 a 5 µm' },
          { label: 'Célula de Origen', value: 'Megacariocito (Médula Ósea)' },
          { label: 'Función Primaria', value: 'Hemostasia y Coagulación' }
        ],
        tags: ['Plaquetas', 'Megacariocito', 'Coagulación', 'Gránulos Densos']
      }
    ]
  },
  {
    id: 'blood-leucocitos',
    title: 'Leucocitos y Cuadro Comparativo',
    iconName: 'Shield',
    description: 'Especialización de neutrófilos, eosinófilos, basófilos, linfocitos, monocitos y tabla diferencial.',
    slides: [
      {
        slideNumber: 13,
        title: 'Los Leucocitos - Generalidades y Gránulos',
        subtitle: 'Células Blancas de la Inmunidad',
        keyPoints: [
          'Presentan núcleo y son incoloros en sangre fresca.',
          'Misión principal: Defensa del organismo frente a patógenos externos o alteraciones aberrantes internas.',
          'Realizan su función FUERA de la propia sangre: atraviesan la pared vascular (diapédesis) y actúan en los tejidos dañados.',
          'Utilizan el sistema circulatorio como vía de transporte rápido por el cuerpo.',
          'Tipos de gránulos citoplasmáticos:',
          '1) Azurófilos o primarios: Lisosomas (presentes en TODOS los leucocitos).',
          '2) Específicos o secundarios: Contenido variado (característicos de leucocitos granulares).'
        ],
        detailedContent: 'La diapédesis o extravasación es el proceso mediante el cual los leucocitos se adhieren al endotelio activado y se emiten seudópodos para migrar hacia el tejido conjuntivo.',
        tags: ['Diapédesis', 'Gránulos Azurófilos', 'Gránulos Específicos']
      },
      {
        slideNumber: 14,
        title: 'Leucocitos Granulares I: Neutrófilos',
        subtitle: 'Primera Línea Anti-Bacteriana',
        keyPoints: [
          'Los leucocitos granulares más abundantes: representan el 60-70% de todos los leucocitos.',
          'Núcleo multilobulado (3 a 5 lóbulos unidos por finas hebras de cromatina).',
          'Gránulos azurófilos + abrumadora cantidad de gránulos específicos.',
          'Contenido de gránulos específicos: Lisozimas, activadores del complemento, colagenasas y lactoferrina.',
          'Principal función: Defensa primaria frente a infecciones BACTERIANAS y fagocitosis de restos celulares (forman el pus al morir).'
        ],
        detailedContent: 'Los neutrófilos son células fagocíticas voraces que generan estallido respiratorio (ROS) para destruir bacterias englobadas en el fagosoma.',
        parameters: [
          { label: '% Leucocitario', value: '60 - 70%' },
          { label: 'Morfología Nuclear', value: 'Multilobulado (Polimorfonuclear)' },
          { label: 'Diana Patógena', value: 'Bacterias y Hongos' }
        ],
        tags: ['Neutrófilo', 'Polimorfonuclear', 'Bacterias', 'Pus']
      },
      {
        slideNumber: 15,
        title: 'Leucocitos Granulares II: Eosinófilos',
        subtitle: 'Inmunidad Anti-Parasitaria y Alergias',
        keyPoints: [
          'Representan del 2 al 5% de la población leucocitaria.',
          'Núcleo bilobulado (forma de anteojos).',
          'Granos específicos caracterizados por su fuerte apetencia por colorantes ácidos como la EOSINA (color rosado/anaranjado intenso).',
          'Contenido proteico básico: Proteína Básica Mayor (MBP) y Proteína Catiónica Eosinófila (ECP) para destruir helmintos y parásitos.',
          'Contienen Histaminasas para neutralizar la acción de la histamina en reacciones alérgicas e inflamatorias.'
        ],
        detailedContent: 'Los eosinófilos modulan la respuesta alérgica degradando histamina y leucotrienos, y liberan citotoxinas específicas que perforan la cubierta de parásitos helmintos.',
        parameters: [
          { label: '% Leucocitario', value: '2 - 5%' },
          { label: 'Núcleo', value: 'Bilobulado' },
          { label: 'Coloración', value: 'Acidófila / Eosinófila' },
          { label: 'Enzima Clave', value: 'Histaminasa' }
        ],
        tags: ['Eosinófilo', 'Parásitos', 'Alergia', 'Histaminasa']
      },
      {
        slideNumber: 16,
        title: 'Leucocitos Granulares III: Basófilos',
        subtitle: 'Mediación Inflamatoria e Anafilaxia',
        keyPoints: [
          'Los leucocitos granulares MENOS abundantes y más pequeños: representan el 0.5% del total.',
          'Núcleo poco lobulado (en forma de S o J), frecuentemente enmascarado por los gránulos.',
          'Granos específicos se tiñen fuertemente con colorantes básicos como la HEMATOXILINA (púrpura/azul oscuro).',
          'Contenido de gránulos: Heparina (anticoagulante) e Histamina (vasodilatador potente).',
          'Membrana plasmática expresa receptores de alta afinidad para Inmunoglobulina E (IgE).',
          'Cooperación tisular: Actúan en el tejido conjuntivo en cooperación con las células cebadas o mastocitos en respuestas anafilácticas.'
        ],
        detailedContent: 'La unión del antígeno a las moléculas de IgE fijadas en la membrana del basófilo desencadena la desgranulación masiva e instantánea de histamina.',
        parameters: [
          { label: '% Leucocitario', value: '0.5%' },
          { label: 'Núcleo', value: 'Poco lobulado / Oculto' },
          { label: 'Mediadores', value: 'Histamina y Heparina' },
          { label: 'Receptor Membrana', value: 'Receptor para IgE' }
        ],
        tags: ['Basófilo', 'Histamina', 'Heparina', 'IgE', 'Mastocitos']
      },
      {
        slideNumber: 17,
        title: 'Leucocitos Agranulares I: Linfocitos',
        subtitle: 'Inmunidad Específica Adaptativa',
        keyPoints: [
          'Carecen de granos específicos en citoplasma (solo escasos azurófilos).',
          'Segundos leucocitos más abundantes: representan del 20 al 35% de los leucocitos.',
          'Células pequeñas (7-12 µm) con escaso borde citoplasmático y un gran núcleo esférico excéntrico de cromaticina densa.',
          'Dos grandes grupos principales: Linfocitos B y Linfocitos T.',
          'Principales responsables de las respuestas inmunes específicas humoral y celular del organismo.'
        ],
        detailedContent: 'Los Linfocitos B diferencian a células plasmáticas productoras de anticuerpos. Los Linfocitos T citotóxicos y cooperadores coordinan la inmunidad celular.',
        parameters: [
          { label: '% Leucocitario', value: '20 - 35%' },
          { label: 'Poblaciones', value: 'Linfocitos B y Linfocitos T' },
          { label: 'Vida Media', value: 'Desde días hasta AÑOS (Linfocitos de Memoria)' }
        ],
        tags: ['Linfocito', 'Inmunidad Adaptativa', 'Linfocito B', 'Linfocito T']
      },
      {
        slideNumber: 18,
        title: 'Leucocitos Agranulares II: Monocitos',
        subtitle: 'Precursores de Macrófagos Tisulares',
        keyPoints: [
          'Leucocito agranular de gran tamaño en frotis sanguíneo (15-20 µm).',
          'Núcleo característico en forma de RIÑÓN o muesca escotada (núcleo arriñonado).',
          'Citoplasma abundante azul-grisáceo.',
          'Función: Abandonan la circulación sanguínea tras 24-48 horas y migran al sitio de infección o lesión, donde se diferencian en MACRÓFAGOS TISULARES.',
          'Forman parte del Sistema Fagocítico Mononuclear.'
        ],
        detailedContent: 'El monocito es el precursor ambulante que reabastece las poblaciones de macrófagos fijos y migratorios en hígado, pulmón, piel y tejido conectivo.',
        parameters: [
          { label: '% Leucocitario', value: '3 - 8% (Promedio 5.3%)' },
          { label: 'Núcleo', value: 'Arriñonado / Escotado' },
          { label: 'Destino Tisular', value: 'Macrófago Tisular' }
        ],
        tags: ['Monocito', 'Macrófago', 'Núcleo Arriñonado', 'Fagocitosis']
      },
      {
        slideNumber: 19,
        title: 'Cuadro Comparativo Maestro de Leucocitos',
        subtitle: 'Parámetros Hematológicos y Recuentos Clínicos',
        keyPoints: [
          'Recuento Normal de Glóbulos Blancos (GB): 4.000 a 10.000 por microlitro (µL).',
          'Leucopenia: Recuento de GB < 4.000 / µL.',
          'Leucocitosis: Recuento de GB > 11.000 / µL.',
          'Tabla Comparativa completa de los 5 tipos de leucocitos.'
        ],
        detailedContent: 'La fórmula leucocitaria relativa (%) y absoluta (/µL) permite al tecnólogo médico diagnosticar infecciones bacterianas (neutrofilia), parasitarias (eosinofilia), virales (linfocitosis) o aplasia medular.',
        parameters: [
          { label: 'Rango Normal GB', value: '4.000 - 10.000 / µL' },
          { label: 'Leucopenia', value: '< 4.000 / µL' },
          { label: 'Leucocitosis', value: '> 11.000 / µL' },
          { label: 'Neutrófilos', value: '62% | 10 µm | Multilobulado | Vida 6h - pocos días' },
          { label: 'Eosinófilos', value: '2.3% | 10 µm | Bilobulado | Vida 8 - 12 días' },
          { label: 'Basófilos', value: '0.4% | 15 µm | Bilobulado/Trilobulado | Vida pocas horas-días' },
          { label: 'Linfocitos', value: '30% | 15 µm | Excéntrico teñido fuerte | Memoria AÑOS' },
          { label: 'Monocitos', value: '5.3% | 15 µm | Arriñonado | Horas a días (Macrófago)' }
        ],
        tags: ['Cuadro Comparativo', 'Leucopenia', 'Leucocitosis', 'Valores Normales'],
        visualType: 'table'
      }
    ]
  },
  {
    id: 'blood-hematopoyesis',
    title: 'Hematopoyesis, Ontogenia y Plasma',
    iconName: 'GitBranch',
    description: 'Generación celular continua, sedes del desarrollo fetal/adulto, linajes y proteínas plasmáticas.',
    slides: [
      {
        slideNumber: 20,
        title: 'Vida Media Celular y Hematopoyesis',
        subtitle: 'Renovación Continua de Elementos Figurados',
        keyPoints: [
          'La vida media de las células sanguíneas es muy corta (desde horas a semanas). Excepción: Linfocitos de memoria que duran años.',
          'Por ello, el organismo debe generar células sanguíneas continuamente: proceso denominado HEMATOPOYESIS.',
          'Ontogenia / Lugares de Hematopoyesis en el Desarrollo Humano:',
          '1) Embriones: Ocurre principalmente en el SACO VITELINO (Fase mesoblástica).',
          '2) Etapa Fetal: Se traslada al HÍGADO, BAZO y tejido linfático (Fase hepática/esplénica).',
          '3) Etapa Fetal Tardía y Nacimiento: Se establece en la MÉDULA ÓSEA ROJA (Fase mieloide).'
        ],
        detailedContent: 'El cambio de nicho sintético durante la embriogénesis correlaciona con la expresión secuencial de diferentes globina-cadenas de hemoglobina (embrionaria -> fetal HbF -> adulta HbA).',
        tags: ['Hematopoyesis', 'Saco Vitelino', 'Fase Hepática', 'Médula Ósea']
      },
      {
        slideNumber: 21,
        title: 'Hematopoyesis en la Vida Postnatal y Adulta',
        subtitle: 'Distribución Anatómica de la Médula Ósea',
        keyPoints: [
          'Tras el nacimiento: La hematopoyesis se concentra en la médula ósea del hueso trabecular y la cavidad medular de los huesos largos.',
          'En el adulto: Ocurre exclusivamente en huesos planos e irregulares: Cráneo, Pelvis (Cresta ilíaca), Vértebras, Esternón y zonas epifisarias del Fémur y Húmero.',
          'Hematopoyesis Extramedular: En situaciones de estrés extremo o patología, la hematopoyesis puede reiniciar en el HÍGADO y BAZO en adultos.'
        ],
        detailedContent: 'Con el envejecimiento, la médula ósea roja de los huesos largos es reemplazada por tejido adiposo (médula ósea amarilla), conservando hematopoyesis activa los huesos del esqueleto axial y crestas ilíacas.',
        parameters: [
          { label: 'Sitiado Adulto Primario', value: 'Cresta ilíaca, Esternón, Vértebras, Cráneo' },
          { label: 'Sitio Extramedular Fallback', value: 'Hígado y Bazo' }
        ],
        tags: ['Médula Ósea Roja', 'Huesos Axial', 'Hematopoyesis Extramedular']
      },
      {
        slideNumber: 22,
        title: 'Desarrollo Temporal Hematopoyético (Gráfico de Celularidad)',
        subtitle: 'Etapas Mesoblástica, Hepática y Mieloide',
        keyPoints: [
          'Fase Mesoblástica (Saco vitelino): Predomina entre semanas 2 a 10 de gestación.',
          'Fase Hepática (Hígado y Bazo): Predomina desde el 2° mes gestacional, alcanzando pico al 5° mes.',
          'Fase Mieloide (Médula Ósea): Inicia en el 3er trimestre gestacional y perdura toda la vida post-natal.',
          'Células embrionarias derivan del tejido mesenquimatoso del mesodermo.'
        ],
        detailedContent: 'El gráfico de celularidad demuestra cómo la actividad hematopoyética migra cuantitativamente desde el saco vitelino hacia órganos parenquimatosos y finalmente se aloja en las trabéculas óseas.',
        tags: ['Evolución Hematopoyética', 'Fase Mieloide', 'Mesodermo'],
        visualType: 'lineage'
      },
      {
        slideNumber: 23,
        title: 'Diagrama de Linajes Celulares Hematopoyéticos',
        subtitle: 'Bifurcación Linfoide y Mieloide',
        keyPoints: [
          'Célula Troncal Hematopoyética (Pluripotencial) -> Célula Multipotencial.',
          '1. Células Progenitoras Linfoides -> Linfoblastos -> Linfocitos B y Linfocitos T.',
          '2. Células Progenitoras Mieloides ->',
          '   a) Megacariocitos -> Plaquetas.',
          '   b) Eritrocitos.',
          '   c) Mastocitos.',
          '   d) Mieloblastos -> Monocitos (-> Macrófagos) y Granulocitos (Neutrófilos, Eosinófilos, Basófilos).'
        ],
        detailedContent: 'Cada linaje está regulado por factores de crecimiento hemopoyéticos específicos como eritropoyetina (EPO), trombopoyetina (TPO) y factores estimulantes de colonias (G-CSF, GM-CSF).',
        tags: ['Linaje Mieloide', 'Linaje Linfoide', 'Célula Madre'],
        visualType: 'lineage'
      },
      {
        slideNumber: 24,
        title: 'Eritropoyesis, Mielopoyesis y Trombopoyesis',
        subtitle: 'Maduración Secuencial de Precursores',
        keyPoints: [
          'Eritropoyesis: Proeritroblasto -> Eritroblasto -> Normoblasto -> Reticulocito -> Eritrocito. Regulado por Eritropoyetina.',
          'Mielopoyesis: Mieloblasto -> Promielocito -> Mielocito (Eos, Neu, Baso) -> Metamielocito -> Célula en Banda -> Granulocito Maduro.',
          'Trombopoyesis: Megacarioblasto -> Promegacariocito -> Megacariocito Granular -> Megacariocito liberador de plaquetas -> Plaquetas.'
        ],
        detailedContent: 'Durante la eritropoyesis, el núcleo se condensa progresivamente y se expulsa en la fase de normoblasto, originando el reticulocito con red de ARN residual.',
        tags: ['Eritropoyesis', 'Mielopoyesis', 'Trombopoyesis', 'Reticulocito']
      },
      {
        slideNumber: 25,
        title: 'El Plasma Sanguíneo - Generalidades',
        subtitle: 'Componente Extracelular Liquido',
        keyPoints: [
          'Componente fluido de la sangre que representa MÁS DE LA MITAD del volumen sanguíneo (aprox 55%).',
          'Composición química:',
          '90% Agua.',
          '10% Solutos: Mayoritariamente proteínas plasmáticas, además de iones (Na+, Cl-, K+), aminoácidos, lípidos (colesterol, triglicéridos) y gases (O2, CO2).',
          'Principal medio de transporte de nutrientes y productos de desecho.'
        ],
        detailedContent: 'El plasma mantiene el volumen osmótico y la presión arterial gracias a la fuerza oncótica exercida por sus macromoléculas proteicas.',
        parameters: [
          { label: 'Volumen Sanguíneo', value: '55% del total' },
          { label: 'Porcentaje Agua', value: '90%' },
          { label: 'Porcentaje Solutos', value: '10% (Proteínas, iones, nutrientes)' }
        ],
        tags: ['Plasma', 'Composición Plasma', 'Agua']
      },
      {
        slideNumber: 26,
        title: 'Proteínas Plasmáticas I: Albúmina y Globinas',
        subtitle: 'Fracciones Proteicas Mayores',
        keyPoints: [
          '1. ALBÚMINA: Proteína más abundante del plasma (54% del total proteico). Sintetizada en el hígado.',
          '   - Funciones: Transporta ácidos grasos, hormonas esteroideas y fármacos.',
          '   - Factor MÁS IMPORTANTE en el mantenimiento de la PRESIÓN OSMÓTICA coloidosmótica/oncótica de la sangre (regula volumen sanguíneo).',
          '2. GLOBINAS: Segundas proteínas más importantes (38% del total). Tres fracciones:',
          '   - Alfa y Beta Globinas: Sintetizadas en el hígado. Transportan hierro (transferrina), lípidos (lipoproteínas) y vitaminas liposolubles. Contribuyen a la osmolaridad.',
          '   - Gamma Globinas: Anticuerpos solubles del sistema inmunitario (Inmunoglobulinas) sintetizados por células plasmáticas.'
        ],
        detailedContent: 'Un descenso en los niveles de albúmina (hipoalbuminemia por daño hepático o renal) produce fuga de fluido al espacio intersticial ocasionando edema.',
        parameters: [
          { label: 'Albúmina % Proteico', value: '54%' },
          { label: 'Globinas % Proteico', value: '38% (Alfa, Beta, Gamma)' },
          { label: 'Origen Albúmina/Alfa/Beta', value: 'Hígado' },
          { label: 'Origen Gamma-Globinas', value: 'Células Plasmáticas' }
        ],
        tags: ['Albúmina', 'Globinas', 'Presión Oncótica', 'Inmunoglobulinas']
      },
      {
        slideNumber: 27,
        title: 'Proteínas Plasmáticas II: Fibrinógeno y Proteínas Menores',
        subtitle: 'Cascada de Coagulación y Enzimas',
        keyPoints: [
          '3. FIBRINÓGENO: Proteína plasmática esencial para la coagulación de la sangre.',
          '   - Representa aprox. el 7% de las proteínas plasmáticas.',
          '   - Sintetizado exclusivamente en el HÍGADO.',
          '   - Durante la coagulación, la trombina convierte el fibrinógeno soluble en red insoluble de FIBRINA.',
          'Otras proteínas plasmáticas incluyen enzimas tisulares, hormonas proteicas y componentes del sistema del complemento.'
        ],
        detailedContent: 'El proceso de coagulación consume el fibrinógeno plasmático. Por esta razón, el líquido sobrenadante obtenido tras la formación del coágulo es SUERO.',
        parameters: [
          { label: 'Fibrinógeno % Proteico', value: '7%' },
          { label: 'Lugar de Síntesis', value: 'Hígado' },
          { label: 'Producto de Conversión', value: 'Fibrina Insoluble' }
        ],
        tags: ['Fibrinógeno', 'Coagulación', 'Fibrina', 'Suero']
      }
    ]
  }
];

export const bloodConceptMap: ConceptNode = {
  id: 'sangre-root',
  label: 'TEJIDO SANGUÍNEO',
  subtitle: 'Tejido Conectivo Especializado Líquido',
  color: '#be123c',
  children: [
    {
      id: 'elementos-celulares',
      label: 'Elementos Celulares (45%)',
      subtitle: 'Células y Fragmentos',
      color: '#e11d48',
      children: [
        {
          id: 'eritrocitos-node',
          label: 'Eritrocitos (99%)',
          subtitle: '7.5 - 7.8 µm | Anucleados',
          color: '#f43f5e',
          description: 'Contienen 95% Hemoglobina. Transportan O₂ y CO₂. Forma bicóncava. Anucleados en mamíferos.'
        },
        {
          id: 'plaquetas-node',
          label: 'Plaquetas / Trombocitos',
          subtitle: '2 - 5 µm | Sin núcleo',
          color: '#fb7185',
          description: 'Desgajes de megacariocitos en médula ósea. Gránulos azurófilos densos y glucógeno. Coagulación.'
        },
        {
          id: 'leucocitos-node',
          label: 'Leucocitos (<1%)',
          subtitle: '4.000 - 10.000 / µL',
          color: '#fda4af',
          children: [
            {
              id: 'granulares-node',
              label: 'Granulares',
              color: '#f43f5e',
              children: [
                { id: 'neu', label: 'Neutrófilos (60-70%)', subtitle: 'Multilobulado | Infecciones Bacterianas', color: '#e11d48' },
                { id: 'eos', label: 'Eosinófilos (2-5%)', subtitle: 'Bilobulado | Parásitos y Alergias (Histaminasa)', color: '#be123c' },
                { id: 'bas', label: 'Basófilos (0.5%)', subtitle: 'Histamina y Heparina | Receptores IgE', color: '#9f1239' }
              ]
            },
            {
              id: 'agranulares-node',
              label: 'Agranulares',
              color: '#f43f5e',
              children: [
                { id: 'lin', label: 'Linfocitos (20-35%)', subtitle: 'Linfocitos B y T | Memoria Años', color: '#e11d48' },
                { id: 'mon', label: 'Monocitos (5.3%)', subtitle: 'Núcleo Arriñonado | Macrófagos Tisulares', color: '#be123c' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'plasma-node',
      label: 'Plasma Sanguíneo (55%)',
      subtitle: 'Matriz Extracelular Líquida',
      color: '#9f1239',
      children: [
        {
          id: 'agua-node',
          label: 'Agua (90%)',
          subtitle: 'Solvente Universal de Transporte',
          color: '#e11d48'
        },
        {
          id: 'proteinas-node',
          label: 'Proteínas Plasmáticas (7-9%)',
          subtitle: 'Sintetizadas en Hígado y Plasmocitos',
          color: '#be123c',
          children: [
            { id: 'alb', label: 'Albúmina (54%)', subtitle: 'Presión Oncótica y Transporte Ácidos Grasos', color: '#f43f5e' },
            { id: 'glob', label: 'Globinas (38%)', subtitle: 'Alfa y Beta (Hígado), Gamma (Anticuerpos)', color: '#fb7185' },
            { id: 'fib', label: 'Fibrinógeno (7%)', subtitle: 'Precursor de Fibrina en Coagulación', color: '#fda4af' }
          ]
        },
        {
          id: 'solutos-node',
          label: 'Solutos Menores (1-2%)',
          subtitle: 'Iones, Glucosa, Urea, Lípidos, Gases',
          color: '#881337'
        }
      ]
    },
    {
      id: 'hematopoyesis-node',
      label: 'Hematopoyesis y Ontogenia',
      subtitle: 'Generación Continua Celular',
      color: '#881337',
      children: [
        { id: 'saco', label: '1. Saco Vitelino', subtitle: 'Embrión (Mesoblástica)', color: '#be123c' },
        { id: 'higado', label: '2. Hígado / Bazo', subtitle: 'Etapa Fetal (Hepática)', color: '#e11d48' },
        { id: 'medula', label: '3. Médula Ósea Roja', subtitle: 'Fetal tardía, Niñez y Adultos (Mieloide)', color: '#f43f5e' }
      ]
    }
  ]
};
