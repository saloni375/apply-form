// Every field of the form, grouped by step. The page and the validation both read this.
const years = Array.from({ length: 16 }, (_, i) => String(2030 - i));

export const STEPS = [
  {
    title: 'About you',
    fields: [
      { name: 'fullName', label: 'Full name' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'phone', label: 'Phone number', type: 'tel', hint: 'Example: +91 98765 43210' },
      { name: 'sameWhatsapp', label: 'My WhatsApp number is the same', type: 'checkbox', optional: true },
      { name: 'whatsapp', label: 'WhatsApp number', type: 'tel', hiddenWhen: (v) => v.sameWhatsapp },
      { name: 'dob', label: 'Date of birth', type: 'date' },
      { name: 'gender', label: 'Gender', options: ['Male', 'Female', 'Other', 'Prefer not to say'] },
    ],
  },
  {
    title: 'Education',
    fields: [
      { name: 'qualification', label: 'Highest qualification', options: ['10th / High School', '12th / Senior Secondary', 'Diploma', 'Bachelor’s Degree', 'Master’s Degree', 'Doctorate (Ph.D.)', 'Professional Qualification', 'Other'] },
      { name: 'degree', label: 'Degree', options: ['B.Tech / B.E.', 'BCA', 'B.Sc.', 'B.Com', 'BBA', 'BA', 'MCA', 'M.Tech / M.E.', 'MBA', 'M.Sc.', 'Other'] },
      { name: 'specialization', label: 'Specialization' },
      { name: 'college', label: 'College or university' },
      { name: 'gradYear', label: 'Graduation year', options: years },
      { name: 'status', label: 'Education status', options: ['Completed', 'Currently pursuing', 'Expected to graduate'] },
      { name: 'scoreSystem', label: 'Score system', options: ['CGPA', 'Percentage'] },
      { name: 'score', label: 'Score', type: 'number' },
      { name: 'notice', label: 'Notice period', hint: 'Example: Immediate or 30 days' },
      { name: 'skills', label: 'Key technical skills' },
    ],
  },
  {
    title: 'Location and links',
    fields: [
      { name: 'city', label: 'Current city' },
      { name: 'address', label: 'Permanent address', type: 'textarea' },
      { name: 'linkedin', label: 'LinkedIn profile URL', type: 'url' },
      { name: 'github', label: 'GitHub or Behance URL (optional)', type: 'url', optional: true },
      { name: 'resume', label: 'Resume (PDF, up to 2 MB)', type: 'file' },
    ],
  },
  {
    title: 'Review and submit',
    fields: [
      { name: 'why', label: 'Why do you want this role?', type: 'textarea' },
      { name: 'consent', label: 'I agree to the terms for this application', type: 'checkbox' },
    ],
  },
];

export const EMPTY_VALUES = Object.fromEntries(
  STEPS.flatMap((step) => step.fields)
    .filter((field) => field.type !== 'file')
    .map((field) => [field.name, field.type === 'checkbox' ? false : ''])
);
