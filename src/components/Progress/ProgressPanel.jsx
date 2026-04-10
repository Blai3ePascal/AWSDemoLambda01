export default function ProgressPanel({ progress, summary }) {
  return (
    <div className="card stack">
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <strong>Progreso global</strong>
        <span className="pill">{summary.percent}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-value" style={{ width: `${summary.percent}%` }} />
      </div>
      <div className="kv">
        <span>Secciones</span>
        <span>{summary.completed}/{summary.total}</span>
        <span>Labs completados</span>
        <span>{Object.keys(progress.completedLabs).length}</span>
        <span>Quizzes aprobados</span>
        <span>{Object.values(progress.quizScores).filter((q) => q.passed).length}</span>
      </div>
    </div>
  );
}
