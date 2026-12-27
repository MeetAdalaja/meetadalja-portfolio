# Meet Adalaja — Full Stack Software Engineer Portfolio

A Gatsby/React portfolio highlighting enterprise software experience, architectural decisions, and selected projects.

**Live portfolio:** https://meetadalja-portfolio.vercel.app
**Source:** https://github.com/MeetAdalaja/meetadalja-portfolio

## Stack

- Gatsby 3 and React 17
- Styled Components, Gatsby Image, Markdown and GraphQL
- Vercel deployment
- ESLint, Prettier, Yarn and Husky

## Local development

The repository uses an older Gatsby toolchain. The `.nvmrc` pins Node 16.16.0 for compatibility with the original project; Node 16 has reached end of support, so an upgrade should be planned and tested separately.

```bash
nvm use
npm install
npm start
```

The dev server defaults to `http://localhost:8000`.

```bash
npm run build
npm run serve
```

> The project includes `yarn.lock`; use a consistent package manager when updating dependencies. Do not commit generated Gatsby cache or build directories.

## Editing content

| Content | Source |
| --- | --- |
| Identity, social links, email and nav | `src/config.js` |
| Hero and engineering metrics | `src/components/sections/hero.js`, `impact.js` |
| About, skills and education | `src/components/sections/about.js` |
| Work experience | `content/jobs/*/index.md` |
| Four featured projects | `content/featured/*/index.md` |
| Other noteworthy projects | `content/projects/*.md` |
| Blog content | `content/posts/` |
| Downloadable resume | `static/resume.pdf` |

Featured projects use numeric `order` metadata; noteworthy projects use numeric `priority` metadata. Smaller numbers appear first. The selected work is: RBAC Task Management, RelayHaven Social, Clinic Management, and Real-Time Support.

When a project has no public live demo, its GitHub link still leads directly to the code. The optional `preview` field may link to `/coming-soon/?project=...`, which explains where to find the technical implementation.

## Change validation

- Review all public text against the resume and source repositories.
- Run a Gatsby production build, confirm the home page and `/archive`, and inspect the project-preview route.
- Test the mobile navigation, selected-project order, outbound links, SEO tags, and downloadable resume.
- Keep the existing design and interaction patterns unless explicitly changing them.

## Deployment

Deployment is configured externally in Vercel. For a Gatsby deployment, the build command is `npm run build` and the output directory is `public`. Confirm the production branch and Node configuration in the Vercel project before deploying.
