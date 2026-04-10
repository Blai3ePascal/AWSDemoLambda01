import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AppLayout from './components/Layout/AppLayout';
import GlossaryModal from './components/Glossary/GlossaryModal';
import WelcomePage from './pages/WelcomePage';
import ModulePage from './pages/ModulePage';
import ResourcesPage from './pages/ResourcesPage';
import { courseSyllabus } from './data/syllabus';
import { glossary } from './data/glossary';
import { labs } from './data/labs';
import { quizzes } from './data/quizzes';
import { computeOverallProgress, flattenSections } from './utils/courseHelpers';
import { loadState, saveState } from './utils/storage';
import { toSpanishLabel } from './utils/localize';

const allSections = flattenSections(courseSyllabus);

function findBySectionId(sectionId) {
  for (const group of courseSyllabus) {
    const section = group.sections.find((s) => s.id === sectionId);
    if (section) return { group, section };
  }
  return { group: courseSyllabus[0], section: courseSyllabus[0].sections[0] };
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [state, setState] = useState(loadState);
  const [activeGlossary, setActiveGlossary] = useState(null);

  const routeSectionId = new URLSearchParams(location.search).get('section');
  const currentId = routeSectionId || state.selectedSectionId || courseSyllabus[0].sections[0].id;
  const { group: activeGroup, section: activeSection } = findBySectionId(currentId);
  const currentIndex = allSections.findIndex((s) => s.id === activeSection.id);
  const prevSection = currentIndex > 0 ? allSections[currentIndex - 1] : null;
  const nextSection = currentIndex >= 0 && currentIndex < allSections.length - 1 ? allSections[currentIndex + 1] : null;

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentId]);

  const summary = useMemo(() => computeOverallProgress(state, allSections), [state]);

  const updateState = (updater) => setState((prev) => ({ ...prev, ...updater(prev) }));

  const selectSection = (group, section) => {
    updateState(() => ({ selectedSectionId: section.id }));
    navigate(`/?section=${section.id}`);
  };

  const navigateToSectionById = (sectionId) => {
    const found = findBySectionId(sectionId);
    selectSection(found.group, found.section);
  };

  const commonNav = (
    <div className="section-nav">
      <button className="btn" disabled={!prevSection} onClick={() => prevSection && navigateToSectionById(prevSection.id)}>
        ← Anterior
      </button>
      <div className="section-nav-label">{toSpanishLabel(activeSection.title)}</div>
      <button className="btn primary" disabled={!nextSection} onClick={() => nextSection && navigateToSectionById(nextSection.id)}>
        Siguiente →
      </button>
    </div>
  );

  const markSectionDone = () => {
    updateState((prev) => ({ completedSections: { ...prev.completedSections, [activeSection.id]: true } }));
  };

  const setSectionReviewed = (sectionId, reviewed) => {
    updateState((prev) => {
      const nextCompleted = { ...prev.completedSections };
      if (reviewed) {
        nextCompleted[sectionId] = true;
      } else {
        delete nextCompleted[sectionId];
      }
      return { completedSections: nextCompleted };
    });
  };

  const markLabDone = (labId) => {
    updateState((prev) => ({
      completedLabs: { ...prev.completedLabs, [labId]: true },
      completedSections: { ...prev.completedSections, [activeSection.id]: true }
    }));
  };

  const saveQuiz = (result) => {
    updateState((prev) => ({
      quizScores: { ...prev.quizScores, [activeSection.ref]: result },
      quizDrafts: { ...prev.quizDrafts, [activeSection.ref]: null },
      completedSections: {
        ...prev.completedSections,
        [activeSection.id]: result.passed
      }
    }));
  };

  const saveQuizDraft = (quizRef, draft) => {
    updateState((prev) => ({
      quizDrafts: { ...prev.quizDrafts, [quizRef]: draft }
    }));
  };

  const saveLabDraft = (labRef, draft) => {
    updateState((prev) => ({
      labDrafts: { ...prev.labDrafts, [labRef]: draft }
    }));
  };

  const toggleTheme = () => updateState((prev) => ({ ui: { ...prev.ui, darkMode: !prev.ui.darkMode } }));
  const toggleCompact = () => updateState((prev) => ({ ui: { ...prev.ui, compactMode: !prev.ui.compactMode } }));
  const setTextScale = (value) => updateState((prev) => ({ ui: { ...prev.ui, textScale: value } }));

  const quiz = activeSection?.type === 'quiz' ? quizzes[activeSection.ref] : null;
  const lab = activeSection?.type === 'lab' ? labs[activeSection.ref] : null;

  return (
    <AppLayout
      syllabus={courseSyllabus}
      activeSectionId={activeSection.id}
      onSelect={selectSection}
      onToggleSectionReviewed={setSectionReviewed}
      progress={state}
      summary={summary}
      activeGroup={activeGroup}
      activeSection={activeSection}
      ui={state.ui}
      onToggleTheme={toggleTheme}
      onToggleCompact={toggleCompact}
      onTextScale={setTextScale}
    >
      {activeSection.id === 'course-resources' ? (
        <>
          <ResourcesPage />
          {commonNav}
        </>
      ) : activeSection.id === 'welcome-overview' ? (
        <>
          <WelcomePage />
          {commonNav}
        </>
      ) : (
        <ModulePage
          section={activeSection}
          group={activeGroup}
          glossary={glossary}
          onOpenGlossary={(term) => {
            setActiveGlossary(term);
            updateState((prev) => ({ glossarySeen: { ...prev.glossarySeen, [term]: true } }));
          }}
          quiz={quiz}
          quizResult={quiz ? state.quizScores[activeSection.ref] : null}
          quizDraft={quiz ? state.quizDrafts[activeSection.ref] : null}
          onQuizSave={saveQuiz}
          onQuizDraftSave={(draft) => saveQuizDraft(activeSection.ref, draft)}
          lab={lab}
          labDraft={lab ? state.labDrafts[activeSection.ref] : null}
          completedLabs={state.completedLabs}
          onCompleteLab={markLabDone}
          onLabDraftSave={(draft) => saveLabDraft(activeSection.ref, draft)}
          onMarkTheory={markSectionDone}
          onSetSectionReviewed={(reviewed) => setSectionReviewed(activeSection.id, reviewed)}
          isSectionReviewed={Boolean(state.completedSections[activeSection.id])}
          prevSection={prevSection}
          nextSection={nextSection}
          onNavigate={navigateToSectionById}
        />
      )}

      <GlossaryModal term={activeGlossary} definition={activeGlossary ? glossary[activeGlossary] : null} onClose={() => setActiveGlossary(null)} />
    </AppLayout>
  );
}
