import { useEffect, useMemo, useState } from 'react';
import Modal from '../Common/Modal';
import { isValidS3BucketName, normalize, validateDockerfile } from '../../utils/validators';

function LabShell({ title, objective, done, onReset, checkpoints, debrief, children }) {
  return (
    <section className="panel fade-up" style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
        <div>
          <div className="badge">Laboratorio inmersivo</div>
          <h2 style={{ marginTop: 8 }}>{title}</h2>
          <p style={{ color: 'var(--text-soft)', margin: '8px 0 0' }}>{objective}</p>
        </div>
        <div className="stack" style={{ justifyItems: 'end' }}>
          <span className="pill">{done ? 'Completado' : 'En progreso'}</span>
          <button className="btn" onClick={onReset}>Reiniciar</button>
        </div>
      </div>
      {(checkpoints?.length || debrief?.length) ? (
        <div className="lab-intro-grid" style={{ marginTop: 14 }}>
          {checkpoints?.length ? (
            <div className="lab-callout cool">
              <div className="section-caption">Checkpoint de interpretación</div>
              <strong>Qué deberías ir pensando mientras ejecutas</strong>
              <ul className="meta-list" style={{ marginTop: 8, marginBottom: 0 }}>
                {checkpoints.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ) : null}
          {debrief?.length ? (
            <div className="lab-callout safe">
              <div className="section-caption">Debrief rápido</div>
              <strong>Preguntas para comprobar comprensión</strong>
              <ul className="meta-list" style={{ marginTop: 8, marginBottom: 0 }}>
                {debrief.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}
      <div style={{ marginTop: 14 }}>{children}</div>
    </section>
  );
}

function TerminalLab({ config, onComplete, draft, onDraftSave }) {
  const [history, setHistory] = useState(() => draft?.history || ['Bienvenido a AWS CloudShell simulator.']);
  const [input, setInput] = useState(() => draft?.input || '');
  const [step, setStep] = useState(() => draft?.step || 0);

  const current = config.steps[step];
  const done = step >= config.steps.length;

  useEffect(() => {
    onDraftSave?.({ started: true, history, input, step });
  }, [history, input, step, onDraftSave]);

  const submit = () => {
    const cmd = normalize(input);
    const expected = normalize(current.expected);
    setHistory((prev) => [...prev, `$ ${input}`]);

    if (cmd === expected) {
      setHistory((prev) => [...prev, current.output, 'Comando correcto.']);
      const next = step + 1;
      setStep(next);
      if (next >= config.steps.length) onComplete();
    } else {
      setHistory((prev) => [...prev, `Error: comando no valido para este paso. Pista: ${current.instruction}`]);
    }
    setInput('');
  };

  return (
    <LabShell title={config.title} objective={config.objective} done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setStep(0); setHistory(['Laboratorio reiniciado.']); }}>
      {!done && <div className="card">Paso {step + 1}: {current.instruction}</div>}
      <pre style={{ minHeight: 220, marginTop: 12 }}>{history.join('\n')}</pre>
      <div style={{ display: 'flex', gap: 8 }}>
        <input className="input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Escribe comando" />
        <button className="btn primary" onClick={submit} disabled={!input.trim() || done}>Ejecutar</button>
      </div>
    </LabShell>
  );
}

function S3Lab({ config, onComplete, draft, onDraftSave }) {
  const [bucket, setBucket] = useState(() => draft?.bucket || '');
  const [publicAccessBlock, setPublicAccessBlock] = useState(() => draft?.publicAccessBlock || false);
  const [objectName, setObjectName] = useState(() => draft?.objectName || 'logo.png');
  const [policySafe, setPolicySafe] = useState(() => draft?.policySafe || false);
  const [message, setMessage] = useState(() => draft?.message || '');

  const done = isValidS3BucketName(bucket) && publicAccessBlock && objectName.trim().length > 0 && policySafe;
  useEffect(() => { if (done) onComplete(); }, [done, onComplete]);
  useEffect(() => {
    onDraftSave?.({ started: true, bucket, publicAccessBlock, objectName, policySafe, message });
  }, [bucket, publicAccessBlock, objectName, policySafe, message, onDraftSave]);

  return (
    <LabShell title={config.title} objective="Crear bucket valido, asegurar acceso y simular objeto y politica." done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setBucket(''); setPublicAccessBlock(false); setObjectName('logo.png'); setPolicySafe(false); setMessage(''); }}>
      <div className="stack">
        <div className="card">
          <label>Nombre del bucket</label>
          <input className="input" value={bucket} onChange={(e) => setBucket(e.target.value)} placeholder="mi-bucket-cafe-2026" />
          <small style={{ color: isValidS3BucketName(bucket) ? 'var(--aws-green)' : 'var(--text-dim)' }}>
            {bucket ? (isValidS3BucketName(bucket) ? 'Nombre valido.' : 'Debe ser minusculas, numeros, guion o punto, y unico.') : 'Introduce un nombre.'}
          </small>
        </div>
        <div className="card">
          <label style={{ display: 'flex', gap: 8 }}>
            <input type="checkbox" checked={publicAccessBlock} onChange={(e) => setPublicAccessBlock(e.target.checked)} />
            Bloquear acceso publico
          </label>
          <label style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <input type="checkbox" checked={policySafe} onChange={(e) => setPolicySafe(e.target.checked)} />
            Politica segura (sin Principal * para escritura)
          </label>
          <input className="input" value={objectName} onChange={(e) => setObjectName(e.target.value)} style={{ marginTop: 8 }} />
          <button className="btn" style={{ marginTop: 8 }} onClick={() => setMessage(publicAccessBlock ? `Objeto ${objectName} subido en modo privado.` : 'Riesgo: antes bloquea acceso publico.')}>Subir objeto</button>
          {message && <p style={{ color: 'var(--text-soft)' }}>{message}</p>}
        </div>
      </div>
    </LabShell>
  );
}

function DynamoLab({ config, onComplete, draft, onDraftSave }) {
  const [table, setTable] = useState(() => draft?.table || '');
  const [pk, setPk] = useState(() => draft?.pk || '');
  const [itemJson, setItemJson] = useState(() => draft?.itemJson || '{"PedidoID":"P-100","Cafe":"Latte","Precio":3.2}');
  const [queryKey, setQueryKey] = useState(() => draft?.queryKey || 'P-100');
  const [items, setItems] = useState(() => draft?.items || []);
  const [feedback, setFeedback] = useState(() => draft?.feedback || '');

  const created = table.trim().length > 2 && pk.trim().length > 0;
  const hasItem = items.length > 0;
  const queried = hasItem && items.some((i) => i[pk] === queryKey);
  const done = created && hasItem && queried;
  useEffect(() => { if (done) onComplete(); }, [done, onComplete]);
  useEffect(() => {
    onDraftSave?.({ started: true, table, pk, itemJson, queryKey, items, feedback });
  }, [table, pk, itemJson, queryKey, items, feedback, onDraftSave]);

  const putItem = () => {
    try {
      const parsed = JSON.parse(itemJson);
      if (!(pk in parsed)) {
        setFeedback(`El item debe incluir la clave primaria ${pk}.`);
        return;
      }
      setItems((prev) => [...prev, parsed]);
      setFeedback('Item insertado correctamente.');
    } catch {
      setFeedback('JSON invalido para PutItem.');
    }
  };

  return (
    <LabShell title={config.title} objective="Crear tabla, definir clave primaria, insertar y consultar datos." done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setTable(''); setPk(''); setItems([]); setFeedback(''); }}>
      <div className="stack">
        <div className="card">
          <div className="kv">
            <span>Tabla</span><input className="input" value={table} onChange={(e) => setTable(e.target.value)} />
            <span>Clave primaria</span><input className="input" value={pk} onChange={(e) => setPk(e.target.value)} />
            <span>Índice secundario</span><span style={{ color: 'var(--text-soft)' }}>Simulado: GSI por café para búsquedas por tipo</span>
          </div>
        </div>
        <div className="card">
          <textarea className="textarea" rows={5} value={itemJson} onChange={(e) => setItemJson(e.target.value)} />
          <button className="btn" onClick={putItem} style={{ marginTop: 8 }}>PutItem</button>
        </div>
        <div className="card">
          <input className="input" value={queryKey} onChange={(e) => setQueryKey(e.target.value)} placeholder="Valor clave" />
          <div style={{ marginTop: 8 }}>
            {queried ? 'Query OK: item encontrado.' : 'Query pendiente: inserta datos y consulta por clave primaria.'}
          </div>
          <small style={{ color: 'var(--text-dim)' }}>Visualización de particiones: {Math.max(1, Math.ceil(items.length / 2))} partición(es) virtual(es).</small>
        </div>
        {feedback && <div className="card">{feedback}</div>}
      </div>
    </LabShell>
  );
}

