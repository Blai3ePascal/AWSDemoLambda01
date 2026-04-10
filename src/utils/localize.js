const direct = {
  'Welcome and Overview': 'Bienvenida y visión general',
  'Learning Flow': 'Flujo de aprendizaje',
  'Course Journey': 'Recorrido del curso',
  'Pre-Course Survey': 'Encuesta previa al curso',
  'Course Support': 'Soporte del curso',
  'How to Complete Lab Exercises': 'Cómo completar los laboratorios',
  'Connect with AWS Academy and Educators': 'Conecta con AWS Academy y el profesorado',
  'Student Guide': 'Guía del estudiante',
  'Student guide': 'Guía del estudiante',
  Introduction: 'Introducción',
  Sandbox: 'Entorno de práctica',
  Feedback: 'Retroalimentación',
  'Course Resources': 'Recursos del curso',
  'Certifications and Resources': 'Certificaciones y recursos',
  'Additional Certification Resources': 'Recursos adicionales de certificación',
  'Certification Preparation': 'Preparación de certificación',
  'Badges and Completion Certificates': 'Insignias y certificados de finalización',
  'Claim your badge [Badges EN]': 'Solicita tu insignia [Badges EN]'
};

const replacements = [
  [/Modulo/g, 'Módulo'],
  [/Part\s(\d+):/gi, 'Parte $1:'],
  [/\bIntroduction\b/gi, 'Introducción'],
  [/\bDemonstration\b/gi, 'Demostración'],
  [/\bKnowledge Check\b/gi, 'Evaluación de conocimientos'],
  [/\bDeveloping\b/gi, 'Desarrollo de'],
  [/\bImplementing\b/gi, 'Implementación de'],
  [/\bDeploying\b/gi, 'Despliegue de'],
  [/\bIntroducing\b/gi, 'Introducción a'],
  [/\bWorking with\b/gi, 'Trabajo con'],
  [/\bUsing\b/gi, 'Uso de'],
  [/\band\b/gi, 'y'],
  [/\bwith\b/gi, 'con']
];

export function toSpanishLabel(label) {
  if (!label) return '';
  if (direct[label]) return direct[label];

  let out = label;
  replacements.forEach(([pattern, value]) => {
    out = out.replace(pattern, value);
  });

  return out
    .replace(/\s{2,}/g, ' ')
    .replace(/\s,:/g, ':')
    .trim();
}
