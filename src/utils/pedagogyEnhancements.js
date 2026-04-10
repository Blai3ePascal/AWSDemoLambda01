// pedagogyEnhancements.js - Integración de objetivos, actividades y guiones de módulo
import { getObjectivesForSection } from '../data/learningObjectives.js';
import { getActivityForSection } from '../data/classroomActivities.js';
import { getModuleScript } from '../data/moduleScripts.js';

/**
 * Build objectives panel for a section
 */
export function buildObjectivesPanel(sectionId) {
  const objectives = getObjectivesForSection(sectionId);
  if (!objectives || objectives.length === 0) return null;

  return `
    <div class="info-box objectives">
      <h4>📚 Objetivos de aprendizaje</h4>
      <p><strong>Al finalizar esta sección, podrás:</strong></p>
      <ul>
        ${objectives.map((obj) => `<li>${obj}</li>`).join('')}
      </ul>
    </div>
  `;
}

/**
 * Build classroom activity panel for a section
 */
export function buildActivityPanel(sectionId) {
  const activity = getActivityForSection(sectionId);
  if (!activity) return null;

  return `
    <div class="info-box activity">
      <h4>🎯 Actividad evaluable: ${activity.title}</h4>
      <p><strong>Descripción:</strong></p>
      <div style="background:var(--bg-secondary);padding:10px;border-radius:4px;margin:10px 0;">
        ${activity.prompt}
      </div>
      <p><strong>Tiempo sugerido:</strong> ${activity.timeLimit} minutos</p>
      <p><strong>Criterios de éxito:</strong></p>
      <ul>
        ${activity.successCriteria.map((c) => `<li>✓ ${c}</li>`).join('')}
      </ul>
      <details style="margin-top:10px;">
        <summary style="cursor:pointer;font-weight:bold;padding:8px;background:var(--line-soft);border-radius:3px;">
          💡 Ver solución esperada y errores frecuentes
        </summary>
        <div style="margin-top:10px;padding:10px;background:var(--bg-secondary);border-radius:4px;">
          <p><strong>Solução esperada:</strong></p>
          <pre style="background:var(--bg);padding:8px;overflow-x:auto;border-radius:3px;font-size:13px;">${activity.expectedSolution.trim()}</pre>
          <p style="margin-top:10px;"><strong>❌ Errores frecuentes que debes evitar:</strong></p>
          <ul>
            ${activity.commonMistakes.map((e) => `<li>${e}</li>`).join('')}
          </ul>
        </div>
      </details>
    </div>
  `;
}

/**
 * Build module complete script panel
 */
export function buildModuleScript(moduleId) {
  const script = getModuleScript(moduleId);
  if (!script) return null;

  return `
    <div class="module-script-container">
      <details class="fold-panel" open>
        <summary>${script.moduleTitle} · Guía completa de autoaprendizaje</summary>
        <div class="fold-panel-body">
          <div class="module-script-header">
            <p><strong>⏱ Duración estimada:</strong> ${script.duration}</p>
            <p><strong>📋 Visión general:</strong> ${script.overview}</p>
            <hr style="border:0;border-top:1px solid var(--line-soft);margin:15px 0;" />
          </div>
          <div class="module-script-content">
            ${script.script}
          </div>
        </div>
      </details>
    </div>
  `;
}

export function buildModuleScriptForSection(sectionId) {
  if (!sectionId || !sectionId.endsWith('-intro')) return null;

  const moduleMatch = sectionId.match(/^(m\d+)-/);
  if (!moduleMatch) return null;

  return buildModuleScript(moduleMatch[1]);
}

