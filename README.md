# Molla Mohammad Rifat Osama — Modern Animated Portfolio V5

A responsive, animated personal identity and developer portfolio. Built as a static website.

## Main features
- Modern dark premium design, responsive on phones and desktops
- Two supplied developer portrait photos (WebP)
- Animated role text, floating chips, orbit ring, ambient glow and scroll reveal
- Mobile navigation, scroll progress and back-to-top control
- Profile, interests, projects and social profile sections
- Person, ProfilePage and WebSite JSON-LD structured data
- Canonical, Open Graph, Twitter metadata, robots.txt and sitemap.xml

## Project structure
- `index.html` — page, SEO metadata and structured data
- `css/style.css` — complete responsive design and animations
- `js/main.js` — interactions and social cards
- `js/links.js` — editable social URLs
- `assets/developer-portrait-1.webp`, `assets/developer-portrait-2.webp` — supplied photos
- `assets/favicon.svg` — favicon
- `blogger-page.html`, `blogger-head-snippet.html` — separate Blogger materials

## Social links
Edit `js/links.js`. Existing supplied links have been retained. Replace `#` placeholders with confirmed public URLs for the remaining Facebook, Telegram, GitHub, TikTok, Discord, X and Instagram profiles. Do not add private links, passwords or tokens.

## Deploy to Vercel
1. Extract this ZIP.
2. Upload the contents of this folder to the root of a GitHub repository.
3. Import the repository into Vercel.
4. Framework preset: Other; build command: blank; output directory: blank/default.
5. Deploy.

The current canonical URL is `https://mollamohammadrifatosama.vercel.app/`. If you deploy elsewhere, update canonical, Open Graph and JSON-LD URLs in `index.html`, and the URL in `sitemap.xml` and `robots.txt`.

## Google Search
After deployment, add and verify the website in Google Search Console and submit `/sitemap.xml`. Request indexing for the homepage. Structured data helps search engines understand the page, but Google controls indexing, AI Overviews, rankings and Knowledge Panels; no code can guarantee a particular result.
