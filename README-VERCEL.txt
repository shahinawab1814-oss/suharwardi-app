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
