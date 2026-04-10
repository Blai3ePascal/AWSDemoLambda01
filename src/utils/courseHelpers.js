import { learningObjectives, getObjectivesForSection } from '../data/learningObjectives.js';
import { classroomActivities, getActivityForSection } from '../data/classroomActivities.js';
import { moduleScripts, getModuleScript } from '../data/moduleScripts.js';
import { detailedContent } from '../data/detailedContent.js';

const serviceHints = {
  'Amazon S3': 'Piensa en S3 como un gran almacén con estanterías etiquetadas. Tu trabajo es etiquetar bien y controlar quién entra.',
  IAM: 'IAM funciona como recepción y tornos de seguridad: autentica, autoriza y deja trazabilidad.',
  DynamoDB: 'DynamoDB guarda datos clave-valor y documentos a muy baja latencia, ideal para apps con tráfico variable.',
  'API Gateway': 'API Gateway es la puerta frontal de tu API: valida, enruta, limita tráfico y emite métricas.',
  Lambda: 'Lambda ejecuta código bajo demanda. Diseñar funciones pequeñas y observables es clave.',
  Docker: 'Docker empaqueta app y dependencias para lograr consistencia entre desarrollo y producción.',
  CloudFront: 'CloudFront mueve el contenido cerca del usuario para reducir latencia y proteger origen.',
  SQS: 'SQS desacopla productores y consumidores con colas durables y reintentos controlados.',
  SNS: 'SNS distribuye eventos a múltiples suscriptores en patrón fan-out.',
  Cognito: 'Cognito gestiona identidades, tokens y federación de usuarios para apps modernas.',
  'Step Functions': 'Step Functions orquesta pasos de negocio con estados, decisiones y reintentos.',
  'CI/CD': 'CI/CD automatiza calidad y entrega para reducir errores manuales.'
};

const conceptCatalog = {
  servicio: {
    title: 'Servicio en la nube',
    explain: 'Un servicio es una capacidad ya construida por AWS para que no tengas que programarla o administrarla desde cero.',
    example: 'En vez de montar un servidor de archivos manualmente, usas Amazon S3 para guardar objetos.',
    commonMistake: 'Pensar que usar un servicio elimina la responsabilidad de seguridad o coste.'
  },
  recurso: {
    title: 'Recurso',
    explain: 'Un recurso es la instancia concreta que tú creas dentro de un servicio.',
    example: 'En S3, el servicio es S3 y tu recurso concreto puede ser un bucket llamado menu-cafeteria.',
    commonMistake: 'Confundir el nombre del servicio con la configuración real del recurso.'
  },
  identidad: {
    title: 'Identidad',
    explain: 'Una identidad representa a quien actúa: usuario, rol o aplicación.',
    example: 'Una función Lambda usa un rol IAM para poder leer una tabla DynamoDB.',
    commonMistake: 'Dar permisos amplios sin revisar quién necesita realmente cada acción.'
  },
  permiso: {
    title: 'Permiso',
    explain: 'Un permiso define qué acción se puede hacer y sobre qué recurso.',
    example: 'Permitir solo s3:GetObject para lectura de archivos públicos controlados.',
    commonMistake: 'Usar permisos tipo * en producción sin límite de alcance.'
  },
  api: {
    title: 'API',
    explain: 'Una API es un contrato para que dos sistemas intercambien datos de forma predecible.',
    example: 'La web pide /menu y la API responde un JSON con platos y precios.',
    commonMistake: 'No documentar entradas y salidas y romper clientes al cambiar la respuesta.'
  },
  evento: {
    title: 'Evento',
    explain: 'Un evento es un hecho que ocurre y puede disparar acciones automáticas.',
    example: 'Cuando llega un pedido, se publica un evento para notificar cocina y facturación.',
    commonMistake: 'Procesar todo en tiempo real sin desacoplar y generar bloqueos.'
  },
  observabilidad: {
    title: 'Observabilidad',
    explain: 'Es la capacidad de entender el comportamiento del sistema con datos de ejecución.',
    example: 'Logs para errores, métricas para rendimiento y trazas para seguir una petición completa.',
    commonMistake: 'Revisar solo si funciona y no medir latencia, fallos o coste.'
  },
  escalado: {
    title: 'Escalado',
    explain: 'Escalar significa responder a más carga sin perder estabilidad.',
    example: 'Aumentar consumidores de cola cuando hay picos de mensajes.',
    commonMistake: 'Escalar tarde, cuando ya hay caídas o tiempos de respuesta altos.'
  }
};