function ApiGatewayLab({ config, onComplete, draft, onDraftSave }) {
  const [route, setRoute] = useState(() => draft?.route || '/menu');
  const [method, setMethod] = useState(() => draft?.method || 'GET');
  const [integration, setIntegration] = useState(() => draft?.integration || 'lambda-menu');
  const [auth, setAuth] = useState(() => draft?.auth || 'NONE');
  const [deployed, setDeployed] = useState(() => draft?.deployed || false);
  const [invocations, setInvocations] = useState(() => draft?.invocations || 0);
  const done = route.startsWith('/') && integration && deployed && invocations > 0;
  const authLabel = auth === 'NONE' ? 'Pública' : auth === 'IAM' ? 'IAM' : 'Cognito';

  useEffect(() => { if (done) onComplete(); }, [done, onComplete]);
  useEffect(() => {
    onDraftSave?.({ started: true, route, method, integration, auth, deployed, invocations });
  }, [route, method, integration, auth, deployed, invocations, onDraftSave]);

  return (
    <LabShell title={config.title} objective="Crear ruta, método, integración, autorización y desplegar un stage." done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setRoute('/menu'); setMethod('GET'); setIntegration('lambda-menu'); setAuth('NONE'); setDeployed(false); setInvocations(0); }}>
      <div className="stack">
        <div className="sim-stage">
          <div className="section-caption">Vista del flujo</div>
          <div className="sim-flow-row">
            <div className={`sim-node ${invocations > 0 ? 'success' : 'active'}`}>
              <div className="sim-node-title"><strong>Cliente</strong><div className="sim-node-icon">🌐</div></div>
              <div className="sim-mini">Solicita {method} {route}</div>
              <div className="sim-status-pills"><span className="pill">Solicitud</span></div>
            </div>
            <div className={`sim-node ${route.startsWith('/') ? 'active' : ''} ${deployed ? 'success' : ''}`}>
              <div className="sim-node-title"><strong>API Gateway</strong><div className="sim-node-icon">🚪</div></div>
              <div className="sim-mini">Stage {deployed ? 'dev desplegado' : 'pendiente de despliegue'}</div>
              <div className="sim-status-pills"><span className="pill">{method}</span><span className="pill">{route}</span></div>
            </div>
            <div className={`sim-node ${auth !== 'NONE' ? 'active' : ''} ${deployed ? 'success' : ''}`}>
              <div className="sim-node-title"><strong>Acceso</strong><div className="sim-node-icon">🔐</div></div>
              <div className="sim-mini">Modo de autorización</div>
              <div className="sim-status-pills"><span className="pill">{authLabel}</span></div>
            </div>
            <div className={`sim-node ${integration ? 'active' : ''} ${invocations > 0 ? 'success' : ''}`}>
              <div className="sim-node-title"><strong>Backend</strong><div className="sim-node-icon">🧠</div></div>
              <div className="sim-mini">Integración actual</div>
              <div className="sim-status-pills"><span className="pill">{integration || 'pendiente'}</span></div>
            </div>
          </div>
        </div>
        <div className="card kv">
          <span>Ruta</span><input className="input" value={route} onChange={(e) => setRoute(e.target.value)} />
          <span>Método</span><select className="select" value={method} onChange={(e) => setMethod(e.target.value)}><option>GET</option><option>POST</option></select>
          <span>Integración backend</span><input className="input" value={integration} onChange={(e) => setIntegration(e.target.value)} />
          <span>Autorización</span><select className="select" value={auth} onChange={(e) => setAuth(e.target.value)}><option>NONE</option><option>IAM</option><option>COGNITO</option></select>
        </div>
        <div className="card sim-grid two">
          <div className="sim-kv">
            <strong>Estado operativo</strong>
            <div className="sim-status-pills">
              <span className="pill">{deployed ? 'Stage activo' : 'Pendiente de despliegue'}</span>
              <span className="pill">Invocaciones {invocations}</span>
            </div>
            <p style={{ color: 'var(--text-soft)', margin: 0 }}>Flujo: Cliente {'->'} API Gateway {'->'} {integration || 'backend'} {'->'} Respuesta {deployed ? '200/flujo listo' : 'pendiente'}.</p>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          <button className="btn primary" onClick={() => setDeployed(true)}>Desplegar stage dev</button>
          <button className="btn" onClick={() => deployed && setInvocations((v) => v + 1)}>Probar invocación</button>
          </div>
        </div>
      </div>
    </LabShell>
  );
}

