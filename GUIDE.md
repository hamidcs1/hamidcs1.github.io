# How to Add a New Project to Your Portfolio

This guide explains step-by-step how to publish a new project write-up or lab to your Jekyll portfolio.

---

## 1. Create a New Markdown File

Every write-up lives in the `_projects/` directory. Create a new file with the naming convention `YYYY-MM-DD-project-slug.md`:

```bash
_projects/2026-04-01-my-new-project.md
```

## 2. Set Frontmatter Metadata

At the very top of your new `.md` file, add the YAML frontmatter block between two lines of `---`:

```yaml
---
layout: project
title: "Detecting Brute-Force Attempts with Wazuh"
date: 2026-04-01
summary: "Writing a frequency-based rule and testing it against real Hydra traffic."
featured: true
nav_label: Projects
category: Blue Team / SOC
tags: [Wazuh, Hydra, Detection Rules]
repo: https://github.com/hamidcs1/my-new-project
thumbnail: /assets/img/my-new-project/thumb.webp
---
```

### Frontmatter Fields Reference:

| Field | Description | Required? | Example |
| :--- | :--- | :--- | :--- |
| `layout` | Must always be `project` to use the styled single-column layout. | **Yes** | `project` |
| `title` | Full title of your write-up. | **Yes** | `"Detecting Brute-Force Attempts with Wazuh"` |
| `date` | Publication date in `YYYY-MM-DD` format (used for reverse-chronological sorting). | **Yes** | `2026-04-01` |
| `summary` | A concise one- or two-sentence description shown on cards and list pages. | **Yes** | `"Weaponizing kmalloc-512..."` |
| `featured` | Set `true` to feature it on the home page (up to 3 newest shown), or `false`. | **Yes** | `true` or `false` |
| `nav_label`| Set to `Projects` so the logo animation types "Projects" when loaded. | **Yes** | `Projects` |
| `logo_c` | Optional short name typed after `hamidcs1/Projects/` in the animated header logo. Without it the header shows `hamidcs1/Projects`. | Optional | `attack-detect-lab1` |
| `category` | Optional main topic label shown beside the date. | Optional | `Blue Team / SOC` |
| `tags` | Optional list of small tags shown on cards, the projects page and the write-up header. | Optional | `[Wazuh, Python, Docker]` |
| `repo` | Optional GitHub repo URL; adds a "View on GitHub" link in the write-up header. | Optional | `https://github.com/hamidcs1/attack-detect-lab1` |
| `cve` | Optional CVE identifier, shown as a tag if present. | Optional | `CVE-2026-1337` |
| `thumbnail` | Optional thumbnail path for card headers, archive list rows, and OpenGraph link previews. | Optional | `/assets/img/my-new-project/thumb.webp` |

### Page-level fields (About, Contact, Projects pages)
Normal pages (not write-ups) use `layout: default`, a `title`, a `permalink`, and a `nav_label`. `nav_label` does two jobs: it is the text after `hamidcs1/` in the header logo, and it highlights the matching nav link. The home page uses `nav_label` of `Home` (or none), which shows plain `hamidcs1`.

### Adding an Optional Project Thumbnail
To display a thumbnail preview on home page featured cards, project archive rows, and social link sharing cards (`og:image`), save a `thumb.webp` image (recommended size 1200x630, 16:9 ratio, `.webp` format) in your project's image folder under `assets/img/<project-slug>/thumb.webp`, and reference it in the frontmatter as `thumbnail: /assets/img/<project-slug>/thumb.webp`. If omitted, the site automatically renders an elegant CSS terminal placeholder (`>_`) with no broken image icons.

## 3. Adding Screenshots & Architecture Diagrams

1. Create a dedicated folder for your project images under `assets/img/<project-slug>/`:
   ```bash
   mkdir -p assets/img/my-new-project/
   ```
2. Place your WebP image file there:
   ```bash
   assets/img/my-new-project/gdb-stack-frame.webp
   ```
