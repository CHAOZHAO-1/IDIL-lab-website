# Industrial Data Intelligence Laboratory (IDIL) Website

A responsive, multi-page static website designed for GitHub Pages. Built with plain HTML, CSS, and JavaScript: no build step, package manager, or framework required.

## 1. Preview locally

Open `index.html` in a browser. For a more realistic local preview, run a simple static server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## 2. Publish with GitHub Pages

1. Create a GitHub repository, for example `idil-lab-website`.
2. Upload all files and folders in this project to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. GitHub will provide a Pages URL after deployment.

For a user/organization site, the repository can instead be named `YOUR-USERNAME.github.io`.

## 3. Connect your own domain

1. Register a domain with a registrar.
2. In **Settings → Pages → Custom domain**, enter the exact domain you intend to use, such as `www.example.org`.
3. Configure the DNS records at your registrar according to the current GitHub Pages documentation. For a `www` subdomain, this is typically a CNAME pointing to `YOUR-USERNAME.github.io`. For an apex/root domain, GitHub documents the required A/AAAA records.
4. Wait for DNS propagation, then enable **Enforce HTTPS** when GitHub makes it available.

The included `CNAME` file is a placeholder. Replace its contents with your real custom domain before publishing. Do not publish the placeholder domain.

Official guide: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## 4. Required pre-launch edits

Search for `TODO` and `REPLACE` in the project. At minimum:

- **Domain:** replace the placeholder in `CNAME`.
- **Email:** add the official institutional email in `contact.html` and `join.html`.
- **Publications:** replace editorial placeholders with exact published titles, author lists, journal metadata, and DOI links. The 2024 RESS DOI currently links to `10.1016/j.ress.2024.109964`; verify the exact title and authors before launch.
- **People:** add approved student names, photos, research interests, and cohort information.
- **News:** replace sample editorial entries with dated, verifiable news.
- **Projects:** confirm public wording and disclosure permissions for each project.
- **Institutional identity:** confirm the approved English school name, university wording, logo usage, and any required institutional footer.

## 5. Update content

- Navigation and footer are generated in `assets/js/site.js`.
- Global colors, typography, spacing, and responsive layouts are in `assets/css/style.css`.
- Each page is a standalone HTML file.
- Research topics: `research.html`.
- Publications: `publications.html`.
- Projects: `projects.html`.
- GitHub repositories: `datasets.html`.
- Team profiles: `people.html`.
- News: `news.html`.

To add a page, copy an existing HTML page, update its `<title>` and `data-page`, and add its navigation link in `assets/js/site.js`.

## 6. Notes

- The website is English-first and currently uses English navigation and page content. The visual structure is ready for a full Chinese translation pass.
- Google Fonts are loaded from Google Fonts when network access is available; fallback fonts are defined.
- No student personal information or unverified contact details have been fabricated.
- Before public launch, confirm institutional policies on hosting, domain ownership, branding, research data, and project disclosures.
