import Sidebar from '../Sidebar/Sidebar';
import Topbar from '../Topbar/Topbar';

export default function AppLayout({ syllabus, activeSectionId, onSelect, onToggleSectionReviewed, progress, summary, activeGroup, activeSection, ui, onToggleTheme, onToggleCompact, onTextScale, children }) {
  return (
    <div className={`app ${ui.darkMode ? 'dark' : 'light'} ${ui.compactMode ? 'compact' : ''}`} style={{ '--text-scale': ui.textScale }}>
      <Sidebar syllabus={syllabus} activeSectionId={activeSectionId} onSelect={onSelect} onToggleSectionReviewed={onToggleSectionReviewed} progress={progress} summary={summary} />
      <main className="main">
        <Topbar
          activeGroup={activeGroup}
          activeSection={activeSection}
          ui={ui}
          onToggleTheme={onToggleTheme}
          onToggleCompact={onToggleCompact}
          onTextScale={onTextScale}
        />
        <div className="main-content">{children}</div>
      </main>
    </div>
  );
}
