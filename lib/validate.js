import { STEPS } from './fields.js';

export const MAX_RESUME_BYTES = 2 * 1024 * 1024;

const isPhone = (text) => /^\+?\d{10,15}$/.test(text.replace(/[\s-]/g, ''));

// True when the URL's website is one of the allowed domains.
function isLinkTo(text, domains) {
  try {
    const url = new URL(text);
    const host = url.hostname.replace(/^www\./, '');
    return ['http:', 'https:'].includes(url.protocol) && domains.includes(host);
  } catch {
    return false;
  }
}

// Extra rules for particular fields. Each returns an error message or ''.
const RULES = {
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email'),
  phone: (v) => (isPhone(v) ? '' : 'Enter 10 to 15 digits'),
  whatsapp: (v) => (isPhone(v) ? '' : 'Enter 10 to 15 digits'),
  dob: (v, _, now) => (new Date(v) < now ? '' : 'Date of birth must be in the past'),
  score: (v, all) => {
    const max = all.scoreSystem === 'Percentage' ? 100 : 10;
    return Number(v) >= 0 && Number(v) <= max ? '' : `Enter a number from 0 to ${max}`;
  },
  status: (v, all, now) => {
    const year = Number(all.gradYear);
    const thisYear = now.getFullYear();
    if (!year) return '';
    if (v === 'Completed' && year > thisYear) return 'Graduation year is in the future';
    if (v !== 'Completed' && year < thisYear) return 'Graduation year is already over';
    return '';
  },
  linkedin: (v) => (isLinkTo(v, ['linkedin.com', 'in.linkedin.com']) ? '' : 'Enter a linkedin.com link'),
  github: (v) => (isLinkTo(v, ['github.com', 'behance.net']) ? '' : 'Enter a github.com or behance.net link'),
};

// Errors for one step, as { fieldName: message }. The resume file is checked separately.
export function validateStep(index, values, now = new Date()) {
  const errors = {};

  for (const field of STEPS[index].fields) {
    if (field.type === 'file' || field.hiddenWhen?.(values)) continue;

    if (field.type === 'checkbox') {
      if (!field.optional && values[field.name] !== true) errors[field.name] = 'Please tick this box';
      continue;
    }

    const text = String(values[field.name] ?? '').trim();
    if (!text) {
      if (!field.optional) errors[field.name] = 'This field is required';
      continue;
    }

    const message = RULES[field.name]?.(text, values, now);
    if (message) errors[field.name] = message;
  }

  return errors;
}

export function validateAll(values, now = new Date()) {
  return Object.assign({}, ...STEPS.map((_, index) => validateStep(index, values, now)));
}

export function validateResume(file) {
  if (!file) return 'Choose your resume';
  if (!file.name.toLowerCase().endsWith('.pdf')) return 'Resume must be a PDF';
  if (file.size > MAX_RESUME_BYTES) return 'Resume must be 2 MB or smaller';
  return '';
}
