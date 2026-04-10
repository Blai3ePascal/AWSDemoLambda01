const make = (id, passPercent, meta, questions) => ({ id, passPercent, ...meta, questions });
const q = (id, prompt, options, correct, explanation) => ({ id, prompt, options, correct, explanation });

export const quizzes = {
  quiz_m2: make('quiz_m2', 70, {
    difficulty: 'Fundamentos',
    focus: 'CLI, SDKs, entorno inicial y herramientas del desarrollador AWS.',
    coachNote: 'Responde pensando en para qué sirve cada herramienta, no solo en su nombre.',
    reviewTopics: ['CLI frente a consola', 'SDK dentro del código', 'CloudShell como entorno guiado']
  }, [
    q('m2q1', '¿Qué herramienta usas para automatizar operaciones AWS desde scripts?', ['AWS CLI', 'Amazon S3', 'CloudFront'], 0, 'La CLI permite ejecutar comandos y scripts reproducibles.'),
    q('m2q2', '¿Qué aporta un SDK frente a la consola web?', ['Nada', 'Integración programática en tu código', 'Más costes'], 1, 'El SDK permite invocar servicios AWS desde tu aplicación.')
  ]),
  quiz_m3: make('quiz_m3', 70, {
    difficulty: 'Fundamentos',
    focus: 'Buckets, objetos, seguridad y patrones básicos de S3.',
    coachNote: 'Intenta justificar cada respuesta desde seguridad por defecto y uso real del servicio.',
    reviewTopics: ['Unicidad global del bucket', 'Acceso privado por defecto', 'Versionado y gestión de objetos']
  }, [
    q('m3q1', 'En S3, un bucket debe tener nombre...', ['Único globalmente', 'Solo único en tu cuenta', 'Con mayúsculas'], 0, 'El nombre del bucket es único en todo AWS.'),
    q('m3q2', 'Por defecto, un objeto en S3 se crea...', ['Público', 'Privado', 'Sin permisos'], 1, 'S3 aplica bloqueo y acceso privado por defecto.')
  ]),
  quiz_m4: make('quiz_m4', 70, {
    difficulty: 'Fundamentos',
    focus: 'Responsabilidad compartida, IAM, autenticación y autorización.',
    coachNote: 'Si una opción te suena demasiado amplia, probablemente no respeta mínimo privilegio.',
    reviewTopics: ['Quién asegura qué en cloud', 'Autenticar frente a autorizar', 'Permisos minimizados']
  }, [
    q('m4q1', 'Principio recomendado en permisos IAM:', ['Permiso total', 'Mínimo privilegio', 'Sin políticas'], 1, 'Asigna solo lo necesario para la tarea.'),
    q('m4q2', 'Autenticación significa...', ['Definir permisos', 'Verificar identidad', 'Cifrar tráfico'], 1, 'Primero identificas, después autorizas.')
  ]),
  quiz_m5: make('quiz_m5', 75, {
    difficulty: 'Aplicación guiada',
    focus: 'Modelado NoSQL, claves, índices y throughput en DynamoDB.',
    coachNote: 'No pienses solo en definiciones. Piensa en patrones de acceso y rendimiento.',
    reviewTopics: ['DynamoDB como NoSQL gestionado', 'Índice secundario', 'Query frente a Scan']
  }, [
    q('m5q1', 'DynamoDB es principalmente...', ['NoSQL gestionado', 'Sistema de ficheros', 'CDN'], 0, 'Es una base de datos NoSQL totalmente gestionada.'),
    q('m5q2', 'Un índice secundario sirve para...', ['Reducir seguridad', 'Consultar por otra clave', 'Cambiar región'], 1, 'Permite patrones de consulta alternativos.')
  ]),
  quiz_m6: make('quiz_m6', 75, {
    difficulty: 'Aplicación guiada',
    focus: 'Contrato API, stages, acceso y operación de API Gateway.',
    coachNote: 'Responde como quien diseña una puerta de entrada a backend, no como quien memoriza un panel.',
    reviewTopics: ['Rutas y métodos', 'Stages de despliegue', 'Protección de APIs']
  }, [
    q('m6q1', 'API Gateway se usa para...', ['Enviar correos', 'Exponer y proteger APIs', 'Crear discos'], 1, 'Gestiona rutas, auth y despliegues de API.'),
    q('m6q2', 'Un stage en API Gateway representa...', ['Una fase de despliegue', 'Un tipo de base de datos', 'Un bucket'], 0, 'Dev, test y prod son stages típicos.')
  ]),
  quiz_m7: make('quiz_m7', 75, {
    difficulty: 'Aplicación guiada',
    focus: 'Lambda, modelo de ejecución, handler, invocación y coste.',
    coachNote: 'Piensa en una función que vive bajo demanda y con permisos mínimos.',
    reviewTopics: ['Pago por uso', 'Handler', 'Rol de ejecución']
  }, [
    q('m7q1', 'Lambda cobra principalmente por...', ['Horas fijas', 'Invocaciones y tiempo de ejecución', 'Número de usuarios IAM'], 1, 'Modelo por uso real de ejecución.'),
    q('m7q2', 'En Lambda, el handler es...', ['La cola SQS', 'Punto de entrada del código', 'Un log'], 1, 'Es la función que se invoca al ejecutar.')
  ]),
  quiz_m8: make('quiz_m8', 75, {
    difficulty: 'Aplicación guiada',
    focus: 'Contenedores, Dockerfile y plataformas gestionadas de ejecución.',
    coachNote: 'Distingue bien imagen, contenedor y servicio administrado.',
    reviewTopics: ['Empaquetado consistente', 'Dockerfile correcto', 'ECS o Beanstalk según contexto']
  }, [
    q('m8q1', 'Docker ayuda a...', ['Unificar entorno de ejecución', 'Aumentar RAM física', 'Evitar redes'], 0, 'Empaqueta app y dependencias con consistencia.'),
    q('m8q2', 'ECS/Beanstalk permiten...', ['Gestionar despliegues de contenedores', 'Crear dominios DNS', 'Eliminar imágenes'], 0, 'Facilitan operación de apps en contenedores.')
  ]),
  quiz_m9: make('quiz_m9', 80, {
    difficulty: 'Decisión arquitectónica',
    focus: 'Hit/miss, TTL, caches de aplicación y edge caching.',
    coachNote: 'Cada respuesta debe ayudarte a decidir cuándo cachear y cómo invalidar.',
    reviewTopics: ['Dato servido desde cache', 'TTL', 'CloudFront frente a ElastiCache']
  }, [
    q('m9q1', 'Cache hit significa...', ['No hay dato', 'Dato servido desde cache', 'Error de red'], 1, 'Hit evita ir al origen y baja latencia.'),
    q('m9q2', 'TTL define...', ['Tiempo de vida de entrada cacheada', 'Número de usuarios', 'Tamaño de imagen'], 0, 'Controla cuándo expira un dato en cache.')
  ]),
  quiz_m10: make('quiz_m10', 80, {
    difficulty: 'Decisión arquitectónica',
    focus: 'Desacoplamiento, fan-out, colas y eventos.',
    coachNote: 'Imagina tráfico real y piensa cómo evitar bloquear al usuario o saturar consumidores.',
    reviewTopics: ['SNS + SQS', 'Absorción de picos', 'Procesamiento asíncrono']
  }, [
    q('m10q1', 'Patrón SNS + SQS permite...', ['Fan-out y desacoplamiento', 'Aumentar CPU', 'Eliminar logs'], 0, 'SNS publica y SQS desacopla consumidores.'),
    q('m10q2', 'Una cola ayuda cuando hay picos porque...', ['Se pierde tráfico', 'Amortigua carga y reintenta', 'Bloquea productores'], 1, 'Desacopla ritmo de productores y consumidores.')
  ]),
  quiz_m11: make('quiz_m11', 80, {
    difficulty: 'Decisión arquitectónica',
    focus: 'Orquestación, estados, decisiones y reintentos.',
    coachNote: 'Piensa el workflow como una secuencia visible de negocio.',
    reviewTopics: ['Step Functions', 'Estado Choice', 'Control explícito del flujo']
  }, [
    q('m11q1', 'Step Functions se orienta a...', ['Orquestar flujos', 'Almacenar objetos', 'Autenticación social'], 0, 'Define secuencias, decisiones y reintentos.'),
    q('m11q2', 'Un estado Choice sirve para...', ['Condicionar rutas', 'Comprimir datos', 'Crear usuarios'], 0, 'Permite ramificar el flujo según datos.')
  ]),
  quiz_m12: make('quiz_m12', 85, {
    difficulty: 'Integración avanzada',
    focus: 'Identidad de usuario final, tokens, Cognito y STS.',
    coachNote: 'Lee cada opción preguntándote si habla de identidad, autorización o infraestructura.',
    reviewTopics: ['Cognito', 'Credenciales temporales', 'Protección de aplicaciones']
  }, [
    q('m12q1', 'Cognito trata principalmente...', ['Identidad y autenticación', 'Colas de mensajes', 'CDN'], 0, 'Gestiona registro, login y tokens.'),
    q('m12q2', 'STS proporciona...', ['Credenciales temporales', 'Buckets estáticos', 'Compilación'], 0, 'Ideal para accesos limitados en tiempo y alcance.')
  ]),
  quiz_m13: make('quiz_m13', 85, {
    difficulty: 'Integración avanzada',
    focus: 'Automatización de integración, despliegue e infraestructura como código.',
    coachNote: 'Piensa en repetibilidad, rollback y eliminación de pasos manuales.',
    reviewTopics: ['CI/CD', 'CloudFormation', 'SAM']
  }, [
    q('m13q1', 'CI/CD busca...', ['Entregas manuales lentas', 'Automatizar integración y despliegue', 'Evitar testing'], 1, 'Reduce errores y acelera feedback.'),
    q('m13q2', 'CloudFormation/SAM se usan para...', ['Infraestructura como código', 'Analítica de marketing', 'Video streaming'], 0, 'Definen recursos reproducibles y versionables.')
  ])
};
