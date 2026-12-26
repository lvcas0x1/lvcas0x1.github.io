// このファイルだけ編集すれば、ページの内容が変わります。
// 書き方は README.md にあります。

const SITE = {
  user: "lvcas0x1",

  // DMG を置く S3 か CloudFront の URL。例: "https://downloads.example.com"
  // 空のあいだ、Download は GitHub の最新 Release を開きます。
  downloadBase: "",
};

// Labs セクション。ラボを足すときは、同じ形でもう1件書きます。
const LABS = [
  {
    name: "artex-lab",
    tagline: "An AI attacker, a firewall, and a target. Watch them go at it.",
    description:
      "artex-lab sets an AI agent loose on a deliberately vulnerable web shop, with a web application firewall in between. You see every attack as it happens, change the firewall while it runs, then reset and try again.",
    repo: "artex-lab",
    // 左から右への流れ。main: true の箱が強調されます。
    flow: [
      { icon: "bot", name: "ARTEX", role: "AI attacker" },
      { icon: "wall", name: "ModSecurity", role: "Firewall", main: true },
      { icon: "juice", name: "OWASP Juice Shop", role: "Target" },
    ],
    parts: [
      { icon: "bot", name: "ARTEX", text: "Plans and runs the pentest by itself, using Claude, Codex, Gemini, or Grok." },
      { icon: "wall", name: "ModSecurity v3 and OWASP CRS v4", text: "Inspects every request. It starts by only counting attacks, and can switch to blocking them." },
      { icon: "juice", name: "OWASP Juice Shop", text: "The practice target. The only way in is through the firewall." },
      { icon: "gauge", name: "WAF dashboard", text: "Shows live traffic and detections. Switch between count and block, tune the rules, and replay attacks." },
      { icon: "globe", name: "Playwright MCP", text: "Gives the AI a headless browser, so it can test pages the way a visitor would use them." },
      { icon: "chart", name: "Live report", text: "A timeline of attacks, firewall activity, and token use, updated every 10 seconds." },
    ],
    needs:
      "You need Docker, Python 3, and a login for at least one of the AI command-line tools. The first time, build ARTEX as the README describes.",
    commands: [
      ["./lab.sh up", "Start everything"],
      ["./lab.sh status", "See what’s running and what’s solved"],
      ["./lab.sh reset", "Reset the target, firewall, and logs"],
    ],
  },
];

// Projects セクション。上から順に並びます。type が同じものは、同じボタンで絞り込まれます。
const PROJECTS = [
  {
    name: "Snip",
    type: "Mac apps",
    label: "Mac app",
    description: "Snip the screen, annotate it, and pin it on screen.",
    icon: "camera",
    repo: "snip",
    download: "snip/Snip.dmg",
  },
  {
    name: "Recorder",
    type: "Mac apps",
    label: "Mac app",
    description: "Record your screen or an area, and draw as you go.",
    icon: "record",
    repo: "recorder",
    download: "recorder/Recorder.dmg",
  },
  {
    name: "Downloader",
    type: "Mac apps",
    label: "Mac app",
    description: "Paste a link and keep the video, or just the audio.",
    icon: "down",
    repo: "downloader",
    download: "downloader/Downloader.dmg",
  },
];
