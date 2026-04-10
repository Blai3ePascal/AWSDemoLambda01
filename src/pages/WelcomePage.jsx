export default function WelcomePage() {
  return (
    <section className="panel fade-up" style={{ padding: 18 }}>
      <h2 style={{ marginTop: 0 }}>Empieza tu ruta de autoaprendizaje</h2>
      <p style={{ color: 'var(--text-soft)' }}>
        Empieza desde fundamentos absolutos: qué es un ordenador, una red, una API y cómo se conecta todo en AWS. Avanza por módulos con teoría profunda, glosario clicable, labs interactivos y knowledge checks con progreso persistente.
      </p>
      <div className="card">
        Estudia en este orden: teoría, laboratorio y knowledge check. Si algo no queda claro, márcalo como no revisado y vuelve luego.
      </div>
    </section>
  );
}
