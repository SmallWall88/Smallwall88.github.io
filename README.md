# Bernardo Murillo — Professional Portfolio

Static responsive website for GitHub Pages. No framework, dependencies, package installation, backend, or credentials are required.

## Preview locally

From this directory:

```powershell
python -m http.server 8000
```

Open http://localhost:8000 and press Ctrl+C in the terminal when finished.

## Publish

Create a new public GitHub repository called `smallwall88.github.io`. Leave README, .gitignore and license initialization off because these files are already prepared for an initial local commit.

```powershell
git init -b main
git add .
git status
git commit -m "Launch professional portfolio website"
git remote add origin https://github.com/SmallWall88/smallwall88.github.io.git
git push -u origin main
```

In repository Settings > Pages, choose Deploy from a branch, main, / (root), then Save. Check successful deployment before visiting https://smallwall88.github.io/.

## Edit

- index.html: content, project links, evidence, education and contact
- styles.css: layout and theme
- script.js: category filters
- assets/: original project plots from the portfolio repositories and a simple monogram favicon

The site links to the nine academic repositories. It does not include private data, credentials, real cloud endpoints, personal email, or unverified LinkedIn/résumé links. Project plots and claims come from recovered Fall 2026 coursework and its portfolio evidence; limitations are supplied for each case study. Data and code attribution/provenance are documented in the respective linked repositories. AI assisted with site design and implementation.
