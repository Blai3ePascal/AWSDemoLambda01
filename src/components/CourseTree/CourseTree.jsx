import { toSpanishLabel } from '../../utils/localize';

export default function CourseTree({ syllabus, activeSectionId, onSelect, onToggleSectionReviewed, progress }) {
  return (
    <div>
      {syllabus.map((group) => (
        <div key={group.id}>
          <div className="tree-group-title">{toSpanishLabel(group.title)}</div>
          {group.sections.map((section) => {
            const done = progress.completedSections[section.id];
            return (
              <button
                key={section.id}
                className={`tree-item ${activeSectionId === section.id ? 'active' : ''}`}
                onClick={() => onSelect(group, section)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <span>{toSpanishLabel(section.title)}</span>
                  <button
                    type="button"
                    className={`review-toggle ${done ? 'done' : ''}`}
                    aria-label={done ? 'Marcar como no revisado' : 'Marcar como revisado'}
                    title={done ? 'Marcar como no revisado' : 'Marcar como revisado'}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSectionReviewed?.(section.id, !done);
                    }}
                  >
                    {done ? '✓' : '○'}
                  </button>
                </div>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