const moduleConcepts = {
  s3: ['servicio', 'recurso', 'permiso', 'observabilidad'],
  iam: ['identidad', 'permiso', 'servicio', 'observabilidad'],
  dynamodb: ['recurso', 'escalado', 'observabilidad', 'permiso'],
  api: ['api', 'servicio', 'permiso', 'observabilidad'],
  lambda: ['evento', 'servicio', 'identidad', 'observabilidad'],
  container: ['servicio', 'recurso', 'escalado', 'observabilidad'],
  cache: ['recurso', 'escalado', 'observabilidad', 'servicio'],
  messaging: ['evento', 'servicio', 'escalado', 'observabilidad'],
  workflow: ['evento', 'api', 'servicio', 'observabilidad'],
  security: ['identidad', 'permiso', 'servicio', 'observabilidad'],
  cicd: ['servicio', 'recurso', 'observabilidad', 'permiso']
};

function inferService(title) {
  return Object.keys(serviceHints).find((k) => title.includes(k)) || null;
}

function inferConceptSet(sectionTitle, moduleTitle) {
  const raw = `${sectionTitle} ${moduleTitle}`.toLowerCase();
  if (raw.includes('s3') || raw.includes('storage')) return moduleConcepts.s3;
  if (raw.includes('iam') || raw.includes('access') || raw.includes('security token') || raw.includes('cognito')) return moduleConcepts.iam;
  if (raw.includes('dynamodb') || raw.includes('nosql')) return moduleConcepts.dynamodb;
  if (raw.includes('api')) return moduleConcepts.api;
  if (raw.includes('lambda') || raw.includes('serverless')) return moduleConcepts.lambda;
  if (raw.includes('container') || raw.includes('docker') || raw.includes('beanstalk') || raw.includes('ecs')) return moduleConcepts.container;
  if (raw.includes('cache') || raw.includes('cloudfront')) return moduleConcepts.cache;
  if (raw.includes('messaging') || raw.includes('sns') || raw.includes('sqs') || raw.includes('kinesis')) return moduleConcepts.messaging;
  if (raw.includes('workflow') || raw.includes('step functions')) return moduleConcepts.workflow;
  if (raw.includes('secure') || raw.includes('auth')) return moduleConcepts.security;
  if (raw.includes('ci/cd') || raw.includes('devops') || raw.includes('pipeline') || raw.includes('cloudformation') || raw.includes('sam')) return moduleConcepts.cicd;
  return ['servicio', 'recurso', 'permiso', 'observabilidad'];
}

function normalizeTheoryHtml(html) {
  return html
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\btipico\b/gi, 'típico')
    .replace(/\bautenticacion\b/gi, 'autenticación')
    .replace(/\bautorizacion\b/gi, 'autorización')
    .replace(/\bintegracion\b/gi, 'integración');
}

