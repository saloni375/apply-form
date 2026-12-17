'use client';

import { useEffect, useState } from 'react';
import Field from './Field.js';
import { STEPS, EMPTY_VALUES } from '../lib/fields.js';
import { validateStep, validateResume } from '../lib/validate.js';
import { saveDraft, loadDraft, clearDraft } from '../lib/draft.js';

const LAST = STEPS.length - 1;

export default function ApplyPage() {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [step, setStep] = useState(0);
  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [ready, setReady] = useState(false);
  const [sending, setSending] = useState(false);
  const [reference, setReference] = useState('');

  // Restore the draft once, when the page opens.
  useEffect(() => {
    const draft = loadDraft(window.localStorage);
    if (draft?.values) {
      setValues({ ...EMPTY_VALUES, ...draft.values });
      setStep(Math.min(Math.max(Number(draft.step) || 0, 0), LAST));
    }
    setReady(true);
  }, []);

  // Save after every change. "ready" stops the empty form overwriting the draft.
  useEffect(() => {
    if (ready && !reference) saveDraft(window.localStorage, { values, step });
  }, [ready, reference, values, step]);

  function change(name, value) {
    if (name === 'resume') setResume(value);
    else setValues((old) => ({ ...old, [name]: value }));
    setErrors((old) => ({ ...old, [name]: undefined, form: undefined }));
  }

  function errorsFor(index) {
    const found = validateStep(index, values);
    const hasFile = STEPS[index].fields.some((field) => field.name === 'resume');
    const resumeError = hasFile ? validateResume(resume) : '';
    if (resumeError) found.resume = resumeError;
    return found;
  }

  // Shows the errors on a step and moves the cursor to the first one.
  function showErrors(index, found) {
    setStep(index);
    setErrors(found);
    setTimeout(() => document.getElementById(Object.keys(found)[0])?.focus(), 0);
  }

  function goTo(index) {
    setErrors({});
    setStep(index);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (step < LAST) {
      const found = errorsFor(step);
      return Object.keys(found).length ? showErrors(step, found) : goTo(step + 1);
    }

    // Check every step again, because the draft may be old or the file gone.
    for (let index = 0; index <= LAST; index++) {
      const found = errorsFor(index);
      if (Object.keys(found).length) return showErrors(index, found);
    }

    setSending(true);
    try {
      const body = new FormData();
      body.set('data', JSON.stringify(values));
      body.set('resume', resume);
      const res = await fetch('/api/apply', { method: 'POST', body });
      const result = await res.json();
      if (res.ok) {
        clearDraft(window.localStorage);
        setReference(result.reference);
      } else {
        setErrors(result.errors);
      }
    } catch {
      setErrors({ form: 'Could not submit. Your answers are saved, so please try again.' });
    }
    setSending(false);
  }

  function startOver() {
    clearDraft(window.localStorage);
    setValues(EMPTY_VALUES);
    setResume(null);
    setReference('');
    setSending(false);
    goTo(0);
  }

  const note = (
    <p className="note">
      Prototype, demo only. This is not an official application page. Please use made-up details;
      nothing is stored on a server.
    </p>
  );

  if (reference) {
    return (
      <main>
        {note}
        <h1>Demo application received</h1>
        <p>Reference: <strong>{reference}</strong></p>
        <button type="button" onClick={startOver}>New application</button>
      </main>
    );
  }

  const fields = STEPS[step].fields.filter((field) => !field.hiddenWhen?.(values));
  const allFields = STEPS.flatMap((s, index) => s.fields.map((field) => ({ ...field, step: index })));
  const review = allFields.filter((f) => f.step < LAST && f.type !== 'checkbox' && !f.hiddenWhen?.(values));

  return (
    <main>
      {note}
      <p className="count">Step {step + 1} of {STEPS.length}</p>
      <progress value={step + 1} max={STEPS.length} aria-label="Form progress" />
      <h1>{STEPS[step].title}</h1>

      <form noValidate onSubmit={handleSubmit}>
        {step === LAST && (
          <dl>
            {review.map((field) => (
              <div key={field.name}>
                <dt>{field.label}</dt>
                <dd>{field.name === 'resume' ? resume?.name ?? 'Not chosen' : values[field.name] || '-'}</dd>
                <button type="button" className="link" onClick={() => goTo(field.step)} aria-label={`Edit ${field.label}`}>Edit</button>
              </div>
            ))}
          </dl>
        )}

        {fields.map((field) => (
          <div key={field.name}>
            <Field field={field} value={values[field.name]} error={errors[field.name]} onChange={change} />
            {field.type === 'file' && resume && <p className="hint">Selected: {resume.name}</p>}
          </div>
        ))}

        {errors.form && <p className="error" role="alert">{errors.form}</p>}
        {step === LAST && errors.resume && <p className="error" role="alert">{errors.resume}</p>}

        <div className="actions">
          {step > 0 && <button type="button" onClick={() => goTo(step - 1)}>Back</button>}
          <button type="submit" className="primary" disabled={sending}>
            {step < LAST ? 'Next' : sending ? 'Submitting...' : 'Submit application'}
          </button>
        </div>
      </form>

      <p className="hint">Your answers are saved in this browser (the resume file is not).</p>
      <button type="button" className="link" onClick={startOver}>Clear and start over</button>
    </main>
  );
}