function LambdaPythonLab({ config, onComplete, draft, onDraftSave }) {
  const starter = "def lambda_handler(event, context):\n    nombre = event.get('nombre', 'mundo')\n    return {'statusCode': 200, 'body': f'Hola {nombre}'}";
  const [code, setCode] = useState(() => draft?.code || starter);
  const [eventJson, setEventJson] = useState(() => draft?.eventJson || '{"nombre":"Ana"}');
  const [logs, setLogs] = useState(() => draft?.logs || ['Lambda runtime listo.']);
  const [running, setRunning] = useState(false);

  const done = logs.some((l) => l.includes('statusCode'));

  useEffect(() => { if (done) onComplete(); }, [done, onComplete]);
  useEffect(() => {
    onDraftSave?.({ started: true, code, eventJson, logs });
  }, [code, eventJson, logs, onDraftSave]);

  async function runCode() {
    setRunning(true);
    try {
      let pyodide = window.__labPyodide;
      if (!pyodide) {
        if (!window.loadPyodide) {
          await new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
            s.onload = resolve;
            s.onerror = reject;
            document.body.appendChild(s);
          });
        }
        pyodide = await window.loadPyodide();
        window.__labPyodide = pyodide;
      }

      const parsedEvent = JSON.parse(eventJson);
      pyodide.globals.set('input_event', parsedEvent);
      const runner = `${code}\nresult = lambda_handler(input_event, None)\nresult`;
      const out = pyodide.runPython(runner);
      setLogs((prev) => [...prev, `OK -> ${JSON.stringify(out.toJs ? out.toJs() : out)}`]);
    } catch (err) {
      setLogs((prev) => [...prev, `ERROR -> ${String(err)}`]);
    } finally {
      setRunning(false);
    }
  }

  return (
    <LabShell title={config.title} objective="Editar handler, probar eventos JSON y revisar logs/errores." done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setCode(starter); setEventJson('{"nombre":"Ana"}'); setLogs(['Lambda runtime listo.']); }}>
      <div className="stack">
        <textarea className="textarea" rows={8} value={code} onChange={(e) => setCode(e.target.value)} />
        <textarea className="textarea" rows={4} value={eventJson} onChange={(e) => setEventJson(e.target.value)} />
        <div>
          <button className="btn primary" onClick={runCode} disabled={running}>{running ? 'Ejecutando...' : 'Invocar Lambda'}</button>
        </div>
        <pre>{logs.join('\n')}</pre>
      </div>
    </LabShell>
  );
}