function inferSectionFocus(sectionId, sectionTitle = '') {
  const raw = `${sectionId} ${sectionTitle}`.toLowerCase();

  if (raw.includes('student-guide')) {
    return {
      current: 'Preparacion y mapa del modulo',
      prior: 'Necesitas tener claro el objetivo general del modulo y el problema que intenta resolver.',
      next: 'Despues de esta parada, ya deberias entrar a los conceptos tecnicos con una hoja de ruta clara.'
    };
  }

  if (raw.includes('intro')) {
    return {
      current: 'Panorama inicial del modulo',
      prior: 'Llegas aqui para construir el modelo mental minimo antes de entrar en detalles.',
      next: 'La siguiente seccion ya deberia bajar a conceptos concretos, servicios o decisiones tecnicas.'
    };
  }

  if (raw.includes('part 1') || raw.includes('-1') || raw.includes('introducing') || raw.includes('overview')) {
    return {
      current: 'Fundamentos del bloque actual',
      prior: 'Antes de practicar o integrar, debes entender el vocabulario y la funcion del servicio o patron.',
      next: 'Lo siguiente normalmente sera configuracion, integracion o profundizacion del concepto.'
    };
  }

  if (raw.includes('part 2') || raw.includes('part 3') || raw.includes('part 4') || raw.includes('config') || raw.includes('integrating') || raw.includes('creating') || raw.includes('deploying')) {
    return {
      current: 'Aplicacion y montaje de la solucion',
      prior: 'Aqui ya no basta con definir el concepto: toca conectar piezas y verificar que la solucion funciona.',
      next: 'Despues deberias revisar acceso, rendimiento, observabilidad o una practica mas completa.'
    };
  }

  if (raw.includes('monitor') || raw.includes('optim') || raw.includes('protect') || raw.includes('security') || raw.includes('access')) {
    return {
      current: 'Control operativo y calidad de la solucion',
      prior: 'El servicio ya existe o ya esta integrado; ahora toca hacerlo seguro, medible y sostenible.',
      next: 'El cierre del bloque deberia dejarte listo para una practica o comprobacion de conocimientos.'
    };
  }

  return {
    current: 'Pieza intermedia del modulo',
    prior: 'Debes conectar esta seccion con el objetivo global del modulo y con los conceptos ya vistos.',
    next: 'Lo siguiente deberia ayudarte a consolidar, practicar o comprobar la comprension real.'
  };
}

export function buildModuleSectionContext(sectionId, sectionTitle) {
  if (!sectionId || sectionId.endsWith('-intro')) return null;

  const moduleMatch = sectionId.match(/^(m\d+)-/);
  if (!moduleMatch) return null;

  const moduleScript = getModuleScript(moduleMatch[1]);
  if (!moduleScript) return null;

  const focus = inferSectionFocus(sectionId, sectionTitle);

  return `
    <details class="fold-panel module-context-panel">
      <summary>Contexto de esta sección dentro del módulo</summary>
      <div class="fold-panel-body">
        <p><strong>Modulo:</strong> ${moduleScript.moduleTitle}</p>
        <p><strong>Ahora mismo estas en:</strong> ${focus.current}</p>
        <p><strong>Lo que deberias traer entendido:</strong> ${focus.prior}</p>
        <p><strong>Para que sirve esta seccion dentro del modulo:</strong> ${sectionTitle} te ayuda a avanzar en la ruta principal del tema, no como contenido aislado sino como parte de una solucion mas grande.</p>
        <p><strong>Lo que deberias buscar despues:</strong> ${focus.next}</p>
      </div>
    </details>
  `;
}

/**
 * Get all enhancement panels for a section (objectives + activity)
 */
export function buildSectionEnhancements(sectionId, moduleId) {
  const objectives = buildObjectivesPanel(sectionId);
  const activity = buildActivityPanel(sectionId);

  const panels = [objectives, activity].filter(Boolean);
  
  if (panels.length === 0) return '';
  
  return `
    <div style="background:var(--bg-highlight);border-left:4px solid var(--line-strong);padding:15px;margin:20px 0;border-radius:4px;">
      ${panels.join('<hr style="margin:15px 0;border:0;border-top:1px solid var(--line-soft);" />')}
    </div>
  `;
}

/**
 * Check if section has enhancements
 */
export function hasSectionEnhancements(sectionId) {
  return Boolean(
    getObjectivesForSection(sectionId)?.length > 0 ||
    getActivityForSection(sectionId)
  );
}

/**
 * Check if module has a complete script
 */
export function hasModuleScript(moduleId) {
  return Boolean(getModuleScript(moduleId));
}
