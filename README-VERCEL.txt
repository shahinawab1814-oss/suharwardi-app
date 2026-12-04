# Dargah Jalpally — Vercel deployment

## Deploy
1. Extract this ZIP.
2. In Vercel, choose **Add New → Project** and import the extracted folder from a Git repository, or use the Vercel CLI from this folder.
3. Framework Preset: **Other**.
4. Root Directory: `./`
5. Build Command: leave empty.
6. Output Directory: `.` (or leave the default for Other).
7. Deploy.

`index.html` is at the project root and all supplied image assets are in `assets/`.

## Enable the AI assistant (optional)
The website works without an API key; its built-in offline fallback is used when the AI endpoint is not configured.

To enable AI:
1. Create a Gemini API key in Google AI Studio.
2. In Vercel → Project → Settings → Environment Variables, add:
   - Name: `GEMINI_API_KEY`
   - Value: your Gemini API key
   - Environments: Production (and Preview/Development if needed)
3. Redeploy.

The key is used only by `/api/ask` on the server and is not embedded in the browser HTML.

## Notes
- The site uses Tailwind CSS and Google Fonts from their CDNs, so those visual enhancements require an internet connection.
- The included PWA manifest and service worker allow supported browsers to offer an install option. This is a web app/PWA, not a native Android APK.
- Feed posts and counters use browser `localStorage`; edits made on one visitor's device do not automatically sync to other visitors. Shared live updates require a database/backend.
- Review factual and religious content, contact details, and event timings before publishing.


## Install the website like an app (PWA)
This ZIP includes the installable PWA files:
- `manifest.json` — app name, icon declarations, launch URL and standalone display mode.
- `sw.js` — service worker for the app shell and offline page fallback.
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` — Android/PWA icons.
- `index.html` — mobile app metadata and the Install App button/prompt handling.

### Deploy correctly on Vercel
1. Keep the files and folders in this ZIP together at the project root. In particular, do not put `index.html`, `manifest.json`, `sw.js`, or the icons inside a subfolder.
2. Keep the complete `assets/` folder and the `api/ask.js` function.
3. Deploy the project to Vercel over HTTPS (the default Vercel deployment URL provides HTTPS).
4. After deployment, open these URLs and confirm they load: `/manifest.json`, `/sw.js`, `/icon-192.png`, `/icon-512.png`.
5. Open the website in Android Chrome. The **Install App** button appears when Chrome says the site meets its install criteria. Tap it and confirm Install. If Chrome does not show it, use Chrome menu (⋮) → **Install app** or **Add to Home screen**.
6. On iPhone/iPad, open the site in Safari → Share → **Add to Home Screen**. iOS does not use the Android Chrome install prompt.

### Important
- The app must be served from the domain root because its manifest and service worker use `/` paths and scope.
- A PWA is not an APK. It installs from the browser and uses the website's domain.
- The service worker caches the shell and selected assets; API requests and external CDN content still need internet.
- After changing PWA files, redeploy and refresh the site. If an old version persists, clear the site's stored data/cache in Chrome and revisit.