function DockerLab({ config, onComplete, draft, onDraftSave }) {
  const base = 'FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nEXPOSE 3000\nCMD ["npm", "start"]';
  const [dockerfile, setDockerfile] = useState(() => draft?.dockerfile || base);
  const [buildLog, setBuildLog] = useState(() => draft?.buildLog || []);
  const validation = useMemo(() => validateDockerfile(dockerfile), [dockerfile]);
  const done = validation.ok && buildLog.includes('Container running on :3000');
  useEffect(() => { if (done) onComplete(); }, [done, onComplete]);
  useEffect(() => {
    onDraftSave?.({ started: true, dockerfile, buildLog });
  }, [dockerfile, buildLog, onDraftSave]);

  const build = () => {
    if (!validation.ok) {
      setBuildLog(['Build failed: faltan instrucciones obligatorias.']);
      return;
    }
    setBuildLog(['Step 1/6 FROM ... OK', 'Step 2/6 WORKDIR ... OK', 'Image built: cafe-web:v1']);
  };

  const run = () => {
    if (!validation.ok) {
      setBuildLog((prev) => [...prev, 'Run blocked: Dockerfile inválido.']);
      return;
    }
    setBuildLog((prev) => [...prev, 'Mapping ports 3000:3000', 'Container running on :3000']);
  };

  return (
    <LabShell title={config.title} objective="Construir Dockerfile correcto y simular build/run." done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setDockerfile(base); setBuildLog([]); }}>
      <div className="stack">
        <textarea className="textarea" rows={10} value={dockerfile} onChange={(e) => setDockerfile(e.target.value)} />
        <div className="card">Validaciones: {validation.checks.map((c) => `${c.id}:${c.ok ? 'ok' : 'x'}`).join(' | ')}</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" onClick={build}>Build</button>
          <button className="btn primary" onClick={run}>Run</button>
        </div>
        <pre>{buildLog.join('\n')}</pre>
      </div>
    </LabShell>
  );
}

