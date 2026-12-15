# Mohsin Raza — Personal Portfolio (`mohsinraza512.github.io`)

Clean, fast, recruiter-friendly personal portfolio website built with pure HTML, CSS, and vanilla JavaScript.

- **Zero external requests / zero cookies / zero tracking** (100% GDPR / DSGVO-friendly in Germany)
- **Bilingual (`EN` / `DE`)** toggle with English default
- **Light & Dark mode** support, fully responsive on mobile and desktop
- **Strictly verified facts** matching CV & LinkedIn, with NDA-safe Master's Thesis overview

---

## Deploying to GitHub Pages (Free)

1. Sign in to GitHub as **`MohsinRaza512`** (note: if `gh` CLI is currently signed into another account such as `MohsinRazaAI`, switch or authenticate `MohsinRaza512` first).
2. Create a **public** repository named exactly:
   ```text
   MohsinRaza512.github.io
   ```
3. Push this folder to `main`:
   ```powershell
   git init -b main
   git add .
   git commit -m "Initial portfolio website"
   git remote add origin https://github.com/MohsinRaza512/MohsinRaza512.github.io.git
   git push -u origin main
   ```
4. In GitHub → **Settings → Pages**, confirm Source is **Deploy from a branch** (`main` / `/ (root)`).
5. Your site will be live within 1–2 minutes at:
   **https://mohsinraza512.github.io**

---

## Adding a Custom Domain Later (e.g. `mohsinraza.de` or `mohsinraza.dev`)

1. Buy your domain (Cloudflare Registrar, Porkbun, or Namecheap).
2. In your domain DNS settings, point apex (`@`) to GitHub Pages A records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` as a CNAME to `mohsinraza512.github.io`.
3. In GitHub → **Settings → Pages → Custom domain**, enter your domain and enable **Enforce HTTPS**.
4. Update the `og:url` meta tag in `index.html` to your new domain.
