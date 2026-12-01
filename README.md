# hamidcs1 // Security Portfolio (Jekyll for GitHub Pages)

A minimal, high-speed personal cybersecurity portfolio and project write-up archive designed for deployment on GitHub Pages using the `github-pages` gem. Built exclusively with HTML, CSS, and Liquid, featuring a retro terminal aesthetic and zero external front-end framework bloat.

---

## File Directory & Architecture

| File Path | Description |
| :--- | :--- |
| `_config.yml` | Jekyll site configuration specifying collections (`_projects`), markdown engine (`kramdown`), and metadata. |
| `Gemfile` | Ruby dependency definitions for GitHub Pages compatibility (`github-pages` and `webrick`). |
| `.gitignore` | Excludes Jekyll build cache (`_site/`, `.jekyll-cache/`, `.sass-cache/`) and local artifacts from version control. |
| `_layouts/default.html` | Base HTML master layout containing navigation, Google Fonts Fira Code, footer, and the logo animation script. |
| `_layouts/project.html` | Single write-up layout constrained to 75 characters wide with styled metadata headers and code blocks. |
| `index.html` | Portfolio home page featuring the ASCII art terminal banner, bio, and up to 3 featured project cards. |
| `projects.md` | Archive page listing every security research write-up in reverse-chronological order with date and summary. |
| `about.md` | Background, focus areas, training, working style, tools, and a short ethics note. |
| `contact.md` | Email, GitHub, LinkedIn and TryHackMe links. |
| `_projects/2026-08-15-attack-detect-lab1.md` | Write-up: DVWA exploitation (SQLi, XSS, Hydra) plus the Python log detector. |
| `_projects/2026-08-22-offline-wazuh-siem-setup-lab1.md` | Write-up: offline Wazuh SIEM build on VirtualBox with custom detection rules. |
| `assets/css/style.css` | Terminal stylesheet with CSS custom properties (#000000, #0f0f0f, #00ff41, #c9d8c9) and responsive rules. |
| `assets/fonts/` | Self-hosted Fira Code (woff2), so the font never swaps after load. |
| `favicon.png`, `favicon.ico` | Temporary favicon (placeholder text). Replace both with your real icon, same file names. |
| `assets/img/<project-slug>/` | Per-project images and optional `thumb.webp` thumbnails. |
| `GUIDE.md` | Beginner walkthrough explaining how to write, configure, and publish new project write-ups. |

---

## Deploying to GitHub Pages

1. Push this repository to GitHub named `<your-username>.github.io` (or as a project repository).
2. Go to **Settings** -> **Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch** -> branch: `main` / `(root)`.
4. GitHub Pages will build the Jekyll site automatically. Your portfolio will be live at `https://<your-username>.github.io`!

---

## Local Development with Ruby

If you have Ruby installed on your local machine:

```bash
# 1. Install gems
bundle install

# 2. Run Jekyll server
bundle exec jekyll serve

# 3. Open browser
http://localhost:4000
```
