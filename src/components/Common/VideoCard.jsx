import { videoGuides } from '../../data/videoGuides';

export default function GuideCard({ sectionId, title, onMarkDone }) {
  const guide = videoGuides[sectionId];
  const focusPoints = guide?.watchFor || [];
  const checklist = guide?.checklist || [];
  const commonMistakes = guide?.commonMistakes || [];
  const selfCheck = guide?.selfCheck || [];
  const practice = guide?.practice || [];
  const successCriteria = guide?.successCriteria || [];
  const story = guide?.story;

  return (
    <section className="panel learning-shell guide-shell fade-up">
      <div className="learning-banner">
        <div className="badge">Guía descriptiva</div>
        <h2>{title}</h2>
        <p>{guide?.summary || 'Este bloque se ha convertido en una guía textual y visual breve para sustituir el recurso audiovisual original.'}</p>
      </div>
      <div style={{ padding: 16 }} className="stack">
        {story ? (
          <details className="fold-panel" open>
            <summary>Contexto narrativo de la guía</summary>
            <div className="fold-panel-body">
              <p style={{ margin: 0, color: 'var(--text-soft)' }}>{story}</p>
            </div>
          </details>
        ) : null}
        <div className="guide-canvas">
          <div className="guide-rail" aria-hidden />
          {focusPoints.length ? focusPoints.map((item, index) => (
            <div className="guide-step" key={item} style={{ animationDelay: `${index * 120}ms` }}>
              <div className="guide-step-index">{index + 1}</div>
              <div>
                <strong>{item}</strong>
                <div className="sim-mini">Punto de observación y comprensión</div>
              </div>
            </div>
          )) : (
            <div className="guide-step" style={{ animationDelay: '0ms' }}>
              <div className="guide-step-index">1</div>
              <div>
                <strong>Lee el resumen y extrae la idea principal</strong>
                <div className="sim-mini">Después conecta el concepto con el laboratorio o el quiz</div>
              </div>
            </div>
          )}
        </div>
        {(practice.length || successCriteria.length) ? (
          <details className="fold-panel" open>
            <summary>Práctica guiada y criterio de éxito</summary>
            <div className="fold-panel-body guide-study-grid">
              {practice.length ? (
                <div className="insight-card warm">
                  <div className="section-caption">Qué hacer mientras revisas</div>
                  <strong>Práctica guiada</strong>
                  <ul className="meta-list" style={{ marginTop: 10 }}>
                    {practice.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ) : null}
              {successCriteria.length ? (
                <div className="insight-card success">
                  <div className="section-caption">Cómo saber si lo entendiste</div>
                  <strong>Criterios de éxito</strong>
                  <ul className="meta-list" style={{ marginTop: 10 }}>
                    {successCriteria.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ) : null}
            </div>
          </details>
        ) : null}
        <div className="learning-grid">
          {focusPoints.length ? (
            <div className="insight-card warm">
              <div className="section-caption">Lectura guiada</div>
              <strong>Qué debes extraer de este apartado</strong>
              <ul className="meta-list" style={{ marginTop: 10 }}>
                {focusPoints.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ) : null}
          {checklist.length ? (
            <div className="insight-card success">
              <div className="section-caption">Checklist de cierre</div>
              <strong>Antes de dar este bloque por comprendido</strong>
              <ul className="meta-list" style={{ marginTop: 10 }}>
                {checklist.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ) : null}
          <div className="insight-card">
            <div className="section-caption">Explicación para principiantes</div>
            <strong>Cómo contarlo en clase sin asumir base técnica</strong>
            <p style={{ color: 'var(--text-soft)', marginTop: 10, marginBottom: 8 }}>
              Presenta este bloque como una historia corta: problema inicial, decisión técnica y resultado observable.
              Evita términos sueltos. Cada palabra nueva debe tener una definición sencilla y un ejemplo real.
            </p>
            <ul className="meta-list" style={{ marginTop: 10 }}>
              <li>Empieza por el problema real antes de mencionar herramientas.</li>
              <li>Define cada término nuevo en una frase corta y con ejemplo cotidiano.</li>
              <li>Muestra una sola acción mínima que funcione y explica por qué.</li>
              <li>Compara la opción correcta con un error típico para fijar criterio.</li>
              <li>Cierra con una pregunta de comprobación para validar comprensión.</li>
            </ul>
          </div>
          {commonMistakes.length ? (
            <div className="insight-card danger">
              <div className="section-caption">Errores típicos</div>
              <strong>Confusiones que conviene detectar ahora</strong>
              <ul className="meta-list" style={{ marginTop: 10 }}>
                {commonMistakes.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ) : null}
          {guide?.nextStep ? (
            <div className="insight-card success">
              <div className="section-caption">Siguiente conexión</div>
              <strong>Siguiente paso recomendado</strong>
              <p style={{ color: 'var(--text-soft)', marginBottom: 0, marginTop: 8 }}>{guide.nextStep}</p>
            </div>
          ) : null}
        </div>
        {(selfCheck.length || commonMistakes.length) ? (
          <details className="fold-panel" style={{ marginTop: 6 }}>
            <summary>Autocomprobación y errores a vigilar</summary>
            <div className="fold-panel-body guide-study-grid">
              {selfCheck.length ? (
                <div className="insight-card">
                  <div className="section-caption">Autoevaluación rápida</div>
                  <strong>Preguntas que deberías poder responder sin mirar apuntes</strong>
                  <ul className="meta-list" style={{ marginTop: 10 }}>
                    {selfCheck.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ) : null}
              {commonMistakes.length ? (
                <div className="insight-card danger">
                  <div className="section-caption">Errores típicos</div>
                  <strong>Confusiones que conviene detectar ahora</strong>
                  <ul className="meta-list" style={{ marginTop: 10 }}>
                    {commonMistakes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ) : null}
            </div>
          </details>
        ) : null}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn success" onClick={onMarkDone}>Marcar como revisado</button>
        </div>
      </div>
    </section>
  );
}
