# Step-by-step application form (prototype)

A proposed improvement for the Full Stack Developer Intern apply form on cynbit.in.
This is a demo, not an official application page. Submitted data is checked and discarded.

**Live demo:** https://apply-form-six.vercel.app/
**Technical report:** [REPORT.md](REPORT.md)

## Problem

On the current form (checked 16 Dec 2026):

- More than 20 fields sit on one long page.
- Graduation year and education status are already filled in, so wrong data can be sent by mistake.
- The resume can only be given as a link.

## Features

- Four steps with a progress bar: About you, Education, Location and links, Review and submit
- Error messages next to each field, with focus on the first error
- No pre-selected graduation year or status
- Checks that education status matches graduation year, and that the score fits CGPA or percentage
- Answers are saved in the browser, so a page refresh does not lose them (the resume has to be chosen again)
- PDF resume upload, up to 2 MB
- Review screen with Edit buttons before submitting

## Tech stack

Next.js (App Router), React, plain JavaScript and Node's built-in test runner.
No database: the draft is kept in `localStorage`.

## Run locally

Needs Node.js 22 or newer.

```bash
git clone https://github.com/saloni375/apply-form.git
cd apply-form
npm install
npm run dev
```

Open http://localhost:3000

## Tests

```bash
npm test
```

15 tests cover validation, draft saving and the API.

## Project structure

```
app/
  page.js               form steps and review screen
  Field.js              one form field
  layout.js             page layout
  globals.css           styles
  api/apply/route.js    receives the application
lib/
  fields.js             list of all steps and fields
  validate.js           validation rules (browser and server)
  draft.js              save, load and clear the draft
tests/                  automated tests
```

## API

`POST /api/apply`, sent as `multipart/form-data`:

| Part     | Content                  |
|----------|--------------------------|
| `data`   | form answers as JSON     |
| `resume` | PDF file, up to 2 MB     |

- Success: `{ "reference": "DEMO-XXXXXXXX" }`
- Invalid input: status `400` with `{ "errors": { ... } }`

The server repeats all field checks and confirms that the file starts like a real PDF.
Nothing is stored.

## Limits and next steps

- Only one qualification can be entered.
- A real version needs a database, file storage, spam protection and a privacy notice.
