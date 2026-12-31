export interface ServiceItem {
  id: string;
  name: string;
  category:
    | 'Ginecología'
    | 'Obstetricia'
    | 'Ecografía'
    | 'Medicina'
    | 'Estética'
    | 'Preventivo';
  modality: 'Consultorio' | 'Domicilio';
  duration: string;
  summary: string;
  includes: string[];
  preparation: string;
  image: string;
  badge: string;
}

export interface CarouselSlide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  serviceId: string;
}

const AISTUDIO_DIR = 'assets/aistudio';

export const BRAND_CONFIG = {
  name: 'FEMSENSE. EC, GINECOLOGIA-OBSTETRICIA-INTEGRAL',
  shortName: 'FEMSENSE.EC',
  location: 'Carapungo, Quito, Ecuador · Consultorio y Visita a Domicilio',
  whatsappDigits: '593999029427',
  whatsappDisplay: '+593 99 902 9427',
  whatsappUrl: 'https://wa.me/593999029427',
  instagram: '@femsenseec',
  instagramUrl: 'https://www.instagram.com/femsenseec/',
  tiktok: 'femsense.ec',
  tiktokUrl: 'https://www.tiktok.com/@femsense.ec',
  logo: `${AISTUDIO_DIR}/eb1a0ae9-8385-4c87-82c7-4cb923ef14d7_76bc2c1a.jpg`,
};

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${BRAND_CONFIG.whatsappDigits}`;
  if (!message || !message.trim()) return base;
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ginecologia',
    name: 'Consulta Ginecológica Integral',
    category: 'Ginecología',
    modality: 'Consultorio',
    duration: '30–40 min',
    summary:
      'Evaluación preventiva, control de ciclo menstrual, infecciones y orientación personalizada.',
    includes: ['Anamnesis y examen clínico', 'Plan diagnóstico', 'Receta y seguimiento'],
    preparation: 'Evitar duchas vaginales 24 h previas si habrá toma de muestras.',
    image: `${AISTUDIO_DIR}/banner_ginecologia_6c2cf9f1.jpg`,
    badge: 'Más solicitado',
  },
  {
    id: 'obstetricia',
    name: 'Control Prenatal y Obstetricia',
    category: 'Obstetricia',
    modality: 'Consultorio',
    duration: '40 min',
    summary:
      'Acompañamiento del embarazo, signos de alarma, suplementación y plan de parto.',
    includes: ['Curva de peso y presión', 'Revisión de laboratorios', 'Guía por trimestre'],
    preparation: 'Traer carné prenatal y exámenes previos.',
    image: `${AISTUDIO_DIR}/banner_obstetricia_3dafa2ca.jpg`,
    badge: 'Control prenatal',
  },
  {
    id: 'ecografia',
    name: 'Ecografía Obstétrica y Pélvica',
    category: 'Ecografía',
    modality: 'Consultorio',
    duration: '25–30 min',
    summary:
      'Valoración por imagen con enfoque obstétrico o ginecológico y reporte explicativo.',
    includes: ['Biometría / valoración anatómica', 'Imágenes de referencia', 'Orientación médica'],
    preparation: 'Para pélvica/abdominal, acudir con vejiga moderadamente llena.',
    image: `${AISTUDIO_DIR}/banner_ecografia_61544b87.jpg`,
    badge: 'Diagnóstico',
  },
  {
    id: 'implante-colocacion',
    name: 'Colocación de Implante Subdérmico',
    category: 'Preventivo',
    modality: 'Consultorio',
    duration: '30 min',
    summary: 'Asesoría anticonceptiva e inserción ambulatoria con técnica aséptica.',
    includes: ['Elegibilidad clínica', 'Procedimiento ambulatorio', 'Control post-colocación'],
    preparation: 'Informar alergias o medicación actual.',
    image: `${AISTUDIO_DIR}/banner_colocacion_implante_737ef8f6.jpg`,
    badge: 'Planificación',
  },
  {
    id: 'implante-extraccion',
    name: 'Extracción de Implante Subdérmico',
    category: 'Preventivo',
    modality: 'Consultorio',
    duration: '30 min',
    summary: 'Retiro seguro del implante y asesoría para continuidad o cambio de método.',
    includes: [
      'Evaluación del sitio',
      'Extracción con anestesia local',
      'Orientación anticonceptiva',
    ],
    preparation: 'Acudir con control previo si lo tienes.',
    image: `${AISTUDIO_DIR}/banner_extraccion_implante_6efa9ad0.jpg`,
    badge: 'Planificación',
  },
  {
    id: 'nutricion',
    name: 'Nutrición Clínica y Metabólica',
    category: 'Medicina',
    modality: 'Consultorio',
    duration: '35 min',
    summary:
      'Planes nutricionales adaptados a embarazo, SOP, resistencia a la insulina y objetivos.',
    includes: ['Evaluación de hábitos', 'Pauta alimentaria', 'Seguimiento'],
    preparation: 'Traer exámenes recientes si dispones.',
    image: `${AISTUDIO_DIR}/banner_nutricion_41216e3d.jpg`,
    badge: 'Plan personalizado',
  },
  {
    id: 'medicina-general',
    name: 'Medicina General',
    category: 'Medicina',
    modality: 'Consultorio',
    duration: '30 min',
    summary:
      'Atención integral de cuadros agudos, control de síntomas y valoración en norte de Quito.',
    includes: ['Examen físico', 'Diagnóstico orientativo', 'Indicaciones y receta'],
    preparation: 'Tener a mano medicación actual.',
    image: `${AISTUDIO_DIR}/banner_medicina_general_2a18e89a.jpg`,
    badge: 'Consulta clínica',
  },
  {
    id: 'sueroterapia',
    name: 'Sueroterapia Intravenosa',
    category: 'Medicina',
    modality: 'Consultorio',
    duration: '45 min',
    summary: 'Hidratación y soporte vitamínico supervisado según indicación clínica.',
    includes: ['Valoración previa', 'Aplicación segura', 'Monitoreo'],
    preparation: 'Hidratarse previamente y reportar alergias.',
    image: `${AISTUDIO_DIR}/banner_sueroterapia_6528ee97.jpg`,
    badge: 'Soporte',
  },
  {
    id: 'curacion-heridas',
    name: 'Curación de Heridas',
    category: 'Medicina',
    modality: 'Consultorio',
    duration: '25–30 min',
    summary:
      'Limpieza, antisepsia y recambio de apósitos para heridas quirúrgicas o post-procedimiento.',
    includes: ['Valoración de cicatrización', 'Curación estéril', 'Pauta de cuidado en casa'],
    preparation: 'No aplicar cremas caseras antes de la cita.',
    image: `${AISTUDIO_DIR}/banner_curacion_heridas_6315a9e9.jpg`,
    badge: 'Cuidado local',
  },
  {
    id: 'pediatria',
    name: 'Orientación Pediátrica',
    category: 'Preventivo',
    modality: 'Consultorio',
    duration: '30 min',
    summary: 'Seguimiento general, dudas de crianza y derivación oportuna cuando corresponda.',
    includes: ['Revisión de síntomas', 'Guía para padres', 'Plan de control'],
    preparation: 'Traer carné o registros previos.',
    image: `${AISTUDIO_DIR}/banner_pediatria_345fc6ee.jpg`,
    badge: 'Familia',
  },
  {
    id: 'diseno-labios',
    name: 'Diseño de Labios',
    category: 'Estética',
    modality: 'Consultorio',
    duration: '45 min',
    summary:
      'Perfilado y armonización labial con enfoque natural y valoración anatómica previa.',
    includes: ['Diagnóstico estético', 'Procedimiento ambulatorio', 'Cuidados posteriores'],
    preparation: 'Evitar procedimientos dentales inmediatos.',
    image: `${AISTUDIO_DIR}/banner_diseno_labios_5b872314.jpg`,
    badge: 'Estética médica',
  },
  {
    id: 'hydralips',
    name: 'Hydralips',
    category: 'Estética',
    modality: 'Consultorio',
    duration: '35 min',
    summary: 'Hidratación profunda y revitalización labial sin volumen artificial.',
    includes: ['Preparación labial', 'Infusión hidratante', 'Recomendaciones diarias'],
    preparation: 'Acudir sin labial ni exfoliaciones agresivas el mismo día.',
    image: `${AISTUDIO_DIR}/banner_hydralips_93816b01.jpg`,
    badge: 'Hidratación',
  },
  {
    id: 'rinomodelacion',
    name: 'Rinomodelación',
    category: 'Estética',
    modality: 'Consultorio',
    duration: '45 min',
    summary:
      'Armonización nasal no quirúrgica con evaluación de perfil y consentimiento informado.',
    includes: ['Análisis facial', 'Aplicación dirigida', 'Control de seguimiento'],
    preparation: 'Evitar gafas pesadas tras el procedimiento según indicación.',
    image: `${AISTUDIO_DIR}/banner_rinomodelacion_c5ec435d.jpg`,
    badge: 'Estética médica',
  },
];

export const CAROUSEL_SLIDES: CarouselSlide[] = SERVICES.map((srv) => ({
  id: `slide-${srv.id}`,
  image: srv.image,
  title: srv.name,
  subtitle: srv.summary,
  serviceId: srv.id,
}));
export interface FetalWeekInfo {
  week: number;
  trimester: string;
  fruit: string;
  lengthCm: string;
  weightGrams: string;
  development: string;
  tip: string;
}

export const FETAL_WEEKS: FetalWeekInfo[] = [
  {
    week: 8,
    trimester: '1.º Trimestre',
    fruit: 'Frambuesa',
    lengthCm: '1.6 cm',
    weightGrams: '1 g',
    development: 'Se forman los esbozos de brazos y piernas; el corazón late con ritmo regular.',
    tip: 'Mantén ácido fólico y consulta si hay sangrado o dolor pélvico intenso.',
  },
  {
    week: 12,
    trimester: '1.º Trimestre',
    fruit: 'Lima',
    lengthCm: '5.4 cm',
    weightGrams: '14 g',
    development: 'Completadas las estructuras básicas; aparecen reflejos iniciales.',
    tip: 'Coordina tamizaje del primer trimestre y ecografía correspondiente.',
  },
  {
    week: 16,
    trimester: '2.º Trimestre',
    fruit: 'Aguacate',
    lengthCm: '11.6 cm',
    weightGrams: '100 g',
    development: 'Sus músculos se fortalecen; pronto podrías sentir sus primeros aleteos.',
    tip: 'Revisa en consulta tus suplementos de hierro y calcio.',
  },
  {
    week: 20,
    trimester: '2.º Trimestre',
    fruit: 'Banano',
    lengthCm: '16.4 cm',
    weightGrams: '300 g',
    development: 'Aumenta la actividad fetal y se perfecciona la audición.',
    tip: 'Ideal para seguimiento anatómico y control de presión arterial.',
  },
  {
    week: 24,
    trimester: '2.º Trimestre',
    fruit: 'Choclo / Maíz',
    lengthCm: '30 cm',
    weightGrams: '600 g',
    development: 'Maduración pulmonar en curso y ciclos de sueño-vigilia más definidos.',
    tip: 'Vigila signos de alarma obstétrica y controles de laboratorio.',
  },
];

export const ROTARY_FLIPBOOK = {
  title: 'Rotafolio Institucional FEMSENSE.EC',
  subtitle: 'Guía visual de planificación familiar, control prenatal y autocuidado.',
  externalUrl: 'https://heyzine.com',
  modules: [
    'Métodos anticonceptivos e implante subdérmico',
    'Señales de alarma en el embarazo',
    'Salud íntima y prevención de IVU',
    'Preparación para ecografía y consulta',
  ],
};
