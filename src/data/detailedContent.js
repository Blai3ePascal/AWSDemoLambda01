export const detailedContent = {
  'm1-part-1-objectives': `
<h2>Objetivos del Curso y Visión General</h2>

<p>Este módulo define hacia dónde vamos y por qué. No es una lección técnica, sino una hoja de ruta cognitiva.</p>

<h3>1. Objetivos de aprendizaje principales</h3>

<p>Al finalizar AWS Academy Cloud Developing serás capaz de:</p>
<ul>
<li>**Comprender arquitectura en nube** desde conceptos básicos hasta patrones empresariales reales.</li>
<li>**Desarrollar aplicaciones serverless** que escalen bajo demanda sin administrar infraestructura.</li>
<li>**Diseño y operación de datos** con bases de datos gestionadas (SQL + NoSQL).</li>
<li>**Seguridad nativa AWS**: identidad, acceso, secrets, encryption.</li>
<li>**Integración de servicios**: cómo hablan entre sí y cómo creas flujos de negocio.</li>
<li>**DevOps y CI/CD**: automatizar calidad, testing y despliegues.</li>
</ul>

<h3>2. Estructura de aprendizaje progresivo</h3>

<p>No memorizas servicios. Aprendes patrones:</p>

<div class="info-box key">
  <h4>Patrón de aprendizaje</h4>
  <p><strong>Semana 1-2:</strong> Fundamentos (red, servidor, nube). <strong>Semana 3-6:</strong> Servicios centrales (storage, compute, database). <strong>Semana 7-10:</strong> Arquitectura distribuida (APIs, eventos, colas). <strong>Semana 11-13:</strong> Operaciones (observabilidad, despliegues, seguridad).</p>
</div>

<h3>3. Caso de negocio: Café Digital</h3>

<p>A lo largo del curso, una cafetería ficticia, "The Acme Cafe", digitalizará su negocio. Cada módulo añade una pieza: menú online, pedidos, pagos y atención al cliente. Esto mantiene la coherencia y el realismo.</p>

<div class="info-box remember">
  <h4>Relación continua</h4>
  <p>La cafetería no es una metáfora vacía: es el hilo narrativo que conecta teoría y práctica. Verás cómo decisiones técnicas impactan UX, costes y operaciones reales.</p>
</div>

<h3>4. Roles en el equipo</h3>

<p>Para que funcione la nube, se necesitan personas diferentes:</p>

<ul>
<li>**Arquitecto**: diseña la infraestructura global, detecta cuellos de botella, capacidad y recuperación ante fallos.</li>
<li>**Desarrollador**: escribe la lógica de negocio, APIs, handlers e integraciones.</li>
<li>**DevOps/SRE**: automatiza despliegues, monitoriza, corrige, optimiza costes.</li>
<li>**Arquitecto de Seguridad**: define identidades, accesos, encryption, compliance.</li>
</ul>

<p>En este curso eres primariamente desarrollador, pero entiendes por qué existen los otros roles y cómo colaborar.</p>

<h3>5. Herramientas que necesitas</h3>

<ul>
<li>AWS Console (web): visualizar, crear, probar.</li>
<li>CLI: automatizar desde scripts y CI/CD.</li>
<li>IDE local: VS Code, PyCharm, etc.</li>
<li>Git: versionado y colaboración.</li>
<li>AWS SDKs: Python, Node, Java para integración programática.</li>
</ul>

<h3>6. Checkpoint inicial</h3>

<p>Antes de continuar, pregúntate:</p>

<ol>
<li>¿Por qué paso del modelo tradicional (comprar servidores) a nube (alquilar capacidad)?</li>
<li>¿Cuál es la diferencia entre scaling vertical (más potente) y horizontal (más instancias)?</li>
<li>¿Por qué un desarrollador en 2026 necesita entender infraestructura?</li>
</ol>

<p>Las respuestas a estas preguntas guían toda la filosofía del curso.</p>
  `,

  'm2-sdlc': `
<h2>Ciclo de Vida del Desarrollo de Software (SDLC)</h2>

<p>SDLC es el proceso metodológico que define cómo convertir una idea en código, testearlo, y desplegarlo a producción. En la nube, este ciclo es más corto, más automatizado y más observable.</p>

<h3>1. Fases tradicionales del SDLC</h3>

<ul>
<li>**Plan**: ¿Qué resolvemos? ¿Para quién? ¿Métricas de éxito?</li>
<li>**Design**: Arquitectura, diagramas, decisiones técnicas.</li>
<li>**Develop**: Escribir código, tests unitarios y revisiones.</li>
<li>**Test**: QA, testing funcional, carga, seguridad.</li>
<li>**Deploy**: Publicar a producción de forma segura.</li>
<li>**Operate**: Monitorear, alertas, corregir bugs, optimizar.</li>
</ul>

<p>En un modelo tradicional, cada fase era larga (semanas). En DevOps y cloud, son ciclos de horas o días.</p>

<h3>2. SDLC en AWS: automatización continua</h3>

<p>Con AWS, el ciclo se comprime así:</p>

<div class="info-box key">
  <h4>Ciclo Ágil en Nube</h4>
  <p><strong>Lunes:</strong> Idea en planificación. <strong>Martes:</strong> Prototipo vivo en Lambda. <strong>Miércoles:</strong> Testing automático en staging. <strong>Jueves:</strong> Deploy a prod con rollback listo. <strong>Viernes:</strong> Métricas en CloudWatch, decisión data-driven para la próxima iteración.</p>
</div>

<p>Esto es posible porque:</p>

<ul>
<li>Infraestructura es código (IaC): Reproducible, versionada, auditada.</li>
<li>CI/CD automático: Cada commit dispara tests y despliegue.</li>
<li>Observabilidad nativa: Logs, métricas, trazas en tiempo real.</li>
<li>Rollbacks rápidos: Si algo falla, versión anterior lista en segundos.</li>
</ul>

<h3>3. Roles en el SDLC moderno</h3>

<ul>
<li>**Product Manager**: Define qué hacemos (requisitos, prioritización).</li>
<li>**Desarrollador**: Cómo hacerlo (código, testing, review).</li>
<li>**DevOps Engineer**: Automatización del camino a producción.</li>
<li>**Platform Engineer**: Mantiene la infraestructura, templates, estándares.</li>
<li>**SRE (Site Reliability Engineer)**: Monitorea, alerta, capacidad, disaster recovery.</li>
</ul>

<h3>4. Herramientas del SDLC en AWS</h3>

<div class="kv" style="margin: 12px 0;">
  <strong style="text-decoration: underline;">Herramienta</strong>
  <strong style="text-decoration: underline;">Función</strong>
  <span>CodeCommit / GitHub</span>
  <span>Control de versiones</span>
  <span>CodeBuild</span>
  <span>Compila, testa, genera artefacto</span>
  <span>CodeDeploy</span>
  <span>Envía artefacto a infraestructura destino</span>
  <span>CodePipeline</span>
  <span>Orquesta: commit → build → deploy</span>
  <span>CloudFormation / SAM</span>
  <span>Infraestructura como código</span>
  <span>CloudWatch</span>
  <span>Logs, métricas, alarmas</span>
  <span>X-Ray</span>
  <span>Tracing distribuido de requests</span>
</div>

<h3>5. Métricas de éxito del SDLC</h3>

<ul>
<li>**Lead time**: Del commit a producción (días → horas).</li>
<li>**Deployment frequency**: Cuántas veces por semana hacemos deploy (1 por trimestre → múltiples por día es lo ideal).</li>
<li>**Mean time to recovery (MTTR)**: Si falla producción, cuánto tardamos en recuperar. AWS: segundos, no horas.</li>
<li>**Change failure rate**: % de cambios que llegan a prod y causan incident. Objetivo: <15%.</li>
</ul>

<div class="info-box error">
  <h4>Error típico</h4>
  <p>Crear todo en "master", hacer un deploy masivo cada mes. Resultado: fallas grandes, culpas, miedo a cambiar. Solución: deploys pequeños y frecuentes, cada feature gated con flags, así el riesgo es bajo.</p>
</div>

<h3>6. Ejemplo cafeteria: Menu online</h3>

<p>La Acme Cafe quiere un menú online. Aplicando SDLC en AWS:</p>

<ol>
<li><strong>Lunes (Plan):</strong> Requisito: "Mostrar menú en web, actualizable sin redeploy". Métrica: menos de 100 ms por consulta.</li>
<li><strong>Martes (Design):</strong> Arquitectura: DynamoDB para menu items + ElastiCache para hit rate. API Gateway + Lambda GET.</li>
<li><strong>Miércoles (Dev):</strong> Código en Python, handler Lambda y tests unitarios con moto (mock AWS). Commit a rama feature/menu.</li>
<li><strong>Jueves (Test):</strong> Pipeline automático: CodeBuild corre tests + linting. CodeDeploy a staging (ambiente que espeja prod). QA testea desde navegador.</li>
<li><strong>Viernes (Deploy + Operate):</strong> Merge a main, CodePipeline auto-despliega a prod. CloudWatch muestra latencia real: 45ms promedio. Excelente.</li>
</ol>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>SDLC no es un documento de 50 páginas. Es disciplina diaria: pequeños cambios, testing automático, feedback rápido, mejora continua. AWS acelera este ciclo.</p>
</div>
  `,

  'm3-introducing-s3': `
<h2>Amazon S3: El Almacén Global</h2>

<p>S3 (Simple Storage Service) es el servicio de almacenamiento más fundamental de AWS. Si solo aprendieras un servicio, sería S3. Prácticamente toda aplicación en AWS usa S3 para algo.</p>

<h3>1. ¿Qué es S3?</h3>

<p>S3 es un servicio de almacenamiento de objetos basado en buckets. Aquí clave, clave-valor:</p>

<ul>
<li><strong>Objeto:</strong> Cualquier archivo (foto, PDF, video, JSON), con metadatos y versiones.</li>
<li><strong>Bucket:</strong> Contenedor lógico con nombre único globalmente. Ej: "acme-cafe-images-prod".</li>
<li><strong>Clave (Key):</strong> Path del objeto dentro del bucket. Ej: "menu/pizza.png".</li>
<li><strong>URL:</strong> Cada objeto tiene URL: "https://s3.amazonaws.com/acme-cafe-images-prod/menu/pizza.png".</li>
</ul>

<p>Diferencia con filesystems tradicional:</p>

<div class="kv" style="margin: 12px 0;">
  <strong>Filesystem local</strong>
  <strong>S3</strong>
  <span>Carpetas anidadas</span>
  <span>Prefijos simulados (strings)</span>
  <span>Tamaño limitado a disco</span>
  <span>Escala ilimitada</span>
  <span>Latencia ms (SSD local)</span>
  <span>Latencia 100-500ms (red global)</span>
  <span>Permisos SO (rwx)</span>
  <span>Políticas IAM + ACLs granulares</span>
</div>

<h3>2. Componentes clave</h3>

<h4>a) Buckets</h4>

<p>Reglas de nombre:</p>

<ul>
<li>3-63 caracteres.</li>
<li>Solo minusculas, números, guiones, puntos.</li>
<li>NO puede empezar/terminar con guion o punto.</li>
<li>NO puede ser una IP (ej: 192.168.1.1).</li>
<li>Único globalmente en todas las cuentas AWS.</li>
</ul>

<p>Ejemplo válido: "acme-cafe-menu-2026-prod"</p>

<h4>b) Objetos</h4>

<p>Cada objeto tiene:</p>

<ul>
<li><strong>Key:</strong> "menu/pizza.png"</li>
<li><strong>Version ID:</strong> Si versionado está activo, S3 guarda todas las versiones.</li>
<li><strong>Metadata:</strong> Headers como Content-Type, Cache-Control, custom headers.</li>
<li><strong>Storage class:</strong> S3 Standard, S3 IA (acceso infrecuente), Glacier (archivo).</li>
<li><strong>Permissions:</strong> Quien puede leer, escribir, eliminar.</li>
</ul>

<h4>c) Operaciones básicas</h4>

<ul>
<li><strong>PUT:</strong> Subir objeto. Costo por GB subido + requests.</li>
<li><strong>GET:</strong> Descargar objeto. Costo por GB descargado.</li>
<li><strong>DELETE:</strong> Eliminar objeto.</li>
<li><strong>LIST:</strong> Listar objetos en bucket (costoso si hay millones).</li>
</ul>

<h3>3. Seguridad: Un tema crítico</h3>

<p>Por defecto, S3 bloquea acceso público. Cómo se abre:</p>

<div class="info-box error">
  <h4>Error gravísimo</h4>
  <p>Crear bucket con "Block public access" DESACTIVADO y sobreescribir con política que permite GetObject a "*". Resultado: datos filtrados, pérdida de datos, multas GDPR. Esto pasa en producción cada mes.</p>
</div>

<p>Práctica segura:</p>

<ul>
<li>Block public access: ON por defecto.</li>
<li>Si necesitas acceso público: firmar URLs con SigV4 (credenciales temporales).</li>
<li>Para lecturas internas: IAM roles, no hardcodear access keys.</li>
<li>Versioning: ON. Si alguien corrompe un archivo, restauras versión anterior.</li>
<li>MFA Delete: Require MFA para eliminar objetos. Previene sabotaje.</li>
<li>Encryption: AES-256 por defecto. Si nó parecia, SSE-KMS (keys from Key Management Service).</li>
<li>Logging: Cada acceso a S3 queda registrado para auditoría.</li>
</ul>

<h3>4. Use cases reales</h3>

<ul>
<li><strong>Website estático:</strong> Subir HTML/CSS/JS a S3 + CloudFront CDN = sitio global ultrarapido y barato.</li>
<li><strong>Backups:</strong> Guardar backups de BD cada noche, con versionado, a S3 Glacier (archivo barato).</li>
<li><strong>Logs:</strong> ELB, CloudFront, Lambda escriben logs automáticamente a S3.</li>
<li><strong>ML:</strong> Training datasets en S3 → SageMaker lee y procesa.</li>
<li><strong>Datalake:</strong> Petabytes de datos raw + Athena (SQL sin BD) = análisis flexible.</li>
<li><strong>Media:</strong> Upload de videos de usuarios → trigger Lambda → transcodificar → entregar con CloudFront.</li>
</ul>

<h3>5. Ciclo de vida (Lifecycle policies)</h3>

<p>Gestionar automáticamente qué hacer con objetos por edad:</p>

<pre style="background: #08101e; padding: 10px; border-radius: 8px; font-size: 0.9em;">
30 días → Move to S3 IA (acceso menos frecuente, precio -50%)
90 días → Move to Glacier (archivo, precio -80%)
365 días → Delete (expiración)
</pre>

<p>Beneficio: Pagas menos sin tener que mover datos manualmente.</p>

<h3>6. Pricing</h3>

<div class="kv" style="margin: 12px 0;">
  <strong>Concepto</strong>
  <strong>Costo aprox.</strong>
  <span>Storage S3 Standard</span>
  <span>$0.023 por GB/mes</span>
  <span>PUT/POST request</span>
  <span>$0.005 por 1000 requests</span>
  <span>GET request</span>
  <span>$0.0004 por 1000 requests</span>
  <span>S3 IA (acceso infrecuente)</span>
  <span>$0.0125 por GB/mes</span>
  <span>Glacier (archivo)</span>
  <span>$0.004 por GB/mes</span>
</div>

<p>Ejemplo: 1 TB de fotos en Glacier = $4/mes. En SSD local = $100/mes de hardware.</p>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>S3 es barato para storage pero caro en egress (datos saliendo de AWS). Si tienes 100 GB/día en transfer, usa CloudFront para cachearlo.</p>
</div>

<h3>7. Checkpoint práctico</h3>

<ol>
<li>¿Por qué S3 no es un filesystem? ¿Cuál es la diferencia conceptual?</li>
<li>¿Qué harías si necesitas hacer un backup de BD que crece 10 GB/día?</li>
<li>¿Por qué "Block public access" debe estar ON por defecto?</li>
</ol>
  `,

  'm5-ddb-key-concepts': `
<h2>DynamoDB: Conceptos Clave para NoSQL Escalable</h2>

<p>DynamoDB es la base de datos NoSQL gestionada de AWS. A diferencia de SQL (tablas rígidas con esquema), DynamoDB es flexible: cada item puede tener atributos distintos. Y escala: de 1 request/seg a millones sin cambiar código.</p>

<h3>1. Modelo de datos: Flexible pero no sin reglas</h3>

<p>Tabla SQL tradicional:</p>

<pre>
CREATE TABLE users (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  age INT
);
</pre>

<p>DynamoDB: JSON flexible</p>

<pre>
{
  "userId": "user-123",           // Clave primaria
  "name": "Ana",
  "email": "ana@acmecafe.com",
  "age": 28,
  "premierMember": true,
  "favoriteOrders": ["order-1", "order-2"]  // Array
}

// Vs otro item en la MISMA tabla:
{
  "userId": "user-456",
  "name": "Bob",
  "role": "ADMIN",                // Bob no tiene email, prefiere rol
  "registeredAt": 1234567890,
  "customData": { "theme": "dark" }  // Nested object
}
</pre>

<p>DynamoDB no dice "no". Cada item decide su estructura. Esto es poderoso para datos dinámicos pero requiere control en la app.</p>

<h3>2. Componentes de una tabla DynamoDB</h3>

<h4>a) Clave primaria (Partition key)</h4>

<p>Cada item tiene obligatoriamente una clave primaria. DynamoDB la usa para distribuir items entre particiones (shards invisibles).</p>

<ul>
<li><strong>Partition key:</strong> Atributo que marca dónde vive el item. Ej: "userId". DynamoDB hash() y lo reparte.</li>
<li><strong>Sort key (opcional):</strong> Segundo parámetro para ordenar dentro de la partición. Ej: userId + timestamp.</li>
</ul>

<p>Ejemplo:</p>

<ul>
<li>Tabla "Orders", partition key = "userId", sort key = "orderDate".</li>
<li>Item 1: userId="ana", orderDate=2026-04-10, item={...}</li>
<li>Item 2: userId="ana", orderDate=2026-04-09, item={...}</li>
<li>Ambos viven en la misma partición porque mismo userId; internamente ordenados por orderDate.</li>
</ul>

<h4>b) Atributos</h4>

<p>Cada item es un JSON con atributos tipados:</p>

<ul>
<li><strong>S:</strong> String</li>
<li><strong>N:</strong> Number (entero o decimal)</li>
<li><strong>B:</strong> Binary (blob)</li>
<li><strong>SS, NS, BS:</strong> Sets (arrays de ese tipo)</li>
<li><strong>M:</strong> Map (objeto nested)</li>
<li><strong>L:</strong> List (array heterogéneo)</li>
<li><strong>NULL:</strong> Null value</li>
<li><strong>BOOL:</strong> Boolean</li>
</ul>

<h3>3. Throughput: Cómo DynamoDB factura</h3>

<p>DynamoDB NO factura por "tamaño de tabla" como SQL. Factura por operaciones:</p>

<ul>
<li><strong>Capacity mode:</strong> 
  <ul>
    <li><strong>Provisioned:</strong> Declaras qué throughput esperas (RCU = read capacity units, WCU = write capacity units). AWS garantiza ese throughput; pagas fijo. Se reescala en minutos si cambias.</li>
    <li><strong>On-demand:</strong> Pagas por operación real. Útil para cargas impredecibles. Más caro si uso predecible.</li>
  </ul>
</li>
</ul>

<p>Ejemplo:</p>

<ul>
<li>Menu items de cafetería: 1000 GET/seg (lecturas mucho más que escrituras). Configurar 2000 RCU, 100 WCU.</li>
<li>RCU = "se lee 1 item de 4KB en <1 segundo". Si quieres leer 1 item 1000 veces/seg = 1000 RCU.</li>
<li>WCU = "se escribe 1 item de 1KB en <1 segundo".</li>
</ul>

<div class="info-box error">
  <h4>Error común</h4>
  <p>Configurar sin pensar: 1 RCU + 1 WCU. Primer tráfico real → throttling (denegación de solicitudes) → usuarios fuera. Solución: Monitorear CloudWatch, auto-scaling activo.</p>
</div>

<h3>4. Índices secundarios: Consultar por otro campo</h3>

<p>Tabla Orders: clave primaria = userId. Si quieres "listar pedidos por estado = 'PENDING'" sin conocer userId:</p>

<p>Creas <strong>Global Secondary Index (GSI)</strong> con partition key = <strong>orderStatus</strong>.</p>

<p>Beneficio: Query rápido por status. Coste: Almacenamiento y throughput duplicado para el GSI.</p>

<p>Tipos:</p>

<ul>
<li><strong>Global Secondary Index (GSI):</strong> Otra view de la tabla con partition key completamente diferente. Useful para nuevos patrones de query.</li>
<li><strong>Local Secondary Index (LSI):</strong> Misma partition key, distinto sort key. Más restringida, pero sin throughput adicional. Máximo 10GB por partition key.</li>
</ul>

<h3>5. Ejemplo cafetería: Tabla Orders detallada</h3>

<pre>
Tabla: Orders
Partition key: userId (String)
Sort key: orderDate (Number, timestamp)

Índices secundarios:
- GSI "OrdersByStatus": PK = orderStatus, SK = orderDate
- GSI "OrdersByDate": PK = orderDate, SK = userId

Ejemplo item:
{
  "userId": "ana-123",                   // PK del índice primario
  "orderDate": 1712769600,               // SK del índice primario (timestamp)
  "orderId": "ord-5001",
  "items": ["pizza-1", "coffee-2"],
  "total": 18.50,
  "orderStatus": "COMPLETED",            // PK del GSI
  "createdAt": 1712760000,
  "notes": "Sin pimienta",
  "paymentMethod": "CARD"
}
</pre>

<h3>6. Operaciones principales</h3>

<ul>
<li><strong>PutItem:</strong> Crear o sobrescribir item. Costo: 1 WCU (si item ≤ 1KB).</li>
<li><strong>GetItem:</strong> Leer item por clave exacta. Costo: 1 RCU (si item ≤ 4KB).</li>
<li><strong>UpdateItem:</strong> Modificar atributos sin reescribir todo. Costo: 1 WCU.</li>
<li><strong>DeleteItem:</strong> Eliminar item. Costo: 1 WCU.</li>
<li><strong>Query:</strong> Leer rango de items con misma partition key. Ej: "dame todos los pedidos de ana desde 2026-04-01 a 2026-04-10". Retorna hasta 1MB, paginas automáticas.</li>
<li><strong>Scan:</strong> Leer toda la tabla. ⚠️ COSTOSO. Por cada MB leído, cobran. Evitar en tablas grandes.</li>
</ul>

<h3>7. Streams y replicación global</h3>

<p>DynamoDB Streams: Cada cambio (PUT, UPDATE, DELETE) genera evento en stream. Use cases:</p>

<ul>
<li>Trigger Lambda: Cuando se crea pedido, enviar confirmación por email.</li>
<li>Replicación: Sincronizar con BD en otra región.</li>
<li>Análisis: Mandar eventos a Kinesis para procesamiento en tiempo real.</li>
</ul>

<p>Global Tables: Replicación automática multi-región. Escribe localmente, lee globalmente con <5ms latencia.</p>

<h3>8. TTL (Time To Live)</h3>

<p>Expiración automática de items:</p>

<pre>
{
  "sessionId": "sess-123",
  "userId": "ana",
  "createdAt": 1712769600,
  "expiresAt": 1712773200   // 1 hora después
}
</pre>

<p>DynamoDB elimina automáticamente items donde expiresAt < ahora. Ideal para sesiones, tokens, datos temporales.</p>

<h3>9. Checkpoint práctico</h3>

<ol>
<li>¿Por qué NorsQL (DynamoDB) vs SQL (RDS)? Ventajas/desventajas.</li>
<li>¿Qué sucede si provisiones 100 RCU pero el tráfico real es 1000 RCU?</li>
<li>¿Para qué sirve un GSI y qué compromiso tiene?</li>
<li>¿Cómo extraerías "Top 10 usuarios que más gastan" de una tabla Users?</li>
</ol>
  `,

  'welcome-overview': `
<h2>Bienvenida y Panorama General</h2>

<p>Este curso parte de una premisa clara: no asumimos conocimientos previos. Si nunca has usado una terminal, no distingues una API de una base de datos o no tienes claro qué significa la palabra servidor, este material está pensado para ti.</p>

<h3>1. Desde cero de verdad</h3>

<p>Antes de hablar de AWS, piensa en una cafetería física. Hay una cocina, personas que toman pedidos, una caja, una lista de productos y un almacén. Una aplicación en la nube replica esas piezas:</p>

<ul>
<li><strong>La cocina</strong> equivale a la lógica de negocio.</li>
<li><strong>La caja</strong> se parece a los sistemas de pago y validación.</li>
<li><strong>El almacén</strong> es el almacenamiento de datos y archivos.</li>
<li><strong>El personal</strong> representa servicios que atienden solicitudes.</li>
</ul>

<div class="info-box key">
  <h4>Idea clave</h4>
  <p>La nube no es magia. Sigue habiendo ordenadores, discos, redes y programas. Lo que cambia es quién los administra y con qué nivel de automatización.</p>
</div>

<h3>2. Qué aprenderás exactamente</h3>

<p>En este curso recorrerás el camino completo de una aplicación moderna sobre AWS: almacenamiento, seguridad, APIs, funciones serverless, contenedores, caché, mensajería, autenticación y despliegues automáticos.</p>

<h3>3. Cómo debes usar el curso</h3>

<ul>
<li>Lee la teoría en orden.</li>
<li>Abre el glosario cuando un término no te resulte familiar.</li>
<li>Haz cada laboratorio, aunque te parezca sencillo.</li>
<li>No memorices servicios aislados: busca relaciones entre ellos.</li>
</ul>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>Un desarrollador fuerte en AWS no es quien sabe más nombres de servicios, sino quien entiende por qué conectar uno con otro resuelve un problema real.</p>
</div>
  `,

  'welcome-overview-2': `
<h2>Flujo de aprendizaje (teoría -> lab -> quiz)</h2>

<p>Para aprender sin atascarte, usa siempre el mismo ciclo corto. Te evita saltar entre pantallas y te permite medir progreso real.</p>

<h3>1. Ciclo recomendado por sección</h3>

<ol>
<li><strong>Teoría (10-20 min):</strong> entiende el concepto con un ejemplo simple.</li>
<li><strong>Laboratorio (15-30 min):</strong> aplica el concepto y observa el resultado.</li>
<li><strong>Quiz (5-10 min):</strong> valida que puedes decidir y no solo recordar.</li>
</ol>

<h3>2. Si no te sale a la primera</h3>

<ul>
<li>Marca la sección como <strong>no revisada</strong> para volver después.</li>
<li>Repite la teoría con foco en términos del glosario.</li>
<li>Reintenta el lab explicando cada paso en voz alta.</li>
</ul>

<div class="info-box remember">
  <h4>Objetivo real</h4>
  <p>No es terminar rápido; es poder explicar qué problema resuelve cada servicio y cómo comprobar que la solución funciona.</p>
</div>
  `,

  'pre-course-survey': `
<h2>Pre-Course Survey</h2>

<p>La encuesta inicial no es un trámite. Sirve para situarte en el punto correcto y para que midas tu evolución al final del curso.</p>

<h3>1. Qué conviene preguntarte antes de empezar</h3>

<ol>
<li>¿Has programado antes? ¿En qué lenguaje?</li>
<li>¿Has usado línea de comandos?</li>
<li>¿Sabes la diferencia entre almacenamiento y memoria?</li>
<li>¿Has desplegado alguna app, aunque sea local?</li>
</ol>

<h3>2. Cómo interpretar tus respuestas</h3>

<p>Si respondes "no" a casi todo, no estás en desventaja: simplemente debes ser más disciplinado con el orden. Si ya conoces algo, úsalo para acelerar la comprensión, no para saltarte fundamentos.</p>

<div class="info-box remember">
  <h4>Autoevaluación honesta</h4>
  <p>La nube castiga más las lagunas básicas que la falta de memoria. Ser honesto al empezar te ahorra frustración después.</p>
</div>
  `,

  'course-support': `
<h2>Course Support</h2>

<p>En un curso técnico, pedir ayuda bien también es una habilidad. La mayoría de bloqueos no vienen de falta de inteligencia, sino de reportar mal el problema.</p>

<h3>1. Cómo pedir ayuda de forma útil</h3>

<ul>
<li>Describe qué intentabas hacer.</li>
<li>Explica qué esperabas que pasara.</li>
<li>Indica qué pasó en realidad.</li>
<li>Adjunta mensaje de error, comando o captura si existe.</li>
</ul>

<h3>2. Qué no hacer</h3>

<ul>
<li>No digas solo "no funciona".</li>
<li>No ocultes pasos previos pensando que no importan.</li>
<li>No cambies cinco cosas a la vez antes de entender el fallo.</li>
</ul>

<div class="info-box key">
  <h4>Buena práctica</h4>
  <p>En cloud, el contexto es parte del problema: región, permisos, nombre del recurso, política, variables de entorno y servicio implicado importan.</p>
</div>
  `,

  'how-to-complete-labs': `
<h2>Cómo Completar los Laboratorios</h2>

<p>Cada laboratorio tiene objetivo, validación y checkpoints. Trátalo como práctica deliberada, no como clics rápidos.</p>

<h3>1. Método recomendado</h3>

<ol>
<li>Lee el objetivo antes de tocar nada.</li>
<li>Identifica qué servicio o concepto se está practicando.</li>
<li>Avanza paso a paso y revisa el feedback.</li>
<li>Si fallas, intenta explicar por qué antes de reiniciar.</li>
</ol>

<h3>2. Qué entrena un laboratorio bien diseñado</h3>

<ul>
<li>Comprensión del flujo técnico.</li>
<li>Capacidad de detectar configuraciones inseguras.</li>
<li>Reconocimiento de errores comunes.</li>
<li>Aplicación de conceptos en secuencia realista.</li>
</ul>

<div class="info-box error">
  <h4>Error típico</h4>
  <p>Completar un lab por prueba y error sin leer el motivo de cada paso. Eso da una falsa sensación de dominio y luego se cae en escenarios reales.</p>
</div>

<div class="info-box key">
  <h4>Regla práctica</h4>
  <p>Si no puedes explicar por qué una configuración es correcta, marca la sección como no revisada y vuelve al bloque teórico antes de seguir.</p>
</div>
  `,

  'connect-aws-academy': `
<h2>Conecta con AWS Academy y con el Entorno de Aprendizaje</h2>

<p>Aprender cloud es más fácil cuando no estudias aislado. La comunidad, los instructores y el intercambio entre estudiantes sirven para corregir ideas equivocadas y acelerar comprensión.</p>

<h3>1. Qué valor tiene la comunidad</h3>

<ul>
<li>Comparar distintas formas de resolver un mismo problema.</li>
<li>Detectar dudas comunes.</li>
<li>Aprender vocabulario profesional.</li>
<li>Practicar cómo explicar decisiones técnicas.</li>
</ul>

<h3>2. Participación útil</h3>

<p>Participar bien no es publicar mucho. Es formular buenas preguntas, dar contexto y compartir observaciones comprobables.</p>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>La arquitectura se aprende dos veces: cuando la estudias y cuando la explicas a otra persona.</p>
</div>
  `,

  'm1-student-guide': `
<h2>Guía del Estudiante del Módulo 1</h2>

<p>El módulo 1 no introduce aún servicios complejos. Su trabajo es construir el terreno mental correcto para que el resto del curso tenga sentido.</p>

<h3>1. Qué debes lograr al terminar este módulo</h3>

<ul>
<li>Entender qué problema resuelve la nube.</li>
<li>Diferenciar roles técnicos dentro de un proyecto cloud.</li>
<li>Entender el caso de negocio de la cafetería.</li>
<li>Visualizar el curso como un sistema conectado, no como una lista de temas.</li>
</ul>

<h3>2. Qué debes vigilar</h3>

<p>No corras hacia Lambda o API Gateway sin entender antes la diferencia entre un servidor, una aplicación, una base de datos y una identidad.</p>
  `,

  'm1-part-2-objectives': `
<h2>Objetivos del Curso y Visión General, Parte 2</h2>

<p>En esta segunda parte se aterrizan las expectativas: no solo vas a usar servicios, vas a comprender decisiones de diseño.</p>

<h3>1. Competencias concretas</h3>

<ul>
<li>Leer una arquitectura en AWS y contar su historia técnica.</li>
<li>Distinguir entre almacenamiento de archivos, base de datos y mensajería.</li>
<li>Explicar qué papel juega la identidad en cualquier aplicación.</li>
<li>Relacionar despliegue continuo con calidad de software.</li>
</ul>

<h3>2. Qué significa subir de nivel</h3>

<p>Al principio usarás analogías simples. Más adelante hablarás de throughput, particiones, stages, permisos temporales, caché, fan-out o trazas distribuidas. El curso está diseñado para que esa subida de rigor no te rompa el ritmo.</p>
  `,

  'm1-cafe-case': `
<h2>Introducción al Caso de Negocio de la Cafetería</h2>

<p>La cafetería es el hilo narrativo del curso porque obliga a pensar como en un producto real: hay clientes, pedidos, imágenes, menús, accesos, errores, picos de tráfico y cambios frecuentes.</p>

<h3>1. Problemas que debe resolver la cafetería</h3>

<ul>
<li>Publicar su menú online.</li>
<li>Guardar imágenes y documentos.</li>
<li>Registrar pedidos y estados.</li>
<li>Procesar eventos asíncronos.</li>
<li>Autenticar usuarios y empleados.</li>
<li>Desplegar cambios sin romper producción.</li>
</ul>

<h3>2. Por qué es un buen caso de estudio</h3>

<p>Porque mezcla necesidades pequeñas y grandes. Algunas funciones parecen simples, como mostrar una imagen; otras exigen arquitectura distribuida, como enviar pedidos a cocina sin bloquear el frontend.</p>

<div class="info-box key">
  <h4>Idea clave</h4>
  <p>La misma app puede necesitar S3 para archivos, DynamoDB para datos, Lambda para lógica, SQS para desacoplar procesos y Cognito para identidad. Esa mezcla es exactamente lo que hace útil el caso.</p>
</div>
  `,

  'm1-roles-cloud': `
<h2>Roles en Cloud Computing</h2>

<p>En proyectos reales nadie trabaja solo. Comprender los roles te ayuda a situar tus responsabilidades y a colaborar mejor.</p>

<h3>1. Roles principales</h3>

<ul>
<li><strong>Cloud Architect:</strong> diseña la solución global.</li>
<li><strong>Developer:</strong> implementa la lógica y las integraciones.</li>
<li><strong>DevOps Engineer:</strong> automatiza build, test y deploy.</li>
<li><strong>Security Engineer:</strong> define controles de identidad, permisos y cifrado.</li>
<li><strong>Operations / SRE:</strong> monitoriza estabilidad, rendimiento y recuperación.</li>
</ul>

<h3>2. Qué necesita entender un desarrollador</h3>

<p>Aunque no seas arquitecto o SRE, necesitas hablar con ellos con vocabulario preciso. Si tu función Lambda requiere acceso a S3, ese es un problema de desarrollo y también de IAM.</p>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>La nube difumina fronteras. Un buen desarrollador cloud entiende código, despliegue, permisos y observabilidad al menos a nivel funcional.</p>
</div>
  `,

  'm2-intro': `
<h2>Introducción al Desarrollo sobre AWS</h2>

<p>Desarrollar sobre AWS significa escribir software que no vive aislado en tu portátil. Tu código habla con servicios remotos, recibe eventos, almacena datos y se ejecuta en infraestructuras que escalan automáticamente.</p>

<h3>1. Diferencia con desarrollo local clásico</h3>

<ul>
<li>Hay credenciales y permisos.</li>
<li>Hay regiones y cuentas.</li>
<li>Hay servicios gestionados con APIs específicas.</li>
<li>La automatización deja de ser opcional.</li>
</ul>

<h3>2. Habilidades base que necesitas</h3>

<p>Manejo básico de terminal, lectura de documentación, comprensión de JSON, nociones de red y disciplina con configuración.</p>
  `,

  'm2-student-guide': `
<h2>Guía del Estudiante del Módulo 2</h2>

<p>En este módulo entras de lleno en el trabajo cotidiano del desarrollador cloud: preparar entorno, usar la CLI, comprender SDKs y pensar en automatización desde el primer día.</p>

<h3>Qué debes dominar aquí</h3>

<ul>
<li>Diferencia entre consola, CLI y SDK.</li>
<li>Cuándo conviene cada herramienta.</li>
<li>Qué papel juega CloudShell.</li>
<li>Cómo empezar a trabajar con AWS sin desordenar tu entorno.</li>
</ul>
  `,

  'm2-steps-start': `
<h2>Pasos para Empezar a Desarrollar en AWS</h2>

<p>Empezar bien importa. Muchos problemas posteriores nacen de una base mal preparada: credenciales mal guardadas, región incorrecta o confusión entre cuenta personal y entorno del curso.</p>

<h3>1. Secuencia recomendada</h3>

<ol>
<li>Verificar acceso a la cuenta correcta.</li>
<li>Configurar región de trabajo.</li>
<li>Confirmar identidad y permisos mínimos.</li>
<li>Preparar CLI o CloudShell.</li>
<li>Probar una operación simple y reversible.</li>
</ol>

<h3>2. Por qué CloudShell es útil al inicio</h3>

<p>CloudShell evita errores de instalación local y te permite practicar comandos desde un entorno ya conectado a AWS. Es ideal para aprender sin pelearte todavía con dependencias locales.</p>

<div class="info-box error">
  <h4>Error típico</h4>
  <p>Lanzarse a instalar muchas herramientas a la vez sin comprobar antes que la cuenta, la región y la identidad son correctas.</p>
</div>
  `,

  'm2-sdk-1': `
<h2>Fundamentos de Trabajo con los AWS SDKs, Parte 1</h2>

<p>Un SDK es el puente entre tu código y AWS. Si la CLI es una herramienta para humanos en terminal, el SDK es la herramienta para programas.</p>

<h3>1. Qué hace un SDK</h3>

<ul>
<li>Firma solicitudes con credenciales válidas.</li>
<li>Habla con las APIs oficiales de AWS.</li>
<li>Convierte tus datos en requests válidos.</li>
<li>Devuelve respuestas manejables desde tu lenguaje.</li>
</ul>

<h3>2. Ejemplo mental</h3>

<p>Sin SDK, tendrías que construir a mano la petición HTTP, firmarla, serializar JSON y gestionar errores específicos. El SDK encapsula ese trabajo.</p>

<pre>
Python:
import boto3
s3 = boto3.client('s3')
response = s3.list_buckets()
</pre>

<p>Esa simplicidad oculta autenticación, endpoint regional, retries y estructura de respuesta.</p>
  `,

  'm2-sdk-2': `
<h2>Fundamentos de Trabajo con los AWS SDKs, Parte 2</h2>

<p>Una vez entiendes qué es un SDK, necesitas aprender a usarlo con criterio: manejo de errores, configuración regional, clientes frente a recursos y diseño de código mantenible.</p>

<h3>1. Buenas prácticas</h3>

<ul>
<li>Centraliza creación de clientes.</li>
<li>No hardcodees credenciales.</li>
<li>Maneja errores por tipo, no con bloques genéricos ciegos.</li>
<li>Registra contexto útil cuando una llamada falla.</li>
</ul>

<h3>2. Qué debes evitar</h3>

<ul>
<li>Crear clientes nuevos en cada llamada sin necesidad.</li>
<li>Asumir que toda respuesta será exitosa.</li>
<li>Confundir error de negocio con error de infraestructura.</li>
</ul>
  `,

  'm2-q-dev': `
<h2>Introducción a Amazon Q Developer</h2>

<p>Amazon Q Developer es un asistente para desarrollo que ayuda a explorar servicios, generar fragmentos de código, explicar errores y acelerar tareas repetitivas. No sustituye el criterio técnico.</p>

<h3>1. Dónde aporta valor</h3>

<ul>
<li>Explicar APIs y ejemplos de uso.</li>
<li>Generar borradores de integración.</li>
<li>Ayudar a entender errores comunes.</li>
<li>Sugerir mejoras sobre buenas prácticas.</li>
</ul>

<h3>2. Dónde debes tener cuidado</h3>

<p>No asumas que cualquier sugerencia es correcta para producción. Debes revisar seguridad, permisos, coste y mantenibilidad.</p>

<div class="info-box remember">
  <h4>Uso inteligente</h4>
  <p>Usa asistentes para ir más rápido, no para dejar de pensar. La responsabilidad técnica sigue siendo tuya.</p>
</div>
  `,

  'm3-intro': `
<h2>Introducción al Almacenamiento en AWS</h2>

<p>Antes de elegir un servicio de almacenamiento, debes distinguir qué estás guardando: archivos binarios, documentos, imágenes, datos estructurados o sesiones temporales. No todo va en una base de datos, ni todo va en un bucket.</p>

<h3>1. Pregunta base</h3>

<p>¿Estoy guardando un archivo o un dato que necesito consultar por atributos? Esa sola pregunta separa muchos diseños correctos de muchos malos diseños.</p>
  `,

  'm3-student-guide': `
<h2>Guía del Estudiante del Módulo 3</h2>

<p>Este módulo te enseña a pensar en S3 no solo como un lugar donde subir archivos, sino como una pieza central de arquitectura: orígenes estáticos, backup, distribución de contenido y seguridad de acceso.</p>

<h3>Qué debes salir sabiendo</h3>

<ul>
<li>Crear buckets correctamente.</li>
<li>Distinguir objeto, bucket, key y metadata.</li>
<li>Controlar acceso público y privado.</li>
<li>Entender versionado, clases de almacenamiento y ciclo de vida.</li>
</ul>
  `,

  'm3-creating-buckets': `
<h2>Creación de Buckets S3</h2>

<p>Crear un bucket parece sencillo, pero el nombre, la región, el versionado y el bloqueo de acceso público condicionan seguridad y operación futura.</p>

<h3>1. Decisiones al crear un bucket</h3>

<ul>
<li>Nombre único y legible.</li>
<li>Región adecuada al caso de uso.</li>
<li>Bloqueo de acceso público activado.</li>
<li>Versionado activado si el contenido importa.</li>
</ul>

<h3>2. Convención de nombres útil</h3>

<p>Una convención como empresa-proyecto-entorno-proposito ayuda a entender recursos y a evitar caos. Ejemplo: acme-cafe-prod-assets.</p>

<div class="info-box error">
  <h4>Error típico</h4>
  <p>Usar nombres genéricos o ambiguos como images, data o backup. Cuando el proyecto crece, nadie sabe qué recurso es qué.</p>
</div>
  `,

  'm3-objects-1': `
<h2>Trabajo con Objetos S3, Parte 1</h2>

<p>El objeto es la unidad real de trabajo en S3. Un bucket sin objetos no aporta valor; el diseño de keys, metadata y estructura lógica sí.</p>

<h3>1. Qué conviene diseñar bien</h3>

<ul>
<li>Prefijos lógicos por tipo de contenido.</li>
<li>Nombres consistentes y previsibles.</li>
<li>Content-Type correcto.</li>
<li>Cache-Control adecuado si habrá distribución web.</li>
</ul>

<p>Ejemplo de organización útil: menu/images/, invoices/2026/, backups/daily/.</p>
  `,

  'm3-objects-2': `
<h2>Trabajo con Objetos S3, Parte 2</h2>

<p>Además de subir y descargar, debes pensar en versionado, borrado, restauración y costes por operación.</p>

<h3>1. Versionado</h3>

<p>Con versionado activo, sobreescribir un objeto no destruye necesariamente la copia anterior. Esto permite recuperar errores humanos y también investigar incidentes.</p>

<h3>2. Coste operativo</h3>

<p>En S3 no solo pagas por almacenamiento. También pagas por requests, y en algunos casos por transferencia. Una app que hace demasiados listados o descargas innecesarias puede encarecerse sin que el equipo lo note.</p>
  `,

  'm3-protecting-data': `
<h2>Protección de Datos y Gestión de Acceso en S3</h2>

<p>La seguridad en S3 combina varias capas: políticas IAM, políticas del bucket, bloqueo de acceso público, cifrado, versionado y registros de auditoría.</p>

<h3>1. Acceso privado frente a acceso público</h3>

<p>Un objeto privado requiere identidad válida y permiso explícito. Un objeto público puede ser leído por cualquiera con la URL. Esa diferencia parece obvia, pero es una de las fuentes más habituales de fuga de información.</p>

<h3>2. Formas seguras de compartir</h3>

<ul>
<li>URL prefirmada temporal.</li>
<li>Acceso mediante aplicación autenticada.</li>
<li>Distribución vía CloudFront con controles adicionales.</li>
</ul>

<div class="info-box key">
  <h4>Idea clave</h4>
  <p>El control de acceso no debe depender del nombre secreto de una URL. Debe depender de identidad, permiso y tiempo de validez.</p>
</div>
  `,

  'm4-intro': `
<h2>Introducción a la Seguridad de Acceso</h2>

<p>En AWS, casi todo pasa por identidad y permisos. Puedes tener la arquitectura perfecta, pero si otorgas acceso excesivo o no entiendes quién puede hacer qué, el sistema será inseguro.</p>

<h3>1. Seguridad no es un módulo aparte</h3>

<p>Seguridad atraviesa almacenamiento, cómputo, despliegue, APIs y bases de datos. Por eso IAM aparece una y otra vez a lo largo del curso.</p>
  `,

  'm4-student-guide': `
<h2>Guía del Estudiante del Módulo 4</h2>

<p>Este módulo exige precisión conceptual. Debes distinguir identidad, autenticación, autorización, política, rol, credencial temporal y cuenta.</p>

<h3>Objetivo pedagógico</h3>

<p>Que dejes de ver IAM como una pantalla de usuarios y lo entiendas como el sistema nervioso de seguridad de AWS.</p>
  `,

  'm4-shared-responsibility': `
<h2>Modelo de Responsabilidad Compartida</h2>

<p>Uno de los principios más importantes de cloud es que AWS y el cliente comparten responsabilidades, pero no comparten las mismas.</p>

<h3>1. Qué asegura AWS</h3>

<ul>
<li>Centros de datos físicos.</li>
<li>Hardware subyacente.</li>
<li>Red troncal y servicios administrados.</li>
<li>Disponibilidad de la infraestructura base.</li>
</ul>

<h3>2. Qué aseguras tú</h3>

<ul>
<li>Usuarios, roles y permisos.</li>
<li>Configuración de servicios.</li>
<li>Clasificación y protección de datos.</li>
<li>Uso correcto de credenciales y secretos.</li>
</ul>

<div class="info-box error">
  <h4>Error típico</h4>
  <p>Pensar que por estar en la nube la seguridad viene resuelta. AWS asegura la infraestructura; no decide por ti si un bucket es público o si una política concede demasiados permisos.</p>
</div>
  `,

  'm4-introducing-iam': `
<h2>Introducción a IAM</h2>

<p>IAM significa Identity and Access Management. Su misión es contestar cuatro preguntas: quién eres, cómo demuestras que eres tú, qué puedes hacer y sobre qué recursos puedes hacerlo.</p>

<h3>1. Piezas principales</h3>

<ul>
<li><strong>User:</strong> identidad asociada a una persona o proceso específico.</li>
<li><strong>Group:</strong> conjunto de usuarios con permisos comunes.</li>
<li><strong>Role:</strong> identidad asumible temporalmente.</li>
<li><strong>Policy:</strong> documento JSON que define permisos.</li>
</ul>

<h3>2. Por qué los roles son tan importantes</h3>

<p>Los roles permiten acceso temporal y controlado sin repartir claves permanentes por todas partes. Son fundamentales para servicios como Lambda, EC2 o integraciones cross-account.</p>
  `,

  'm4-authenticating-iam': `
<h2>Autenticación con IAM</h2>

<p>Autenticar significa demostrar identidad. En AWS puede ocurrir mediante usuario con MFA, claves de acceso, roles asumidos o federación con un proveedor externo.</p>

<h3>1. Formas comunes de autenticación</h3>

<ul>
<li>Usuario IAM con contraseña y MFA.</li>
<li>Access key y secret key para uso programático.</li>
<li>Rol asumido mediante STS.</li>
<li>Federación con directorios corporativos.</li>
</ul>

<h3>2. Qué debes minimizar</h3>

<p>Las credenciales permanentes. Cuanto más tiempo dura una credencial, más valor tiene para un atacante y más difícil es gobernarla correctamente.</p>
  `,

  'm4-authorizing-1': `
<h2>Autorización con IAM, Parte 1</h2>

<p>Autenticar responde quién eres. Autorizar responde qué puedes hacer. En AWS la autorización suele expresarse en políticas JSON con Effect, Action y Resource.</p>

<h3>1. Estructura mental de una política</h3>

<pre>
Effect: Allow o Deny
Action: qué operación
Resource: sobre qué recurso
Condition: en qué circunstancias
</pre>

<p>Una política no es un comentario. Es una declaración formal de acceso, y debe ser tan mínima como sea posible.</p>
  `,

  'm4-authorizing-2': `
<h2>Autorización con IAM, Parte 2</h2>

<p>Cuando el diseño madura, aparecen condiciones, permisos por prefijo, acceso por tags, separación por entorno y necesidad de negar explícitamente acciones sensibles.</p>

<h3>1. Principio de mínimo privilegio</h3>

<p>Dar solo lo necesario no es ser paranoico. Es diseñar para limitar daño, reducir superficie de error y hacer auditoría más simple.</p>

<h3>2. Buenas prácticas</h3>

<ul>
<li>Empieza por permisos mínimos y amplía solo si hace falta.</li>
<li>Prefiere roles a usuarios con claves largas.</li>
<li>Revisa políticas antiguas de forma periódica.</li>
<li>Separa desarrollo, pruebas y producción.</li>
</ul>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>La mayoría de errores graves de IAM no vienen de negar demasiado, sino de permitir demasiado.</p>
</div>
  `,

  'm5-intro': `
<h2>Introducción a las Soluciones NoSQL Flexibles</h2>

<p>Cuando una aplicación crece, no todas las preguntas de datos se responden bien con una base relacional clásica. DynamoDB aparece cuando necesitas baja latencia, escalado alto y patrones de acceso previsibles.</p>

<h3>1. Pregunta central del módulo</h3>

<p>¿Cómo modelar datos para una aplicación moderna sin depender de joins costosos ni de una estructura rígida para cada registro?</p>

<h3>2. Qué aprenderás aquí</h3>

<ul>
<li>Diferencias entre opciones de bases de datos en AWS.</li>
<li>Conceptos clave de DynamoDB.</li>
<li>Particiones, throughput e índices.</li>
<li>Operaciones básicas y patrones de consulta.</li>
</ul>
  `,

  'm5-student-guide': `
<h2>Guía del Estudiante del Módulo 5</h2>

<p>Este módulo exige un cambio de mentalidad. En SQL sueles partir de entidades y relaciones. En DynamoDB debes empezar por las preguntas de acceso: qué quieres leer, con qué clave y con qué frecuencia.</p>

<div class="info-box key">
  <h4>Idea clave</h4>
  <p>En NoSQL bien diseñado, el patrón de acceso manda sobre la forma de la tabla.</p>
</div>
  `,

  'm5-db-options': `
<h2>Opciones de Bases de Datos en AWS</h2>

<p>AWS no ofrece una sola base de datos porque no existe una sola necesidad. Elegir bien depende del tipo de dato, la consistencia requerida, el volumen, la latencia y el patrón de uso.</p>

<h3>1. Familias principales</h3>

<ul>
<li><strong>RDS / Aurora:</strong> relacional, SQL, joins, transacciones complejas.</li>
<li><strong>DynamoDB:</strong> NoSQL gestionada, baja latencia, gran escalado.</li>
<li><strong>ElastiCache:</strong> no es base principal, sino capa de caché.</li>
<li><strong>DocumentDB:</strong> orientada a documentos, ecosistema MongoDB.</li>
<li><strong>Neptune:</strong> grafos y relaciones complejas.</li>
</ul>

<h3>2. Regla práctica simple</h3>

<p>Si necesitas SQL rico, joins frecuentes y transacciones tradicionales, mira RDS. Si necesitas escala alta, acceso por clave y respuesta muy rápida, mira DynamoDB.</p>
  `,

  'm5-partitions': `
<h2>Particiones y Distribución de Datos</h2>

<p>DynamoDB escala repartiendo datos internamente entre particiones. No las gestionas tú, pero tu diseño de claves afecta directamente a cómo se distribuye la carga.</p>

<h3>1. Por qué importa la partition key</h3>

<p>Si demasiadas peticiones caen siempre sobre la misma clave, generas un hot partition. Eso significa desequilibrio, throttling y peor rendimiento.</p>

<h3>2. Ejemplo</h3>

<p>Si guardas todos los pedidos del día bajo la clave PEDIDOS-HOY, toda la carga cae en el mismo punto. Si usas userId o una clave compuesta mejor distribuida, el tráfico se reparte mejor.</p>

<div class="info-box error">
  <h4>Error típico</h4>
  <p>Elegir una partition key por intuición y no por distribución real de acceso.</p>
</div>
  `,

  'm5-secondary-indexes': `
<h2>Índices Secundarios</h2>

<p>Un índice secundario permite consultar una tabla desde otra perspectiva. Si la tabla principal está pensada para un patrón de acceso, el índice te ayuda a cubrir otro sin rehacer toda la estructura.</p>

<h3>1. Cuándo necesitas un índice</h3>

<ul>
<li>Cuando el patrón de consulta no usa la clave primaria.</li>
<li>Cuando necesitas ordenar o filtrar por otro atributo.</li>
<li>Cuando un flujo de negocio requiere otra visión del mismo dato.</li>
</ul>

<h3>2. Coste del índice</h3>

<p>Un índice no es gratis: consume almacenamiento y capacidad. Debe existir porque aporta valor claro, no porque "podría venir bien".</p>
  `,

  'm5-throughput': `
<h2>Read/Write Throughput</h2>

<p>Throughput significa cuánta lectura y escritura puede absorber la tabla. Si lo modelas mal, el sistema se frena; si lo sobredimensionas sin medir, pagas de más.</p>

<h3>1. Dos modos operativos</h3>

<ul>
<li><strong>Provisioned:</strong> defines capacidad esperada.</li>
<li><strong>On-demand:</strong> pagas por uso real.</li>
</ul>

<h3>2. Cómo pensar el coste</h3>

<p>Una app con tráfico muy variable suele encajar bien en on-demand al principio. Una carga estable y conocida puede salir mejor en provisioned con auto scaling.</p>
  `,

  'm5-streams-global': `
<h2>Streams y Global Tables</h2>

<p>DynamoDB no solo guarda estado. También puede emitir eventos de cambio y replicar datos entre regiones.</p>

<h3>1. DynamoDB Streams</h3>

<p>Cada inserción, actualización o borrado puede generar un evento. Eso permite activar procesos posteriores, como mandar un correo, recalcular una caché o auditar actividad.</p>

<h3>2. Global Tables</h3>

<p>Replican datos entre regiones para acercar lecturas al usuario y mejorar resiliencia global. Son potentes, pero también añaden complejidad operativa y de costes.</p>
  `,

  'm5-backup-restore': `
<h2>Backup y Restore</h2>

<p>Toda base de datos necesita una estrategia de recuperación. En DynamoDB puedes hacer copias de seguridad bajo demanda o continuas, y restaurar sin reconstruir manualmente la tabla entera.</p>

<h3>1. Lo importante no es solo tener backup</h3>

<p>Lo importante es poder restaurar dentro del tiempo que el negocio tolera. Un backup que existe pero tarda demasiado en recuperarse puede no servir para el incidente real.</p>
  `,

  'm5-basic-ops-1': `
<h2>Operaciones Básicas con Tablas DynamoDB, Parte 1</h2>

<p>Las operaciones mínimas que debes dominar son crear tabla, insertar item y leer por clave primaria. Son la base de casi todo patrón posterior.</p>

<h3>1. Operaciones esenciales</h3>

<ul>
<li>CreateTable</li>
<li>PutItem</li>
<li>GetItem</li>
</ul>

<p>La clave está en comprender qué exige cada operación para funcionar de forma eficiente.</p>
  `,

  'm5-basic-ops-2': `
<h2>Operaciones Básicas con Tablas DynamoDB, Parte 2</h2>

<p>La segunda capa de dominio incluye actualizar, borrar, consultar rangos y evitar el abuso de Scan.</p>

<h3>1. Query frente a Scan</h3>

<p>Query usa la clave y es eficiente. Scan recorre todo y suele ser señal de mal modelado si aparece en tráfico frecuente.</p>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>Si tu diseño depende de Scan para resolver casos normales de producto, probablemente necesitas replantear claves o índices.</p>
</div>
  `,

  'm6-intro': `
<h2>Introducción al Desarrollo de APIs REST</h2>

<p>Una API es el contrato entre un cliente y un sistema. Define qué se puede pedir, cómo se pide, qué respuestas existen y quién tiene permiso para hacerlo.</p>

<h3>1. Por qué las APIs importan</h3>

<p>El frontend, una app móvil, otro microservicio o un partner externo pueden necesitar hablar con tu sistema. La API es esa puerta de entrada.</p>
  `,

  'm6-student-guide': `
<h2>Guía del Estudiante del Módulo 6</h2>

<p>En este módulo vas a pasar de conceptos abstractos a flujos de petición y respuesta reales. Aquí es donde empiezas a ver cómo un usuario toca una interfaz y eso termina activando backend, permisos y observabilidad.</p>
  `,

  'm6-introducing-apis': `
<h2>Introducción a las APIs</h2>

<p>API significa Application Programming Interface. En términos simples, es una forma controlada de pedirle algo a un sistema sin entrar dentro de él.</p>

<h3>1. Ejemplo sencillo</h3>

<p>Cuando una app móvil pide el menú de la cafetería, no entra en la base de datos directamente. Llama a una API que responde con una estructura definida, por ejemplo JSON.</p>

<h3>2. Verbos comunes en REST</h3>

<ul>
<li>GET para leer.</li>
<li>POST para crear.</li>
<li>PUT o PATCH para actualizar.</li>
<li>DELETE para borrar.</li>
</ul>
  `,

  'm6-api-gateway-1': `
<h2>Introducción a API Gateway, Parte 1</h2>

<p>API Gateway es el servicio que expone, organiza y protege tus APIs. No suele contener la lógica de negocio final, pero sí decide cómo entra el tráfico.</p>

<h3>1. Qué aporta</h3>

<ul>
<li>Rutas y métodos.</li>
<li>Autorización y control de acceso.</li>
<li>Rate limiting y cuotas.</li>
<li>Métricas y logs.</li>
</ul>
  `,

  'm6-api-gateway-2': `
<h2>Introducción a API Gateway, Parte 2</h2>

<p>Además de exponer endpoints, API Gateway permite transformar solicitudes, validar inputs y dirigir peticiones a distintos backends, como Lambda o servicios HTTP.</p>

<h3>2. Por qué es útil en arquitectura moderna</h3>

<p>Porque desacopla cliente y backend. El cliente habla con una interfaz estable; internamente tú puedes cambiar la implementación de backend con menos fricción.</p>
  `,

  'm6-creating-rest-api': `
<h2>Creación de una REST API</h2>

<p>Crear una API REST implica decidir recursos, rutas, verbos, códigos de respuesta y estructura de datos. No es solo abrir endpoints al azar.</p>

<h3>1. Diseño básico</h3>

<ul>
<li>Recurso: /menu</li>
<li>Recurso individual: /menu/{id}</li>
<li>Colección de pedidos: /orders</li>
</ul>

<h3>2. Códigos que debes usar bien</h3>

<ul>
<li>200 OK</li>
<li>201 Created</li>
<li>400 Bad Request</li>
<li>401 Unauthorized</li>
<li>403 Forbidden</li>
<li>404 Not Found</li>
</ul>
  `,

  'm6-integrating-1': `
<h2>Integración con API Gateway, Parte 1</h2>

<p>La integración define a dónde envía API Gateway la solicitud una vez recibida. Puede ser Lambda, un servicio HTTP, un mock o incluso otro servicio AWS.</p>

<p>La primera decisión es elegir el backend correcto según latencia, lógica, coste y complejidad operativa.</p>
  `,

  'm6-integrating-2': `
<h2>Integración con API Gateway, Parte 2</h2>

<p>Cuando la solicitud viaja al backend, debes decidir qué datos pasas, cómo manejas parámetros de ruta, cabeceras y cuerpo JSON, y cómo formateas la respuesta.</p>

<p>Una integración clara reduce errores y hace la API más predecible.</p>
  `,

  'm6-integrating-3': `
<h2>Integración con API Gateway, Parte 3</h2>

<p>Las transformaciones y validaciones de entrada permiten rechazar solicitudes incorrectas antes de que lleguen al backend. Eso mejora seguridad y reduce trabajo innecesario.</p>
  `,

  'm6-integrating-4': `
<h2>Integración con API Gateway, Parte 4</h2>

<p>El último paso es pensar en resiliencia: qué pasa si el backend falla, cuánto tiempo esperas, qué mensaje devuelves y cómo registras el incidente.</p>
  `,

  'm6-deploying-api': `
<h2>Despliegue de una API</h2>

<p>En API Gateway, definir una API no basta. Debes desplegarla en un stage, como dev, test o prod. Ese stage representa una versión operativa disponible para clientes.</p>

<h3>1. Por qué separar stages</h3>

<ul>
<li>Evitar que pruebas rompan producción.</li>
<li>Comparar configuraciones.</li>
<li>Controlar cambios y rollback.</li>
</ul>
  `,

  'm6-access-1': `
<h2>Control de Acceso a una REST API, Parte 1</h2>

<p>No todas las APIs deben ser públicas. Algunas son abiertas, otras requieren identidad y otras además exigen permisos finos según el recurso.</p>

<p>La primera decisión es si el endpoint necesita autenticación o no.</p>
  `,

  'm6-access-2': `
<h2>Control de Acceso a una REST API, Parte 2</h2>

<p>API Gateway puede integrarse con IAM, Cognito o autorizadores personalizados. La opción correcta depende del tipo de cliente y del modelo de seguridad.</p>
  `,

  'm6-access-3': `
<h2>Control de Acceso a una REST API, Parte 3</h2>

<p>La autenticación comprueba identidad. La autorización decide si esa identidad puede ejecutar esa acción concreta. Una API madura necesita ambas cosas bien diferenciadas.</p>
  `,

  'm6-access-4': `
<h2>Control de Acceso a una REST API, Parte 4</h2>

<p>Además del acceso lógico, conviene aplicar controles de abuso: límites por cliente, cuotas, validación de payload y trazabilidad suficiente para investigar incidentes.</p>
  `,

  'm6-monitoring': `
<h2>Monitorización de una REST API</h2>

<p>Si no mides una API, realmente no sabes si funciona bien. Debes observar latencia, tasa de errores, volumen de tráfico y patrones anómalos.</p>

<h3>1. Señales mínimas</h3>

<ul>
<li>Latencia media y picos.</li>
<li>Errores 4xx y 5xx.</li>
<li>Tasa de invocación.</li>
<li>Logs con contexto suficiente.</li>
</ul>
  `,

  'm6-optimizing': `
<h2>Optimización de API Gateway</h2>

<p>Optimizar no es complicar. Es reducir latencia, limitar coste, mejorar fiabilidad y evitar trabajo innecesario en backend.</p>

<h3>1. Palancas habituales</h3>

<ul>
<li>Caché cuando el patrón lo permite.</li>
<li>Validación temprana para rechazar basura.</li>
<li>Rutas y payloads consistentes.</li>
<li>Backends ligeros y observables.</li>
</ul>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>Una API buena no solo responde. Responde rápido, de forma consistente, con seguridad y con capacidad de diagnóstico.</p>
</div>
  `,

  'm7-intro': `
<h2>Introducción a las Soluciones Serverless Basadas en Eventos</h2>

<p>Serverless no significa que no existan servidores. Significa que tú no los administras de forma directa. AWS se encarga del aprovisionamiento, la capacidad y parte de la operación base.</p>

<h3>1. Cambio de mentalidad</h3>

<p>En lugar de pensar en una máquina siempre encendida esperando tráfico, piensas en funciones que reaccionan cuando sucede algo: una petición HTTP, un archivo nuevo, un mensaje o un cambio en una tabla.</p>

<h3>2. Qué problema resuelve</h3>

<p>Muchas aplicaciones tienen carga irregular. Hay minutos con casi nada y momentos con picos fuertes. Mantener servidores siempre encendidos para absorber esos picos puede ser caro e ineficiente. Serverless te deja pagar por ejecución real y escalar con mucho menos trabajo operativo.</p>

<div class="info-box key">
  <h4>Idea clave</h4>
  <p>Serverless cambia la pregunta de "qué servidor necesito" por "qué evento dispara esta lógica y qué necesita para ejecutarse de forma segura".</p>
</div>

<h3>3. Qué debes vigilar</h3>

<ul>
<li>Diseño sin estado persistente local.</li>
<li>Permisos mínimos por función.</li>
<li>Logs y trazabilidad desde el principio.</li>
<li>Coste por invocación y por duración.</li>
</ul>
  `,

  'm7-student-guide': `
<h2>Guía del Estudiante del Módulo 7</h2>

<p>Este módulo es clave porque une lógica de negocio, permisos, despliegue y observabilidad. Aquí verás cómo una función pequeña puede formar parte de una arquitectura muy poderosa.</p>

<h3>Qué debes salir sabiendo</h3>

<ul>
<li>Dónde encaja Lambda y dónde no.</li>
<li>Cómo se define un handler y cómo se prueba.</li>
<li>Qué permisos necesita una función y dónde se configuran.</li>
<li>Cómo desplegar y observar una función sin convertirla en una caja negra.</li>
</ul>
  `,

  'm7-serverless': `
<h2>Introducción al Cómputo Serverless</h2>

<p>Serverless encaja bien cuando el tráfico es irregular, el equipo quiere reducir carga operativa y la lógica puede dividirse en unidades relativamente pequeñas e independientes.</p>

<h3>1. Ventajas</h3>

<ul>
<li>Pago por uso.</li>
<li>Escalado automático.</li>
<li>Menos administración de servidores.</li>
<li>Integración natural con eventos.</li>
</ul>

<h3>2. Límites</h3>

<ul>
<li>Tiempo de ejecución acotado.</li>
<li>Necesidad de diseño stateless.</li>
<li>Cold starts en algunos escenarios.</li>
<li>Mayor dependencia del ecosistema gestionado.</li>
</ul>

<h3>3. Analogía útil</h3>

<p>Piensa en un cocinero bajo demanda en vez de una cocina abierta toda la noche. Si llega un pedido, aparece, cocina, entrega y desaparece. No pagas por el tiempo muerto, pero debes tener muy claro qué receta ejecuta y con qué ingredientes entra.</p>

<div class="info-box error">
  <h4>Error típico</h4>
  <p>Intentar meter en una sola función un proceso largo, con muchos pasos, estado complejo y demasiadas dependencias. Ahí suele encajar mejor una combinación de funciones, colas y orquestación.</p>
</div>
  `,

  'm7-lambda': `
<h2>Introducción a AWS Lambda</h2>

<p>Lambda ejecuta código cuando se invoca. Tú defines el runtime, el handler, la memoria, el timeout y los permisos mínimos que necesita.</p>

<h3>1. Piezas que debes entender</h3>

<ul>
<li><strong>Handler:</strong> punto de entrada.</li>
<li><strong>Event:</strong> datos de entrada.</li>
<li><strong>Context:</strong> metadatos de ejecución.</li>
<li><strong>Execution role:</strong> permisos que la función puede usar.</li>
</ul>

<div class="info-box key">
  <h4>Idea clave</h4>
  <p>Lambda resuelve muy bien tareas cortas, reactivas y desacopladas. No todo debe meterse en una sola función grande.</p>
</div>

<h3>2. Cómo fluye una invocación</h3>

<ol>
<li>Llega un evento.</li>
<li>AWS prepara el entorno de ejecución si hace falta.</li>
<li>Se ejecuta el handler con el evento.</li>
<li>La función devuelve respuesta o error.</li>
<li>Los logs y métricas quedan disponibles para observación.</li>
</ol>

<h3>3. Qué debes modelar bien</h3>

<p>Una Lambda madura valida entrada, registra contexto suficiente, falla de forma explícita y evita acoplar lógica de negocio con detalles de infraestructura.</p>
  `,

  'm7-invoking': `
<h2>Invocación de Funciones Lambda</h2>

<p>Una función puede invocarse de forma síncrona o asíncrona, según el servicio origen y el tipo de experiencia esperada.</p>

<h3>1. Síncrona</h3>

<p>El cliente espera respuesta inmediata. Ejemplo: API Gateway llama a una Lambda para responder una petición web.</p>

<h3>2. Asíncrona</h3>

<p>El evento se entrega y el emisor no espera el resultado inmediato. Ejemplo: una subida a S3 dispara una Lambda que procesa una imagen.</p>

<h3>3. Por qué importa la diferencia</h3>

<p>Porque cambia la experiencia del usuario, la forma de gestionar errores y el diseño del sistema. En un flujo síncrono, la latencia importa mucho más. En uno asíncrono, importa más la resiliencia, el reintento y la trazabilidad.</p>
  `,

  'm7-permissions': `
<h2>Permisos para Lambda</h2>

<p>Lambda necesita permisos para leer de S3, escribir en DynamoDB, publicar en SNS o consultar secretos. Esos permisos no van dentro del código: van en su role de ejecución.</p>

<h3>1. Regla fundamental</h3>

<p>Concede exactamente las acciones y recursos que la función necesita. Nada más.</p>

<div class="info-box error">
  <h4>Error típico</h4>
  <p>Asignar permisos comodín sobre todos los recursos para "que funcione rápido". Eso resuelve el corto plazo y crea un riesgo serio en producción.</p>
</div>

<h3>2. Ejemplo mental</h3>

<p>Si una función solo debe leer imágenes de un bucket concreto y escribir miniaturas en otro, no necesita acceso total a S3. Necesita acciones y recursos muy concretos.</p>
  `,

  'm7-authoring-config': `
<h2>Autoría y Configuración de Funciones Lambda</h2>

<p>Escribir la función es solo una parte. También debes decidir memoria, timeout, variables de entorno, librerías, logs y estrategia de errores.</p>

<h3>1. Parámetros operativos importantes</h3>

<ul>
<li>Memoria asignada.</li>
<li>Tiempo máximo de ejecución.</li>
<li>Variables de entorno.</li>
<li>Dependencias del runtime.</li>
</ul>

<p>Estos ajustes afectan coste, latencia y estabilidad.</p>

<h3>2. Buenas prácticas</h3>

<ul>
<li>Separar lógica reusable de la envoltura del handler.</li>
<li>Validar siempre el evento de entrada.</li>
<li>No guardar secretos en el código.</li>
<li>Medir antes de aumentar memoria o timeout sin criterio.</li>
</ul>
  `,

  'm7-deploying-lambda': `
<h2>Despliegue de Funciones Lambda</h2>

<p>Una Lambda puede desplegarse manualmente, pero en entornos serios debería versionarse y desplegarse mediante infraestructura como código y pipeline automático.</p>

<h3>1. Por qué versionar</h3>

<p>Porque necesitas saber qué versión está en producción, poder revertir y separar cambios de código de cambios de configuración.</p>

<h3>2. Qué deberías automatizar</h3>

<ul>
<li>Empaquetado de dependencias.</li>
<li>Validación de sintaxis y tests.</li>
<li>Despliegue a un entorno concreto.</li>
<li>Rollback si la verificación falla.</li>
</ul>
  `,

  'm7-monitoring': `
<h2>Monitorización y Depuración para Desarrolladores</h2>

<p>Una función serverless sin observabilidad es difícil de mantener. Debes ver logs, tiempos, errores, número de invocaciones y dependencias asociadas.</p>

<h3>1. Señales mínimas en Lambda</h3>

<ul>
<li>Duración.</li>
<li>Errores.</li>
<li>Throttles.</li>
<li>Concurrencia.</li>
<li>Logs de negocio y de error.</li>
</ul>

<h3>2. Qué debes buscar en un incidente</h3>

<p>Si una función falla, no busques solo el stack trace. Mira también el evento de entrada, el tiempo consumido, el servicio que la invocó, los permisos implicados y si el problema fue funcional o de configuración.</p>
  `,

  'm8-intro': `
<h2>Introducción a Contenedores y Servicios de Contenedores</h2>

<p>Los contenedores resuelven un problema muy común: que una aplicación funcione igual en desarrollo, pruebas y producción. Empaquetan código, dependencias y configuración base de ejecución.</p>

<h3>1. Qué no es un contenedor</h3>

<p>No es una máquina virtual completa. Comparte el kernel del sistema anfitrión y por eso suele ser más ligero y rápido de arrancar.</p>

<h3>2. Qué problema sí resuelve</h3>

<p>Resuelve la inconsistencia entre entornos. Si en desarrollo tienes una versión de librerías y en producción otra, el comportamiento puede cambiar. El contenedor reduce esa variabilidad al encapsular entorno y aplicación.</p>
  `,

  'm8-student-guide': `
<h2>Guía del Estudiante del Módulo 8</h2>

<p>Este módulo te ayuda a distinguir entre construir una imagen, ejecutar un contenedor y desplegarlo sobre un servicio gestionado. Son pasos relacionados, pero no equivalentes.</p>

<h3>Objetivo real del módulo</h3>

<p>No se trata solo de aprender comandos de Docker. Se trata de entender cuándo un contenedor aporta valor frente a otras opciones, y qué responsabilidad operativa aparece cuando lo llevas a producción.</p>
  `,

  'm8-containers': `
<h2>Introducción a los Contenedores</h2>

<p>Un contenedor es una forma estandarizada de empaquetar una aplicación con su entorno. Eso reduce el clásico problema de "en mi máquina funciona".</p>

<h3>1. Beneficios</h3>

<ul>
<li>Consistencia entre entornos.</li>
<li>Portabilidad.</li>
<li>Aislamiento razonable.</li>
<li>Despliegue más predecible.</li>
</ul>

<h3>2. Relación con microservicios</h3>

<p>No todo contenedor implica microservicios, pero los contenedores facilitan dividir aplicaciones en piezas desplegables por separado.</p>
  `,

  'm8-docker-1': `
<h2>Introducción a Docker, Parte 1</h2>

<p>Docker es la herramienta más conocida para construir y ejecutar contenedores. Usa imágenes como plantillas y contenedores como instancias en ejecución.</p>

<h3>1. Conceptos base</h3>

<ul>
<li><strong>Imagen:</strong> plantilla inmutable.</li>
<li><strong>Contenedor:</strong> instancia en ejecución.</li>
<li><strong>Dockerfile:</strong> receta para construir la imagen.</li>
<li><strong>Registry:</strong> lugar donde se almacenan imágenes.</li>
</ul>

<h3>2. Analogía simple</h3>

<p>La imagen es como una receta ya empaquetada. El contenedor es el plato ya preparado y servido. Puedes arrancar varios platos desde la misma receta.</p>
  `,

  'm8-docker-2': `
<h2>Introducción a Docker, Parte 2</h2>

<p>La calidad de un Dockerfile importa mucho. Un archivo pobre genera imágenes grandes, lentas y difíciles de mantener.</p>

<h3>1. Buenas prácticas de Dockerfile</h3>

<ul>
<li>Usar una imagen base adecuada y no excesiva.</li>
<li>Aprovechar capas con orden inteligente.</li>
<li>Exponer solo lo necesario.</li>
<li>No meter secretos dentro de la imagen.</li>
</ul>

<div class="info-box error">
  <h4>Error típico</h4>
  <p>Construir imágenes gigantescas con dependencias innecesarias, credenciales embebidas o pasos desordenados que rompen la reutilización de capas.</p>
</div>
  `,

  'm8-microservices': `
<h2>Uso de Contenedores para Microservicios</h2>

<p>Los contenedores encajan muy bien con microservicios porque permiten empaquetar servicios pequeños, con ciclos de despliegue separados y dependencias propias.</p>

<h3>1. Qué ganas</h3>

<ul>
<li>Despliegue independiente.</li>
<li>Escalado selectivo.</li>
<li>Equipos con mayor autonomía.</li>
</ul>

<h3>2. Qué se complica</h3>

<p>Red, descubrimiento de servicios, observabilidad, seguridad entre servicios y coordinación operativa.</p>

<h3>3. Lección importante</h3>

<p>Dividir en microservicios no es un premio automático. Si el equipo aún no domina despliegue, observabilidad y contratos entre servicios, una división prematura puede empeorar el sistema.</p>
  `,

  'm8-services-1': `
<h2>Introducción a los Servicios de Contenedores de AWS, Parte 1</h2>

<p>AWS ofrece varias formas de ejecutar contenedores: ECS, EKS y también opciones más guiadas como Elastic Beanstalk para ciertos escenarios.</p>

<h3>1. Visión rápida</h3>

<ul>
<li><strong>ECS:</strong> servicio nativo AWS para contenedores.</li>
<li><strong>EKS:</strong> Kubernetes gestionado.</li>
<li><strong>Fargate:</strong> ejecución sin gestionar servidores subyacentes.</li>
</ul>

<h3>2. Pregunta correcta</h3>

<p>No preguntes cuál es el más potente. Pregunta cuál encaja mejor con el tamaño del equipo, la experiencia operativa y el nivel de control que realmente necesitas.</p>
  `,

  'm8-services-2': `
<h2>Introducción a los Servicios de Contenedores de AWS, Parte 2</h2>

<p>Elegir entre ECS, EKS o una opción más simple depende del nivel de control que necesitas y de la complejidad que tu equipo puede operar con seguridad.</p>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>No elijas la opción más compleja por prestigio. Elige la que el equipo pueda mantener bien.</p>
</div>

<h3>3. Criterio práctico</h3>

<p>Si quieres integración natural con AWS y menor complejidad inicial, ECS suele ser un gran punto de partida. Si tu organización ya opera Kubernetes y necesita su ecosistema, EKS puede tener sentido.</p>
  `,

  'm8-eb-1': `
<h2>Despliegue con AWS Elastic Beanstalk, Parte 1</h2>

<p>Elastic Beanstalk abstrae parte de la infraestructura y facilita desplegar aplicaciones sin definir cada recurso manualmente desde el principio.</p>

<p>Es útil para ciertos equipos que quieren velocidad de arranque sin entrar aún en un orquestador más fino.</p>

<h3>1. Cuándo encaja</h3>

<p>Encaja cuando necesitas un camino relativamente guiado para desplegar una aplicación sin asumir todavía toda la complejidad de una plataforma de contenedores más abierta.</p>
  `,

  'm8-eb-2': `
<h2>Despliegue con AWS Elastic Beanstalk, Parte 2</h2>

<p>Debes seguir vigilando salud, variables de entorno, escalado y logs. Que el servicio sea más gestionado no elimina la responsabilidad operativa del equipo.</p>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>Gestionado no significa invisible. Significa que ciertos detalles están abstraídos, pero el resultado sigue siendo tu responsabilidad.</p>
</div>
  `,

  'm9-intro': `
<h2>Introducción al Caché para Escalabilidad</h2>

<p>Cuando una aplicación crece, no basta con tener un backend correcto. También importa cuántas veces repites el mismo trabajo. El caché existe para evitar cálculos y lecturas innecesarias.</p>

<h3>1. Idea simple</h3>

<p>Si cien usuarios piden el mismo menú en pocos segundos, quizá no tenga sentido ir cien veces a la base de datos. Una copia temporal bien gestionada puede responder mucho más rápido y más barato.</p>

<h3>2. Qué debes decidir siempre</h3>

<p>Qué se puede cachear, durante cuánto tiempo, cómo se invalida y qué riesgo asumes si el dato está unos segundos desactualizado.</p>
  `,

  'm9-student-guide': `
<h2>Guía del Estudiante del Módulo 9</h2>

<p>En este módulo aprenderás dos capas distintas de caché: una cerca de la aplicación, como ElastiCache, y otra cerca del usuario, como CloudFront.</p>

<h3>Meta del módulo</h3>

<p>Que distingas claramente entre acelerar acceso a datos internos y acelerar entrega de contenido al borde de la red.</p>
  `,

  'm9-overview-1': `
<h2>Visión General del Caché, Parte 1</h2>

<p>Cachear significa guardar temporalmente una respuesta o dato para reutilizarlo sin recalcularlo o volver a pedirlo al origen.</p>

<h3>1. Beneficios</h3>

<ul>
<li>Menor latencia.</li>
<li>Menor carga en backend.</li>
<li>Menor coste por operación.</li>
<li>Mayor capacidad para absorber picos.</li>
</ul>

<h3>2. Qué tipo de datos suelen encajar</h3>

<p>Catálogos, menús, configuraciones, respuestas muy consultadas y resultados que no cambian continuamente.</p>
  `,

  'm9-overview-2': `
<h2>Visión General del Caché, Parte 2</h2>

<p>El caché no es gratis ni mágico. Introduce retos: invalidación, consistencia, expiración y riesgo de servir datos desactualizados si se diseña mal.</p>

<div class="info-box error">
  <h4>Error típico</h4>
  <p>Cachear sin definir TTL ni estrategia de invalidación. El sistema parece rápido, pero termina mostrando información vieja o incoherente.</p>
</div>

<h3>2. Regla útil</h3>

<p>Cuanto más sensible es el dato a cambios inmediatos, más cuidadoso debes ser con la caché.</p>
  `,

  'm9-elasticache-1': `
<h2>Caché con ElastiCache, Parte 1</h2>

<p>ElastiCache permite almacenar datos de acceso frecuente en memoria, mucho más rápida que una base de datos en disco.</p>

<h3>1. Cuándo encaja</h3>

<ul>
<li>Lecturas repetidas del mismo dato.</li>
<li>Sesiones temporales.</li>
<li>Resultados de consultas costosas.</li>
<li>Datos que toleran cierta temporalidad.</li>
</ul>

<h3>2. Qué ganas realmente</h3>

<p>No solo ganas velocidad. También liberas presión sobre la base de datos y mejoras estabilidad cuando hay ráfagas de tráfico.</p>
  `,

  'm9-elasticache-2': `
<h2>Caché con ElastiCache, Parte 2</h2>

<p>El diseño correcto exige decidir claves, TTL, política de expulsión y qué datos no deben cachearse por sensibilidad o volatilidad.</p>

<p>Una clave mal diseñada o demasiado ambigua puede generar colisiones, lecturas erróneas o dificultad para invalidar exactamente lo que cambió.</p>
  `,

  'm9-cloudfront-1': `
<h2>Caché con CloudFront, Parte 1</h2>

<p>CloudFront acerca el contenido al usuario final usando ubicaciones distribuidas. Es una capa distinta a ElastiCache: aquí el objetivo suele ser reducir latencia global y proteger el origen.</p>

<h3>1. Dónde se nota más</h3>

<p>En imágenes, ficheros estáticos, frontend web y contenidos consumidos desde distintas regiones.</p>
  `,

  'm9-cloudfront-2': `
<h2>Caché con CloudFront, Parte 2</h2>

<p>Se usa mucho con sitios estáticos, imágenes, ficheros descargables y también APIs cuando el patrón lo permite.</p>

<p>Su gran ventaja es que el usuario recibe la respuesta desde una ubicación más cercana, reduciendo tiempo de viaje por red.</p>
  `,

  'm9-cloudfront-3': `
<h2>Caché con CloudFront, Parte 3</h2>

<p>Además de rendimiento, CloudFront añade controles como TLS, integración con WAF y reducción de exposición directa del origen.</p>

<p>Eso convierte a CloudFront en una pieza de rendimiento y también de postura de seguridad.</p>
  `,

  'm9-cloudfront-4': `
<h2>Caché con CloudFront, Parte 4</h2>

<p>La clave está en definir bien políticas de caché, encabezados relevantes y estrategia de invalidación cuando el contenido cambia.</p>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>La pregunta no es solo cuánto tiempo cachear, sino cuánto tiempo puedes tolerar contenido antiguo sin romper la experiencia o el negocio.</p>
</div>
  `,

  'm9-strategies': `
<h2>Estrategias de Caché</h2>

<p>No hay una estrategia única. Debes balancear frescura y rendimiento según el tipo de dato.</p>

<ul>
<li><strong>Cache-aside:</strong> la app consulta caché y, si falla, va al origen y luego rellena.</li>
<li><strong>Write-through:</strong> cada escritura actualiza origen y caché.</li>
<li><strong>TTL fijo:</strong> expira tras un tiempo predefinido.</li>
<li><strong>Invalidación explícita:</strong> se borra cuando sabes que cambió el dato.</li>
</ul>

<h3>2. Cómo elegir</h3>

<p>Depende del coste de recalcular, de la frecuencia de cambio y del daño que produciría servir un dato desactualizado.</p>
  `,

  'm10-intro': `
<h2>Introducción a los Servicios de Mensajería</h2>

<p>Cuando varios componentes de un sistema no necesitan hablar de forma inmediata, la mensajería permite desacoplarlos. Eso mejora resiliencia, absorción de picos y flexibilidad de arquitectura.</p>

<h3>1. Qué problema evita</h3>

<p>Evita que un productor tenga que esperar a que todo el trabajo secundario termine antes de responder. Así reduces bloqueo y repartes carga en el tiempo.</p>
  `,

  'm10-student-guide': `
<h2>Guía del Estudiante del Módulo 10</h2>

<p>En este módulo aprenderás a dejar de pensar todo en tiempo real. Muchas operaciones no necesitan bloquear al usuario: pueden pasar a una cola o propagarse como eventos.</p>

<h3>Objetivo pedagógico</h3>

<p>Que puedas identificar cuándo una tarea debe ser síncrona y cuándo conviene desacoplarla con mensajería.</p>
  `,

  'm10-async-1': `
<h2>Procesamiento Asíncrono, Parte 1</h2>

<p>Procesar de forma asíncrona significa separar el momento en que una solicitud llega del momento en que se completa todo el trabajo asociado.</p>

<p>Ejemplo: el cliente hace un pedido y recibe confirmación rápida; luego el sistema notifica cocina, genera factura y actualiza analítica en segundo plano.</p>

<p>Esto permite que la operación principal responda rápido sin depender de todos los procesos secundarios.</p>
  `,

  'm10-async-2': `
<h2>Procesamiento Asíncrono, Parte 2</h2>

<p>Este enfoque reduce bloqueo, mejora experiencia del usuario y evita que un fallo secundario tumbe la operación principal.</p>

<div class="info-box key">
  <h4>Idea clave</h4>
  <p>Asíncrono no significa menos importante. Significa que el trabajo se desacopla en el tiempo para ganar robustez y flexibilidad.</p>
</div>
  `,

  'm10-introducing-sqs': `
<h2>Introducción a Amazon SQS</h2>

<p>SQS es un servicio de colas gestionadas. Su misión es almacenar mensajes de forma duradera hasta que un consumidor pueda procesarlos.</p>

<h3>1. Qué resuelve</h3>

<ul>
<li>Desacoplamiento entre productor y consumidor.</li>
<li>Absorción de picos.</li>
<li>Reintentos controlados.</li>
<li>Mayor tolerancia a fallos temporales.</li>
</ul>

<h3>2. Qué debes aceptar</h3>

<p>En sistemas basados en colas no siempre hay respuesta inmediata y puede haber reintentos. Por eso la lógica consumidora debe diseñarse con idempotencia y claridad.</p>
  `,

  'm10-sqs-msg-1': `
<h2>Trabajo con Mensajes SQS, Parte 1</h2>

<p>Un productor envía mensajes y un consumidor los procesa. Entre ambos no tiene que haber simultaneidad perfecta.</p>

<p>Eso permite que cada componente avance a su ritmo.</p>

<h3>2. Idea práctica</h3>

<p>La cola funciona como amortiguador. Si llegan cien mensajes rápidos y el consumidor solo puede procesar diez por segundo, la cola absorbe la diferencia.</p>
  `,

  'm10-sqs-msg-2': `
<h2>Trabajo con Mensajes SQS, Parte 2</h2>

<p>Debes entender visibilidad temporal, duplicados posibles y necesidad de idempotencia en consumidores.</p>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>Un consumidor de cola debe estar preparado para reintentos. Procesar dos veces el mismo mensaje no debería romper el sistema.</p>
</div>

<p>Eso obliga a diseñar efectos secundarios con cuidado: por ejemplo, no cobrar dos veces por el mismo pedido.</p>
  `,

  'm10-sqs-config-1': `
<h2>Configuración de Colas SQS, Parte 1</h2>

<p>Configurar una cola implica decidir retención, visibility timeout, dead-letter queue y tipo de cola.</p>

<p>Cada parámetro afecta al comportamiento real ante retrasos, fallos y reintentos.</p>
  `,

  'm10-sqs-config-2': `
<h2>Configuración de Colas SQS, Parte 2</h2>

<p>La dead-letter queue es especialmente valiosa para aislar mensajes problemáticos y analizarlos sin bloquear el flujo principal.</p>

<div class="info-box error">
  <h4>Error típico</h4>
  <p>No configurar una cola de errores y descubrir demasiado tarde que ciertos mensajes fallan una y otra vez sin visibilidad clara.</p>
</div>
  `,

  'm10-introducing-sns': `
<h2>Introducción a Amazon SNS</h2>

<p>SNS sigue un patrón publish/subscribe. Un emisor publica un evento y múltiples suscriptores pueden recibirlo. Es ideal para fan-out.</p>

<p>Eso lo vuelve muy útil cuando un mismo hecho debe disparar varias reacciones independientes.</p>
  `,

  'm10-developing-sns': `
<h2>Desarrollo con Amazon SNS</h2>

<p>SNS permite que un mismo evento se distribuya a varios destinos: colas, funciones, endpoints o notificaciones. Esto es útil cuando un hecho de negocio debe generar varias reacciones independientes.</p>

<h3>Ejemplo</h3>

<p>Se crea un pedido: una suscripción avisa a cocina, otra actualiza analítica y otra lanza una notificación al cliente.</p>
  `,

  'm10-kinesis-1': `
<h2>Introducción a Amazon Kinesis Data Streams, Parte 1</h2>

<p>Kinesis está orientado a flujos continuos de datos, no a colas simples. Piensa en telemetría, eventos de clics, logs o señales en tiempo real.</p>

<p>Su modelo es más adecuado cuando el volumen y la continuidad del flujo son parte central del problema.</p>
  `,

  'm10-kinesis-2': `
<h2>Introducción a Amazon Kinesis Data Streams, Parte 2</h2>

<p>Su utilidad aparece cuando necesitas procesar alto volumen de eventos ordenados o casi en tiempo real, más allá del caso clásico de cola desacoplada.</p>

<h3>Comparación mental rápida</h3>

<p>SQS es excelente para trabajo desacoplado y robusto por mensaje. Kinesis brilla cuando piensas en flujo continuo, shards y procesamiento streaming.</p>
  `,

  'm11-intro': `
<h2>Introducción a la Orquestación de Funciones</h2>

<p>Cuando una tarea de negocio requiere varios pasos, reintentos, decisiones y manejo de errores, una sola función deja de ser suficiente como modelo mental. Necesitas orquestación.</p>

<p>La orquestación hace visible y gobernable un proceso que, de otro modo, quedaría repartido en código suelto y difícil de seguir.</p>
  `,

  'm11-student-guide': `
<h2>Guía del Estudiante del Módulo 11</h2>

<p>Este módulo te enseña a pensar en procesos, no solo en funciones aisladas. Vas a ver cómo construir un flujo visible, controlable y menos frágil.</p>

<h3>Qué debes dominar</h3>

<ul>
<li>Estados y transiciones.</li>
<li>Decisiones condicionales.</li>
<li>Reintentos y manejo de error.</li>
<li>Visibilidad del camino ejecutado.</li>
</ul>
  `,

  'm11-coordinating': `
<h2>Coordinación de Tareas en Aplicaciones Distribuidas</h2>

<p>En sistemas distribuidos, distintas piezas hacen trabajo en momentos diferentes. Coordinar ese trabajo exige saber qué paso va primero, qué hacer si falla algo y cuándo dar el flujo por terminado.</p>

<div class="info-box key">
  <h4>Idea clave</h4>
  <p>Coordinar no es encadenar funciones sin más. Es modelar explícitamente la lógica del proceso y sus salidas posibles.</p>
</div>
  `,

  'm11-introducing-stepfunctions': `
<h2>Introducción a Step Functions</h2>

<p>Step Functions permite definir workflows como una máquina de estados. Esto aporta visibilidad, control de errores, reintentos y trazabilidad del camino seguido.</p>

<p>Su mayor ventaja es sacar la coordinación fuera de funciones dispersas y convertirla en una definición visible y gobernable.</p>
  `,

  'm11-state-types': `
<h2>Tipos de Estado</h2>

<p>Entre los estados más habituales están Task, Choice, Wait, Pass, Succeed y Fail. Cada uno cumple una función distinta dentro del flujo.</p>

<p>Aprender estos estados te da un vocabulario común para describir procesos complejos de forma compacta y precisa.</p>
  `,

  'm11-use-cases': `
<h2>Casos de Uso de Step Functions</h2>

<ul>
<li>Procesamiento de pedidos por etapas.</li>
<li>Aprobaciones con decisiones.</li>
<li>Orquestación de funciones serverless.</li>
<li>Flujos con compensación y reintentos.</li>
</ul>

<p>En todos esos casos hay una idea común: el proceso importa tanto como cada tarea individual.</p>
  `,

  'm11-api': `
<h2>API de Step Functions</h2>

<p>Además del diseñador visual, Step Functions puede iniciarse, consultarse y gestionarse mediante API y SDK, lo que permite integrarlo con otras piezas de la plataforma.</p>

<p>Eso significa que el workflow no es solo un diagrama para humanos: también es un recurso operativo integrable en automatizaciones reales.</p>
  `,

  'm12-intro': `
<h2>Introducción al Desarrollo Seguro de Aplicaciones</h2>

<p>Una aplicación segura no se define solo por cifrar datos. También depende de cómo autenticas usuarios, cómo das permisos, cómo manejas sesiones y cómo proteges la comunicación entre componentes.</p>

<h3>1. Seguridad aplicada</h3>

<p>En este módulo la seguridad deja de ser solo acceso interno a AWS y pasa a tocar la experiencia del usuario final: registro, login, tokens, sesiones y acceso a recursos protegidos.</p>
  `,

  'm12-student-guide': `
<h2>Guía del Estudiante del Módulo 12</h2>

<p>En este módulo conectas varias ideas previas: IAM, tokens, roles temporales y autenticación de usuarios finales. Es uno de los puntos más importantes del curso.</p>

<p>Si esta parte queda clara, empezarás a ver con mucha más nitidez la diferencia entre identidad interna de plataforma e identidad del usuario de una app.</p>
  `,

  'm12-securing-network': `
<h2>Asegurar Conexiones de Red</h2>

<p>La seguridad también vive en tránsito. Debes garantizar que las comunicaciones entre usuario, frontend y backend viajen cifradas y con confianza suficiente sobre identidad del extremo.</p>

<p>Una app puede tener buena lógica de permisos y aun así ser insegura si transmite datos sensibles por canales mal protegidos.</p>
  `,

  'm12-sts-1': `
<h2>Autenticación con AWS STS, Parte 1</h2>

<p>STS emite credenciales temporales. Eso reduce riesgo frente a credenciales permanentes y habilita patrones de acceso más seguros.</p>

<h3>1. Valor práctico</h3>

<p>Las credenciales temporales limitan daño potencial porque caducan y pueden acotarse a un rol y a un contexto concreto.</p>
  `,

  'm12-sts-2': `
<h2>Autenticación con AWS STS, Parte 2</h2>

<p>STS es clave en acceso cross-account, asunción de roles y automatización con privilegios temporales y auditables.</p>

<p>Entender STS es entender por qué AWS favorece acceso efímero y federado sobre claves largas repartidas por el sistema.</p>
  `,

  'm12-cognito-1': `
<h2>Autenticación con Amazon Cognito, Parte 1</h2>

<p>Cognito gestiona usuarios finales: registro, inicio de sesión, recuperación de contraseña y emisión de tokens.</p>

<h3>1. Qué resuelve</h3>

<p>Evita que tengas que construir desde cero un sistema completo de usuarios, flujos de autenticación y tokens para aplicaciones modernas.</p>
  `,

  'm12-cognito-2': `
<h2>Autenticación con Amazon Cognito, Parte 2</h2>

<p>El valor real aparece cuando conectas identidad del usuario con acceso a recursos protegidos, roles y comportamiento de la aplicación.</p>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>Autenticación te dice quién entra. Autorización decide qué puede hacer una vez dentro.</p>
</div>
  `,

  'm13-intro': `
<h2>Introducción a la Automatización de Despliegues</h2>

<p>Desplegar manualmente es lento, propenso a errores y difícil de auditar. El objetivo de CI/CD es hacer el camino a producción repetible, observable y seguro.</p>

<p>El despliegue deja de ser un ritual artesanal y pasa a ser un proceso versionado y verificable.</p>
  `,

  'm13-student-guide': `
<h2>Guía del Estudiante del Módulo 13</h2>

<p>Este módulo cierra el círculo del desarrollo cloud: ya no basta con programar. Debes poder integrar, probar y desplegar con disciplina.</p>

<h3>Qué debes interiorizar</h3>

<ul>
<li>Que cada cambio debería seguir un camino reproducible.</li>
<li>Que probar antes de desplegar no es opcional.</li>
<li>Que la infraestructura también debe versionarse.</li>
</ul>
  `,

  'm13-devops': `
<h2>Introducción a DevOps</h2>

<p>DevOps no es solo una colección de herramientas. Es una forma de trabajar basada en colaboración entre desarrollo y operaciones, automatización y mejora continua.</p>

<p>Su objetivo no es desplegar más por desplegar, sino reducir fricción entre construir, operar y aprender del software en producción.</p>
  `,

  'm13-code-services': `
<h2>Servicios AWS para CI/CD</h2>

<p>AWS ofrece servicios para orquestar el flujo completo desde el cambio de código hasta el despliegue: repositorio, compilación, pruebas y publicación.</p>

<p>Lo importante no es memorizar nombres, sino visualizar el pipeline como una cadena de confianza.</p>
  `,

  'm13-cloudformation': `
<h2>Despliegue con AWS CloudFormation</h2>

<p>CloudFormation permite describir infraestructura como código. Así el entorno deja de ser una colección de clics irrepetibles y pasa a ser una definición versionada.</p>

<div class="info-box key">
  <h4>Idea clave</h4>
  <p>La infraestructura como código convierte la plataforma en algo revisable, repetible y auditable, igual que el resto del software.</p>
</div>
  `,

  'm13-sam': `
<h2>Despliegue con AWS SAM</h2>

<p>SAM simplifica la definición y despliegue de aplicaciones serverless sobre CloudFormation, añadiendo sintaxis más directa para funciones, eventos y APIs.</p>

<p>Es especialmente útil cuando el núcleo de la solución gira alrededor de Lambda, API Gateway y recursos serverless relacionados.</p>
  `,

  'm14-student-guide': `
<h2>Guía del Estudiante del Módulo 14</h2>

<p>Este módulo final sirve para consolidar, conectar conceptos y orientar la preparación a certificación. No añade tanto contenido nuevo como marco de repaso estratégico.</p>

<p>La meta es pasar de conocimiento fragmentado a visión integrada del recorrido completo.</p>
  `,

  'm14-certs': `
<h2>Certificaciones y Recursos</h2>

<p>Una certificación no sustituye experiencia, pero puede ayudarte a estructurar estudio, validar fundamentos y comunicar nivel de base a terceros.</p>

<p>Su valor real aumenta cuando puedes justificar tus respuestas con criterio técnico y ejemplos de arquitectura.</p>
  `,

  'm14-more-resources': `
<h2>Recursos Adicionales de Certificación</h2>

<p>Los mejores recursos son los que combinan teoría, práctica y autoevaluación honesta. No conviene preparar examen solo con preguntas memorizadas.</p>

<ul>
<li>Resúmenes conceptuales.</li>
<li>Laboratorios o prácticas.</li>
<li>Comparativas entre servicios parecidos.</li>
<li>Preguntas explicadas, no solo corregidas.</li>
</ul>
  `,

  'm14-preparation': `
<h2>Preparación para Certificación</h2>

<p>Prepararte bien significa repasar principios, comparar servicios parecidos, entender trade-offs y ser capaz de justificar por qué elegirías una opción y no otra.</p>

<div class="info-box remember">
  <h4>Recuerda</h4>
  <p>Si entiendes el porqué de cada servicio, el examen se vuelve mucho más fácil que si intentas memorizar todo como una lista aislada.</p>
</div>

<h3>1. Estrategia útil</h3>

<ol>
<li>Repasa por dominios, no por diapositivas sueltas.</li>
<li>Compara servicios que suelen confundirse.</li>
<li>Practica explicando decisiones, no solo marcando respuestas.</li>
</ol>
  `,

  'sandbox': `
<h2>Sandbox</h2>

<p>La sandbox es el lugar para experimentar, equivocarte y contrastar ideas. Su mayor valor está en probar variaciones y observar consecuencias sin presión de evaluación formal.</p>

<p>Usa este espacio para responder preguntas del tipo: qué pasa si cambio la clave, si quito un permiso, si bajo el TTL o si intento desacoplar este flujo con una cola.</p>
  `,

  'course-resources': `
<h2>Recursos del Curso</h2>

<p>Este apartado reúne materiales de repaso, enlaces y piezas complementarias. Úsalo como apoyo, no como sustituto del estudio secuencial.</p>

<p>Un recurso es bueno cuando te ayuda a conectar conceptos, no cuando te ofrece una lista plana de definiciones.</p>
  `,

  'feedback': `
<h2>Feedback</h2>

<p>Dar feedback útil sobre el curso implica señalar qué explicación aclaró un concepto, qué laboratorio fue más realista y dónde todavía hay fricción pedagógica.</p>

<p>El mejor feedback no dice solo "me gustó" o "me costó". Explica qué parte funcionó, qué parte no y por qué.</p>
  `,

  'badges-certificates': `
<h2>Badges y Certificados de Finalización</h2>

<p>Estas credenciales tienen sentido cuando representan aprendizaje real. Lo importante no es coleccionarlas, sino poder respaldarlas con criterio técnico y práctica.</p>

<p>Piensa en ellas como un reflejo de una trayectoria, no como el objetivo final.</p>
  `,

  'claim-badge': `
<h2>Claim your badge</h2>

<p>Reclamar una insignia puede ser útil como prueba visible de progreso, siempre que vaya acompañada de comprensión y capacidad de explicar lo aprendido.</p>

<p>Si puedes contar con claridad qué construiste, qué servicios conectaste y qué decisiones de diseño tomaste, la insignia tendrá mucho más valor.</p>
  `
};
