export const moduleScripts = {
	m2: {
		moduleTitle: 'Modulo 2: Introduccion al desarrollo en AWS',
		overview: 'Este modulo te da la base operativa para trabajar con AWS sin depender de la consola grafica en cada paso.',
		duration: '2-3 horas',
		script: `
			<h3>Ruta de autoaprendizaje</h3>
			<p>La idea central del modulo es simple: si solo sabes hacer clics en la consola, todavia no dominas el desarrollo en AWS. Para desarrollar de verdad necesitas entender tres niveles de trabajo: consola, CLI y SDK.</p>
			<h3>1) Que problema resuelve este modulo</h3>
			<p>Cuando una aplicacion crece, repetir tareas manuales genera errores, lentitud y falta de consistencia. Por eso un desarrollador usa herramientas que permiten automatizar acciones y convertir operaciones en codigo.</p>
			<h3>2) Modelo mental minimo</h3>
			<ul>
				<li>La consola sirve para explorar, verificar y aprender.</li>
				<li>La CLI sirve para ejecutar comandos repetibles y scripts.</li>
				<li>El SDK sirve para integrar AWS dentro de una aplicacion real.</li>
			</ul>
			<h3>3) Secuencia recomendada de estudio</h3>
			<ol>
				<li>Configura tu acceso y verifica que tus credenciales funcionan.</li>
				<li>Ejecuta comandos basicos con AWS CLI y entiende su salida.</li>
				<li>Repite la misma accion con SDK para ver la diferencia entre administrar y programar.</li>
				<li>Compara velocidad, control y reutilizacion entre consola, CLI y SDK.</li>
			</ol>
			<h3>4) Lo que debes poder explicar al terminar</h3>
			<ul>
				<li>Por que la CLI no sustituye al SDK y viceversa.</li>
				<li>Como se autentica una herramienta local contra AWS.</li>
				<li>Que ventaja tiene automatizar frente a operar manualmente.</li>
			</ul>
			<h3>5) Caso guiado</h3>
			<p>Imagina que debes listar buckets S3 todos los dias para una validacion de entorno. Hacerlo en consola consume tiempo y no deja un flujo repetible. Con CLI puedes automatizarlo en segundos. Con SDK puedes integrarlo en una comprobacion de salud de tu aplicacion.</p>
			<h3>6) Errores tipicos</h3>
			<ul>
				<li>Copiar credenciales directamente en el codigo.</li>
				<li>Usar la consola para tareas repetitivas que deberian ir a script.</li>
				<li>No interpretar la respuesta JSON y limitarse a ejecutar comandos sin entender el resultado.</li>
			</ul>
			<h3>7) Cierre</h3>
			<p>Este modulo no trata solo de instalar herramientas. Trata de cambiar la forma de trabajar: pasar de operar AWS a programar contra AWS.</p>
		`
	},
	m3: {
		moduleTitle: 'Modulo 3: Soluciones de almacenamiento con Amazon S3',
		overview: 'Este modulo te ensenia a pensar el almacenamiento como una decision de arquitectura: donde guardar, como proteger y como servir datos.',
		duration: '3-4 horas',
		script: `
			<h3>Ruta de autoaprendizaje</h3>
			<p>S3 parece simple porque almacena archivos, pero en realidad introduce conceptos esenciales de arquitectura cloud: objetos, buckets, acceso, versionado, durabilidad y distribucion.</p>
			<h3>1) Problema real que resuelve</h3>
			<p>Una aplicacion necesita guardar imagenes, documentos, exportaciones o contenido estatico sin depender de un disco local ni de un servidor unico. S3 resuelve ese problema con almacenamiento global y gestionado.</p>
			<h3>2) Ideas base</h3>
			<ul>
				<li>Bucket: contenedor logico de objetos.</li>
				<li>Objeto: archivo con contenido y metadatos.</li>
				<li>Clave: identificador interno del objeto.</li>
				<li>Politica y permisos: controlan quien puede leer o escribir.</li>
			</ul>
			<h3>3) Secuencia recomendada de estudio</h3>
			<ol>
				<li>Comprende la diferencia entre almacenamiento local y almacenamiento de objetos.</li>
				<li>Crea un bucket y organiza objetos con nombres coherentes.</li>
				<li>Aprende a controlar acceso con IAM y politicas del bucket.</li>
				<li>Relaciona proteccion, versionado y buenas practicas de uso.</li>
			</ol>
			<h3>4) Caso guiado</h3>
			<p>La cafeteria necesita mostrar imagenes del menu y guardar tickets exportados. Las imagenes deben ser accesibles al frontend, pero los tickets solo al equipo interno. Ese contraste te obliga a pensar permisos, estructura y tipos de acceso.</p>
			<h3>5) Lo que debes poder explicar</h3>
			<ul>
				<li>Por que S3 no funciona como un disco local clasico.</li>
				<li>Como se diseña un bucket para separar contenido publico y privado.</li>
				<li>Que valor aporta versionado cuando un archivo se sobrescribe por error.</li>
			</ul>
			<h3>6) Errores tipicos</h3>
			<ul>
				<li>Hacer publico un bucket completo cuando solo unos objetos debian ser accesibles.</li>
				<li>Usar nombres de objetos desordenados y luego no poder automatizar busquedas ni limpieza.</li>
				<li>No pensar en permisos ni en trazabilidad porque S3 parece solo un almacen.</li>
			</ul>
			<h3>7) Cierre</h3>
			<p>Entender S3 bien te da una base transversal: contenido estatico, exportaciones, integraciones, logs y muchos flujos del curso pasan por este servicio.</p>
		`
	},
	m4: {
		moduleTitle: 'Modulo 4: Acceso seguro a recursos cloud',
		overview: 'Este modulo construye la base de seguridad que necesitas antes de tocar APIs, datos o automatizaciones.',
		duration: '3-4 horas',
		script: `
			<h3>Ruta de autoaprendizaje</h3>
			<p>La seguridad en AWS no empieza con herramientas avanzadas. Empieza entendiendo una idea muy concreta: no basta con saber quien eres, tambien hay que decidir que puedes hacer y sobre que recurso.</p>
			<h3>1) Tres conceptos que no debes mezclar</h3>
			<ul>
				<li>Identidad: quien actua.</li>
				<li>Autenticacion: como demuestra que es esa identidad.</li>
				<li>Autorizacion: que acciones se le permiten.</li>
			</ul>
			<h3>2) Regla maestra del modulo</h3>
			<p>Aplica minimo privilegio. Si un usuario o servicio solo necesita leer un bucket, no debe tener permiso para escribir, borrar o administrar otros recursos.</p>
			<h3>3) Secuencia recomendada de estudio</h3>
			<ol>
				<li>Comprende el modelo de responsabilidad compartida.</li>
				<li>Diferencia usuarios, grupos y roles IAM.</li>
				<li>Lee politicas JSON y traduce cada bloque a lenguaje normal.</li>
				<li>Verifica permisos probando acciones permitidas y denegadas.</li>
			</ol>
			<h3>4) Caso guiado</h3>
			<p>Una funcion Lambda necesita leer archivos en S3. La solucion correcta no es darle permisos globales, sino crear un rol con acceso especifico al bucket y a la accion requerida.</p>
			<h3>5) Que debes poder hacer al terminar</h3>
			<ul>
				<li>Explicar por que root no debe usarse para trabajo diario.</li>
				<li>Escribir una politica simple para lectura controlada.</li>
				<li>Decidir cuando usar un rol en lugar de un usuario.</li>
			</ul>
			<h3>6) Errores tipicos</h3>
			<ul>
				<li>Conceder permisos con comodines por prisa.</li>
				<li>Confundir una credencial valida con un permiso suficiente.</li>
				<li>No revisar el recurso exacto al que aplica la politica.</li>
			</ul>
			<h3>7) Cierre</h3>
			<p>Si este modulo queda bien entendido, el resto del curso gana coherencia: APIs, Lambda, datos y pipelines dependen de identidades y permisos bien definidos.</p>
		`
	},
	m5: {
		moduleTitle: 'Modulo 5: Soluciones NoSQL con DynamoDB',
		overview: 'Este modulo te ensenia a modelar datos para rendimiento y escala, no solo a guardar registros.',
		duration: '3-4 horas',
		script: `
			<h3>Ruta de autoaprendizaje</h3>
			<p>DynamoDB no se aprende pensando en tablas relacionales tradicionales. Se aprende preguntando primero como accedera la aplicacion a los datos y despues como modelarlos.</p>
			<h3>1) Problema real que resuelve</h3>
			<p>Cuando una aplicacion necesita baja latencia, alta disponibilidad y escalado fuerte, una base NoSQL gestionada evita gran parte de la complejidad operativa de una base clasica administrada por el equipo.</p>
			<h3>2) Ideas base</h3>
			<ul>
				<li>Clave de particion: decide como se distribuyen los datos.</li>
				<li>Clave de ordenacion: permite organizar varios items relacionados.</li>
				<li>Indice secundario: habilita patrones de consulta alternativos.</li>
				<li>Capacidad y throughput: relacion entre acceso y rendimiento.</li>
			</ul>
			<h3>3) Secuencia recomendada de estudio</h3>
			<ol>
				<li>Empieza por los patrones de acceso, no por las columnas imaginarias.</li>
				<li>Diseña la clave principal para el caso mas importante.</li>
				<li>Introduce indices solo cuando una consulta real lo justifica.</li>
				<li>Relaciona streams, backups y observabilidad con operacion real.</li>
			</ol>
			<h3>4) Caso guiado</h3>
			<p>La aplicacion del curso necesita guardar pedidos, recuperar los de un cliente y mostrar historico reciente. Eso te obliga a pensar clave de particion, orden y patrones de lectura antes de crear nada.</p>
			<h3>5) Lo que debes poder explicar</h3>
			<ul>
				<li>Por que en DynamoDB el diseno empieza por las consultas.</li>
				<li>Como una mala particion puede degradar el sistema.</li>
				<li>Cuando un indice secundario ayuda y cuando solo complica.</li>
			</ul>
			<h3>6) Errores tipicos</h3>
			<ul>
				<li>Intentar copiar un modelo SQL tabla por tabla.</li>
				<li>Elegir claves sin pensar en distribucion ni consultas reales.</li>
				<li>Usar scans como solucion por defecto.</li>
			</ul>
			<h3>7) Cierre</h3>
			<p>Este modulo te ensenia a razonar el dato como parte del diseno de la aplicacion, no como un almacen neutro al que ya llegara todo solo.</p>
		`
	},
	m6: {
		moduleTitle: 'Modulo 6: Desarrollo de APIs REST',
		overview: 'Aqui aprendes a convertir una necesidad de negocio en un contrato tecnico claro usando API Gateway y Lambda.',
		duration: '4-5 horas',
		script: `
			<h3>Ruta de autoaprendizaje</h3>
			<p>Una API no es solo una URL. Es un contrato: que peticion acepta, que devuelve, como informa errores y como protege el acceso. Este modulo te lleva desde ese concepto hasta una implementacion funcional.</p>
			<h3>1) Pregunta de arranque</h3>
			<p>Si una web necesita crear pedidos, listar productos y actualizar estados, necesita una forma estable de hablar con el backend. Esa forma es la API.</p>
			<h3>2) Ideas clave</h3>
			<ul>
				<li>GET lee datos.</li>
				<li>POST crea recursos.</li>
				<li>PUT actualiza recursos de forma idempotente.</li>
				<li>DELETE elimina recursos.</li>
			</ul>
			<h3>3) Secuencia recomendada de estudio</h3>
			<ol>
				<li>Diseña los endpoints antes de escribir codigo.</li>
				<li>Define formato de entrada, salida y errores.</li>
				<li>Conecta API Gateway con Lambda.</li>
				<li>Observa logs, pruebas y control de acceso.</li>
			</ol>
			<h3>4) Caso guiado</h3>
			<p>Para una aplicacion de tareas, diseña primero el contrato: listar tareas, crear una tarea, editar estado y borrar. Solo despues implementa Lambda y despliega un stage de desarrollo.</p>
			<h3>5) Lo que debes dominar</h3>
			<ul>
				<li>Diferencia entre recurso y metodo HTTP.</li>
				<li>Significado de status codes como 200, 201, 400, 403 y 404.</li>
				<li>Por que un error bien expresado ayuda al cliente y al mantenimiento.</li>
			</ul>
			<h3>6) Errores tipicos</h3>
			<ul>
				<li>Usar verbos en la URL en lugar de modelar recursos.</li>
				<li>No validar entrada y devolver errores ambiguos.</li>
				<li>Publicar una API sin logs ni control de acceso.</li>
			</ul>
			<h3>7) Cierre</h3>
			<p>Cuando una API esta bien diseniada, deja de ser un conjunto de endpoints y pasa a ser una interfaz comprensible para equipos, clientes y futuras automatizaciones.</p>
		`
	},
	m7: {
		moduleTitle: 'Modulo 7: Soluciones serverless orientadas a eventos',
		overview: 'Este modulo cambia el foco: ya no todo ocurre por peticion directa; muchas acciones se disparan por eventos.',
		duration: '3-4 horas',
		script: `
			<h3>Ruta de autoaprendizaje</h3>
			<p>Un sistema moderno no espera siempre una peticion directa del usuario. A veces reacciona a hechos: se sube un archivo, entra un mensaje o cambia un registro. Ese hecho es un evento.</p>
			<h3>1) Cambio de mentalidad</h3>
			<p>En arquitectura orientada a eventos, el emisor no necesita conocer a todos los consumidores. Publica un hecho y otros componentes reaccionan.</p>
			<h3>2) Que aporta Lambda</h3>
			<ul>
				<li>Ejecucion bajo demanda.</li>
				<li>Escalado automatico.</li>
				<li>Pago por uso.</li>
				<li>Integracion natural con triggers AWS.</li>
			</ul>
			<h3>3) Secuencia recomendada de estudio</h3>
			<ol>
				<li>Aprende la estructura minima de una funcion Lambda.</li>
				<li>Observa la forma del evento que recibe segun el origen.</li>
				<li>Practica con un trigger real, por ejemplo una subida a S3.</li>
				<li>Revisa logs, errores y permisos del rol de ejecucion.</li>
			</ol>
			<h3>4) Caso guiado</h3>
			<p>Un alumno sube un archivo a un bucket. Ese evento dispara una Lambda que valida el nombre, cuenta lineas y registra metadata en una tabla. El usuario no lanza la funcion manualmente; el sistema reacciona solo.</p>
			<h3>5) Lo que debes poder explicar</h3>
			<ul>
				<li>Diferencia entre invocacion sincrona y asincrona.</li>
				<li>Que son cold start, logs y retries.</li>
				<li>Por que un rol IAM correcto es parte del diseno serverless.</li>
			</ul>
			<h3>6) Errores tipicos</h3>
			<ul>
				<li>Ignorar el formato del evento y programar a ciegas.</li>
				<li>No manejar excepciones y perder trazabilidad.</li>
				<li>Dar a Lambda permisos globales por comodidad.</li>
			</ul>
			<h3>7) Cierre</h3>
			<p>Este modulo te ensenia a pensar en reacciones automáticas, no solo en peticiones. Ese cambio es clave para arquitecturas escalables y desacopladas.</p>
		`
	},
	m8: {
		moduleTitle: 'Modulo 8: Contenedores y servicios de contenedores',
		overview: 'Aqui aprendes por que contenerizar no es solo empaquetar codigo, sino ganar consistencia entre desarrollo, pruebas y despliegue.',
		duration: '3-4 horas',
		script: `
			<h3>Ruta de autoaprendizaje</h3>
			<p>Los contenedores permiten ejecutar una aplicacion con sus dependencias de forma consistente. El valor real no es el formato del contenedor, sino la repetibilidad del entorno.</p>
			<h3>1) Problema real que resuelve</h3>
			<p>Si algo funciona en tu maquina pero no en produccion, hay una diferencia de entorno. Docker y los servicios gestionados de contenedores reducen ese problema.</p>
			<h3>2) Ideas base</h3>
			<ul>
				<li>Imagen: plantilla inmutable con aplicacion y dependencias.</li>
				<li>Contenedor: ejecucion concreta de una imagen.</li>
				<li>Registro: lugar donde se almacenan imagenes.</li>
				<li>Servicio gestionado: capa AWS que simplifica ejecucion y escalado.</li>
			</ul>
			<h3>3) Secuencia recomendada de estudio</h3>
			<ol>
				<li>Comprende por que una imagen contiene app y runtime.</li>
				<li>Construye y ejecuta un contenedor localmente.</li>
				<li>Relaciona esa imagen con ECS, EKS o Elastic Beanstalk.</li>
				<li>Compara cuándo usar contenedores y cuando serverless puro.</li>
			</ol>
			<h3>4) Caso guiado</h3>
			<p>La cafeteria tiene una aplicacion web con dependencias concretas. Empaquetarla en una imagen permite moverla a otro entorno sin reinstalar ni reconfigurar manualmente cada parte.</p>
			<h3>5) Lo que debes poder explicar</h3>
			<ul>
				<li>Diferencia entre imagen y contenedor.</li>
				<li>Por que contenerizar mejora consistencia, no solo despliegue.</li>
				<li>Que servicio AWS elegir segun control, simplicidad y escala.</li>
			</ul>
			<h3>6) Errores tipicos</h3>
			<ul>
				<li>Meter secretos dentro de la imagen.</li>
				<li>Construir imagenes enormes sin cuidar capas ni dependencias.</li>
				<li>Usar contenedores por moda cuando el caso pedia Lambda u otro servicio mas simple.</li>
			</ul>
			<h3>7) Cierre</h3>
			<p>Este modulo te da una segunda via de despliegue cloud: cuando serverless no encaja, los contenedores permiten mantener control sin volver al caos manual.</p>
		`
	},
	m9: {
		moduleTitle: 'Modulo 9: Cache para escalabilidad',
		overview: 'Este modulo te ensenia a reducir latencia y carga entendiendo que no todo debe calcularse o leerse desde origen en cada peticion.',
		duration: '3-4 horas',
		script: `
			<h3>Ruta de autoaprendizaje</h3>
			<p>El cache no existe para ocultar problemas, sino para evitar trabajo repetido cuando los mismos datos o respuestas se consultan una y otra vez.</p>
			<h3>1) Problema real que resuelve</h3>
			<p>Si cada peticion llega hasta la base de datos o al origen completo, la latencia sube y el coste tambien. El cache acerca la respuesta al consumidor o evita recalcular lo mismo.</p>
			<h3>2) Ideas base</h3>
			<ul>
				<li>Cache de aplicacion: guarda datos temporales de uso frecuente.</li>
				<li>Cache de distribucion: acerca contenido al usuario final.</li>
				<li>TTL: tiempo de validez antes de renovar.</li>
				<li>Invalidacion: mecanismo para dejar de servir datos obsoletos.</li>
			</ul>
			<h3>3) Secuencia recomendada de estudio</h3>
			<ol>
				<li>Comprende la diferencia entre cache de datos y cache de contenido.</li>
				<li>Relaciona ElastiCache con lecturas repetidas de aplicacion.</li>
				<li>Relaciona CloudFront con entrega rapida de contenido estatico.</li>
				<li>Estudia TTL, invalidacion y riesgo de datos desactualizados.</li>
			</ol>
			<h3>4) Caso guiado</h3>
			<p>El menu de la cafeteria se consulta miles de veces, pero cambia poco. No tiene sentido recalcular o leer siempre desde el mismo origen si puedes servir una copia valida y cercana.</p>
			<h3>5) Lo que debes poder explicar</h3>
			<ul>
				<li>Cuando usar ElastiCache y cuando CloudFront.</li>
				<li>Que trade-off introduces al cachear datos.</li>
				<li>Por que el cache mejora experiencia y tambien protege sistemas aguas abajo.</li>
			</ul>
			<h3>6) Errores tipicos</h3>
			<ul>
				<li>Servir datos obsoletos sin estrategia de invalidez.</li>
				<li>Cachear todo sin medir realmente que se repite.</li>
				<li>Olvidar que el cache tambien necesita observabilidad.</li>
			</ul>
			<h3>7) Cierre</h3>
			<p>El cache bien usado no es un truco de rendimiento: es una decision de arquitectura que cambia coste, escalabilidad y tiempo de respuesta.</p>
		`
	},
	m10: {
		moduleTitle: 'Modulo 10: Desarrollo con servicios de mensajeria',
		overview: 'Aqui aprendes a desacoplar sistemas y a mover trabajo fuera del camino critico usando colas, topicos y streams.',
		duration: '3-4 horas',
		script: `
			<h3>Ruta de autoaprendizaje</h3>
			<p>Cuando una aplicacion intenta hacerlo todo en la misma peticion, la experiencia del usuario empeora y la arquitectura se vuelve fragil. La mensajeria permite separar productores y consumidores.</p>
			<h3>1) Idea central</h3>
			<ul>
				<li>SQS sirve para colas y procesamiento desacoplado.</li>
				<li>SNS sirve para difusion a multiples suscriptores.</li>
				<li>Kinesis sirve para flujos de datos continuos.</li>
			</ul>
			<h3>2) Problema real que resuelve</h3>
			<p>Si una compra online debe confirmar el pago, enviar correo, actualizar stock y notificar al sistema de envios, no conviene hacerlo todo delante del usuario. Lo correcto es confirmar lo minimo y enviar el resto a procesamiento asincrono.</p>
			<h3>3) Secuencia recomendada de estudio</h3>
			<ol>
				<li>Compara un flujo sincrono con uno asincrono.</li>
				<li>Modela un productor, una cola y un consumidor.</li>
				<li>Introduce reintentos, visibility timeout y DLQ.</li>
				<li>Amplia a fan-out con SNS y luego a streaming con Kinesis.</li>
			</ol>
			<h3>4) Caso guiado</h3>
			<p>Un pedido confirmado debe enviar correo, actualizar inventario y registrar analitica. No conviene bloquear al usuario hasta terminarlo todo. Se publica un mensaje y diferentes consumidores procesan cada tarea.</p>
			<h3>5) Como distinguir SQS, SNS y Kinesis</h3>
			<ul>
				<li>Usa SQS cuando necesitas cola y procesamiento uno a uno o por lotes.</li>
				<li>Usa SNS cuando el mismo evento debe llegar a varios destinos.</li>
				<li>Usa Kinesis cuando el volumen y la continuidad del flujo exigen lectura secuencial y alto throughput.</li>
			</ul>
			<h3>6) Lo que debes dominar</h3>
			<ul>
				<li>Por que una cola reduce acoplamiento.</li>
				<li>Que problema resuelve una dead-letter queue.</li>
				<li>Cuando necesitas pub-sub en lugar de una sola cola.</li>
			</ul>
			<h3>7) Practica recomendada</h3>
			<ol>
				<li>Crea una cola que reciba pedidos.</li>
				<li>Haz que una Lambda consuma y procese mensajes.</li>
				<li>Fuerza un error para observar reintentos y mensajes fallidos.</li>
				<li>Agrega un topico SNS para difundir el mismo evento a varios consumidores.</li>
			</ol>
			<h3>8) Errores tipicos</h3>
			<ul>
				<li>Tratar una cola como si fuera una base de datos.</li>
				<li>No prever mensajes duplicados o reintentos.</li>
				<li>Usar SNS y SQS indistintamente sin entender su patron.</li>
			</ul>
			<h3>9) Autoevaluacion</h3>
			<ul>
				<li>¿Puedes explicar por que un usuario no debe esperar a que terminen todas las tareas secundarias?</li>
				<li>¿Sabes cuando un error debe reenviarse y cuando debe ir a una DLQ?</li>
				<li>¿Puedes dibujar el flujo productor, cola, consumidor y observabilidad?</li>
			</ul>
			<h3>10) Cierre</h3>
			<p>La mensajeria bien aplicada no solo mejora rendimiento. Tambien mejora resiliencia, orden de trabajo y capacidad de crecimiento del sistema.</p>
		`
	},
	m11: {
		moduleTitle: 'Modulo 11: Orquestacion de funciones con flujos de trabajo',
		overview: 'Este modulo te ensenia a coordinar pasos de negocio sin esconder la logica en una sola funcion enorme.',
		duration: '3-4 horas',
		script: `
			<h3>Ruta de autoaprendizaje</h3>
			<p>Cuando un proceso tiene varios pasos, decisiones y reintentos, meterlo todo en una sola Lambda vuelve el sistema opaco. Step Functions permite expresar ese flujo de forma visible y controlable.</p>
			<h3>1) Problema real que resuelve</h3>
			<p>Un proceso de negocio puede necesitar validar datos, cobrar, reservar stock, generar documento y notificar. Si algo falla, debes saber en que paso y que hacer despues.</p>
			<h3>2) Ideas base</h3>
			<ul>
				<li>Estado: paso concreto del flujo.</li>
				<li>Transicion: salto de un estado a otro.</li>
				<li>Decision: camino distinto segun una condicion.</li>
				<li>Retry y catch: control de errores y recuperacion.</li>
			</ul>
			<h3>3) Secuencia recomendada de estudio</h3>
			<ol>
				<li>Describe primero el proceso en lenguaje de negocio.</li>
				<li>Divide el flujo en pasos pequenos y observables.</li>
				<li>Modela decisiones, errores y reintentos.</li>
				<li>Relaciona el diagrama con funciones o servicios concretos.</li>
			</ol>
			<h3>4) Caso guiado</h3>
			<p>Un flujo de pedido puede validar stock, procesar pago, generar ticket y notificar. Si falla el pago, no debes seguir. Si falla una notificacion, quizas si puedes reintentar sin tumbar el resto del proceso.</p>
			<h3>5) Lo que debes poder explicar</h3>
			<ul>
				<li>Por que orquestar no es lo mismo que encadenar llamadas manualmente.</li>
				<li>Como un diagrama de estados mejora trazabilidad y mantenimiento.</li>
				<li>Donde tiene sentido un reintento y donde no.</li>
			</ul>
			<h3>6) Errores tipicos</h3>
			<ul>
				<li>Crear una unica funcion gigante con toda la logica del negocio.</li>
				<li>No distinguir errores recuperables de errores terminales.</li>
				<li>Usar Step Functions sin haber pensado antes el flujo real.</li>
			</ul>
			<h3>7) Cierre</h3>
			<p>Este modulo convierte un proceso complejo en una secuencia visible, gobernable y testeable. Eso reduce caos y mejora comprension del sistema.</p>
		`
	},
	m12: {
		moduleTitle: 'Modulo 12: Desarrollo de aplicaciones seguras en AWS',
		overview: 'Este modulo aterriza seguridad en aplicaciones reales: autenticacion, credenciales temporales, identidad de usuario y proteccion de red.',
		duration: '3-4 horas',
		script: `
			<h3>Ruta de autoaprendizaje</h3>
			<p>La seguridad de una aplicacion no es una capa final. Debe estar presente en el acceso a la red, en las credenciales, en la identidad del usuario y en la proteccion de los datos.</p>
			<h3>1) Mapa minimo del modulo</h3>
			<ul>
				<li>STS: credenciales temporales y seguras.</li>
				<li>Cognito: gestion de usuarios y tokens.</li>
				<li>Proteccion de red: reducir superficie de exposicion.</li>
			</ul>
			<h3>2) Problema real que resuelve</h3>
			<p>Una aplicacion moderna necesita autenticar usuarios, otorgar acceso limitado y evitar que secretos o permisos queden expuestos. Si esto se resuelve mal, el sistema puede funcionar y seguir siendo inseguro.</p>
			<h3>3) Secuencia recomendada de estudio</h3>
			<ol>
				<li>Entiende por que las credenciales permanentes son peligrosas en clientes finales.</li>
				<li>Aprende como STS entrega acceso temporal.</li>
				<li>Estudia Cognito como pieza de autenticacion de usuario final.</li>
				<li>Conecta identidad de usuario con permisos y proteccion de red.</li>
			</ol>
			<h3>4) Caso guiado</h3>
			<p>Una aplicacion web necesita que un usuario inicie sesion, obtenga un token valido y acceda a un recurso protegido. La aplicacion no debe guardar claves permanentes ni exponer infraestructura innecesaria.</p>
			<h3>5) Bloques que debes conectar mentalmente</h3>
			<ul>
				<li>La autenticacion responde a quien eres.</li>
				<li>La autorizacion responde a que puedes hacer.</li>
				<li>La red responde a desde donde puede alcanzarse un recurso.</li>
				<li>El cifrado responde a como se protege el dato si alguien intercepta o accede al soporte.</li>
			</ul>
			<h3>6) Lo que debes poder explicar</h3>
			<ul>
				<li>Diferencia entre autenticar un usuario y autorizar una accion.</li>
				<li>Por que STS reduce riesgo frente a credenciales largas.</li>
				<li>Como Cognito se integra con una aplicacion moderna.</li>
			</ul>
			<h3>7) Practica recomendada</h3>
			<ol>
				<li>Define un flujo de login con Cognito y describe que token recibe el cliente.</li>
				<li>Relaciona ese token con una llamada a un recurso protegido.</li>
				<li>Haz un esquema de STS para acceso temporal entre componentes.</li>
				<li>Identifica que parte protegerias con security groups y cual con politicas IAM.</li>
			</ol>
			<h3>8) Errores tipicos</h3>
			<ul>
				<li>Guardar secretos en codigo o en el cliente.</li>
				<li>Exponer mas red de la necesaria.</li>
				<li>Pensar que cifrar datos sustituye a una buena gestion de identidades.</li>
			</ul>
			<h3>9) Autoevaluacion</h3>
			<ul>
				<li>¿Puedes defender por que una app cliente no debe usar credenciales permanentes?</li>
				<li>¿Sabes distinguir rol temporal, usuario IAM y usuario final autenticado?</li>
				<li>¿Puedes explicar seguridad como sistema y no como lista de herramientas?</li>
			</ul>
			<h3>10) Cierre</h3>
			<p>Si este modulo queda claro, podras razonar la seguridad de una app como un sistema completo, no como una lista de casillas tecnicas.</p>
		`
	},
	m13: {
		moduleTitle: 'Modulo 13: Automatizacion de despliegues con CI/CD',
		overview: 'El objetivo aqui es que dejes de desplegar a mano y entiendas el pipeline como un sistema de calidad y entrega.',
		duration: '3-4 horas',
		script: `
			<h3>Ruta de autoaprendizaje</h3>
			<p>Cuando el despliegue depende de pasos manuales, el error humano entra en el circuito. CI/CD reduce variabilidad, acelera validacion y convierte el despliegue en un flujo verificable.</p>
			<h3>1) Idea central</h3>
			<ul>
				<li>Integracion continua: validar cambios frecuentemente.</li>
				<li>Entrega continua: dejar listo el software para desplegar con seguridad.</li>
				<li>Despliegue automatizado: aplicar cambios de forma repetible.</li>
			</ul>
			<h3>2) Problema real que resuelve</h3>
			<p>Si el despliegue vive en la cabeza de una persona, el proyecto depende de memoria, costumbre y disponibilidad de esa persona. Un pipeline convierte ese conocimiento en proceso reproducible.</p>
			<h3>3) Secuencia recomendada de estudio</h3>
			<ol>
				<li>Modela el pipeline desde el repositorio hasta produccion.</li>
				<li>Introduce una fase de build y una fase de test.</li>
				<li>Automatiza el despliegue con infraestructura como codigo.</li>
				<li>Analiza en que punto detener el pipeline si algo falla.</li>
			</ol>
			<h3>4) Caso guiado</h3>
			<p>Un cambio en la rama principal activa build, pruebas y despliegue. Si las pruebas fallan, el pipeline se detiene. Si pasan, se actualiza la aplicacion y queda trazabilidad del cambio.</p>
			<h3>5) Piezas del flujo que debes entender</h3>
			<ul>
				<li>Repositorio: origen verificable del cambio.</li>
				<li>Build: compila o empaqueta.</li>
				<li>Test: evita desplegar roturas conocidas.</li>
				<li>Deploy: publica artefactos o infraestructura.</li>
				<li>Observacion del pipeline: te dice donde y por que fallo.</li>
			</ul>
			<h3>6) Lo que debes dominar</h3>
			<ul>
				<li>Por que un pipeline es parte del producto y no solo de operaciones.</li>
				<li>Que valor tiene CloudFormation o SAM en un despliegue repetible.</li>
				<li>Como separar ambientes y aprobaciones sin perder velocidad.</li>
			</ul>
			<h3>7) Practica recomendada</h3>
			<ol>
				<li>Dibuja el pipeline desde commit hasta despliegue.</li>
				<li>Decide que prueba minima debe bloquear el paso a produccion.</li>
				<li>Describe que parte iria en CloudFormation o SAM.</li>
				<li>Explica como separarias dev, staging y prod.</li>
			</ol>
			<h3>8) Errores tipicos</h3>
			<ul>
				<li>Construir un pipeline que no prueba nada realmente.</li>
				<li>Desplegar manualmente despues de validar automaticamente.</li>
				<li>No versionar la infraestructura junto con la aplicacion.</li>
			</ul>
			<h3>9) Autoevaluacion</h3>
			<ul>
				<li>¿Puedes decir en que punto exacto detendrias un despliegue inseguro o roto?</li>
				<li>¿Sabes por que IaC forma parte de CI/CD y no va aparte?</li>
				<li>¿Puedes justificar una aprobacion manual sin romper la automatizacion?</li>
			</ul>
			<h3>10) Cierre</h3>
			<p>Este modulo te ensenia que automatizar despliegues no es solo rapidez: es control, calidad y capacidad de evolucionar sin depender de memoria humana.</p>
		`
	}
};

export function getModuleScript(moduleId) {
	return moduleScripts[moduleId] || null;
}

export function getAvailableModuleScripts() {
	return Object.keys(moduleScripts);
}
