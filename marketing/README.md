# Marketing

Internal tool for making Vocably's social media images (Telegram, Discord, LinkedIn, Reddit).

```bash
npm install
npm run marketing
```

Pick a message in the sidebar, then click **Download ZIP** to get its image for every platform at the exact pixel size (`telegram.png`, `discord.png`, …).

- `src/platforms.ts` — image sizes per platform
- `src/messages` — one component per marketing message
- `src/templates` — the shared layout and background
