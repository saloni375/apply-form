import test from 'node:test';
import assert from 'node:assert/strict';
import { saveDraft, loadDraft, clearDraft } from '../lib/draft.js';

const memory = () => {
  const items = new Map();
  return {
    setItem: (k, v) => items.set(k, v),
    getItem: (k) => items.get(k) ?? null,
    removeItem: (k) => items.delete(k),
  };
};

test('a saved draft can be loaded and cleared', () => {
  const storage = memory();
  saveDraft(storage, { step: 2, values: { fullName: 'Asha' } });
  assert.deepEqual(loadDraft(storage), { step: 2, values: { fullName: 'Asha' } });
  clearDraft(storage);
  assert.equal(loadDraft(storage), null);
});

test('broken or blocked storage does not crash the form', () => {
  const broken = { getItem: () => 'not json', setItem: () => { throw new Error('full'); }, removeItem: () => { throw new Error('blocked'); } };
  assert.equal(loadDraft(broken), null);
  assert.doesNotThrow(() => saveDraft(broken, {}));
  assert.doesNotThrow(() => clearDraft(broken));
});
