# D.D. DHONGADEpatil Group Website (Static Production Ready)

A modern, high-performance static website for D.D. DHONGADEpatil Group of Companies. Built with React, TypeScript, Tailwind CSS, and Framer Motion, and configured for **pure static hosting without Node.js at runtime**.

---

## ⚡ Quick Start

### Development
```bash
npm run dev
```

### Static Build for Production Hosting
```bash
npm run build
```

This outputs production static bundle assets into the **`dist/`** directory.

---

## 🌐 Static Web Server Deployment (No Node.js Runtime Required)

Once `npm run build` is executed, the entire site is self-contained inside the `dist/` directory:

1. Upload everything inside the **`dist/`** folder to your web host (`public_html`, Apache, Nginx, Hostinger, GoDaddy, cPanel, S3, Netlify, GitHub Pages, etc.).
2. **No Node.js server runtime is needed on the web host**.
3. Included server configurations:
   - `.htaccess` (Apache / cPanel caching & rewrites)
   - `_redirects` (Netlify / Cloudflare Pages)
   - `nginx.conf.example` (Nginx server template)

For detailed deployment guides, see [HOSTING_GUIDE.md](file:///home/tushka/Projects/DDS-WEBSITE/website/HOSTING_GUIDE.md).

