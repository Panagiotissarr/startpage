<h3 align="center">
  <img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/logos/exports/1544x1544_circle.png" width="100" alt="Logo"/><br/>
  <img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/misc/transparent.png" height="30" width="0px"/>
  Catppuccin <a href="https://pivoshenko.github.io/catppuccin-startpage">Startpage</a>
  <img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/misc/transparent.png" height="30" width="0px"/>
</h3>

<p align="center">
  <img src="assets/preview.png"/>
</p>

## 🪴 Overview

Aesthetic and clean startpage in [**Catppuccin**](https://catppuccin.com/palette) style, hosted on GitHub Pages.
This startpage is based on the [`dawn`](https://github.com/b-coimbra/dawn), which has even more functionality.
I've tweaked the page to match my [`dotfiles`](https://github.com/pivoshenko/dotfiles) so check them out as well.

### 🧠 Main principles

- Minimalism in everything
- Consistency
- Simplicity
- One style
- Reduced visual noise

### 🎨 Supported Palettes

- Latte
- Frappé
- Macchiato
- Mocha
  
#### As Homepage

- Click the menu button and select `Options/Preferences`
- Click the home panel
- Click the menu next to the homepage and new windows and choose to show custom URLs and add your GitHub Pages link

#### As New Tab

You can use different add-ons/extensions for it

- If you use Firefox: [Custom New Tab Page](https://addons.mozilla.org/en-US/firefox/addon/custom-new-tab-page/?src=search) and make sure you enable "Force links to open in the top frame (experimental)" in the extension's preferences page
- If you use Chromium (Brave / Chrome): [Custom New Tab URL](https://chrome.google.com/webstore/detail/custom-new-tab-url/mmjbdbjnoablegbkcklggeknkfcjkjia)

---

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the repo in [Vercel](https://vercel.com/new)
3. Add environment variables in **Settings > Environment Variables**:

| Variable | Value |
|---|---|
| `CLOUD_API_BASE` | `https://fpxtucteydpmuswitebs.supabase.co/functions/v1/api` |
| `CLOUD_API_KEY` | Your Cloud API key |

4. Deploy. Every push to `main` triggers a redeploy.

### Keyboard shortcuts

| Key | Action |
|---|---|
| `1`-`6` | Switch tabs |
| `T` | Spotlight search |
| `Y` | AI chat |
| `H` / `L` or arrows | Navigate tabs |

### AI Chat

Press `Y` or click the fastlink button to open the AI assistant. It connects to your Cloud API backend via a Vercel serverless function (`/api/chat`). Your API key is never exposed to the browser.

### Weather

Weather uses [Open-Meteo](https://open-meteo.com/) (free, no API key required). Location is set in `userconfig.js` as latitude/longitude coordinates.
