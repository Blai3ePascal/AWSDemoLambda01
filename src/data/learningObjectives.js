// Learning Objectives: SMART formatted objectives per section
// Format: "Al finalizar esta sección, el alumno podrá..."

export const learningObjectives = {
  // Welcome & Initial Sections
  'welcome-overview': [
    'Identificar los componentes principales de AWS Academy',
    'Explicar los objetivos generales del curso en máximo 5 minutos',
    'Acceder correctamente a todos los recursos del curso'
  ],
  'pre-course-survey': [
    'Completar la evaluación inicial sin errores',
    'Identificar tus conocimientos previos en AWS'
  ],
  'course-support': [
    'Acceder a recursos de soporte en menos de 3 clics',
    'Identificar canales correctos para preguntas técnicas y administrativas'
  ],
  'how-to-complete-labs': [
    'Describir los pasos requeridos para completar un lab',
    'Acceder al entorno sandbox y verificar conectividad'
  ],

  // MODULE 2: Introduction to Developing on AWS
  'm2-intro': [
    'Explicar qué significa "desarrollar en AWS" en contexto de aplicaciones cloud'
  ],
  'm2-sdlc': [
    'Describir los 5 pasos del SDLC aplicados a AWS (plan, develop, test, deploy, monitor)',
    'Aplicar concepto de SDLC a un caso de uso simple en menos de 10 minutos'
  ],
  'm2-steps-start': [
    'Listar 5 acciones requeridas para comenzar a desarrollar en AWS',
    'Ejecutar cada acción en orden sin ayuda del instructor'
  ],
  'm2-cli-demo': [
    'Instalar AWS CLI en tu máquina en menos de 5 minutos',
    'Ejecutar al menos 3 comandos aws básicos (s3 ls, ec2 describe, etc)',
    'Interpretar la salida JSON sin referencias'
  ],
  'm2-sdk-1': [
    'Explicar diferencia entre AWS CLI y SDK (API importable vs línea de comandos)',
    'Identificar el SDK correcto para tu lenguaje de programación'
  ],
  'm2-sdk-2': [
    'Escribir un script Python de 10 líneas que use boto3 para listar buckets S3',
    'Explicar qué hace cada línea sin documentación'
  ],
  'm2-q-dev': [
    'Comparar código generado por Amazon Q con código manual en términos de claridad',
    'Usar Amazon Q para generar stub de Lambda en menos de 2 minutos'
  ],
  'm2-knowledge-check': [
    'Responder 8 de 10 preguntas correctamente sobre contenido del módulo'
  ],

  // MODULE 4: Securing Access to Cloud Resources  
  'm4-intro': [
    'Explicar por qué la seguridad es prioridad en desarrollo cloud'
  ],
  'm4-shared-responsibility': [
    'Dibujar y etiquetar el modelo de responsabilidad compartida AWS',
    'Clasificar 10 servicios AWS según dónde cae responsabilidad'
  ],
  'm4-introducing-iam': [
    'Definir Identity (identidad), Authentication (autenticación), Authorization (autorización)',
    'Dar 3 ejemplos reales de cada concepto'
  ],
  'm4-authenticating-iam': [
    'Crear un usuario IAM con credenciales en menos de 3 minutos',
    'Usar credenciales IAM para autenticar una solicitud AWS',
    'Explicar diferencia entre MFA, temporary credentials, session tokens'
  ],
  'm4-authorizing-1': [
    'Escribir una política IAM JSON que otorgue acceso a S3 GetObject',
    'Revisar una política y identificar inconsistencias de lógica'
  ],
  'm4-authorizing-2': [
    'Aplicar principio de "least privilege" a 5 servicios comunes',
    'Evaluar si una política viola security best practices'
  ],
  'm4-cross-account-demo': [
    'Configurar acceso entre cuentas AWS para un caso de uso en menos de 10 minutos',
    'Verificar que rol tiene permisos correctos con aws sts assume-role'
  ],
  'm4-users-groups-demo': [
    'Crear un grupo IAM y asignar 3 usuarios en menos de 5 minutos',
    'Entender ventaja de grupos vs. otorgar permisos individuales'
  ],
  'm4-knowledge-check': [
    'Responder 8 de 10 preguntas sobre IAM, policies, y authentication'
  ],

  // MODULE 6: Developing REST APIs
  'm6-intro': [
    'Definir qué es API y por qué es clave en arquitetura cloud'
  ],
  'm6-introducing-apis': [
    'Dar 3 ejemplos reales de APIs REST usadas diariamente',
    'Explicar ciclo de vida de solicitud HTTP sin documentación'
  ],
  'm6-api-gateway-1': [
    'Describir qué es API Gateway y cuándo usarlo en lugar de EC2',
    'Listar 5 características principales de API Gateway'
  ],
  'm6-api-gateway-2': [
    'Crear un API Gateway que responda a requests HTTP en menos de 5 minutos',
    'Probar endpoint con curl o Postman sin ayuda'
  ],
  'm6-creating-rest-api': [
    'Diseñar estructura REST para un servicio de tareas (TODO app)',
    'Implementar GET, POST, PUT, DELETE en 15 minutos'
  ],
  'm6-integrating-1': [
    'Conectar API Gateway a Lambda e invocar función automáticamente',
    'Mapear parámetros de solicitud HTTP a argumentos de Lambda'
  ],
  'm6-integrating-2': [
    'Conectar API Gateway a DynamoDB directamente ingresando datos',
    'Explicar diferencia entre integración Lambda vs directa'
  ],
  'm6-integrating-3': [
    'Transformar respuesta de Lambda con mapping template en API Gateway',
    'Usar variables $input para acceder a request body y headers'
  ],
  'm6-integrating-4': [
    'Manejar errores de integración y devolver HTTP status codes apropiados'
  ],
  'm6-deploying-api': [
    'Desplegar API a "production" stage en menos de 3 minutos',
    'Entender diferencia entre dev, test, prod stages'
  ],
  'm6-access-1': [
    'Implementar API key para limitar acceso a clientes autorizados',
    'Testear que usuario sin key recibe 403 Forbidden'
  ],
  'm6-access-2': [
    'Crear política de recursos (resource policy) que solo permita IPs específicas',
    'Usar web ACL para bloquear tráfico malicioso'
  ],
  'm6-access-3': [
    'Integrar Cognito como autorización para API Gateway',
    'Extraer identidad del usuario desde token'
  ],
  'm6-access-4': [
    'Implementar CORS correctamente para cliente web consumiendo API',
    'Resolver error CORS común en 2 minutos'
  ],
  'm6-monitoring': [
    'Habilitar CloudWatch logs para API Gateway y leerlos',
    'Identificar solicitud fallida en logs en menos de 1 minuto'
  ],
  'm6-optimizing': [
    'Habilitar caché en método GET para reducir latencia',
    'Medir diferencia de tiempo de respuesta antes/después'
  ],
  'm6-knowledge-check': [
    'Responder 8 de 10 preguntas sobre REST API design y API Gateway'
  ],

  // MODULE 7: Developing Event-Driven Serverless Solutions
  'm7-intro': [
    'Explicar qué es "serverless" y por qué es diferente a EC2'
  ],
  'm7-serverless': [
    'Listar 4 ventajas de serverless (cost, scaling, management, speed)',
    'Darcaracterísticas de workload ideal para serverless'
  ],
  'm7-lambda': [
    'Definir Lambda function y ciclo de vida (init → invoke → response)',
    'Explicar qué es cold start y warm start'
  ],
  'm7-invoking': [
    'Invocar Lambda de 5 formas diferentes (console, CLI, API, event, sync)',
    'Interpretar resultado y logs en cada caso'
  ],
  'm7-permissions': [
    'Crear execution role para Lambda con permisos S3:GetObject',
    'Entender por qué necesita role incluida en función'
  ],
  'm7-authoring-config': [
    'Escribir función Lambda Python que procesa evento S3 en 10 minutos',
    'Configurar timeout, memory, VPC si aplica'
  ],
  'm7-deploying-lambda': [
    'Desplegar función Lambda con AWS CLI sin usar console',
    'Actualizar código y redeploy en 2 minutos'
  ],
  'm7-monitoring': [
    'Leer CloudWatch logs de una función Lambda fallida',
    'Usar X-Ray trace map para identificar cuello de botella'
  ],
  'm7-xray-demo': [
    'Habilitar X-Ray en función Lambda y ver traces',
    'Correlacionar latencia en traces con líneas de código'
  ],
  'm7-knowledge-check': [
    'Responder 8 de 10 preguntas sobre Lambda, serverless design'
  ],

  // MODULE 10: Developing with Messaging Services
  'm10-intro': [
    'Explicar por qué servicios de mensajería son necesarios en arquitecturas cloud'
  ],
  'm10-async-1': [
    'Comparar synchronous vs asynchronous request processing',
    'Dar 3 casos donde async es MEJOR que sync'
  ],
  'm10-async-2': [
    'Diseñar arquitectura asíncrona para sistema de órdenes e-commerce'
  ],
  'm10-introducing-sqs': [
    'Explicar qué es queue y por qué necesitas SQS',
    'Dibujar diagrama de producer → SQS → consumer'
  ],
  'm10-sqs-msg-1': [
    'Enviar 5 mensajes a cola SQS desde CLI sin ayuda',
    'Recibir y procesar mensajes correctamente'
  ],
  'm10-sqs-msg-2': [
    'Implementar circuit breaker cuando consumer falla (retry, DLQ)',
    'Explicar qué es visibility timeout en máximo 2 minutos'
  ],
  'm10-sqs-config-1': [
    'Configurar FIFO queue y testear que orden se preserva',
    'Comparar FIFO vs standard queue trade-offs'
  ],
  'm10-sqs-config-2': [
    'Habilitar server-side encryption, set retention policy, configure scaling'
  ],
  'm10-introducing-sns': [
    'Explicar pub/sub pattern y diferencia con SQS',
    'Diseñar flujo donde SNS publica a múltiples SQS queues'
  ],
  'm10-developing-sns': [
    'Crear topic SNS y suscribir 3 endpoints en 5 minutos',
    'Publicar mensaje y verificar llega a todos subscribers'
  ],
  'm10-messaging-demo': [
    'Implementar sistema de notificaciones usando SNS + SQS + Lambda',
    'Testear que cadena completa funciona end-to-end'
  ],
  'm10-kinesis-1': [
    'Comparar SQS vs Kinesis (guarantee vs throughput vs latency)',
    'Identificar cuándo usar Kinesis vs SQS'
  ],
  'm10-kinesis-2': [
    'Crear stream Kinesis y enviar 100 records por segundo',
    'Consumir registros con Lambda consumer'
  ],
  'm10-knowledge-check': [
    'Responder 8 de 10 preguntas sobre SQS, SNS, Kinesis'
  ],

  // MODULE 12: Developing Secure Applications on AWS
  'm12-intro': [
    'Explicar por qué seguridad debe considerarse en desarrollo, no después'
  ],
  'm12-securing-network': [
    'Usar VPC, Security Groups, NACLs para implementar defense-in-depth',
    'Dibujar topología segura con públicos y privados subnets'
  ],
  'm12-sts-1': [
    'Explicar diferencia entre long-term (IAM user) vs short-term (STS) credentials',
    'Enumerar 3 casos donde STS es MEJOR'
  ],
  'm12-sts-2': [
    'Usar STS assume-role para obtener temporary credentials',
    'Validar token tiene duración limitada con aws sts decode-authorization-message'
  ],
  'm12-cognito-1': [
    'Explicar por qué Cognito es mejor que guardar passwords en BD',
    'Diseñar autenticación para app web usando Cognito'
  ],
  'm12-cognito-2': [
    'Crear user pool Cognito en 5 minutos',
    'Autenticar usuario desde application client y obtener token'
  ],
  'm12-knowledge-check': [
    'Responder 8 de 10 preguntas sobre STS, Cognito, network security'
  ],

  // MODULE 13: Automating Deployment Using CI/CD Pipelines
  'm13-intro': [
    'Explicar qué es DevOps y por qué CI/CD es fundamental'
  ],
  'm13-devops': [
    'Listar 4 pilares de cultura DevOps sin documentación',
    'Explicar cómo CI/CD implementa "fail fast, iterate quickly"'
  ],
  'm13-code-services': [
    'Crear pipeline simple: CodeCommit → CodeBuild → CodeDeploy',
    'Ejecutar deployment automático con git push en 1 minuto'
  ],
  'm13-cloudformation': [
    'Escribir template CloudFormation (YAML) que crea S3 + Lambda',
    'Deployar stack y verificar recursos en console'
  ],
  'm13-sam': [
    'Usar SAM local invoke para testear Lambda antes de deployar',
    'Compilar y packagiar SAM app para production'
  ],
  'm13-knowledge-check': [
    'Responder 8 de 10 preguntas sobre CI/CD, CloudFormation, SAM'
  ],

  // Final Sections
  'course-resources': [
    'Identificar 5 recursos clave para continuar aprendiendo post-curso',
    'Acceder a documentación oficial de cada servicio usado'
  ],
  'feedback': [
    'Completar encuesta de feedback en menos de 5 minutos',
    'Proporcionar feedback específico en mínimo 2 áreas'
  ],
  'claim-badge': [
    'Completar todos los labs y knowledge checks requeridos',
    'Reclamar badge digital en menos de 3 minutos'
  ]
};

/**
 * Get objectives for a specific section
 * @param {string} sectionId - Section identifier
 * @returns {Array<string>} Array of learning objectives
 */
export function getObjectivesForSection(sectionId) {
  return learningObjectives[sectionId] || [];
}

/**
 * Get all objectives for a module
 * @param {string} moduleId - Module identifier (e.g., 'm2', 'm4')
 * @returns {Object} Map of section IDs to objectives
 */
export function getObjectivesForModule(moduleId) {
  const result = {};
  for (const [sectionId, objectives] of Object.entries(learningObjectives)) {
    if (sectionId.startsWith(moduleId + '-')) {
      result[sectionId] = objectives;
    }
  }
  return result;
}
