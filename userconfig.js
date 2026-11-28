
const palette = mocha;

const default_config = {
  overrideStorage: true,

  temperature: {
    location: { name: "Alicante", lat: 38.3452, lon: -0.4810 },
    scale: "C",
  },

  clock: {
    format: "h:i p",
    iconColor: palette.maroon,
  },

  disabled: [],
  fastlink: "",
  openLastVisitedTab: false,

  tabs: [
    // HOME
    {
      name: "home",
      background_url: "src/img/banners/cbg-15.gif",
      categories: [
        {
          name: "personal",
          links: [
            { name: "Oryn", url: "https://notes.sarris.dev/", icon: "diamond", icon_color: palette.red },
            { name: "Proton Drive", url: "https://drive.proton.me/", icon: "brand-onedrive", icon_color: palette.peach },
            { name: "Proton Mail", url: "https://mail.proton.me/", icon: "mail", icon_color: palette.blue },
            { name: "Cloud", url: "https://cloud.sarris.dev/", icon: "cloud", icon_color: palette.mauve },
          ],
        },
        {
          name: "internet",
          links: [
            { name: "GitHub", url: "https://github.com/", icon: "brand-github", icon_color: palette.green },
            { name: "DuckDuckGo", url: "https://duckduckgo.com/", icon: "search", icon_color: palette.peach },
            { name: "Reddit", url: "https://www.reddit.com/", icon: "brand-reddit", icon_color: palette.red },
            { name: "YouTube", url: "https://www.youtube.com/", icon: "brand-youtube", icon_color: palette.red },
            { name: "Wikipedia", url: "https://www.wikipedia.org/", icon: "book", icon_color: palette.blue },
          ],
        },
        {
          name: "productivity",
          links: [
            { name: "OneDrive", url: "https://onedrive.live.com/", icon: "brand-onedrive", icon_color: palette.sky },
            { name: "Google Calendar", url: "https://calendar.google.com/", icon: "calendar", icon_color: palette.mauve },
            { name: "Monkeytype", url: "https://monkeytype.com/", icon: "keyboard", icon_color: palette.peach },
          ],
        },
      ],
    },

    // DEVELOPMENT
    {
      name: "dev",
      background_url: "src/img/banners/cbg-06.gif",
      categories: [
        {
          name: "learn & docs",
          links: [
            { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/", icon: "book", icon_color: palette.green },
            { name: "DevDocs", url: "https://devdocs.io/", icon: "books", icon_color: palette.peach },
            { name: "Stack Overflow", url: "https://stackoverflow.com/", icon: "brand-stackoverflow", icon_color: palette.blue },
          ],
        },
        {
          name: "developer tools",
          links: [
            { name: "Postman", url: "https://www.postman.com/", icon: "api", icon_color: palette.peach },
            { name: "Code Formatter", url: "https://prettier.io/playground/", icon: "braces", icon_color: palette.mauve },
          ],
        },
        {
          name: "discovery & news",
          links: [
            { name: "Dev.to", url: "https://dev.to/", icon: "article", icon_color: palette.peach },
          ],
        },
        {
          name: "hardware & open source",
          links: [
            { name: "PCPartPicker", url: "https://pcpartpicker.com/", icon: "cpu", icon_color: palette.blue },
          ],
        },
        {
          name: "AI",
          links: [
            { name: "Claude", url: "https://claude.ai/", icon: "robot", icon_color: palette.peach },
            { name: "Perplexity", url: "https://www.perplexity.ai/", icon: "search", icon_color: palette.blue },
            { name: "Gemini", url: "https://gemini.google.com/", icon: "brand-google", icon_color: palette.red },
          ],
        },
      ],
    },

    // GAMING
    {
      name: "gaming",
      background_url: "src/img/banners/cbg-07.gif",
      categories: [
        {
          name: "deals",
          links: [
            { name: "GG Deals", url: "https://gg.deals/", icon: "cash", icon_color: palette.blue },
          ],
        },
        {
          name: "mods",
          links: [
            { name: "Modrinth", url: "https://modrinth.com/", icon: "brand-minecraft", icon_color: palette.peach },
            { name: "CurseForge", url: "https://www.curseforge.com/", icon: "cube", icon_color: palette.red },
          ],
        },
        {
          name: "tracking",
          links: [
            { name: "SteamDB", url: "https://steamdb.info/", icon: "database", icon_color: palette.sky },
            { name: "HowLongToBeat", url: "https://howlongtobeat.com/", icon: "clock", icon_color: palette.mauve },
            { name: "OpenCritic", url: "https://opencritic.com/", icon: "trophy", icon_color: palette.blue },
          ],
        },
      ],
    },

    // MEDIA
    {
      name: "media",
      background_url: "src/img/banners/cbg-13.gif",
      categories: [
        {
          name: "listen",
          links: [
            { name: "Spotify", url: "https://open.spotify.com/", icon: "brand-spotify", icon_color: palette.green },
            { name: "SoundCloud", url: "https://soundcloud.com/", icon: "brand-soundcloud", icon_color: palette.peach },
          ],
        },
        {
          name: "discover music",
          links: [
            { name: "Genius", url: "https://genius.com/", icon: "abc", icon_color: palette.mauve },
            { name: "Album of the Year", url: "https://www.albumoftheyear.org/", icon: "disc", icon_color: palette.green },
            { name: "Last.fm", url: "https://www.last.fm/", icon: "radio", icon_color: palette.red },
          ],
        },
        {
          name: "video",
          links: [
            { name: "YouTube", url: "https://www.youtube.com/", icon: "brand-youtube", icon_color: palette.red },
            { name: "Twitch", url: "https://www.twitch.tv/", icon: "device-tv", icon_color: palette.mauve },
          ],
        },
      ],
    },

    // CREATIVE
    {
      name: "creative",
      background_url: "src/img/banners/cbg-03.gif",
      categories: [
        {
          name: "inspiration",
          links: [
            { name: "Pinterest", url: "https://www.pinterest.com/", icon: "brand-pinterest", icon_color: palette.red },
            { name: "Unsplash", url: "https://unsplash.com/", icon: "brand-unsplash", icon_color: palette.green },
          ],
        },
        {
          name: "colors & themes",
          links: [
            { name: "Coolors", url: "https://coolors.co/", icon: "palette", icon_color: palette.green },
            { name: "Catppuccin", url: "https://catppuccin.com/palette/", icon: "heart", icon_color: palette.peach },
            { name: "Nord", url: "https://www.nordtheme.com/docs/colors-and-palettes", icon: "mountain", icon_color: palette.red },
          ],
        },
        {
          name: "creative tools",
          links: [
            { name: "Figma", url: "https://www.figma.com/", icon: "brand-figma", icon_color: palette.mauve },
            { name: "Excalidraw", url: "https://excalidraw.com/", icon: "pencil", icon_color: palette.green },
            { name: "Google Fonts", url: "https://fonts.google.com/", icon: "typography", icon_color: palette.blue },
            { name: "Remove bg", url: "https://www.craiyon.com/en/background-remover", icon: "edit", icon_color: palette.peach },
          ],
        },
      ],
    },

    // UTILITIES
    {
      name: "utilities",
      background_url: "src/img/banners/cbg-14.gif",
      categories: [
        {
          name: "everyday",
          links: [
            { name: "DeepL", url: "https://www.deepl.com/", icon: "language", icon_color: palette.green },
            { name: "Speedtest", url: "https://www.speedtest.net/", icon: "gauge", icon_color: palette.blue },
          ],
        },
        {
          name: "files & images",
          links: [
            { name: "CloudConvert", url: "https://cloudconvert.com/", icon: "file-symlink", icon_color: palette.mauve },
            { name: "Squoosh", url: "https://squoosh.app/", icon: "archive", icon_color: palette.peach },
          ],
        },
        {
          name: "research & archives",
          links: [
            { name: "Wayback Machine", url: "https://web.archive.org/", icon: "archive", icon_color: palette.green },
            { name: "Internet Archive", url: "https://archive.org/", icon: "books", icon_color: palette.blue },
          ],
        },
        {
          name: "privacy & security",
          links: [
            { name: "TOS That You Didn't Read", url: "https://tosdr.org/", icon: "file-text", icon_color: palette.red },
            { name: "VirusTotal", url: "https://www.virustotal.com/", icon: "shield-check", icon_color: palette.green },
            { name: "Triage", url: "https://tria.ge/", icon: "microscope", icon_color: palette.peach },
            { name: "Web-Check", url: "https://web-check.xyz/", icon: "search", icon_color: palette.red },
            { name: "Have I Been Pwned", url: "https://haveibeenpwned.com/", icon: "lock", icon_color: palette.peach },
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
