import CourseTree from '../CourseTree/CourseTree';
import ProgressPanel from '../Progress/ProgressPanel';

export default function Sidebar({ syllabus, activeSectionId, onSelect, onToggleSectionReviewed, progress, summary }) {
  return (
    <aside className="sidebar stack">
      <div className="card">
        <div className="badge">AWS Academy Simulator</div>
        <h2 style={{ marginTop: 8, marginBottom: 4 }}>Cloud Developing</h2>
        <p style={{ color: 'var(--text-soft)', margin: 0 }}>Ruta de aprendizaje guiada en castellano con práctica inmersiva.</p>
      </div>
      <ProgressPanel progress={progress} summary={summary} />
      <CourseTree syllabus={syllabus} activeSectionId={activeSectionId} onSelect={onSelect} onToggleSectionReviewed={onToggleSectionReviewed} progress={progress} />
    </aside>
  );
}
