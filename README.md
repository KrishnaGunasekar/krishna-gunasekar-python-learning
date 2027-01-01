# krishna-gunasekar-python-learning — Python Mastery

An interactive, visual Python 3 learning platform featuring **19 chapters**, step-by-step animated mental models, a **Live Python 3.12 Lab** (powered by Pyodide/WebAssembly), a line-by-line **Mini Debugger**, and a **76-problem Hard Final Coding Assessment**.

Because Python executes 100% client-side in the browser, there is **no backend server** required — you can host the entire site for free as a static website on **GitHub Pages**.

---

## GitHub Pages

- [`app/vite.config.ts`](./app/vite.config.ts) sets the base path to `/krishna-gunasekar-python-learning/`, matching the GitHub repository name.
- **Hash-Based Routing:** Routes use `#/...` (for example `#/chapter-1/what-is-python` and `#/final-assessment`), so refreshing or sharing any lesson URL never causes a GitHub Pages `404`.
- **Client-Side Python Runtime:** Pyodide (CPython compiled to WebAssembly) loads on demand from CDN, so learners can run code, debug line-by-line, and pass `assert` test suites without any server.

---

## Run Locally

```powershell
cd app
npm install
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173/`).

---

## Option 1: Automatic Deploy to GitHub Pages (Recommended)

A ready-to-use GitHub Actions workflow is already included at [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

1. **Create a GitHub repository** and push this project to the `main` branch:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit: krishna-gunasekar-python-learning"
   git branch -M main
   git remote add origin https://github.com/KrishnaGunasekar/krishna-gunasekar-python-learning.git
   git push -u origin main
   ```
   *(The source PDFs are excluded by `.gitignore` and won't be published.)*

2. **Enable GitHub Pages in Repository Settings:**
   - Open your repository on GitHub.
   - Go to **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.

3. **Wait ~1 minute for the workflow to finish:**
   - Check the **Actions** tab to watch `Deploy krishna-gunasekar-python-learning to GitHub Pages`.
   - Once green, your live site URL appears in **Settings → Pages** (and in the Actions summary):
     `https://krishnagunasekar.github.io/krishna-gunasekar-python-learning/`

Every future push to `main` automatically rebuilds `app/dist/` and updates your live site.

---

## Option 2: Manual Static Upload (`app/dist/`)

If you prefer building locally and uploading static files manually (to a `gh-pages` branch or any static host like Netlify, Cloudflare Pages, or Vercel):

```powershell
cd app
npm install
npm run build
```

This generates the complete static bundle in `app/dist/` (`index.html` + `assets/`). Upload the **contents** of `app/dist/` to your `gh-pages` branch or static hosting provider.

---

## Optional: Using a Custom Domain

1. Create a file named `CNAME` inside `app/public/CNAME` containing your domain (e.g., `learnpython.yourdomain.com`).
2. Vite will copy `CNAME` into `app/dist/` during `npm run build`.
3. Point your DNS `CNAME` record to `<your-username>.github.io` and enable **Enforce HTTPS** in **Settings → Pages**.
