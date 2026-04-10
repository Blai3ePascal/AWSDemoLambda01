// Classroom Activities: Hands-on exercises with expected solutions
// Each activity includes: prompt, success criteria, expected solution, common mistakes

export const classroomActivities = {
  // MODULE 2: Introduction to Developing on AWS
  'm2-sdlc': {
    title: 'Identificar fases SDLC en caso real',
    prompt: `
      Se está desarrollando una app de delivery. Cada fase del SDLC requiere decisiones diferentes:
      
      PLAN: ¿Qué servicio elegirías para guardar órdenes? ¿Por qué?
      DEVELOP: ¿Escribirías código usando SDK o CLI? ¿Por qué?
      TEST: ¿Cómo testearías que API devuelve orden correcta?
      DEPLOY: ¿Desplegarías a producción desde tu laptop? ¿Por qué no?
      MONITOR: ¿Qué métrica es crítica monitorear? ¿Dónde verías logs?
    `,
    successCriteria: [
      'Identifica al menos 3 servicios AWS válidos para cada decisión',
      'Justifica cada elección en menos de 2 líneas',
      'Menciona nombre correcto de servicio'
    ],
    expectedSolution: `
      PLAN → DynamoDB (NoSQL, escalada automática)
      DEVELOP → SDK (integración programática, mejor error handling)
      TEST → Unit test local + integration test con endpoint real
      DEPLOY → CI/CD pipeline (CodeBuild + CodeDeploy), nunca manual
      MONITOR → Latency p99 y error rate en CloudWatch
    `,
    commonMistakes: [
      'Confundir "plan" con "diseño de arquitectura" (plan incluye estudio de factibilidad)',
      'Pensar que CLI es mejor que SDK (CLI es para administración, SDK para desarrollo)',
      'Desplegar manual a producción (riesgo de inconsistencia)',
      'Monitorear solo CPU/RAM (métrica negocio es más importante)'
    ],
    timeLimit: 10
  },

  'm2-cli-demo': {
    title: 'Instalar y ejecutar AWS CLI con credenciales',
    prompt: `
      1. Instala AWS CLI v2 en tu máquina
      2. Configura credenciales: aws configure (usa academy credentials)
      3. Ejecuta: aws s3 ls  →  ¿Cuántos buckets ves?
      4. Ejecuta: aws iam get-user  →  ¿Cuál es tu ARN?
      5. Interpreta la respuesta JSON y explica qué significa cada campo
    `,
    successCriteria: [
      'AWS CLI se instala sin errores (aws --version devuelve v2.x.x)',
      'Comando aws s3 ls devuelve lista (puede estar vacía)',
      'Comando aws iam get-user devuelve usuario válido con ARN',
      'Explica 3 campos JSON sin documentación'
    ],
    expectedSolution: `
      $ aws --version
      aws-cli/2.13.0 Python/3.11.0 ...
      
      $ aws s3 ls
      2024-01-15 11:23:45 my-bucket-name
      
      $ aws iam get-user
      {
          "User": {
              "Path": "/",
              "UserName": "academy-user",
              "UserId": "AIDAI...",
              "Arn": "arn:aws:iam::123456789012:user/academy-user",
              "CreateDate": "2024-01-10T15:30:00+00:00"
          }
      }
      
      UserName: el nombre único de usuario en esta cuenta
      Arn: identificador único global del usuario
      CreateDate: cuándo se creó el usuario
    `,
    commonMistakes: [
      'Confundir root account con usuario IAM (CLI con root está deprecated)',
      'No configurar credenciales (comando falla con "Unable to locate credentials")',
      'Pensar que JSON output es error (es formato estándar AWS)',
      'No revisar región configurada (aws configure set region puede ser necesario)'
    ],
    timeLimit: 15
  },

  'm2-sdk-2': {
    title: 'Escribir script Python con boto3 para listar S3',
    prompt: `
      Escribe un script Python que:
      1. Importa boto3 library
      2. Crea cliente S3
      3. Llama s3_client.list_buckets()
      4. Loopea sobre Buckets y imprime nombre + fecha creación
      
      Interpretación: ¿Por qué necesitas cliente S3 y no solo importar boto3?
    `,
    successCriteria: [
      'Script en Python, puede copiarse y ejecutarse sin cambios',
      'Usa boto3.client("s3"), no recurso o session',
      'Loop itera sobre respuesta["Buckets"]',
      'Imprime al menos nombre del bucket',
      'Script no tiene hardcoded credentials'
    ],
    expectedSolution: `
      import boto3
      
      s3_client = boto3.client('s3')
      response = s3_client.list_buckets()
      
      for bucket in response['Buckets']:
          print(f"Bucket: {bucket['Name']}")
          print(f"  Created: {bucket['CreationDate']}")
    `,
    commonMistakes: [
      'Olvidar "client" y hacer boto3.s3 (incorrecto)',
      'Hardcodear credentials en script (usar ~/.aws/credentials)',
      'Asegumir que siempre hay buckets (puede ser lista vacía)',
      'No manejo de excepciones (NoCredentialsError, etc)',
      'Confundir response format con estructura boto3 (mirar doc)'
    ],
    timeLimit: 10
  },

  // MODULE 4: Securing Access to Cloud Resources
  'm4-shared-responsibility': {
    title: 'Clasificar responsabilidades AWS vs Cliente',
    prompt: `
      Clasifica cada servicio en tabla:
      
      | Servicio | AWS Responsable | Cliente Responsable | Ejemplo |
      |---|---|---|---|
      | S3 |  |  |  |
      | Lambda |  |  |  |
      | DynamoDB |  |  |  |
      | EC2 |  |  |  |
      | RDS |  |  |  |
      
      Tip: Pregúntate "¿Quién maneja el OS? ¿Las actualizaciones?"
    `,
    successCriteria: [
      'Completa tabla para los 5 servicios',
      'Menciona al menos 1 responsabilidad por fila en cada columna',
      'Ejemplos son específicos (no "seguridad" vago)'
    ],
    expectedSolution: `
      S3: AWS (storage layer) | Cliente (versioning, encryption, bucket policies)
      Lambda: AWS (runtime, scaling) | Cliente (function code, permissions, env vars)
      DynamoDB: AWS (infrastructure, replication) | Cliente (access control, data format)
      EC2: AWS (hypervisor) | Cliente (OS patching, app security, firewall)
      RDS: AWS (DB engine patching) | Cliente (DB user passwords, backup retention)
    `,
    commonMistakes: [
      'Pensar que AWS responsable de TODA la seguridad (es shared)',
      'Pensar que cliente no responsable de DynamoDB encryption (debe configurarlo)',
      'Confundir managed service con "sin responsabilidad del client"',
      'Olvidar que credential management es SIEMPRE responsabilidad cliente'
    ],
    timeLimit: 12
  },

  'm4-authenticating-iam': {
    title: 'Crear usuario IAM y usar credenciales',
    prompt: `
      1. En console AWS, IAM → Users → Create user
      2. Nombre: "academy-dev-user"
      3. Habilita "Provide user access to AWS Management Console"
      4. Genera access key (no console password)
      5. Descarga credentials.csv
      6. Configura AWS CLI con estas credenciales
      7. Ejecuta aws sts get-caller-identity
      
      Pregunta: ¿Por qué devuelve User ARN y no Account?
    `,
    successCriteria: [
      'Usuario IAM creado con nombre exacto',
      'Access key descargado en archivo seguro',
      'AWS CLI reconfigured con nuevas credenciales',
      'aws sts get-caller-identity devuelve User ARN del usuario nuevo',
      'Explica diferencia entre User vs Account ARN'
    ],
    expectedSolution: `
      {
          "UserId": "AIDAI1234567890AB",
          "Account": "123456789012",
          "Arn": "arn:aws:iam::123456789012:user/academy-dev-user"
      }
      
      Devuelve User ARN porque aws sts get-caller-identity retorna IDENTIDAD ACTUAL,
      que es el usuario specific, no la cuenta. Si fueras root, devolvería root ARN.
    `,
    commonMistakes: [
      'Usar console password en lugar de access key (no son intercambiables)',
      'Guardar credentials.csv en GitHub (SECURITY RISK)',
      'Pensar que usuario nuevo tiene permisos por defecto (no, necesita policies)',
      'Creer que root account === cuenta AWS (root es usuario único en cuenta)'
    ],
    timeLimit: 15
  },

  'm4-authorizing-1': {
    title: 'Escribir política IAM para S3 GetObject',
    prompt: `
      Escribe una política JSON que permita a un usuario:
      - Listar solo objetos en bucket "my-data-bucket"
      - Bajar objetos con GetObject SOLO archivos .pdf
      - NO permitir DeleteObject o PutObject
      
      Tip: Usa condiciones (Condition block) para filtrar por extensión
    `,
    successCriteria: [
      'JSON válido (sin errores de sintaxis)',
      'Statement con Effect: Allow',
      'Resource includes "arn:aws:s3:::my-data-bucket/*"',
      'Action limita a s3:GetObject y s3:ListBucket',
      'Condition filtra por *.pdf (StringLike check)'
    ],
    expectedSolution: `
      {
          "Version": "2012-10-17",
          "Statement": [
              {
                  "Effect": "Allow",
                  "Action": [
                      "s3:ListBucket"
                  ],
                  "Resource": "arn:aws:s3:::my-data-bucket"
              },
              {
                  "Effect": "Allow",
                  "Action": [
                      "s3:GetObject"
                  ],
                  "Resource": "arn:aws:s3:::my-data-bucket/*",
                  "Condition": {
                      "StringLike": {
                          "s3:x-amz-key-suffix": ".pdf"
                      }
                  }
              }
          ]
      }
    `,
    commonMistakes: [
      'Usar ListBucket en Resource con /* (ListBucket usa arn sin /*)',
      'Olvidar Condition block (política quedaría permitiendo TODOS los objetos)',
      'Usar Effect: Deny cuando debería ser Allow',
      'No separar ListBucket de GetObject (diferentes recursos)',
      'Sintaxis JSON incorrecto en Condition'
    ],
    timeLimit: 15
  },

  // MODULE 6: Developing REST APIs
  'm6-creating-rest-api': {
    title: 'Diseñar e implementar TODO REST API',
    prompt: `
      Diseña un API REST para app de tareas (TODO):
      
      1. Define 5 endpoints mínimos (métodos HTTP + rutas)
      2. Ejemplo: GET /todos → devuelve lista
      3. Especifica headers, request/response body
      4. Implementa lógica para cada endpoint (puede ser mock)
      
      Pregunta: ¿Por qué PUT /todos/{id} es mejor que POST?
    `,
    successCriteria: [
      'Mínimo 5 endpoints válidos (GET, POST, PUT, DELETE en su lugar)',
      'Rutas siguen convención REST (sustantivos, no verbos)',
      'Request/response bodies especificados en JSON',
      'Status codes apropiados (200, 201, 404, 400)',
      'Explica idempotencia y por qué PUT es idempotente'
    ],
    expectedSolution: `
      GET /todos → 200 {todos: [{id, title, completed}]}
      POST /todos → 201 {id, title, completed: false}
        Body: {title: "string"}
      PUT /todos/{id} → 200 {id, title, completed}
        Body: {title: "string", completed: boolean}
      DELETE /todos/{id} → 204 (no content)
      GET /todos/{id} → 200 {id, title, completed}
      
      PUT es mejor que POST porque: idempotente (llamar 10 veces = 1 vez)
      POST NO es idempotente (llamar 10 veces crea 10 TODOs)
    `,
    commonMistakes: [
      'Usar verbos en rutas (GET /getTodos, DELETE /deleteById)',
      'POST para actualizaciones cuando debería PUT',
      'No especificar status codes (cliente no sabe si fue error o éxito)',
      'Request body mal formado (no es JSON válido)',
      'Confundir 201 (created) con 200 (ok)'
    ],
    timeLimit: 15
  },

  'm6-access-1': {
    title: 'Implementar API Key protection en API Gateway',
    prompt: `
      Tu TODO API está abierto a cualquiera. Implementa protección:
      
      1. En API Gateway, crea API Key
      2. Crea Usage Plan y linkedíalo a la key
      3. Requiere API key en método GET /todos
      4. Testa: sin key → respuesta error, con key → éxito
      5. ¿Qué es el difference entre API Key y AWS_IAM auth?
    `,
    successCriteria: [
      'API Key creada en AWS API Gateway',
      'Usage Plan vinculada (si aplicable)',
      'Método GET /todos requiere key (AWS Console muestra "API Key Required")',
      'Solicitud sin header "x-api-key" devuelve 403',
      'Solicitud CON header devuelve 200',
      'Explica cuándo usar key vs IAM'
    ],
    expectedSolution: `
      $ curl https://api.example.com/todos
      {"message":"Forbidden"}  # 403
      
      $ curl -H "x-api-key: abc123def456" https://api.example.com/todos
      {"todos": [...]}  # 200
      
      API Key: para clientes externos (3rd party developers)
      IAM: para servicios internos AWS (Lambda →  API)
    `,
    commonMistakes: [
      'Confundir API Key con contraseña (es más bien token público/trackeable)',
      'No habilitar "Require API Key" checkbox en método',
      'Pensar que cada método hereda automáticamente key requirement (no, es por método)',
      'Usar IAM authorization para clientes web (demasiado complejo)',
      'No rotar keys periódicamente (security best practice)'
    ],
    timeLimit: 12
  },

  // MODULE 7: Developing Event-Driven Serverless Solutions
  'm7-authoring-config': {
    title: 'Escribir Lambda que procesa trigger S3',
    prompt: `
      Escribe función Lambda Python que:
      1. Se ejecuta cuando archivo uploaded a S3 bucket
      2. Lee el archivo y cuenta número de líneas
      3. Devuelve JSON con {filename, lineCount}
      4. Maneja error si archivo no existe
      5. Configura timeout: 30 segundos, memory: 256 MB
    `,
    successCriteria: [
      'Función Python con handler function',
      'Accede a evento S3 para extraer bucket y key',
      'Usa boto3.client("s3") para GetObject',
      'Cuenta líneas correctamente',
      'Try/except block para errores',
      'Lambda config: timeout=30s, memory=256MB'
    ],
    expectedSolution: `
      import boto3
      import json
      
      s3 = boto3.client('s3')
      
      def lambda_handler(event, context):
          try:
              bucket = event['Records'][0]['s3']['bucket']['name']
              key = event['Records'][0]['s3']['object']['key']
              
              response = s3.get_object(Bucket=bucket, Key=key)
              content = response['Body'].read().decode('utf-8')
              line_count = len(content.split('\\n'))
              
              return {
                  'statusCode': 200,
                  'body': json.dumps({
                      'filename': key,
                      'lineCount': line_count
                  })
              }
          except Exception as e:
              return {
                  'statusCode': 500,
                  'body': json.dumps({'error': str(e)})
              }
    `,
    commonMistakes: [
      'No acceder a evento correctamente (event["Records"][0]...)',
      'Olvidar decode UTF-8 (.read() devuelve bytes)',
      'No manejo de excepciones (NoSuchKey si archivo no existe)',
      'Dividir por "\\n" puede dejar línea vacía al final (usar splitlines())',
      'Olvidar execution role (puede no tener permisos S3)'
    ],
    timeLimit: 15
  },

  // MODULE 10: Developing with Messaging Services
  'm10-async-1': {
    title: 'Diseñar arquitectura asíncrona para ecommerce',
    prompt: `
      Se vende en tienda online. Cuando cliente compra:
      - Sincrónico: procesar pago, guardar orden, enviar email = ¿cuánto tarda?
      - Asincrónico: procesar pago (sync), luego queue resto = ¿cuánto tarda?
      
      Dibuja diagrama:
      1. Cliente → API:
      2. API → Payment processor (3s)
      3a. (Síncrono) Order DB (1s) + Email (2s) + SMS (1.5s) = ¿Total?
      3b. (Asincrónico) Order queue → Workers paralelos = ¿Total?
      
      Ventajas de async?
    `,
    successCriteria: [
      'Diagrama claro mostrando flujos',
      'Calcula tiempo total síncrono (debe ser suma)',
      'Calcula tiempo asincrónico (solo pago, resto en background)',
      'Identifica beneficios: latency, resilience, scaling'
    ],
    expectedSolution: `
      Síncrono: 3s (pago) + 1s (orden) + 2s (email) + 1.5s (SMS) = 7.5 segundos
      Cliente espera 7.5s. Si email server está lento → cliente timeout
      
      Asincrónico: 3s (pago) + 0.1s (queue) = 3.1 segundos
      Cliente espera 3.1s. Workers procesar email/SMS en background
      Si email falla → retry en SQS, cliente no afectado
      
      Ventajas:
      - Latency: cliente obtiene respuesta rápida
      - Resilience: fallo en email no cancela compra
      - Scaling: si emails explotan, agregar más workers
      - Cost: pagar solo computing que needs
    `,
    commonMistakes: [
      'Pensar que async siempre es mejor (tiene complejidad)',
      'No considerar caso donde async es PEOR (transacciones críticas)',
      'Sumar tiempos en paralelo incorrectamente (email + SMS paralelo = max(), no suma)',
      'Olvidar que necesitas monitoring/alerting en background jobs'
    ],
    timeLimit: 10
  },

  // MODULE 12: Developing Secure Applications on AWS
  'm12-sts-2': {
    title: 'Usar STS AssumeRole para obtener temporary credentials',
    prompt: `
      Aplicación en ec2-a necesita acceder a datos en s3-data-bucket.
      Pero ec2-a no tiene credenciales permanentes.
      
      1. Crea role "CrossAccountDataAccess" con S3 permisos
      2. Permite que ec2-a role asuma this role (trust relationship)
      3. Desde ec2-a, ejecuta:
         aws sts assume-role arn:aws:iam::123456789012:role/CrossAccountDataAccess
      4. Extrae credentials de respuesta
      5. Configura AWS CLI con esas credenciales temporales
      6. Verifica que boto3 usó credenciales correctas
      
      Pregunta: ¿En cuanto tiempo expira temporary credential?
    `,
    successCriteria: [
      'Role creado con S3 GetObject permission',
      'Trust policy permite assume desde origen resource',
      'STS assume-role ejecuta sin error',
      'Respuesta incluye AccessKeyId, SecretAccessKey, SessionToken',
      'SessionToken es diferente de permanent credential',
      'Explica tiempo de expiración (default 1h, máximo 12h)'
    ],
    expectedSolution: `
      $ aws sts assume-role \\
        --role-arn arn:aws:iam::123456789012:role/CrossAccountDataAccess \\
        --role-session-name my-session
      
      {
          "Credentials": {
              "AccessKeyId": "ASIAU...",
              "SecretAccessKey": "...",
              "SessionToken": "FwoGZ...",  # ← NEW! No es permanent
              "Expiration": "2024-01-10T16:30:00Z"
          }
      }
      
      Expiration: 1 hora por defecto (configurable up to 12h)
      SessionToken: extra field que proof credential es temporary
    `,
    commonMistakes: [
      'Confundir regular access keys con temporary (missing SessionToken)',
      'Trust policy incompleta (olvidar Principal)',
      'Pensar que SessionToken es opcional (es REQUERIDO para STS credentials)',
      'No configurar DurationSeconds en assume-role call (1h default)',
      'Usar temporary credentials después de expiration (error: InvalidClientTokenId)'
    ],
    timeLimit: 15
  },

  // MODULE 13: Automating Deployment Using CI/CD Pipelines
  'm13-code-services': {
    title: 'Crear CI/CD pipeline con AWS Code services',
    prompt: `
      Crea pipeline mínimo:
      1. CodeCommit: git commit trigger pipeline
      2. CodeBuild: build.yml que ejecuta "npm test"
      3. CodeDeploy: despliega a Lambda
      
      Flujo: git push → CodeBuild tests → CodeDeploy actualiza
      
      Preguntas:
      - ¿Qué pasa si "npm test" falla?
      - ¿Cuándo se ejecuta CodeDeploy?
      - ¿Puedo tener múltiples deploy stages (dev, staging, prod)?
    `,
    successCriteria: [
      'Pipeline creada en CodePipeline console',
      'CodeCommit repo vinculado como source',
      'CodeBuild stage ejecuta test command',
      'CodeDeploy stage actualiza Lambda function',
      'Pipeline ejecuta automáticamente con git push',
      'Explica failover behavior'
    ],
    expectedSolution: `
      Pipeline Stages:
      1. Source: CodeCommit (branch: main)
      2. Build: CodeBuild (buildspec.yml con "npm test")
      3. Deploy: CodeDeploy a Lambda
      
      Si npm test falla → Pipeline detiene en Build stage
      CodeDeploy NO ejecuta (good: no deploy broken code)
      
      Para múltiples stages:
      Deploy Stage 1: Deploy a Lambda in Dev
      Approval Stage: Manual review
      Deploy Stage 2: Deploy a Lambda in Prod (after approval)
    `,
    commonMistakes: [
      'No crear buildspec.yml (BuildCommand required)',
      'CodeDeploy ejecuta aunque Build falló (debe usar Failure conditions)',
      'Olvidar que pipeline tarda 2-5 min en integración (no instant)',
      'Pensar que manual approval sin SNS notification (invisibje si asleep)',
      'No versionar deployment artifacts (pueden aplicar versión incorrecta)'
    ],
    timeLimit: 15
  }
};

/**
 * Get activity for a specific section
 * @param {string} sectionId - Section identifier
 * @returns {Object} Activity object with prompt, solution, etc
 */
export function getActivityForSection(sectionId) {
  return classroomActivities[sectionId] || null;
}

/**
 * Get all activities for a module
 * @param {string} moduleId - Module identifier
 * @returns {Array} Array of available activities
 */
export function getActivitiesForModule(moduleId) {
  const activities = [];
  for (const [sectionId, activity] of Object.entries(classroomActivities)) {
    if (sectionId.startsWith(moduleId + '-')) {
      activities.push({
        sectionId,
        ...activity
      });
    }
  }
  return activities;
}
