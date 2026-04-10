const STORAGE_KEY = 'aws-academy-cloud-developing-v2';

const defaultState = {
  selectedSectionId: null,
  completedSections: {},
  completedLabs: {},
  quizScores: {},
  quizDrafts: {},
  labDrafts: {},
  ui: {
    darkMode: false,
    compactMode: false,
    textScale: 1,
    themeVersion: 2
  },
  glossarySeen: {}
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
      ui: {
        ...defaultState.ui,
        ...(parsed.ui || {}),
        darkMode: parsed.ui?.themeVersion === 2 ? parsed.ui.darkMode ?? defaultState.ui.darkMode : false,
        themeVersion: 2
      }
    };
  } catch {
    return defaultState;
  }
}

export function saveState(next) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function resetState() {
  localStorage.removeItem(STORAGE_KEY);
}
