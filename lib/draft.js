// Keeps an unfinished form in the visitor's own browser. Storage can be blocked
// or full, so every call is wrapped: the form must still work without it.
const KEY = 'apply-draft-v1';

export function saveDraft(storage, draft) {
  try {
    storage.setItem(KEY, JSON.stringify(draft));
  } catch {}
}

export function loadDraft(storage) {
  try {
    return JSON.parse(storage.getItem(KEY));
  } catch {
    return null;
  }
}

export function clearDraft(storage) {
  try {
    storage.removeItem(KEY);
  } catch {}
}
