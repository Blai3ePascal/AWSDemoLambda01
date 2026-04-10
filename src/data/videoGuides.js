export const videoGuides = {
  'm1-wrapup-video': {
    summary: 'Cierre del módulo de orientación. Debe ayudarte a fijar objetivos, caso de negocio y roles dentro del ecosistema cloud.',
    watchFor: ['Qué problema resuelve la nube', 'Cómo se reparte el trabajo entre roles', 'Cómo se conecta el caso de la cafetería con el resto del curso'],
    nextStep: 'Antes de seguir, comprueba que entiendes la diferencia entre servicio, recurso, rol y flujo de negocio.',
    checklist: ['Puedes explicar el hilo del curso con el caso de la cafeteria', 'Distingues roles tecnicos basicos', 'Sabes por que este curso no va de memorizar servicios aislados'],
    commonMistakes: ['Pensar que la nube es solo otra palabra para internet', 'Quedarte en definiciones sin relacionarlas con una aplicacion real'],
    selfCheck: ['¿Puedes explicar por qué el caso de negocio importa para entender la tecnología?', '¿Qué relación ves entre roles, servicios y flujo de valor?']
  },
  'm2-cli-demo': {
    summary: 'Demostración de preparación de entorno y uso inicial de AWS CLI.',
    watchFor: ['Identidad y región activas', 'Diferencia entre consola y CLI', 'Importancia de validar el entorno antes de automatizar'],
    nextStep: 'Pasa al laboratorio de CloudShell para practicar comandos validados.',
    story: 'Piensa en esta demo como el momento en que dejas de tocar AWS a mano y empiezas a trabajar con un entorno repetible.',
    practice: ['Verifica versión de AWS CLI', 'Comprueba qué identidad está activa', 'Ejecuta un comando simple y explica la salida'],
    successCriteria: ['La CLI responde sin error', 'Sabes qué credencial y región estás usando', 'Puedes justificar por qué validar antes de automatizar'],
    commonMistakes: ['Empezar a ejecutar comandos sin revisar identidad activa', 'Confundir éxito de instalación con configuración correcta'],
    selfCheck: ['¿Qué revisarías primero si un comando falla?', '¿Por qué una automatización no debería arrancar sin validar entorno?']
  },
  'm2-wrapup-video': {
    summary: 'Resumen operativo del trabajo del desarrollador AWS al inicio del ciclo.',
    watchFor: ['Cuándo usar CLI', 'Cuándo usar SDK', 'Cómo encaja CloudShell en el aprendizaje inicial'],
    nextStep: 'Si todavía confundes SDK y CLI, repasa ese bloque antes del knowledge check.',
    checklist: ['Puedes justificar cuándo elegir consola, CLI o SDK', 'Sabes validar credenciales y entorno antes de automatizar', 'Puedes leer una salida JSON sencilla sin perderte'],
    commonMistakes: ['Usar la consola para tareas repetitivas', 'Confundir herramienta operativa con integración programática'],
    selfCheck: ['¿Qué harías con CLI que no conviene hacer a mano en consola?', '¿Qué parte de tu aplicación necesitaría SDK y por qué?']
  },
  'm3-wrapup-video': {
    summary: 'Repaso visual de S3 como servicio base de almacenamiento y distribución.',
    watchFor: ['Bucket frente a objeto', 'Acceso público vs privado', 'Versionado y ciclo de vida'],
    nextStep: 'Haz el lab pensando en seguridad por defecto, no solo en subir archivos.',
    checklist: ['Distingues bucket, objeto y clave', 'Sabes por qué público y privado no se configuran igual', 'Entiendes para qué sirve versionado'],
    commonMistakes: ['Abrir acceso público sin necesidad', 'Usar S3 como si fuera un disco local tradicional'],
    selfCheck: ['¿Cómo separarías contenido público y privado en S3?', '¿Qué riesgo evitas activando versionado?']
  },
  'm4-cross-account-demo': {
    summary: 'Demostración de acceso entre cuentas con identidades temporales y confianza controlada.',
    watchFor: ['Diferencia entre identidad y confianza', 'Papel del role assumption', 'Por qué el acceso temporal reduce riesgo'],
    nextStep: 'Relaciona este flujo con el principio de mínimo privilegio.',
    story: 'Aquí no se trata solo de entrar en otra cuenta, sino de entender cómo se concede confianza sin regalar permisos permanentes.',
    practice: ['Identifica quién asume el rol y en qué cuenta vive', 'Localiza la trust policy', 'Explica qué permiso permite actuar y qué permiso permite asumir'],
    successCriteria: ['Puedes separar trust de permissions', 'Entiendes por qué el acceso es temporal', 'Sabes dónde se reduce el riesgo respecto a un acceso permanente'],
    commonMistakes: ['Pensar que trust policy y policy de permisos son lo mismo', 'Creer que cross-account implica abrir acceso total'],
    selfCheck: ['¿Qué concede la confianza y qué concede la acción?', '¿Por qué este enfoque es más seguro que compartir credenciales?']
  },
  'm4-wrapup-video': {
    summary: 'Cierre conceptual del módulo de IAM y responsabilidad compartida.',
    watchFor: ['Dónde termina AWS y dónde empiezas tú', 'Cómo se construyen permisos minimizados', 'Errores frecuentes de autorización'],
    nextStep: 'Si autenticar y autorizar todavía te parecen lo mismo, repasa antes del quiz.',
    checklist: ['Puedes separar identidad, autenticación y autorización', 'Sabes explicar mínimo privilegio con un ejemplo', 'Entiendes cuándo usar usuario, grupo o rol'],
    commonMistakes: ['Dar permisos con comodines por comodidad', 'Pensar que una credencial válida ya implica permiso suficiente'],
    selfCheck: ['¿Qué diferencia hay entre demostrar quién eres y decidir qué puedes hacer?', '¿Qué error de permisos sería el más peligroso en producción?']
  },
  'm4-users-groups-demo': {
    summary: 'Demostración práctica de usuarios, grupos y políticas como bloques de gobierno de acceso.',
    watchFor: ['Reutilización de permisos por grupo', 'Riesgo de permisos heredados demasiado amplios', 'Necesidad de revisar accesos periódicamente'],
    nextStep: 'Piensa cómo modelarías accesos distintos para cajero, gerente y desarrollador.',
    story: 'La clave de esta demo es dejar de asignar permisos persona a persona y pasar a un modelo gobernable por perfiles de trabajo.',
    practice: ['Define tres perfiles distintos', 'Asocia un grupo IAM a cada perfil', 'Detecta un permiso excesivo y propone una corrección'],
    successCriteria: ['Puedes justificar por qué un grupo simplifica la gestión', 'Detectas al menos un permiso heredado peligroso', 'Relacionas estructura organizativa con permisos técnicos'],
    commonMistakes: ['Asignar permisos individuales por costumbre', 'No revisar si un grupo acumula privilegios que ya no corresponden'],
    selfCheck: ['¿Qué permisos tendría un cajero que no debería tener un desarrollador junior?', '¿Cómo detectarías herencias de permisos innecesarias?']
  },
  'm5-wrapup-video': {
    summary: 'Repaso de modelado orientado a patrones de acceso en DynamoDB.',
    watchFor: ['Clave primaria correcta', 'Uso prudente de índices', 'Diferencia entre Query y Scan'],
    nextStep: 'Antes del quiz, intenta explicar en voz alta por qué una mala partition key rompe el rendimiento.',
    checklist: ['Puedes empezar un diseño por patrones de acceso', 'Distingues Query de Scan', 'Sabes cuándo un índice ayuda y cuándo complica'],
    commonMistakes: ['Modelar DynamoDB como si fuera SQL', 'Elegir claves sin pensar en distribución y acceso'],
    selfCheck: ['¿Por qué en DynamoDB se modela por consultas?', '¿Qué problema genera una mala partition key?']
  },
  'm6-wrapup-video': {
    summary: 'Cierre del módulo de APIs con foco en contrato, protección y despliegue.',
    watchFor: ['Ruta, método e integración', 'Stages y control de acceso', 'Métricas mínimas de una API'],
    nextStep: 'Haz el laboratorio visualizando el flujo completo cliente -> gateway -> backend.',
    checklist: ['Puedes diseñar un recurso y asociarle métodos coherentes', 'Sabes interpretar códigos HTTP básicos', 'Entiendes el recorrido cliente, gateway y backend'],
    commonMistakes: ['Usar URLs como verbos de acción', 'Publicar una API sin observabilidad ni control de acceso'],
    selfCheck: ['¿Por qué una API es un contrato y no solo una URL?', '¿Qué revisarías si la API responde pero falla para el usuario final?']
  },
  'm7-xray-demo': {
    summary: 'Demostración de trazabilidad distribuida sobre Lambda para entender tiempos y dependencias.',
    watchFor: ['Segmentos y trazas', 'Dónde se consume tiempo', 'Por qué observar una función no es solo ver logs'],
    nextStep: 'Usa esta idea para interpretar mejor errores y latencias en el lab de Lambda.',
    story: 'La demo enseña que ver logs no siempre basta: necesitas seguir el recorrido de una petición para saber dónde se pierde tiempo o falla una dependencia.',
    practice: ['Localiza el tramo más lento de una traza', 'Diferencia tiempo de ejecución propio y tiempo de dependencia externa', 'Relaciona una latencia alta con una hipótesis técnica'],
    successCriteria: ['Sabes leer una traza simple', 'Puedes señalar el cuello de botella principal', 'Entiendes por qué la observabilidad no se reduce a errores en consola'],
    commonMistakes: ['Mirar solo el log de la función sin seguir dependencias', 'Confundir error funcional con latencia de infraestructura'],
    selfCheck: ['¿Qué dato te da una traza que no te da un log aislado?', '¿Cómo justificarías una optimización con observación real?']
  },
  'm7-wrapup-video': {
    summary: 'Repaso de arquitectura serverless, permisos y observabilidad.',
    watchFor: ['Cuándo Lambda encaja bien', 'Cómo afectan memoria y timeout', 'Por qué el role de ejecución importa'],
    nextStep: 'Si puedes explicar handler, event y context sin mirar notas, ya vas bien.',
    checklist: ['Puedes describir qué recibe una Lambda y qué devuelve', 'Sabes por qué permisos y observabilidad son parte del diseño', 'Distingues una invocación síncrona de una asíncrona'],
    commonMistakes: ['Programar Lambda sin mirar el formato del evento', 'Dar permisos excesivos al role de ejecución'],
    selfCheck: ['¿Qué parte del evento debes inspeccionar primero al depurar?', '¿Por qué logs y métricas no son opcionales en serverless?']
  },
  'm8-wrapup-video': {
    summary: 'Cierre del módulo de contenedores y servicios gestionados.',
    watchFor: ['Imagen vs contenedor', 'Construcción correcta de Dockerfile', 'Elección de plataforma gestionada'],
    nextStep: 'Compara mentalmente cuándo preferirías Lambda y cuándo un contenedor.',
    checklist: ['Distingues imagen de contenedor', 'Sabes qué gana el equipo al contenerizar', 'Puedes comparar contenedor gestionado con serverless'],
    commonMistakes: ['Incrustar secretos en la imagen', 'Usar contenedores donde un servicio más simple bastaba'],
    selfCheck: ['¿Qué problema de entorno te resuelve Docker?', '¿Qué criterio usarías para elegir entre Lambda y contenedor?']
  },
  'm9-wrapup-video': {
    summary: 'Repaso de cachés de aplicación y edge para mejorar rendimiento.',
    watchFor: ['TTL e invalidación', 'Cache hit y cache miss', 'Diferencia entre ElastiCache y CloudFront'],
    nextStep: 'Haz los labs pensando en coherencia de datos, no solo en velocidad.',
    checklist: ['Sabes para qué sirve TTL', 'Distingues cache de datos y cache de contenido', 'Entiendes el riesgo de servir información obsoleta'],
    commonMistakes: ['Cachear sin estrategia de invalidación', 'Medir velocidad y olvidar coherencia'],
    selfCheck: ['¿Qué cache usarías para un menú web y cuál para datos de aplicación?', '¿Qué trade-off introduces al cachear?']
  },
  'm10-messaging-demo': {
    summary: 'Demostración de eventos, colas y distribución desacoplada.',
    watchFor: ['Fan-out', 'Reintentos', 'Separación entre productor y consumidor'],
    nextStep: 'Relaciona esta demo con escenarios donde el usuario no debe esperar a todo el procesamiento.',
    story: 'Esta demo muestra cómo un sistema deja de bloquear al usuario cuando separa la petición principal de las tareas secundarias mediante mensajes.',
    practice: ['Identifica productor, cola o topic y consumidor', 'Señala qué trabajo sale del camino crítico', 'Explica qué ocurre si el consumidor falla'],
    successCriteria: ['Distingues desacoplamiento de simple retraso', 'Puedes explicar un retry y una DLQ con sentido', 'Sabes qué parte gana resiliencia'],
    commonMistakes: ['Pensar que asíncrono significa que ya no hay que observar nada', 'Olvidar que un consumidor puede fallar varias veces'],
    selfCheck: ['¿Qué tarea no debería bloquear nunca al usuario?', '¿Qué harías con un mensaje que falla repetidamente?']
  },
  'm10-wrapup-video': {
    summary: 'Cierre del módulo de mensajería y procesamiento asíncrono.',
    watchFor: ['Cuándo usar SQS', 'Cuándo usar SNS', 'Por qué Kinesis responde a otro tipo de flujo'],
    nextStep: 'Antes del quiz, intenta distinguir claramente cola, topic y stream.',
    checklist: ['Distingues cola, topic y stream', 'Sabes por qué una DLQ existe', 'Puedes explicar el valor del desacoplamiento'],
    commonMistakes: ['Tratar la cola como almacenamiento permanente', 'No pensar en duplicados, retries o fallos del consumidor'],
    selfCheck: ['¿Qué trabajo sacarías del camino crítico del usuario?', '¿Cuándo usarías SNS en lugar de una sola cola?']
  },
  'm11-demo-calculators': {
    summary: 'Demostración de orquestación simple para ver estados, transiciones y resultados.',
    watchFor: ['Estados Task y Choice', 'Visibilidad del flujo', 'Reintentos y control de error'],
    nextStep: 'En el lab, piensa en el workflow como narrativa de negocio ejecutable.',
    story: 'La clave de esta demo es entender que un workflow bien modelado cuenta la historia del proceso con pasos visibles, decisiones y salidas controladas.',
    practice: ['Nombra cada estado según la función de negocio que cumple', 'Detecta dónde hay decisión y dónde hay tarea', 'Explica qué error sería recuperable y cuál terminal'],
    successCriteria: ['Puedes leer el flujo sin perder el hilo', 'Sabes por qué el diagrama mejora la operación', 'Distingues pasos de negocio y manejo de errores'],
    commonMistakes: ['Pensar el workflow como dibujo decorativo', 'No modelar bifurcaciones ni fallos desde el principio'],
    selfCheck: ['¿Qué parte del proceso justifica un estado independiente?', '¿Dónde introducirías un retry y por qué?']
  },
  'm11-wrapup-video': {
    summary: 'Cierre del módulo de workflows serverless.',
    watchFor: ['Cuándo un flujo merece orquestación', 'Ventaja de visualizar estados', 'Separación entre pasos y errores'],
    nextStep: 'Repasa tipos de estado antes del knowledge check.',
    checklist: ['Sabes dividir un flujo en estados pequeños', 'Entiendes por qué un diagrama ayuda a operar', 'Distingues retry útil de error terminal'],
    commonMistakes: ['Meter todo el proceso en una sola función', 'Modelar el flujo sin pensar errores y bifurcaciones'],
    selfCheck: ['¿Qué paso de negocio separarías como estado independiente?', '¿Dónde tendría sentido un retry y dónde no?']
  },
  'm12-wrapup-video': {
    summary: 'Repaso de identidad de usuario final, tokens y seguridad de aplicacion.',
    watchFor: ['STS vs Cognito', 'Autenticación vs autorización', 'Protección de acceso a recursos'],
    nextStep: 'En el lab, interpreta cada token como una prueba temporal de identidad, no como una simple cadena.',
    checklist: ['Distingues autenticación de autorización', 'Sabes para qué sirve STS', 'Puedes ubicar Cognito dentro del flujo de usuario final'],
    commonMistakes: ['Guardar secretos en el cliente', 'Confundir token con permiso absoluto'],
    selfCheck: ['¿Qué ventaja tiene una credencial temporal frente a una permanente?', '¿Qué parte protege Cognito y cuál sigue resolviendo IAM?']
  },
  'm13-wrapup-video': {
    summary: 'Cierre de automatización, pipelines e infraestructura como código.',
    watchFor: ['Flujo source/build/test/deploy', 'Rol de CloudFormation y SAM', 'Importancia de rollback y repetibilidad'],
    nextStep: 'Antes del quiz, piensa por qué desplegar manualmente escala tan mal.',
    checklist: ['Puedes explicar el pipeline completo', 'Sabes por qué IaC forma parte del despliegue', 'Entiendes por qué rollback y trazabilidad importan'],
    commonMistakes: ['Automatizar build pero dejar el despliegue manual', 'No versionar infraestructura y aplicación juntas'],
    selfCheck: ['¿En qué punto del pipeline bloquearías un cambio roto?', '¿Qué gana el equipo cuando el despliegue deja de depender de memoria humana?']
  }
};