function ManagedContainersLab({ config, onComplete, draft, onDraftSave }) {
  const [service, setService] = useState(() => draft?.service || 'ECS Fargate');
  const [desired, setDesired] = useState(() => draft?.desired || 2);
  const [cpu, setCpu] = useState(() => draft?.cpu || '0.5');
  const [mem, setMem] = useState(() => draft?.mem || '1');
  const [healthy, setHealthy] = useState(() => draft?.healthy || false);
  const [envReady, setEnvReady] = useState(() => draft?.envReady || false);
  const done = desired >= 2 && healthy && envReady;
  useEffect(() => { if (done) onComplete(); }, [done, onComplete]);
  useEffect(() => {
    onDraftSave?.({ started: true, service, desired, cpu, mem, healthy, envReady });
  }, [service, desired, cpu, mem, healthy, envReady, onDraftSave]);

  return (
    <LabShell title={config.title} objective="Configurar despliegue en servicio gestionado, salud y escalado." done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setService('ECS Fargate'); setDesired(2); setCpu('0.5'); setMem('1'); setHealthy(false); setEnvReady(false); }}>
      <div className="card kv">
        <span>Servicio</span><select className="select" value={service} onChange={(e) => setService(e.target.value)}><option>ECS Fargate</option><option>Elastic Beanstalk</option></select>
        <span>Desired tasks</span><input className="input" type="number" min="1" value={desired} onChange={(e) => setDesired(Number(e.target.value))} />
        <span>CPU vCPU</span><input className="input" value={cpu} onChange={(e) => setCpu(e.target.value)} />
        <span>Memoria GB</span><input className="input" value={mem} onChange={(e) => setMem(e.target.value)} />
      </div>
      <div className="card" style={{ marginTop: 10 }}>
        <label style={{ display: 'flex', gap: 8 }}><input type="checkbox" checked={envReady} onChange={(e) => setEnvReady(e.target.checked)} />Variables de entorno configuradas</label>
        <label style={{ display: 'flex', gap: 8 }}><input type="checkbox" checked={healthy} onChange={(e) => setHealthy(e.target.checked)} />Health checks en verde</label>
      </div>
    </LabShell>
  );
}

function CacheLab({ config, onComplete, draft, onDraftSave }) {
  const [ttl, setTtl] = useState(() => draft?.ttl || 5);
  const [cache, setCache] = useState(() => draft?.cache || {});
  const [time, setTime] = useState(() => draft?.time || 0);
  const [stats, setStats] = useState(() => draft?.stats || { hit: 0, miss: 0 });

  const request = (key) => {
    const entry = cache[key];
    if (entry && entry.exp > time) {
      setStats((s) => ({ ...s, hit: s.hit + 1 }));
      return;
    }
    setStats((s) => ({ ...s, miss: s.miss + 1 }));
    setCache((prev) => ({ ...prev, [key]: { value: `menu-${time}`, exp: time + Number(ttl) } }));
  };

  const done = stats.hit >= 2 && stats.miss >= 1;
  useEffect(() => { if (done) onComplete(); }, [done, onComplete]);
  useEffect(() => {
    onDraftSave?.({ started: true, ttl, cache, time, stats });
  }, [ttl, cache, time, stats, onDraftSave]);

  return (
    <LabShell title={config.title} objective="Visualizar hit/miss, TTL y mejora de rendimiento." done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setTtl(5); setCache({}); setTime(0); setStats({ hit: 0, miss: 0 }); }}>
      <div className="card kv">
        <span>TTL (segundos virtuales)</span><input className="input" type="number" min="1" value={ttl} onChange={(e) => setTtl(Number(e.target.value))} />
        <span>Reloj virtual</span><span>{time}s</span>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
        <button className="btn" onClick={() => request('menu')}>Solicitar menu</button>
        <button className="btn" onClick={() => setTime((t) => t + 3)}>+3s</button>
      </div>
      <div className="card" style={{ marginTop: 10 }}>Hits: {stats.hit} | Miss: {stats.miss}</div>
    </LabShell>
  );
}

function CloudFrontLab({ config, onComplete, draft, onDraftSave }) {
  const [ttl, setTtl] = useState(() => draft?.ttl || '3600');
  const [httpsOnly, setHttpsOnly] = useState(() => draft?.httpsOnly || false);
  const [waf, setWaf] = useState(() => draft?.waf || false);
  const [invalidated, setInvalidated] = useState(() => draft?.invalidated || false);
  const done = Number(ttl) >= 60 && httpsOnly && waf && invalidated;
  useEffect(() => { if (done) onComplete(); }, [done, onComplete]);
  useEffect(() => {
    onDraftSave?.({ started: true, ttl, httpsOnly, waf, invalidated });
  }, [ttl, httpsOnly, waf, invalidated, onDraftSave]);

  return (
    <LabShell title={config.title} objective="Definir cache policy, seguridad básica e invalidación." done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setTtl('3600'); setHttpsOnly(false); setWaf(false); setInvalidated(false); }}>
      <div className="stack">
        <div className="card kv">
          <span>Default TTL</span><input className="input" value={ttl} onChange={(e) => setTtl(e.target.value)} />
          <span>Viewer protocol</span><label><input type="checkbox" checked={httpsOnly} onChange={(e) => setHttpsOnly(e.target.checked)} /> Redirect HTTP to HTTPS</label>
          <span>WAF</span><label><input type="checkbox" checked={waf} onChange={(e) => setWaf(e.target.checked)} /> Activar regla basica</label>
        </div>
        <button className="btn" onClick={() => setInvalidated(true)}>Invalidar /index.html</button>
      </div>
    </LabShell>
  );
}

