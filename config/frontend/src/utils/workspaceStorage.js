export const WORKSPACE_STORAGE_KEY = "blockbot.student.workspace.v1";
export const ACTIVE_EDITOR_CONTEXT_KEY = `${WORKSPACE_STORAGE_KEY}:active`;

export function getSavedProjectWorkspaceKey(projectName) {
  return `${WORKSPACE_STORAGE_KEY}:saved:${encodeURIComponent(projectName)}`;
}

export function readActiveEditorContext() {
  try {
    const raw = sessionStorage.getItem(ACTIVE_EDITOR_CONTEXT_KEY);
    if (!raw) return null;

    const context = JSON.parse(raw);
    if (
      typeof context?.projectName !== "string" ||
      (context.savedProjectName !== null &&
        typeof context.savedProjectName !== "string") ||
      (context.robotId !== null &&
        !["number", "string"].includes(typeof context.robotId))
    ) {
      return null;
    }

    return context;
  } catch (error) {
    console.warn("Unable to restore the active editor context:", error);
    return null;
  }
}

export function saveActiveEditorContext(context) {
  try {
    sessionStorage.setItem(ACTIVE_EDITOR_CONTEXT_KEY, JSON.stringify(context));
  } catch (error) {
    console.warn("Unable to persist the active editor context:", error);
  }
}

export function clearWorkspaceDrafts() {
  for (const storageName of ["localStorage", "sessionStorage"]) {
    try {
      const storage = window[storageName];
      const keysToRemove = [];

      for (let index = 0; index < storage.length; index += 1) {
        const key = storage.key(index);
        if (
          key === WORKSPACE_STORAGE_KEY ||
          key.startsWith(`${WORKSPACE_STORAGE_KEY}:`)
        ) {
          keysToRemove.push(key);
        }
      }

      keysToRemove.forEach((key) => storage.removeItem(key));
    } catch (error) {
      console.warn("Unable to clear saved Blockly workspace drafts:", error);
    }
  }
}
