// latte / frappe / macchiato / mocha
const palette = mocha;

const default_config = {
  overrideStorage: true,
  temperature: {
    location: { name: "Alicante", lat: 38.3452, lon: -0.4810 },
    scale: "C",
  },
  clock: {
    format: "h:i p",
    iconColor: palette.maroon, // Preserving original clock icon color
  },
  disabled: [],
  fastlink: "",
  openLastVisitedTab: false,
  tabs: [
    {
      name: "stuff",
      background_url: "src/img/banners/cbg-15.gif", // Preserving background
      categories: [
        {
          name: "media/dev-platforms",
          links: [
            { name: "GitHub", url: "https://github.com", icon: "brand-github", icon_color: palette.green },
            { name: "Stack Overflow", url: "https://stackoverflow.com", icon: "brand-stackoverflow", icon_color: palette.red },
          ],
        },
        {
          name: "workspace",
          links: [
            { name: "Google Drive", url: "https://drive.google.com/", icon: "brand-google-drive", icon_color: palette.green },
            { name: "Microsoft OneDrive", url: "https://onedrive.live.com/", icon: "brand-microsoft-onedrive", icon_color: palette.peach },
            { name: "Diamond", url: "https://notes.sarris.dev/", icon: "brand-diamond", icon_color: palette.red },
            { name: "Slack", url: "https://slack.com/", icon: "brand-slack", icon_color: palette.blue },
          ],
        },
        {
          name: "job-boards",
          links: [
            { name: "GitHub Jobs", url: "https://jobs.github.com/", icon: "brand-github", icon_color: palette.green },
            { name: "Stack Overflow Jobs", url: "https://stackoverflow.com/jobs", icon: "brand-stackoverflow", icon_color: palette.peach },
            { name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/", icon: "brand-linkedin", icon_color: palette.red },
          ],
        },
        {
          name: "dev-tools",
          links: [
            { name: "Postman", url: "https://www.postman.com/", icon: "api", icon_color: palette.peach },
            { name: "Docker Hub", url: "https://hub.docker.com/", icon: "brand-docker", icon_color: palette.red },
            { name: "Regex101", url: "https://regex101.com/", icon: "regex", icon_color: palette.blue },
            { name: "JSON Formatter", url: "https://jsonformatter.curiousconcept.com/", icon: "code-json", icon_color: palette.mauve },
            { name: "Zapier", url: "https://zapier.com/", icon: "plug", icon_color: palette.sky },
            { name: "Make (Integromat)", url: "https://www.make.com/", icon: "stars", icon_color: palette.lavender },
          ],
        },
      ],
    },
    {
      name: "dev",
      background_url: "src/img/banners/cbg-06.gif",
      categories: [
        {
          name: "media",
          links: [
            { name: "Hacker News", url: "https://news.ycombinator.com/", icon: "news", icon_color: palette.green },
            { name: "Dev.to", url: "https://dev.to/", icon: "article", icon_color: palette.peach },
            { name: "Product Hunt", url: "https://www.producthunt.com/", icon: "star", icon_color: palette.red },
            { name: "Carbon", url: "https://carbon.now.sh/", icon: "camera", icon_color: palette.blue },
          ],
        },
        {
          name: "learn",
          links: [
            { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/", icon: "brand-firefox", icon_color: palette.green },
            { name: "DevDocs", url: "https://devdocs.io/", icon: "books", icon_color: palette.peach },
            { name: "Roadmap.sh", url: "https://roadmap.sh/", icon: "route", icon_color: palette.red },
            { name: "Pluralsight", url: "https://www.pluralsight.com/", icon: "brand-pluralsight", icon_color: palette.blue },
          ],
        },
        {
          name: "tools",
          links: [
            { name: "Can I Use", url: "https://caniuse.com/", icon: "search", icon_color: palette.green },
            { name: "Freedom", url: "https://freedom.to/", icon: "lock-access", icon_color: palette.blue },
          ],
        },
        {
          name: "docs",
          links: [
            { name: "W3Schools", url: "https://www.w3schools.com/", icon: "school", icon_color: palette.green },
            { name: "Stack Overflow", url: "https://stackoverflow.com", icon: "brand-stackoverflow", icon_color: palette.peach },
          ],
        },
      ],
    },
    {
      name: "gaming",
      background_url: "src/img/banners/cbg-07.gif",
      categories: [
        {
          name: "stores",
          links: [
            { name: "Steam", url: "https://store.steampowered.com/", icon: "brand-steam", icon_color: palette.green },
            { name: "Epic Games Store", url: "https://www.epicgames.com/store/", icon: "brand-epic-games", icon_color: palette.peach },
            { name: "GOG", url: "https://www.gog.com/", icon: "brand-gog", icon_color: palette.red },
          ],
        },
        {
          name: "deals",
          links: [
            { name: "GG Deals", url: "https://gg.deals/", icon: "cash", icon_color: palette.blue },
            { name: "Reddit (r/GameDeals)", url: "https://www.reddit.com/r/GameDeals/", icon: "brand-reddit", icon_color: palette.mauve },
          ],
        },
        {
          name: "discussion",
          links: [
            { name: "Reddit (r/gaming)", url: "https://www.reddit.com/r/gaming/", icon: "device-gamepad", icon_color: palette.green },
            { name: "Reddit (r/IndieGaming)", url: "https://www.reddit.com/r/IndieGaming/", icon: "device-gamepad-2", icon_color: palette.peach },
          ],
        },
        {
          name: "emulation/download",
          links: [
            { name: "Rentry (Megathread)", url: "https://rentry.org/megathread", icon: "file-text", icon_color: palette.blue },
            { name: "Reddit (r/emulation)", url: "https://www.reddit.com/r/emulation/", icon: "brand-reddit", icon_color: palette.mauve },
          ],
        },
        {
          name: "mods",
          links: [
            { name: "Nexus Mods", url: "https://www.nexusmods.com/mods?gameName=Minecraft", icon: "hexagons", icon_color: palette.green },
            { name: "Modrinth", url: "https://modrinth.com/", icon: "brand-minecraft", icon_color: palette.peach },
            { name: "Curseforge", url: "https://www.curseforge.com", icon: "anvil", icon_color: palette.red },
          ],
        },
        {
          name: "rating/tracking",
          links: [
            { name: "OpenCritic", url: "https://opencritic.com/", icon: "trophy", icon_color: palette.blue },
            { name: "HowLongToBeat", url: "https://howlongtobeat.com/", icon: "clock-edit", icon_color: palette.mauve },
            { name: "SteamDB", url: "https://steamdb.info/", icon: "database-search", icon_color: palette.sky },
          ],
        },
      ],
    },
    {
      name: "music",
      background_url: "src/img/banners/cbg-13.gif",
      categories: [
        {
          name: "listen",
          links: [
            { name: "Spotify", url: "https://open.spotify.com/", icon: "brand-spotify", icon_color: palette.green },
            { name: "SoundCloud", url: "https://soundcloud.com/", icon: "brand-soundcloud", icon_color: palette.peach },
            { name: "YouTube Music", url: "https://music.youtube.com/", icon: "brand-youtube", icon_color: palette.red },
            { name: "Tidal", url: "https://listen.tidal.com/", icon: "brand-tidal", icon_color: palette.blue },
            { name: "Genius", url: "https://genius.com/", icon: "abc", icon_color: palette.mauve },
          ],
        },
        {
          name: "rating/tracking",
          links: [
            { name: "Album of the Year (AOTY)", url: "https://www.albumoftheyear.org/", icon: "calendar-time", icon_color: palette.green },
            { name: "Rate Your Music (RYM)", url: "https://rateyourmusic.com/", icon: "stars-off", icon_color: palette.peach },
            { name: "Last.fm", url: "https://www.last.fm", icon: "brand-lastfm", icon_color: palette.red },
            { name: "ListenBrainz", url: "https://listenbrainz.org", icon: "ear", icon_color: palette.blue },
          ],
        },
        {
          name: "discussion",
          links: [
            { name: "Reddit (r/musicproduction)", url: "https://www.reddit.com/r/musicproduction/", icon: "device-speaker", icon_color: palette.green },
            { name: "Reddit (r/hiphopheads)", url: "https://www.reddit.com/r/hiphopheads/", icon: "headphones", icon_color: palette.peach },
            { name: "Reddit (r/music)", url: "https://www.reddit.com/r/music/", icon: "music-heart", icon_color: palette.red },
          ],
        },
        {
          name: "resources",
          links: [
            { name: "Freesound", url: "https://freesound.org/", icon: "volume", icon_color: palette.green },
            { name: "Plugin Boutique", url: "https://www.pluginboutique.com/", icon: "building-store", icon_color: palette.peach },
            { name: "MuseScore", url: "https://musescore.com/", icon: "notes", icon_color: palette.red },
          ],
        },
      ],
    },
    {
      name: "art",
      background_url: "src/img/banners/cbg-03.gif",
      categories: [
        {
          name: "media",
          links: [
            { name: "Unsplash", url: "https://unsplash.com", icon: "brand-unsplash", icon_color: palette.green },
            { name: "Pixiv", url: "https://www.pixiv.net/en/", icon: "artboard", icon_color: palette.peach },
            { name: "Pinterest", url: "https://www.pinterest.com/", icon: "brand-pinterest", icon_color: palette.red },
            { name: "ArtStation", url: "https://www.artstation.com", icon: "pencil-heart", icon_color: palette.blue },
          ],
        },
        {
          name: "palettes",
          links: [
            { name: "Coolors.co", url: "https://coolors.co/", icon: "palette", icon_color: palette.green },
            { name: "Catppuccin Palette", url: "https://catppuccin.com/palette/", icon: "heart", icon_color: palette.peach },
            { name: "Nord Palette", url: "https://www.nordtheme.com/docs/colors-and-palettes", icon: "paint", icon_color: palette.red },
          ],
        },
        {
          name: "tools",
          links: [
            { name: "Excalidraw", url: "https://excalidraw.com/", icon: "pencil", icon_color: palette.green },
            { name: "Squoosh", url: "https://squoosh.app/", icon: "aspect-ratio", icon_color: palette.peach },
            { name: "HTMLColorCodes.com", url: "https://htmlcolorcodes.com/color-picker/", icon: "color-picker", icon_color: palette.red },
          ],
        },
      ],
    },
    {
      name: "tools",
      background_url: "src/img/banners/cbg-14.gif",
      categories: [
        {
          name: "general",
          links: [
            { name: "DeepL", url: "https://www.deepl.com", icon: "language", icon_color: palette.green },
            { name: "Monkeytype", url: "https://monkeytype.com/", icon: "keyboard", icon_color: palette.peach },
            { name: "Speedtest.net", url: "https://www.speedtest.net/", icon: "brand-speedtest", icon_color: palette.blue },
            { name: "CloudConvert", url: "https://cloudconvert.com/", icon: "transform", icon_color: palette.mauve },
          ],
        },
        {
          name: "piracy",
          links: [
            { name: "Archive.org (Wayback Machine)", url: "https://archive.org/web/", icon: "archive", icon_color: palette.green },
            { name: "The piracy bay", url: "https://thepiratebay.org/index.html", icon: "spray", icon_color: palette.peach },
            { name: "Convertio", url: "https://convertio.co/", icon: "file-code", icon_color: palette.red },
          ],
        },
        {
          name: "privacy",
          links: [
            { name: "Canyoublockit.com", url: "https://canyoublockit.com/", icon: "lock-access", icon_color: palette.green },
            { name: "Proton Mail", url: "https://www.proton.me/mail", icon: "trash", icon_color: palette.blue },
            { name: "DuckDuckGo", url: "https://duckduckgo.com/", icon: "brave", icon_color: palette.mauve },
          ],
        },
        {
          name: "security",
          links: [
            { name: "VirusTotal", url: "https://www.virustotal.com", icon: "virus-search", icon_color: palette.green },
            { name: "Tria.ge", url: "https://tria.ge/", icon: "dna-2", icon_color: palette.peach },
            { name: "Web-Check.xyz", url: "https://web-check.xyz/", icon: "search", icon_color: palette.red },
          ],
        },
        {
          name: "ai",
          links: [
            { name: "Gemini", url: "https://gemini.google.com/", icon: "brand-openai", icon_color: palette.green },
            { name: "Claude", url: "https://claude.ai/", icon: "robot", icon_color: palette.peach },
            { name: "Cloud", url: "https://cloud.sarris.dev/", icon: "cloud", icon_color: palette.red },
            { name: "Perplexity AI", url: "https://www.perplexity.ai/", icon: "search", icon_color: palette.blue },
          ],
        },
      ],
    },
  ],
};

const CONFIG = new Config(default_config, palette);

const root = document.querySelector(":root");
root.style.setProperty("--bg", palette.mantle);
root.style.setProperty("--accent", palette.green);
