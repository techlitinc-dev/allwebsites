# Static Hosting Guide (No Node.js Required)

This website is fully configured as a **pure client-side static application**. Once built, it runs on standard HTML, CSS, and JavaScript files without requiring Node.js, Express, or any backend server at runtime.

---

## 🛠️ Step 1: Build the Static Website Assets

To generate the standalone static website files, run the build command on your local machine:

```bash
npm run build
```

This compiles your application into the **`dist/`** directory.

---

## 📁 What is inside the `dist/` directory?

Inside `dist/`, you will find:
- **`index.html`** — The entry point HTML document.
- **`assets/`** — Pre-minified JavaScript and CSS files containing all application code & styling.
- **`.htaccess`** — Pre-configured rewrite & caching rules for Apache / cPanel / Shared Hosting.
- **`_redirects`** — Rewrite configuration for Netlify / Cloudflare Pages.
- **`nginx.conf.example`** — Sample configuration file for Nginx servers.

---

## 🚀 Step 2: Hosting on Any Web Server

Simply copy or upload the contents of the `dist/` folder to your target web server's web root (e.g. `public_html`, `/var/www/html`, or S3 bucket).

### Option A: Apache / cPanel / Shared Host (Hostinger, GoDaddy, Bluehost, Namecheap, etc.)
1. Run `npm run build` on your computer.
2. Open your cPanel File Manager or FTP client (FileZilla).
3. Upload all files from inside the `dist/` directory into your `public_html` directory.
4. That's it! The included `.htaccess` automatically handles compression and caching.

### Option B: Nginx Web Server
1. Upload the `dist/` directory to `/var/www/html/dist`.
2. Use the provided `nginx.conf.example` settings in your site configuration.

### Option C: GitHub Pages
1. Build the app using `npm run build`.
2. Push the contents of the `dist/` directory to your `gh-pages` branch or configure GitHub Actions to deploy the `dist/` folder.

### Option D: Simple Local HTTP Server (Python)
You can test the built website locally using Python (no Node.js needed):
```bash
python3 -m http.server 8080 --directory dist
```
Open `http://localhost:8080` in your browser.

---

## 💡 Why Hash-Based Routing is Used

The website uses `#hash` routing (e.g., `/#venture/real-estate`, `/#shop`, `/#contact`). 

**Benefits for static hosting:**
- No server-side routing or URL rewrite configuration is required.
- Refreshing the page or visiting bookmark URLs works instantly on **100% of web servers** without producing 404 errors.
- Relative assets (`base: './'`) allow hosting in subdirectories (e.g., `yourdomain.com/website/`) without breaking asset links.
