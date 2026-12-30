# Clean Discord Profile

Minimalist personal profile page that syncs in real time with your Discord account (display name, username, avatar, avatar decoration, banner, status, custom status, and current activity / Spotify).

## Setup

1. Enable **Developer Mode** in Discord (`Settings -> Advanced -> Developer Mode`).
2. Right-click your profile and select **Copy User ID**.
3. Join the Lanyard Discord server once (`https://discord.gg/lanyard`) so the public presence WebSocket can read your account updates.
4. Open `config.js` and replace `YOUR_DISCORD_USER_ID` with your ID, and customize `CUSTOM_BIO` and `LINKS`.

## Local Preview

```powershell
python -m http.server 8080
```

Open `http://localhost:8080` (or `http://localhost:8080/?id=<DISCORD_ID>` to preview any ID).

## Deploy

Static files only (`index.html`, `style.css`, `app.js`, `config.js`). Host directly on GitHub Pages, Cloudflare Pages, Vercel, or Netlify.