function MessagingLab({ config, onComplete, draft, onDraftSave }) {
  const [published, setPublished] = useState(() => draft?.published || 0);
  const [queued, setQueued] = useState(() => draft?.queued || 0);
  const [processed, setProcessed] = useState(() => draft?.processed || 0);
  const [retries, setRetries] = useState(() => draft?.retries || 0);
  const done = published >= 1 && queued >= 1 && processed >= 1;
  useEffect(() => { if (done) onComplete(); }, [done, onComplete]);
  useEffect(() => {
    onDraftSave?.({ started: true, published, queued, processed, retries });
  }, [published, queued, processed, retries, onDraftSave]);

  const publish = () => {
    setPublished((v) => v + 1);
    setQueued((v) => v + 2);
  };
  const consume = () => {
    if (queued <= 0) return;
    const fail = Math.random() < 0.25;
    if (fail) {
      setRetries((v) => v + 1);
      return;
    }
    setQueued((v) => v - 1);
    setProcessed((v) => v + 1);
  };

  return (
    <LabShell title={config.title} objective="Simular flujo SNS -> SQS -> consumidor con fan-out y reintentos." done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setPublished(0); setQueued(0); setProcessed(0); setRetries(0); }}>
      <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        <div>Publicador SNS: {published}</div>
        <div>Cola SQS: {queued}</div>
        <div>Consumidor: {processed}</div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
        <button className="btn" onClick={publish}>Publicar evento</button>
        <button className="btn primary" onClick={consume}>Consumir mensaje</button>
      </div>
      <p style={{ color: 'var(--text-soft)' }}>Reintentos: {retries}</p>
    </LabShell>
  );
}

function StepFunctionsLab({ config, onComplete, draft, onDraftSave }) {
  const [states, setStates] = useState(() => draft?.states || ['ValidarPedido', 'Cobrar', 'Notificar']);
  const [hasChoice, setHasChoice] = useState(() => draft?.hasChoice || false);
  const [executed, setExecuted] = useState(() => draft?.executed || false);
  const done = states.length >= 3 && hasChoice && executed;
  const visibleStates = hasChoice ? [...states.slice(0, 1), 'Choice: ¿hay stock?', ...states.slice(1)] : states;
  useEffect(() => { if (done) onComplete(); }, [done, onComplete]);
  useEffect(() => {
    onDraftSave?.({ started: true, states, hasChoice, executed });
  }, [states, hasChoice, executed, onDraftSave]);

  return (
    <LabShell title={config.title} objective="Construir un workflow, agregar una decisión y ejecutar el flujo." done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setStates(['ValidarPedido', 'Cobrar', 'Notificar']); setHasChoice(false); setExecuted(false); }}>
      <div className="stack">
        <div className="sim-stage">
          <div className="section-caption">Workflow visual</div>
          <div className="workflow-strip">
            {visibleStates.map((stateName, index) => (
              <>
                <div key={stateName} className={`workflow-state ${executed ? 'done' : ''} ${stateName.startsWith('Choice') ? 'choice' : ''}`}>
                  <div className="section-caption">Estado {index + 1}</div>
                  <strong>{stateName}</strong>
                  <div className="sim-mini">{executed ? 'Recorrido ejecutado' : 'Pendiente de ejecución'}</div>
                </div>
                {index < visibleStates.length - 1 ? <span key={`${stateName}-arrow`} className="workflow-arrow">→</span> : null}
              </>
            ))}
          </div>
        </div>
        <div className="sim-grid two">
          <div className="card">
            <strong>Definición del flujo</strong>
            <p style={{ color: 'var(--text-soft)' }}>Estados actuales: {states.join(' -> ')}</p>
            <div className="sim-status-pills">
              <span className="pill">{states.length} estados base</span>
              <span className="pill">{hasChoice ? 'Con decisión' : 'Sin decisión'}</span>
            </div>
          </div>
          <div className="card">
            <strong>Control de ejecución</strong>
            <p style={{ color: 'var(--text-soft)' }}>Añade un estado o una decisión y luego ejecuta para ver el workflow completo.</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="btn" onClick={() => setStates((s) => [...s, 'PersistirResultado'])}>Agregar estado</button>
              <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}><input type="checkbox" checked={hasChoice} onChange={(e) => setHasChoice(e.target.checked)} /> Incluir estado Choice</label>
              <button className="btn primary" onClick={() => setExecuted(true)}>Ejecutar workflow</button>
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
}

