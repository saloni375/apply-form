import { validateAll, validateResume } from '../../../lib/validate.js';

const fail = (errors) => Response.json({ errors }, { status: 400 });

// Demo endpoint: checks the application and then throws it away. Nothing is stored.
export async function POST(request) {
  let values;
  let resume;
  try {
    const form = await request.formData();
    values = JSON.parse(form.get('data'));
    resume = form.get('resume');
    if (!values || typeof values !== 'object') throw new Error('No data');
  } catch {
    return fail({ form: 'Invalid request' });
  }

  const errors = validateAll(values);
  const file = resume && typeof resume === 'object' ? resume : null;
  let resumeError = validateResume(file);

  // A real PDF starts with "%PDF-", so a renamed file is rejected.
  if (!resumeError && (await file.slice(0, 5).text()) !== '%PDF-') {
    resumeError = 'This file is not a real PDF';
  }
  if (resumeError) errors.resume = resumeError;

  if (Object.keys(errors).length) return fail(errors);

  return Response.json({ reference: `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}` });
}