function buildTeachingAppendix(sectionTitle, moduleTitle) {
  const concepts = inferConceptSet(sectionTitle, moduleTitle)
    .map((key) => conceptCatalog[key])
    .filter(Boolean)
    .map((c) => `
      <article class="teach-card">
        <h4>${c.title}</h4>
        <p><strong>Qué significa:</strong> ${c.explain}</p>
        <p><strong>Ejemplo real:</strong> ${c.example}</p>
        <p><strong>Error frecuente:</strong> ${c.commonMistake}</p>
      </article>
    `)
    .join('');

  return `
    <hr style="border:0;border-top:1px solid var(--line-soft);margin:20px 0;" />
    <h3>8) Marco docente completo para enseñar desde cero</h3>
    <p><strong>Objetivo de esta sección:</strong> que el alumnado sea capaz de explicar ${sectionTitle} con sus propias palabras, aplicar un caso básico y detectar un error común sin depender de memoria mecánica.</p>
    <p>Piensa la clase como una historia conectada: primero aparece un problema, luego se presenta el concepto, después se aplica en una práctica corta y finalmente se valida con preguntas de comprobación. Esta secuencia evita que la sesión se convierta en frases sueltas.</p>

    <div class="teach-flow">
      <div class="teach-step"><strong>Paso 1 - Contexto:</strong> aterriza el problema con un ejemplo cotidiano del negocio (cafetería, pedidos, identidad, API, etc.).</div>
      <div class="teach-step"><strong>Paso 2 - Concepto:</strong> define la palabra técnica en lenguaje simple y enlázala con una necesidad real.</div>
      <div class="teach-step"><strong>Paso 3 - Ejecución:</strong> muestra una acción mínima que funcione y explica por qué funciona.</div>
      <div class="teach-step"><strong>Paso 4 - Cierre:</strong> resume qué aprendieron, qué riesgo vigilar y qué practicar después.</div>
    </div>

    <h3>9) Conceptos clave explicados en profundidad</h3>
    <div class="teach-grid">
      ${concepts}
    </div>

    <h3>10) Guion de clase recomendado (20-30 min)</h3>
    <ol>
      <li><strong>Inicio (5 min):</strong> plantea una situación real y pregunta qué problema técnico aparece.</li>
      <li><strong>Desarrollo (10 min):</strong> explica concepto + ejemplo + error frecuente en orden lógico.</li>
      <li><strong>Aplicación (8 min):</strong> mini práctica guiada con una sola meta observable.</li>
      <li><strong>Verificación (4 min):</strong> tres preguntas rápidas para comprobar comprensión real.</li>
      <li><strong>Cierre (3 min):</strong> qué se lleva el alumno y qué conectará en la siguiente sección.</li>
    </ol>

    <h3>11) Mini práctica para consolidar</h3>
    <div class="info-box remember">
      <p><strong>Ejercicio breve:</strong> describe en 4 líneas cómo aplicarías ${sectionTitle} en un caso simple del módulo ${moduleTitle || 'actual'}.</p>
      <p><strong>Criterio de éxito:</strong> debe aparecer al menos un concepto técnico bien explicado, un riesgo identificado y una forma de comprobar que funciona.</p>
    </div>

    <h3>12) Preguntas de evaluación formativa</h3>
    <ul>
      <li>¿Qué parte de este tema explicarías primero a alguien sin base técnica y por qué?</li>
      <li>¿Qué indicador concreto revisarías para saber si está funcionando bien?</li>
      <li>Si falla en producción, ¿qué hipótesis mirarías antes y qué dato usarías para validarla?</li>
    </ul>
  `;
}

