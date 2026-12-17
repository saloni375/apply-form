import test from 'node:test';
import assert from 'node:assert/strict';
import { POST } from '../app/api/apply/route.js';
import { valid } from './sample.js';

const send = async (values, fileText = '%PDF-1.4 demo') => {
  const form = new FormData();
  form.set('data', JSON.stringify(values));
  form.set('resume', new File([fileText], 'cv.pdf', { type: 'application/pdf' }));
  const res = await POST(new Request('http://localhost/api/apply', { method: 'POST', body: form }));
  return { status: res.status, body: await res.json() };
};

test('accepts a valid application and returns a demo reference', async () => {
  const { status, body } = await send(valid);
  assert.equal(status, 200);
  assert.match(body.reference, /^DEMO-[0-9A-F]{8}$/);
});

test('checks the fields again on the server', async () => {
  const { status, body } = await send({ ...valid, email: 'bad' });
  assert.equal(status, 400);
  assert.ok(body.errors.email);
});

test('rejects a file that is only renamed to .pdf', async () => {
  const { status, body } = await send(valid, 'hello');
  assert.equal(status, 400);
  assert.ok(body.errors.resume);
});

test('rejects a request that is not a form', async () => {
  const res = await POST(new Request('http://localhost/api/apply', { method: 'POST', body: 'x' }));
  assert.equal(res.status, 400);
});
