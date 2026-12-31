# Code 'n Coffee

Personal portfolio of **Sarwar Hossen**, built with MongoDB, Express, React (Vite) and Node.js.

- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [Configuration](#configuration): environment variables, MongoDB, Telegram, GitHub
- [Editing your content](#editing-your-content)
- [Testing](#testing)
- [Build and deploy](#build-and-deploy)
- [Troubleshooting](#troubleshooting)
- [Before you launch](#before-you-launch)

---

## Editing (Version 3)

All files are in `client/src`.

| To change | Edit |
|---|---|
| About highlights | `data/highlights.js` |
| Research interests | `data/research.js` |
| Journey milestones and Currently Exploring | `data/journey.js` |
| Blog posts | `data/blog.js` (set `published: true`; `category` must match the `categories` list) |
| Social links, Instagram | `data/socialLinks.js` |
| Font sizes | `--text-*` in `styles/variables.css` |

---

## CampusConnect case study (Version 4.5)

| To change | Edit |
|---|---|
| Section text and slideshow order | `client/src/data/campusconnect.js` |
| Screenshots | `client/public/images/projects/campusconnect/` |
| Live Site and Source Code links | `liveUrl` and `githubUrl` in `client/src/data/projects.js` |

---

## Quick start

You need **Node.js 22.12 or newer** (`node -v` shows your version). MongoDB is optional.

```bash
cd code-n-coffee
npm install              # installs client and server together
cp .env.example .env     # Windows PowerShell: copy .env.example .env
npm run dev              # starts both
```

Open **http://localhost:5173**. The API runs on http://localhost:5000.

| Command | What it does |
|---|---|
| `npm run dev` | Website and API together, reloading when you save |
| `npm run dev -w server` | Only the API |
| `npm run dev -w client` | Only the website |
| `npm test` | Backend tests |
| `npm run build` | Production website in `client/dist` |
| `npm start` | Production server (API + built website) on port 5000 |

Restart the server after editing `.env`.

---

## Project structure

```
code-n-coffee/
├── .env.example          Names of every setting (no secrets)
├── client/               The website (React + Vite)
│   ├── public/           Files served as they are
│   │   ├── images/       Photo, hero image, project screenshots, logos
│   │   └── documents/    CV.pdf and Resume.pdf go here
│   └── src/
│       ├── data/         ★ YOUR CONTENT. Most edits happen here
│       ├── sections/     One folder per home page section
│       ├── pages/        Home, About, ProjectDetails, NotFound
│       ├── components/   Reusable pieces: navigation, modals, cards, buttons
│       ├── services/     Calls to the API
│       ├── hooks/        Theme, active navbar item, scroll reveal, page title
│       ├── styles/       Colours, fonts and global CSS
│       └── app/          Routes and app setup
└── server/               The API (Express)
    ├── src/
    │   ├── config/       Settings and database connection
    │   ├── routes/       URL addresses
    │   ├── controllers/  What each address does
    │   ├── services/     Telegram and GitHub
    │   ├── models/       MongoDB schema
    │   └── middleware/   Validation and error handling
    └── tests/
```

**How a message travels:** `ContactModal.jsx` → `POST /api/contact` → rate limit → honeypot → validation → `telegramService.js` → (optional) saved in MongoDB.

**Styling:** each component has a `Name.module.css` beside it. Its class names apply only to that component.

### API

| Method and path | Purpose |
|---|---|
| `GET /api/health` | Server status, database status, whether Telegram is configured |
| `POST /api/contact` | Body: `name`, `email`, `subject`, `message` |
| `GET /api/github/contributions?year=last` | Contribution calendar (`last` or a year such as `2025`) |

Replies look like `{ "ok": true, ... }` or `{ "ok": false, "message": "...", "errors": {...} }`.

---

## Configuration

### Environment variables (`.env` in the project root)

| Variable | Needed? | Meaning |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | For the contact form | Your bot's secret token |
| `TELEGRAM_CHAT_ID` | For the contact form | Where messages are sent |
| `MONGODB_URI` | Optional | Keeps a copy of delivered messages |
| `MESSAGE_RETENTION_DAYS` | Optional (90) | Copies are deleted after this |
| `GITHUB_USERNAME` | Optional (`Silver-wolf33`) | Whose graph to show |
| `GITHUB_TOKEN` | Recommended | Use GitHub's official API |
| `PORT` | Optional (5000) | API port |
| `CLIENT_ORIGIN` | Production | Your website address(es), comma separated |
| `NODE_ENV` | Production | `production` |
| `TRUST_PROXY` | Behind a proxy | Usually `1` on hosting services |

`.env` is in `.gitignore`. **Never commit it, and never put a token in `client/`**: everything in the client is public.

### MongoDB

**Option A, on your computer:** install [MongoDB Community Server](https://www.mongodb.com/try/download/community), then:

```
MONGODB_URI=mongodb://127.0.0.1:27017/code-n-coffee
```

**Option B, MongoDB Atlas (cloud):** create a cluster, add a database user, allow your server's IP under *Network Access*, then copy the connection string from *Connect → Drivers*:

```
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/code-n-coffee
```

The server should print `[db] Connected to MongoDB.` Messages appear in the `contactmessages` collection (view them with MongoDB Compass). Only the four form fields and timestamps are stored, and MongoDB removes them automatically after the retention period. Changing `MESSAGE_RETENTION_DAYS` affects new messages only.

### Telegram

1. In Telegram, open **@BotFather**, send `/newbot` and follow the prompts. Copy the token it gives you.
2. Open your new bot and press **Start**, then send it any message. A bot cannot message you until you do this.
3. In a browser, open `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`
4. Find `"chat":{"id":123456789,...}`. That number is your chat ID. If the result is empty, send another message and reload.
5. Put both in `.env`:

```
TELEGRAM_BOT_TOKEN=123456:your-token-from-botfather
TELEGRAM_CHAT_ID=123456789
```

If a token ever leaks, send `/revoke` to @BotFather and use the new one.

**Test it:**

1. `npm run dev`, then open http://localhost:5000/api/health. It should show `"telegram":"configured"`.
2. On the website press **Start a Conversation**, fill in the form and send.
3. The message should arrive in Telegram. If not, the server terminal shows the reason, for example `[telegram] API error 400: Bad Request: chat not found` (wrong chat ID, or you skipped step 2).

Spam protection: a hidden honeypot field, server-side validation, 5 messages per visitor per 15 minutes, and identical repeats within 2 minutes are sent only once.

### GitHub contribution graph

GitHub's REST API does not provide the contribution calendar, so the server does this:

- **With `GITHUB_TOKEN`:** GitHub's official GraphQL API (recommended).
  Create one at *GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens*, choose **Public repositories (read-only)** and add no permissions.
- **Without a token:** the free community service [github-contributions-api](https://github.com/grubersjoe/github-contributions-api). It is not run by GitHub and could change or stop.

Results are cached for one hour. If a refresh fails, the last good copy is shown; with no copy, visitors see an "unavailable" message and a profile link. Numbers are never invented.

After setting it up, compare the graph with https://github.com/Silver-wolf33. Private contributions appear only if "Include private contributions" is enabled on your GitHub profile.

---

## Editing your content

Everything below is in `client/src/`. Save the file and the page updates.

### Name, title, bio, location

`data/profile.js`

```js
// before
title: 'Software Developer',
location: 'Bangladesh',
// after
title: 'Full-Stack Developer',
location: 'Dhaka, Bangladesh',
```

The short bio, traits, career goal and About page text are in `data/about.js`. Sections with `draft: true` show a **Draft** label. Rewrite them in your own words, then set `draft: false`.

Also update the `<title>` and description in `client/index.html` if your name or title changes. The home headline is in `sections/AboutPreview/AboutPreview.jsx`.

### Profile photo

1. Copy a square photo (about 800×800) to `client/public/images/me.jpg`.
2. In `data/profile.js`:

```js
photo: null,               // before
photo: '/images/me.jpg',   // after
```

It appears on the About page.

### Hero portrait

Set `heroPhoto` in `client/src/data/profile.js`. Use a transparent PNG or WebP.

### CV and Resume

Copy your files to `client/public/documents/` with these exact names: `CV.pdf` and `Resume.pdf`. Nothing else to change. In production, rebuild and redeploy. Until a file exists, its option says "Coming soon".

To use a different file name, edit `data/documents.js`:

```js
path: '/documents/CV.pdf',            // before
path: '/documents/Sarwar-CV.pdf',     // after
```

### Social links

`data/socialLinks.js`

```js
{ label: 'GitHub', icon: 'github', url: 'https://github.com/Silver-wolf33' },   // before
{ label: 'GitHub', icon: 'github', url: 'https://github.com/your-new-name' },   // after
```

If your GitHub name changes, also update `githubUsername` in `data/profile.js` and `GITHUB_USERNAME` in `.env`. Your email is `email` in `data/profile.js`.

### Skills and categories

`data/skills.js`. Add one line inside a category's `skills` list:

```js
// before
{ name: 'Express.js', icon: 'express', description: 'Minimal web framework...' },
// after
{ name: 'Express.js', icon: 'express', description: 'Minimal web framework...' },
{ name: 'Django', icon: 'python', description: 'Python web framework.', level: 'Currently Learning' },
```

Delete a line to remove a skill. A new category is a new block, and its tab appears automatically:

```js
{ id: 'mobile', label: 'Mobile', skills: [{ name: 'Flutter', icon: 'code', description: 'UI toolkit.' }] },
```

Icon names are listed in `components/shared/TechIcon.jsx`. Unknown names get a code icon. To add one, import it there from [react-icons](https://react-icons.github.io/react-icons/) and add it to `ICONS`.

### Education

`data/education.js`, newest first. Each entry has `id` (unique), `degree`, `institution`, `period`, `logo`, and optionally `status` (tag under the dates) and `logoPadding` (pixels, for square logos).

Logo files are in `client/public/images/education/`:

| Entry | File |
| --- | --- |
| B.Sc. in ICT | `comilla-university.png` |
| HSC | `brahmanbaria-govt-college.jpg` |

To replace a logo, save the new image over the old file with the same name. If the name or extension changes, update that entry's `logo` path (the path starts at `/images/`, without `client/public`). A square image of at least 300 x 300 px works best.

### Projects

`data/projects.js`. Copy one object, paste it into the list and edit it. The card and the `/projects/<slug>` page are created automatically.

```js
{
  slug: 'my-new-app',                 // unique, lowercase, dashes
  title: 'My New App',
  category: 'Web Application',
  description: 'One or two sentences.',
  technologies: ['React', 'Node.js'],
  status: 'In Development',
  liveUrl: null,                      // hidden while null
  githubUrl: null,                    // hidden while null
  cover: '/images/projects/placeholder.svg',
  caseStudy: {
    overview: '', problem: '', goals: [], role: '', process: '', architecture: '',
    features: [], techReasons: [], challenges: [], screenshots: [],
    videoUrl: null, learned: '', future: [],
  },
},
```

To remove a project, delete its object. To add a repository link:

```js
githubUrl: null,                                           // before
githubUrl: 'https://github.com/Silver-wolf33/your-repo',   // after
```

### Case-study text and screenshots

Fill the fields in `caseStudy`. Empty ones show "To be added by the project owner".

```js
role: 'What you did yourself.',
features: ['First real feature', 'Second real feature'],
techReasons: [{ name: 'SQLite', reason: 'Why you chose it.' }],
challenges: [{ challenge: 'What went wrong.', solution: 'How you fixed it.' }],
```

Put screenshots (about 1600×1000, `.webp` or `.jpg`) in `client/public/images/projects/`:

```js
// before
cover: PLACEHOLDER_IMAGE,
screenshots: [{ src: null, alt: 'CampusConnect screenshot', caption: 'Browser view' }],

// after
cover: '/images/projects/campus-home.webp',
screenshots: [
  { src: '/images/projects/campus-home.webp', alt: 'CampusConnect home page', caption: 'Home page' },
  { src: '/images/projects/campus-form.webp', alt: 'Complaint form', caption: 'Complaint form' },
],
```

A demo video: `videoUrl: '/images/projects/demo.mp4'`.

### Hide or re-enable a section

`data/siteConfig.js`

```js
education: true,    // shown
education: false,   // hidden from the page, navbar, footer and command palette
```

Set it back to `true` to restore it. `features.commandPalette: false` removes Ctrl+K.

### Colours, fonts, theme

- Brand colours and gradient: `styles/variables.css`
- Dark and light colours, heatmap levels: `styles/themes.css`

```css
--color-violet: #8b5cf6;   /* before */
--color-violet: #a855f7;   /* after  */
```

Fonts: install another one (`npm install -w client @fontsource-variable/manrope`), import it in `main.jsx`, then change `--font-body` to `'Manrope Variable'`.

The theme follows the visitor's system on the first visit, then remembers their choice.

---

## Testing

```bash
npm test
```

Runs the backend tests with a local stand-in for Telegram and GitHub, so no credentials or internet are needed. After your own changes, also run `npm run build` and click through the site on a phone-sized window in both themes.

---

## Build and deploy

```bash
npm run build
npm start          # http://localhost:5000 serves website + API
```

### One service (simplest, e.g. Render)

1. Push the project to GitHub. Check that `.env` is **not** in the commit.
2. Create a new **Web Service** from the repository.
3. Build command: `npm install --include=dev && npm run build`
4. Start command: `npm start`
5. Health check path: `/api/health`
6. Set these environment variables in the host's dashboard:

```
NODE_ENV=production
TRUST_PROXY=1
CLIENT_ORIGIN=https://your-site.example
TELEGRAM_BOT_TOKEN=...
TELEGRAM_CHAT_ID=...
GITHUB_USERNAME=Silver-wolf33
GITHUB_TOKEN=...          (recommended)
MONGODB_URI=...           (optional, Atlas)
```

The host usually sets `PORT` itself. Use Node 22 (the included `.nvmrc` says so).

### Website and API on different hosts

- API: start command `npm start`, with `CLIENT_ORIGIN` set to the website address.
- Website: build with `VITE_API_URL=https://your-api.example`, publish `client/dist`, and add a rewrite of all unknown paths to `/index.html` so `/about` works when reloaded.

---

## Troubleshooting

| Problem | What to check |
|---|---|
| "Could not reach the server" in the form | Is the API running? Check `/api/health` |
| "The contact form is not set up yet" | Telegram variables are empty; restart after editing `.env` |
| "Too many messages" | Rate limit; wait 15 minutes or restart the server |
| Graph says unavailable | Read the `[github]` line in the server log. `401` = bad token; `403`/`429` = rate limit, wait or add a token |
| Graph numbers look old | Cache is one hour; restart the server to clear it |
| `EADDRINUSE` | Port busy. Set `PORT=5001` in `.env`, and run the website with `API_PROXY_TARGET=http://localhost:5001` |
| CV still "Coming soon" | Exact name and capitals, in `client/public/documents/`; rebuild in production |
| `[db] Could not connect` | Is MongoDB running? Atlas IP allowed? Password special characters URL-encoded? |

---

## Before you launch

- [ ] Set Telegram variables and send yourself a real test message
- [ ] Check the GitHub graph against your real profile
- [ ] Add `CV.pdf`, `Resume.pdf` and your photo
- [ ] Fill in education
- [ ] Add repository links, screenshots and case-study text
- [ ] Update the Hall Dining status to your real progress
- [ ] Review the About drafts and skill labels (React and MongoDB say "Learning · MERN")
