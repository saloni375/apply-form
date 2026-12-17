# Step-by-step application form (prototype)

A proposed improvement for the Full Stack Developer Intern apply form on cynbit.in.
Demo only: not an official application page. Submitted data is checked and discarded.

## Run

Needs Node.js 22 or newer.

    npm install
    npm run dev      # open http://localhost:3000
    npm test

## Commit and push

Create an empty public GitHub repo named `apply-form`, then run:

    git init
    git add package.json package-lock.json .gitignore
    git commit -m "Set up Next.js project"
    git add lib/fields.js lib/validate.js tests/validate.test.js tests/sample.js
    git commit -m "Add form fields and validation with tests"
    git add lib/draft.js tests/draft.test.js
    git commit -m "Add draft auto-save"
    git add app/api tests/api.test.js
    git commit -m "Add application API with resume check"
    git add app
    git commit -m "Add four-step form page"
    git add README.md REPORT.md
    git commit -m "Add README and report"
    git branch -M main
    git remote add origin https://github.com/tushar96152/apply-form.git
    git push -u origin main

## Deploy

On vercel.com choose Add New > Project, import the repo and click Deploy.
