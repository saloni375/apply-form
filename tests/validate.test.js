import test from 'node:test';
import assert from 'node:assert/strict';
import { validateStep, validateAll, validateResume } from '../lib/validate.js';
import { valid } from './sample.js';

const NOW = new Date('2026-12-16');
const errorsFor = (changes) => validateAll({ ...valid, ...changes }, NOW);

test('a complete application has no errors', () => {
  assert.deepEqual(errorsFor({}), {});
});

test('each step only checks its own fields', () => {
  assert.equal(Object.keys(validateStep(0, {}, NOW)).includes('college'), false);
  assert.ok(validateStep(1, {}, NOW).college);
});

test('WhatsApp number is needed only when it differs from the phone', () => {
  assert.equal(errorsFor({ sameWhatsapp: true, whatsapp: '' }).whatsapp, undefined);
  assert.ok(errorsFor({ sameWhatsapp: false, whatsapp: '' }).whatsapp);
});

test('rejects a wrong email, phone and future date of birth', () => {
  const errors = errorsFor({ email: 'asha@', phone: '12345', dob: '2030-01-01' });
  assert.deepEqual(Object.keys(errors).sort(), ['dob', 'email', 'phone']);
});

test('score must fit the chosen score system', () => {
  assert.ok(errorsFor({ scoreSystem: 'CGPA', score: '82' }).score);
  assert.equal(errorsFor({ scoreSystem: 'Percentage', score: '82' }).score, undefined);
});

test('education status must match the graduation year', () => {
  assert.ok(errorsFor({ gradYear: '2027', status: 'Completed' }).status);
  assert.ok(errorsFor({ gradYear: '2024', status: 'Currently pursuing' }).status);
  assert.equal(errorsFor({ gradYear: '2026', status: 'Completed' }).status, undefined);
});

test('profile links must point to the right website; GitHub is optional', () => {
  assert.ok(errorsFor({ linkedin: 'https://linkedin.com.fake.example/in/x' }).linkedin);
  assert.ok(errorsFor({ github: 'https://example.com/x' }).github);
  assert.equal(errorsFor({ github: '' }).github, undefined);
});

test('consent is required', () => {
  assert.ok(errorsFor({ consent: false }).consent);
});

test('resume must be a PDF of at most 2 MB', () => {
  assert.equal(validateResume({ name: 'cv.PDF', size: 1000 }), '');
  assert.ok(validateResume(null));
  assert.ok(validateResume({ name: 'cv.docx', size: 1000 }));
  assert.ok(validateResume({ name: 'cv.pdf', size: 3 * 1024 * 1024 }));
});