function buildStudentGuideTheory(sectionTitle, moduleTitle, sectionId) {
  const moduleMatch = sectionId?.match(/^(m\d+)-/);
  const moduleId = moduleMatch?.[1];
  const moduleScript = moduleId ? getModuleScript(moduleId) : null;
  const moduleObjectives = Object.entries(learningObjectives)
    .filter(([key]) => moduleId && key.startsWith(`${moduleId}-`) && !key.includes('knowledge-check') && !key.includes('student-guide'))
    .slice(0, 6)
    .flatMap(([, goals]) => goals)
    .slice(0, 6);

  const conceptCards = inferConceptSet(sectionTitle, moduleTitle)
    .map((key) => conceptCatalog[key])
    .filter(Boolean)
    .map((concept) => `
      <article class="teach-card">
        <h4>${concept.title}</h4>
        <p><strong>Qué debes entender:</strong> ${concept.explain}</p>
        <p><strong>Ejemplo rápido:</strong> ${concept.example}</p>
      </article>
    `)
    .join('');

  return `
    <h2>${sectionTitle}</h2>
    <p>Esta guía del estudiante no es una portada ni un recordatorio administrativo. Es el mapa de trabajo para estudiar el módulo con autonomía y criterio.</p>

    <div class="info-box key">
      <h4>Qué vas a construir en este módulo</h4>
      <p>${moduleScript?.overview || `En este módulo trabajarás ${moduleTitle} conectando concepto, práctica y validación.`}</p>
      <p><strong>Tiempo estimado razonable:</strong> ${moduleScript?.duration || '2-4 horas'} entre lectura, práctica y comprobación.</p>
    </div>

    <h3>1) Cómo debes estudiar este módulo</h3>
    <ol>
      <li>Lee primero la introducción para construir el modelo mental mínimo.</li>
      <li>Pasa después a las secciones técnicas una a una, sin saltar directamente al lab.</li>
      <li>En cada bloque, traduce el concepto a una situación de negocio sencilla.</li>
      <li>Usa el laboratorio para comprobar, no para descubrir desde cero.</li>
      <li>Termina con el knowledge check solo cuando puedas explicar el módulo con tus palabras.</li>
    </ol>

    <h3>2) Qué señales indican que estás entendiendo</h3>
    <ul>
      ${(moduleObjectives.length ? moduleObjectives : [
        'Puedes explicar la idea central del módulo sin leer la pantalla.',
        'Sabes relacionar el servicio con un caso de uso concreto.',
        'Distingues una buena decisión técnica de un error frecuente.',
        'Puedes validar con una prueba simple si algo funciona o no.'
      ]).map((goal) => `<li>${goal}</li>`).join('')}
    </ul>

    <h3>3) Conceptos que debes vigilar desde el principio</h3>
    <div class="teach-grid">
      ${conceptCards}
    </div>

    <h3>4) Cómo conectar teoría, práctica y evaluación</h3>
    <div class="info-box remember">
      <p><strong>Teoría:</strong> te da lenguaje, criterios y relaciones entre conceptos.</p>
      <p><strong>Práctica:</strong> te obliga a comprobar si realmente sabes configurar, invocar o interpretar resultados.</p>
      <p><strong>Evaluación:</strong> no debería pillarte por sorpresa; debe confirmar algo que ya eres capaz de explicar y aplicar.</p>
    </div>

    <h3>5) Errores de estudio que debes evitar</h3>
    <ul>
      <li>Ir al laboratorio demasiado pronto y convertirlo en ensayo y error sin modelo mental.</li>
      <li>Memorizar nombres de servicios sin entender qué problema resuelven.</li>
      <li>Quedarte en definiciones y no comprobar nada con una acción concreta.</li>
      <li>Responder quizzes por descarte sin poder justificar la respuesta correcta.</li>
    </ul>

    <h3>6) Qué deberías poder hacer al cerrar el módulo</h3>
    <p>Al terminar, deberías ser capaz de explicar el hilo completo del módulo: qué problema aborda, qué servicios o patrones intervienen, qué riesgos hay y cómo comprobar si la solución funciona.</p>
  `;
}

