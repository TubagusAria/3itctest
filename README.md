# ProjectHub — Dashboard (static UI)

This is a simple static prototype of the ProjectHub dashboard UI that resembles the screenshot you provided. It is intended as a visual starting point to integrate later with real data/services.

Files
- `index.html` — main dashboard page
- `styles.css` — styling for layout, sidebar, cards
- `app.js` — tiny script to populate demo values

How to use
1. Open `c:\Users\tubag\Desktop\projecthub-ui\index.html` in your browser to view the dashboard.
2. To host on GitHub Pages: push this folder as a repo and set GitHub Pages to use the `main` branch (root). Rename `index.html` to keep it as the root page.

Publish to GitHub Pages (quick steps)
1. Create a new repository on GitHub (private or public).
2. From the `projecthub-ui` folder on your machine, run these commands in PowerShell:

```powershell
cd "C:\Users\tubag\Desktop\projecthub-ui"
git init
git add .
git commit -m "Add ProjectHub static dashboard"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

3. On GitHub: go to the repository Settings → Pages. Under "Source" choose the `main` branch and root (`/`). Save. The site will be available at `https://<your-username>.github.io/<your-repo>/` shortly.

Notes
- `index.html` is already the root page, so no renaming required when pushing to the repository root.
- The app stores demo projects in browser `localStorage`. For multi-user or server-hosted data, integrate with an API/backend.

Next steps / Integration ideas
- Hook the dashboard to an API to load real counts and lists.
- Implement responsive sidebar that collapses into a hamburger menu on mobile.
- Add components for creating projects and tasks.