3. Link it in your markdown file using an absolute path:
   ```markdown
   ![GDB Stack Frame Disassembly](/assets/img/my-new-project/gdb-stack-frame.webp)
   ```

## 4. Writing Code Blocks and Commands

Use standard GitHub Flavored Markdown (GFM) triple backticks with syntax highlighting tags. Ligatures are automatically disabled in code blocks so payloads and operators render cleanly:

````markdown
```c
int vulnerable_func(char *user_input) {
    char buffer[64];
    strcpy(buffer, user_input); /* No bounds check */
    return 0;
}
```
````

## 5. Previewing Locally with Jekyll

Run Bundler and the Jekyll development server:

```bash
# Install dependencies once
bundle install

# Start local Jekyll server with live reloading
bundle exec jekyll serve --livereload
```

Visit `http://localhost:4000` in your browser.

## 6. Publishing to GitHub Pages

Commit and push your changes to your GitHub repository:

```bash
git add _projects/ assets/img/
git commit -m "feat: publish my new project write-up"
git push origin main
```

GitHub Pages will automatically build and publish your new write-up within seconds!

---

## 7. Linking to another write-up

Collection URLs include the date from the file name (for example `/projects/2026-08-15-attack-detect-lab1/`). Never type that URL by hand. Use Jekyll's link tag so it can't break:

```markdown
[Attack + Detect Lab]({% link _projects/2026-08-15-attack-detect-lab1.md %})
```

If you ever set a `baseurl` in `_config.yml`, wrap it as `{{ '' | relative_url }}{% link ... %}` or just link to the full GitHub Pages URL.

## 8. Adding a new top-level page

1. Create `something.md` with `layout: default`, `title`, `nav_label`, and `permalink: /something/`.
2. The nav links are written by hand in `_layouts/default.html` (look for `site-nav`). Copy one `<li>` and change the URL and label. A new page won't appear in the nav until you do this.

## 9. The animated header logo

`assets/js/logo.js` types the logo text like a terminal path. When you move between pages it backspaces only the part that differs and types the new part. It remembers the previous page's text in `sessionStorage` (key `hamid_last_logo`). If the visitor's system has "reduce motion" turned on, it skips the animation and shows the final text.

## 10. The hero ASCII art

- The art is the text inside `<pre class="hero-ascii">` in `index.html`. Replace it with new art, and escape `<` as `&lt;`, `>` as `&gt;` and `&` as `&amp;` or the browser will treat them as HTML.
- Size comes from `font-size` on `.hero-ascii` in `style.css`. Narrower or wider art just scales with it.
- The shape (how tall or wide it looks) comes from the `--art-line-height` variable at the top of `style.css`. Bigger number means taller, smaller means squatter. It is `1.255` now.
- The font is self-hosted on purpose (`assets/fonts/`, loaded with `font-display: block`). Loading it from Google Fonts caused a visible swap that stretched the art, so don't switch back.

## 11. Theme colors and tables

All colors are CSS variables at the top of `assets/css/style.css` (`--accent-color`, `--text-color`, `--border-color`, `--table-line` and so on). Change them there, not inside rules. Markdown tables get the thin green grid automatically inside write-ups and pages.

## 12. Favicon

`favicon.png` and `favicon.ico` in the site root are linked from `_layouts/default.html`. They are placeholders. Replace both files, keeping the same names. Browsers cache favicons hard, so use Ctrl+F5 or a private window to see the change.

## 13. Things that are set in two places

- **Email:** `_config.yml` (`email`) and `contact.md`. Change both.
- **Footer text and nav:** hard-coded in `_layouts/default.html`.
- **Social links:** hard-coded in `contact.md` and `about.md`.
- **Plugins:** `jekyll-feed` and `jekyll-sitemap` work automatically (`/feed.xml`, `/sitemap.xml`). `jekyll-seo-tag` is installed, but the layout writes its own meta tags and does not call `{% seo %}`, so it does nothing right now.

## 14. Files you don't edit

`_site/` is Jekyll's build output and `.gitignore` already skips it. `Gemfile.lock` is generated by `bundle install`.
