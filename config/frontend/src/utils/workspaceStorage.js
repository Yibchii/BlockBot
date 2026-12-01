export const WORKSPACE_STORAGE_KEY = "blockbot.student.workspace.v1";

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
