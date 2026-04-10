import { toSpanishLabel } from '../../utils/localize';

export default function Topbar({ activeGroup, activeSection, ui, onToggleTheme, onToggleCompact, onTextScale }) {
  return (
    <header className="topbar">
      <div>
        <div className="badge">{toSpanishLabel(activeGroup?.title || 'Curso')}</div>
        <h1 style={{ fontSize: '1.35rem', marginTop: 4 }}>{toSpanishLabel(activeSection?.title || 'Bienvenida')}</h1>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
        <button className="btn" onClick={onToggleTheme}>{ui.darkMode ? 'Tema claro' : 'Tema oscuro'}</button>
        <button className="btn" onClick={onToggleCompact}>{ui.compactMode ? 'Densidad normal' : 'Densidad compacta'}</button>
        <select className="select" style={{ width: 120 }} value={String(ui.textScale)} onChange={(e) => onTextScale(Number(e.target.value))}>
          <option value="0.9">Texto 90%</option>
          <option value="1">Texto 100%</option>
          <option value="1.1">Texto 110%</option>
          <option value="1.2">Texto 120%</option>
        </select>
      </div>
    </header>
  );
}