export function buildTheory(sectionTitle, moduleTitle, sectionId) {
  if (sectionId && sectionId.includes('student-guide')) {
    return normalizeTheoryHtml(buildStudentGuideTheory(sectionTitle, moduleTitle, sectionId));
  }

  // Si existe contenido detallado específico, usarlo
  if (sectionId && detailedContent[sectionId]) {
    const detailed = normalizeTheoryHtml(detailedContent[sectionId]);
    return detailed;
  }

  const service = inferService(sectionTitle) || inferService(moduleTitle);
  const extra = service ? serviceHints[service] : 'Conecta esta sección con los fundamentos: red, permisos, datos y observabilidad.';

  const base = `
    <h2>${sectionTitle}</h2>
    <p>Esta unidad está escrita para empezar desde cero y progresar con rigor. Si una palabra técnica aparece por primera vez, abre el glosario para ver su explicación simple.</p>

    <div class="info-box key">
      <h4>Idea clave</h4>
      <p>${extra}</p>
    </div>

    <h3>1) Antes de tocar AWS: base mental mínima</h3>
    <p>Un ordenador procesa instrucciones con CPU, guarda datos temporales en RAM y persiste archivos en disco. Internet conecta ordenadores entre sí. Un servidor es un ordenador preparado para atender solicitudes de otros equipos.</p>
    <p>La nube no elimina esos conceptos: los abstrae. En vez de comprar hardware, alquilas capacidad bajo demanda con modelos de pago por uso.</p>

    <h3>2) Explicación paso a paso del tema</h3>
    <p>En ${sectionTitle}, el objetivo es aprender qué decisiones técnicas impactan seguridad, coste, rendimiento y mantenibilidad. Cada decisión debe justificarse con una necesidad concreta de negocio.</p>
    <p>Relaciona siempre arquitectura con experiencia de usuario: tiempos de respuesta, disponibilidad, tolerancia a fallos y facilidad de evolución.</p>

    <h3>3) Ejemplo sencillo de cafetería</h3>
    <p>Supongamos que una cafetería vende online: menú, pedidos y notificaciones. Cuando hay picos de demanda, separar responsabilidades en servicios evita caídas y reduce bloqueos entre equipos.</p>

    <div class="info-box remember">
      <h4>Recuerda</h4>
      <p>Primero claridad funcional, luego optimización. No optimices algo que aún no entiendes ni mides.</p>
    </div>

    <h3>4) Errores típicos</h3>
    <ul>
      <li>Configurar recursos sin principio de mínimo privilegio.</li>
      <li>No definir criterios de éxito antes de desplegar.</li>
      <li>Olvidar observabilidad: logs, métricas y trazas.</li>
      <li>Mezclar ambientes de pruebas y producción.</li>
    </ul>

    <div class="info-box error">
      <h4>Error típico</h4>
      <p>Confundir autenticación con autorización: identificar no es lo mismo que conceder permisos.</p>
    </div>

    <h3>5) Buenas prácticas</h3>
    <ul>
      <li>Versiona infraestructura y configuración.</li>
      <li>Automatiza pruebas y despliegues gradualmente.</li>
      <li>Documenta decisiones con contexto y trade-offs.</li>
      <li>Revisa costes como parte del diseño técnico.</li>
    </ul>

    <h3>6) Mini-resumen</h3>
    <p>${sectionTitle} no es un bloque aislado: se conecta con identidad, red, datos, integración y operaciones. Si entiendes esas relaciones, avanzas de memorizar servicios a diseñar soluciones reales.</p>

    <h3>7) Checkpoint rápido</h3>
    <ol>
      <li>¿Qué problema de negocio resuelve esta pieza?</li>
      <li>¿Qué riesgo de seguridad debes controlar primero?</li>
      <li>¿Cómo validarías que funcionó correctamente?</li>
    </ol>
  `;

  return normalizeTheoryHtml(base);
}

export function flattenSections(course) {
  return course.flatMap((group) => group.sections.map((section) => ({ ...section, groupId: group.id, groupTitle: group.title })));
}

export function computeOverallProgress(state, sections) {
  const total = sections.length;
  const completed = sections.filter((s) => state.completedSections[s.id]).length;
  return {
    total,
    completed,
    percent: total ? Math.round((completed / total) * 100) : 0
  };
}
