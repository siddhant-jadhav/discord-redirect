# Discord Redirect

Lightweight redirect service that forwards any request to your Discord server invite (`https://discord.gg/r6YdHMwG4`) using an HTTP `302` temporary redirect (so browsers won't permanently cache an old link if you change it later).

## Deploy on Vercel (Recommended — Free & Instant)

1. Go to [vercel.com/new](https://vercel.com/new).
2. Import this GitHub repository (`discord-redirect`).
3. Click **Deploy** (no build command or environment variables needed).
4. Any visit to `https://<your-project>.vercel.app` (or any path on it) redirects straight to your Discord server via `vercel.json`.

To change the invite link on Vercel later, update `destination` in `vercel.json` and push to `main`.

## Deploy on Railway (Backend Server)

1. Go to [railway.com/new](https://railway.com/new).
2. Choose **Deploy from GitHub repo** and select `discord-redirect`.
3. Under **Settings → Networking**, click **Generate Domain**.
4. Railway runs `server.js` automatically and checks `/health`.

To change the invite link on Railway without touching code, set the `DISCORD_INVITE_URL` environment variable in Railway.

## Deploy on Netlify (Free Edge Redirect)

1. Go to [app.netlify.com/start](https://app.netlify.com/start).
2. Connect GitHub and select `siddhant-jadhav/discord-redirect`.
3. Click **Deploy site** (no build command or publish directory needed—`netlify.toml` handles everything).
4. Visiting `https://<your-site>.netlify.app` (or any path on it) immediately returns HTTP `302` → `https://discord.gg/r6YdHMwG4`.

To change the invite link on Netlify later, edit `to` in `netlify.toml` and push to `main`.

## Run Locally

```bash
npm start
```

Then visit `http://localhost:3000` (redirects to Discord) or `http://localhost:3000/health` (returns JSON status).
