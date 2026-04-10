export default function ResourcesPage() {
  return (
    <section className="panel" style={{ padding: 18 }}>
      <h2>Course Resources</h2>
      <p style={{ color: 'var(--text-soft)' }}>Espacio para adjuntar enlaces, guias PDF, cheatsheets y material complementario.</p>
      <ul>
        <li>Guia de comandos AWS CLI para principiantes.</li>
        <li>Plantillas de politicas IAM de minimo privilegio.</li>
        <li>Checklist de preparacion para certificacion.</li>
      </ul>
    </section>
  );
}
