export const labs = {
  lab_2_1: {
    id: 'lab_2_1',
    title: 'Lab 2.1: Exploring AWS CloudShell and an IDE',
    type: 'terminal',
    objective: 'Navegar por CloudShell, editar un archivo y ejecutar un script simple.',
    briefing: 'Te familiarizarás con una terminal gestionada en AWS y con el flujo mínimo de inspeccionar, entrar, leer y ejecutar.',
    checklist: ['Identificar directorios', 'Entrar en un proyecto', 'Leer un archivo', 'Ejecutar un script simple'],
    pitfalls: ['Olvidar el directorio actual', 'Confundir ver contenido con ejecutar', 'Introducir comandos fuera de secuencia'],
    checkpoints: ['Antes de ejecutar, di en voz alta qué esperas ver en la terminal.', 'Después de cada comando, interpreta si el resultado confirma o contradice tu hipótesis.'],
    debrief: ['¿Qué diferencia hay entre inspeccionar un archivo y ejecutarlo?', '¿Qué pista te da el prompt o el directorio actual sobre lo que puedes hacer?'],
    steps: [
      { instruction: 'Lista directorios con ls', expected: 'ls', output: 'project/\nnotes.txt\n' },
      { instruction: 'Entra al proyecto con cd project', expected: 'cd project', output: 'Directorio actual: ~/project' },
      { instruction: 'Muestra archivos con ls', expected: 'ls', output: 'app.py\nREADME.md' },
      { instruction: 'Muestra contenido con cat app.py', expected: 'cat app.py', output: 'print("hola desde cloudshell")' },
      { instruction: 'Ejecuta python3 app.py', expected: 'python3 app.py', output: 'hola desde cloudshell' }
    ]
  },
  lab_3_1: {
    id: 'lab_3_1',
    title: 'Lab 3.1: Working with Amazon S3',
    type: 's3',
    objective: 'Crear un bucket bien nombrado, cargar un objeto y evitar configuraciones inseguras.',
    briefing: 'Este lab reproduce decisiones reales de almacenamiento: nombre global, bloqueo de acceso público y gestión prudente del objeto.',
    checklist: ['Elegir nombre válido', 'Mantener acceso público bloqueado', 'Subir objeto con intención clara', 'Distinguir público de privado'],
    pitfalls: ['Abrir el bucket demasiado pronto', 'Pensar que la URL basta para proteger', 'Ignorar la política del recurso'],
    checkpoints: ['Justifica antes de crear el bucket si su contenido debe ser público o privado.', 'Después de configurar acceso, explica qué riesgo has evitado.'],
    debrief: ['¿Qué te hizo decidir bloquear acceso público?', '¿Cómo separarías un bucket de frontend y uno de documentos internos?']
  },
  lab_5_1: {
    id: 'lab_5_1',
    title: 'Lab 5.1: Working with DynamoDB',
    type: 'dynamodb',
    objective: 'Modelar una tabla, elegir clave primaria y comprobar lectura por acceso previsto.',
    briefing: 'La meta no es solo guardar datos, sino empezar a pensar como DynamoDB: por patrón de consulta y distribución.',
    checklist: ['Nombrar la tabla', 'Elegir clave primaria', 'Insertar item coherente', 'Consultar por clave'],
    pitfalls: ['Usar una clave sin sentido de negocio', 'Meter JSON invalido', 'Esperar consultas eficientes sin clave'],
    checkpoints: ['Antes de crear la tabla, di qué consulta principal quieres resolver.', 'Después de insertar el item, explica por qué la clave primaria elegida tiene sentido de negocio.'],
    debrief: ['¿Qué problema tendrías si eliges una clave sin relación con tus consultas?', '¿Cuándo necesitarías un índice secundario?']
  },
  lab_6_1: {
    id: 'lab_6_1',
    title: 'Lab 6.1: Developing REST APIs with API Gateway',
    type: 'apiGateway',
    objective: 'Definir una ruta REST, conectarla a backend y desplegar una fase operativa.',
    briefing: 'Aquí debes visualizar a API Gateway como puerta de entrada: recibe, valida, enruta y deja trazabilidad.',
    checklist: ['Crear ruta', 'Elegir método', 'Configurar integración', 'Seleccionar autorización', 'Desplegar stage'],
    pitfalls: ['Crear ruta sin pensar en contrato', 'Desplegar sin probar', 'Confundir autenticar con autorizar'],
    checkpoints: ['Antes de crear la ruta, formula qué contrato espera el cliente.', 'Después de desplegar, explica qué parte del recorrido hace API Gateway y cuál hace el backend.'],
    debrief: ['¿Qué hace que una ruta y un método sean coherentes?', '¿Qué revisarías primero si el stage está desplegado pero la API falla?']
  },
  lab_7_1: {
    id: 'lab_7_1',
    title: 'Lab 7.1: Creating Lambda Functions Using the AWS SDK for Python',
    type: 'lambdaPy',
    objective: 'Editar un handler realista, invocarlo con eventos JSON y leer el resultado como desarrollador serverless.',
    briefing: 'Este laboratorio entrena el núcleo de Lambda: entrada, ejecución, respuesta y diagnóstico básico desde logs.',
    checklist: ['Entender handler', 'Modificar respuesta', 'Probar evento JSON', 'Interpretar logs'],
    pitfalls: ['Romper el JSON de entrada', 'Confundir handler con evento', 'Mirar solo el resultado final y no el log'],
    checkpoints: ['Antes de invocar, predice qué recibirá el handler.', 'Después de ejecutar, usa el log para explicar no solo qué pasó, sino por qué.'],
    debrief: ['¿Qué parte del evento consume tu función realmente?', '¿Por qué el log complementa a la respuesta final?']
  },
  lab_8_1: {
    id: 'lab_8_1',
    title: 'Lab 8.1: Migrating a Web Application to Docker Containers',
    type: 'dockerfile',
    objective: 'Construir un Dockerfile mínimo correcto y razonar su build y run.',
    briefing: 'La práctica se centra en el empaquetado: imagen base, capas, puerto expuesto y comando de arranque.',
    checklist: ['Incluir FROM', 'Definir WORKDIR', 'Copiar codigo', 'Exponer puerto', 'Definir CMD'],
    pitfalls: ['Olvidar instrucciones base', 'Construir imagen sin comando final', 'Pensar que imagen y contenedor son lo mismo'],
    checkpoints: ['Antes del build, justifica para qué sirve cada instrucción del Dockerfile.', 'Después del run, explica qué parte pertenece a la imagen y cuál al contenedor en ejecución.'],
    debrief: ['¿Por qué WORKDIR y CMD no son detalles menores?', '¿Qué gana tu equipo con una imagen consistente?']
  },
  lab_8_2: {
    id: 'lab_8_2',
    title: 'Lab 8.2: Running Containers on a Managed Service',
    type: 'managedContainers',
    objective: 'Elegir parámetros de despliegue gestionado y revisar salud y escalado.',
    briefing: 'Practicarás decisiones operativas básicas para ejecutar contenedores sin administrar manualmente cada servidor.',
    checklist: ['Elegir plataforma', 'Definir capacidad', 'Configurar variables', 'Verificar health checks'],
    pitfalls: ['Escalado insuficiente', 'No configurar entorno', 'Asumir salud sin comprobarla'],
    checkpoints: ['Antes de desplegar, explica por qué eliges ese servicio gestionado.', 'Después, interpreta qué te dicen realmente los health checks sobre la app.'],
    debrief: ['¿Qué diferencia operativa ves entre contenedor local y servicio gestionado?', '¿Qué fallo detectarías antes mirando health checks que mirando solo el despliegue?']
  },
  lab_9_1: {
    id: 'lab_9_1',
    title: 'Lab 9.1: Caching Application Data with ElastiCache',
    type: 'cache',
    objective: 'Observar hit, miss y expiración sobre un dato repetido.',
    briefing: 'Este lab busca que veas el valor del cache como ahorro de trabajo, no solo como numerito de rendimiento.',
    checklist: ['Generar miss inicial', 'Generar hits posteriores', 'Ajustar TTL', 'Interpretar impacto'],
    pitfalls: ['Olvidar que el dato expira', 'Confundir cache con base de datos principal', 'No observar el tiempo virtual'],
    checkpoints: ['Antes de repetir la solicitud, predice si verás hit o miss.', 'Cuando cambie el reloj virtual, explica cómo afecta al valor del cache.'],
    debrief: ['¿Qué te enseña un miss que no te enseña un hit?', '¿Qué riesgo introduces si extiendes demasiado el TTL?']
  },
  lab_9_2: {
    id: 'lab_9_2',
    title: 'Lab 9.2: Implementing CloudFront for Caching and Application Security',
    type: 'cloudfront',
    objective: 'Definir política de caché y controles básicos de seguridad edge.',
    briefing: 'Aquí se conecta rendimiento global con protección del origen y decisiones de invalidación.',
    checklist: ['Definir TTL', 'Forzar HTTPS', 'Activar WAF basico', 'Invalidar contenido'],
    pitfalls: ['TTL absurdo', 'No proteger viewer protocol', 'Olvidar invalidar cuando el contenido cambia'],
    checkpoints: ['Antes de fijar el TTL, justifica cuánto puede aguantar contenido sin actualizarse.', 'Después de invalidar, explica por qué esa acción importa para coherencia y no solo para cache.'],
    debrief: ['¿Qué riesgo mitigaste al forzar HTTPS?', '¿Qué pasa si el contenido cambia pero no invalidas?']
  },
  lab_10_1: {
    id: 'lab_10_1',
    title: 'Lab 10.1: Implementing a Messaging System Using Amazon SNS and Amazon SQS',
    type: 'messaging',
    objective: 'Visualizar fan-out, cola y consumo desacoplado con reintentos.',
    briefing: 'La meta es entender por que un productor no debe depender del ritmo exacto del consumidor.',
    checklist: ['Publicar evento', 'Observar cola', 'Consumir mensaje', 'Ver reintentos'],
    pitfalls: ['Esperar sincronismo perfecto', 'Ignorar duplicados o reintentos', 'Pensar SNS y SQS como el mismo servicio'],
    checkpoints: ['Antes de consumir, explica qué parte del trabajo ya quedó desacoplada del usuario.', 'Si hay retry, interpreta por qué no equivale a error total del sistema.'],
    debrief: ['¿Qué ventaja gana el productor al no esperar al consumidor?', '¿Qué valor aporta una DLQ en este flujo?']
  },
  lab_11_1: {
    id: 'lab_11_1',
    title: 'Lab 11.1: Orchestrating Serverless Functions with Step Functions',
    type: 'stepFunctions',
    objective: 'Construir un flujo con estados y decisión visible.',
    briefing: 'Este laboratorio te obliga a pensar en secuencia, bifurcación y finalización explícita de un proceso.',
    checklist: ['Definir estados', 'Agregar decisión', 'Ejecutar flujo', 'Leer camino seguido'],
    pitfalls: ['Ver el workflow como una lista sin lógica', 'No diferenciar éxito y error', 'Olvidar el punto de decisión'],
    checkpoints: ['Antes de ejecutar, narra el workflow como un proceso de negocio.', 'Después de añadir una decisión, explica qué bifurcación real modela.'],
    debrief: ['¿Qué gana el equipo al visualizar el flujo?', '¿Dónde introducirías un retry y por qué?']
  },
  lab_12_1: {
    id: 'lab_12_1',
    title: 'Lab 12.1: Implementing Application Authentication Using Amazon Cognito',
    type: 'cognito',
    objective: 'Simular registro, inicio de sesión, emisión de token y rol de acceso.',
    briefing: 'La práctica se centra en separar identidad, sesión y permisos posteriores dentro de una app.',
    checklist: ['Registrar usuario', 'Iniciar sesión', 'Observar token', 'Asignar rol protegido'],
    pitfalls: ['Confundir login con autorización', 'Usar contraseña débil', 'No entender para qué sirve el token'],
    checkpoints: ['Antes del login, explica qué demuestra el usuario y qué no demuestra todavía.', 'Cuando aparezca el token, interpreta qué representa realmente dentro del flujo.'],
    debrief: ['¿Qué separa autenticación de autorización en esta práctica?', '¿Por qué un token no equivale a permiso total?']
  },
  lab_13_1: {
    id: 'lab_13_1',
    title: 'Lab 13.1: Automating Application Deployment Using a CI/CD Pipeline',
    type: 'cicd',
    objective: 'Ejecutar una pipeline visual, detectar fallo y relanzar con criterio.',
    briefing: 'Debes leer la pipeline como una cadena de confianza: el cambio entra, se valida y solo despues se despliega.',
    checklist: ['Lanzar pipeline', 'Observar source/build/test/deploy', 'Gestionar fallo', 'Reintentar'],
    pitfalls: ['Querer desplegar sin test', 'No interpretar el stage que falla', 'Creer que CI/CD es solo automatizacion sin disciplina'],
    checkpoints: ['Antes de lanzar, di qué stage debería bloquear un cambio roto.', 'Si falla una fase, explica qué información te da ese fallo sobre el sistema.'],
    debrief: ['¿Por qué un pipeline forma parte del control de calidad?', '¿Qué peligro hay en automatizar sin criterios de bloqueo?']
  }
};