function CognitoLab({ config, onComplete, draft, onDraftSave }) {
  const [username, setUsername] = useState(() => draft?.username || '');
  const [password, setPassword] = useState(() => draft?.password || '');
  const [registered, setRegistered] = useState(() => draft?.registered || false);
  const [loggedIn, setLoggedIn] = useState(() => draft?.loggedIn || false);
  const [role, setRole] = useState(() => draft?.role || 'user');
  const token = loggedIn ? `ey.mock.${btoa(username).slice(0, 8)}` : '';
  const done = registered && loggedIn && role === 'admin';
  const passwordStrong = password.length >= 8;
  useEffect(() => { if (done) onComplete(); }, [done, onComplete]);
  useEffect(() => {
    onDraftSave?.({ started: true, username, password, registered, loggedIn, role });
  }, [username, password, registered, loggedIn, role, onDraftSave]);

  return (
    <LabShell title={config.title} objective="Completar el flujo de registro, inicio de sesión, emisión de token y control de rol." done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setUsername(''); setPassword(''); setRegistered(false); setLoggedIn(false); setRole('user'); }}>
      <div className="auth-shell">
        <div className="auth-timeline">
          <div className={`auth-step ${registered ? 'complete' : ''}`}>
            <div className="section-caption">Paso 1</div>
            <strong>Registro</strong>
            <p style={{ color: 'var(--text-soft)', marginBottom: 0 }}>Usuario creado y listo para iniciar sesión.</p>
          </div>
          <div className={`auth-step ${loggedIn ? 'complete' : ''}`}>
            <div className="section-caption">Paso 2</div>
            <strong>Inicio de sesión</strong>
            <p style={{ color: 'var(--text-soft)', marginBottom: 0 }}>Se emite identidad autenticada con token temporal.</p>
          </div>
          <div className={`auth-step ${done ? 'complete' : ''}`}>
            <div className="section-caption">Paso 3</div>
            <strong>Acceso por rol</strong>
            <p style={{ color: 'var(--text-soft)', marginBottom: 0 }}>El acceso protegido se habilita cuando el rol es adecuado.</p>
          </div>
        </div>
        <div className="sim-grid two">
        <div className="card kv">
          <span>Usuario</span><input className="input" value={username} onChange={(e) => setUsername(e.target.value)} />
          <span>Contraseña</span><input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <span>Rol</span><select className="select" value={role} onChange={(e) => setRole(e.target.value)}><option value="user">user</option><option value="admin">admin</option></select>
        </div>
        <div className="token-panel">
          <div className="section-caption">Panel de sesión</div>
          <strong>Estado actual</strong>
          <div className="sim-status-pills" style={{ marginTop: 10 }}>
            <span className="pill">Registro {registered ? 'OK' : 'pendiente'}</span>
            <span className="pill">Sesión {loggedIn ? 'activa' : 'cerrada'}</span>
            <span className="pill">Rol {role}</span>
            <span className="pill">Contraseña {passwordStrong ? 'válida' : 'débil'}</span>
          </div>
          <p style={{ color: 'var(--text-soft)', marginTop: 12, marginBottom: 8 }}>Token emitido</p>
          <div className="token-preview">{token || 'sin token'}</div>
        </div>
        </div>
        <div className="card" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn" onClick={() => setRegistered(username.length > 2 && passwordStrong)}>Registrar</button>
          <button className="btn primary" onClick={() => setLoggedIn(registered)}>Iniciar sesión</button>
        </div>
      </div>
    </LabShell>
  );
}

function CiCdLab({ config, onComplete, draft, onDraftSave }) {
  const [source, setSource] = useState(() => draft?.source || false);
  const [build, setBuild] = useState(() => draft?.build || false);
  const [test, setTest] = useState(() => draft?.test || false);
  const [deploy, setDeploy] = useState(() => draft?.deploy || false);
  const [failed, setFailed] = useState(() => draft?.failed || false);
  const done = source && build && test && deploy && !failed;
  useEffect(() => { if (done) onComplete(); }, [done, onComplete]);
  useEffect(() => {
    onDraftSave?.({ started: true, source, build, test, deploy, failed });
  }, [source, build, test, deploy, failed, onDraftSave]);

  const runPipeline = () => {
    setSource(true);
    setBuild(true);
    const testFail = Math.random() < 0.3;
    if (testFail) {
      setTest(false);
      setDeploy(false);
      setFailed(true);
      return;
    }
    setTest(true);
    setDeploy(true);
    setFailed(false);
  };

  const retry = () => {
    setFailed(false);
    runPipeline();
  };

  return (
    <LabShell title={config.title} objective="Ejecutar pipeline source/build/test/deploy y gestionar fallos." done={done} checkpoints={config.checkpoints} debrief={config.debrief} onReset={() => { setSource(false); setBuild(false); setTest(false); setDeploy(false); setFailed(false); }}>
      <div className="card" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
        <div className={`card ${source ? 'pulse-border' : ''}`}>Source: {source ? 'ok' : '...'}</div>
        <div className={`card ${build ? 'pulse-border' : ''}`}>Build: {build ? 'ok' : '...'}</div>
        <div className={`card ${test ? 'pulse-border' : ''}`}>Test: {test ? 'ok' : failed ? 'fail' : '...'}</div>
        <div className={`card ${deploy ? 'pulse-border' : ''}`}>Deploy: {deploy ? 'ok' : '...'}</div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
        <button className="btn primary" onClick={runPipeline}>Run pipeline</button>
        <button className="btn" onClick={retry} disabled={!failed}>Retry failed stage</button>
      </div>
      {failed && <div className="card" style={{ marginTop: 10 }}>Test stage fallo. Revisa cambios y relanza.</div>}
    </LabShell>
  );
}

