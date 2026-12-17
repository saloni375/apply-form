# Technical report: a better job application form

## Problem
Seen on cynbit.in/careers/full-stack-developer-intern on 16 Dec 2026:
- More than 20 fields on one long page.
- Graduation year starts at 2025 and status at "Completed", so a student who
  misses them sends wrong data.
- The resume can only be given as a link.

## Solution
A four-step form with a progress bar, a review screen, no pre-selected year or
status, clear error messages, draft auto-save and a PDF resume upload.

## Tech stack
- Next.js and React: page and API in one project.
- localStorage for the draft: no login or database needed.
- Node's built-in test runner.

## Implementation
- `lib/fields.js` describes every field once; the page and validation both use it.
- `lib/validate.js` runs in the browser and again on the server. It also checks
  that education status matches graduation year and the score fits its scale.
- `lib/draft.js` saves answers in the visitor's browser and tolerates blocked storage.
- `app/api/apply/route.js` checks fields and that the file really is a PDF of up
  to 2 MB. It stores nothing and returns a demo reference.

## Results
- Each step is checked before moving on, and the cursor jumps to the first error.
- A page refresh keeps the typed answers. The resume has to be chosen again,
  because browsers do not allow a file to be saved this way.
- 15 automated tests cover validation, drafts and the API.

## Limits and next steps
Only one qualification can be entered. A real version needs a database, file
storage, spam protection and a privacy notice.

Live URL:[ [https://apply-form-eosin.vercel.app](https://apply-form-six.vercel.app/)](https://apply-form-six.vercel.app/)
