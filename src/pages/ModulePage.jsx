import TheoryView from '../components/Theory/TheoryView';
import QuizCard from '../components/Common/QuizCard';
import GuideCard from '../components/Common/VideoCard';
import LabPlayer from '../components/Labs/LabPlayer';
import { toSpanishLabel } from '../utils/localize';

export default function ModulePage({ section, group, glossary, onOpenGlossary, quiz, quizResult, quizDraft, onQuizSave, onQuizDraftSave, lab, labDraft, completedLabs, onCompleteLab, onLabDraftSave, onMarkTheory, onSetSectionReviewed, isSectionReviewed, prevSection, nextSection, onNavigate }) {
  if (!section) return null;

  const reviewActions = (
    <div className="review-actions card">
      <strong>Estado de estudio</strong>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button className="btn" onClick={() => onSetSectionReviewed?.(true)} disabled={isSectionReviewed}>Marcar como revisado</button>
        <button className="btn" onClick={() => onSetSectionReviewed?.(false)} disabled={!isSectionReviewed}>Marcar como no revisado</button>
      </div>
    </div>
  );

  const nav = (
    <div className="section-nav">
      <button className="btn" disabled={!prevSection} onClick={() => prevSection && onNavigate(prevSection.id)}>
        ← Anterior
      </button>
      <div className="section-nav-label">{toSpanishLabel(section.title)}</div>
      <button className="btn primary" disabled={!nextSection} onClick={() => nextSection && onNavigate(nextSection.id)}>
        Siguiente →
      </button>
    </div>
  );

  if (section.type === 'quiz' && quiz) {
    return <>{<QuizCard quiz={quiz} savedResult={quizResult} draft={quizDraft} onSave={onQuizSave} onDraftSave={onQuizDraftSave} />}{reviewActions}{nav}</>;
  }

  if (section.type === 'guide' || section.type === 'video') {
    return <>{<GuideCard sectionId={section.id} title={toSpanishLabel(section.title)} onMarkDone={onMarkTheory} />}{reviewActions}{nav}</>;
  }

  if (section.type === 'lab' && lab) {
    return <>{<LabPlayer lab={lab} draft={labDraft} completed={completedLabs[lab.id]} onComplete={onCompleteLab} onDraftSave={onLabDraftSave} />}{reviewActions}{nav}</>;
  }

  return <>{<TheoryView section={{ ...section, title: toSpanishLabel(section.title) }} sectionId={section.id} groupTitle={toSpanishLabel(group?.title || '')} glossary={glossary} onOpenGlossary={onOpenGlossary} />}{reviewActions}{nav}</>;
}