export default function LabPlayer({ lab, completed, onComplete, draft, onDraftSave }) {
  const [started, setStarted] = useState(() => Boolean(draft?.started));

  if (!lab) return null;

  const renderLab = () => {
    const props = {
      config: lab,
      draft,
      onDraftSave,
      onComplete: () => {
        onDraftSave?.(null);
        onComplete(lab.id);
      },
    };
    switch (lab.type) {
      case 'terminal': return <TerminalLab {...props} />;
      case 's3': return <S3Lab {...props} />;
      case 'dynamodb': return <DynamoLab {...props} />;
      case 'apiGateway': return <ApiGatewayLab {...props} />;
      case 'lambdaPy': return <LambdaPythonLab {...props} />;
      case 'dockerfile': return <DockerLab {...props} />;
      case 'managedContainers': return <ManagedContainersLab {...props} />;
      case 'cache': return <CacheLab {...props} />;
      case 'cloudfront': return <CloudFrontLab {...props} />;
      case 'messaging': return <MessagingLab {...props} />;
      case 'stepFunctions': return <StepFunctionsLab {...props} />;
      case 'cognito': return <CognitoLab {...props} />;
      case 'cicd': return <CiCdLab {...props} />;
      default:
        return <section className="card">Tipo de laboratorio no implementado.</section>;
    }
  };

  return (
    <>
      {!started && (
        <Modal title={lab.title} onClose={() => setStarted(false)}>
          <div className="stack learning-shell">
            <div className="learning-banner" style={{ margin: '-16px -16px 0', borderBottom: '0' }}>
              <div className="badge">Preparacion de practica</div>
              <h2>{lab.title}</h2>
              <p>{lab.briefing || 'Preparacion de entorno del simulador. Este laboratorio valida entradas reales y desbloquea progreso al cumplir objetivos.'}</p>
            </div>
            <div className="lab-intro-grid">
              {lab.objective ? (
                <div className="lab-callout cool">
                  <div className="section-caption">Objetivo</div>
                  <strong>Objetivo de practica</strong>
                  <p style={{ color: 'var(--text-soft)', marginBottom: 0, marginTop: 8 }}>{lab.objective}</p>
                </div>
              ) : null}
              {lab.checklist?.length ? (
                <div className="lab-callout safe">
                  <div className="section-caption">Checklist</div>
                  <strong>Indicadores de completado</strong>
                  <ul className="meta-list" style={{ marginTop: 8, marginBottom: 0 }}>
                    {lab.checklist.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ) : null}
              {lab.pitfalls?.length ? (
                <div className="lab-callout">
                  <div className="section-caption">Atencion</div>
                  <strong>Errores tipicos a evitar</strong>
                  <ul className="meta-list" style={{ marginTop: 8, marginBottom: 0 }}>
                    {lab.pitfalls.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ) : null}
              {lab.checkpoints?.length ? (
                <div className="lab-callout cool">
                  <div className="section-caption">Checkpoint de interpretación</div>
                  <strong>Qué deberías ir razonando durante la práctica</strong>
                  <ul className="meta-list" style={{ marginTop: 8, marginBottom: 0 }}>
                    {lab.checkpoints.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ) : null}
              {lab.debrief?.length ? (
                <div className="lab-callout safe">
                  <div className="section-caption">Después del lab</div>
                  <strong>Preguntas de interpretación</strong>
                  <ul className="meta-list" style={{ marginTop: 8, marginBottom: 0 }}>
                    {lab.debrief.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ) : null}
            </div>
            <div className="card">
              Estado actual: {completed ? 'ya completado anteriormente' : 'pendiente'}.
            </div>
            <button className="btn primary" onClick={() => {
              setStarted(true);
              onDraftSave?.({ ...(draft || {}), started: true });
            }}>Iniciar laboratorio</button>
          </div>
        </Modal>
      )}
      {started && renderLab()}
    </>
  );
}
