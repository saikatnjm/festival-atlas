// The maker's signature: his name in ASCII, a sloth and his links in the browser console (DevTools), and the
// footer's "buy me a coffee" link. Console only: it logs nothing about the visitor and sends nothing.

/** The maker, for the console signature and the footer's coffee link. */
export const AUTHOR = {
  name: "Saikat",
  portfolio: "https://saikatroy.netlify.app/",
  github: "https://github.com/saikatnjm",
  coffee: "https://buymeacoffee.com/njmsaikat",
} as const;

// "Saikat" in figlet's Small font.
const NAME_ART = [
  "  ___       _ _        _   ",
  " / __| __ _(_) |____ _| |_ ",
  " \\__ \\/ _` | | / / _` |  _|",
  " |___/\\__,_|_|_\\_\\__,_|\\__|",
].join("\n");

const SLOTH = [
  " _____________________________",
  "      \\\\  //                  ",
  "       \\\\//    .-\"\"\"-.         ",
  "        ||    / -   - \\    z  ",
  "        ||   | (o) (o) |  z   ",
  "        ||    \\   ^   /  z    ",
  "        ||   / '-...-' \\      ",
  "        ||__/ /|     |\\ \\__   ",
  "        \\____/ |_____| \\____/ ",
].join("\n");

const LINES: readonly (readonly [text: string, css: string])[] = [
  [NAME_ART, "color:#B5121B;font-weight:bold;font-family:monospace"],
  [`Pujo Guide — made by ${AUTHOR.name}`, "font-weight:bold"],
  [SLOTH, "color:#92400e;font-family:monospace"],
  ["I'm a sloth: I nap through the dhak, but I never miss a pandal. 🦥", "font-style:italic"],
  [`🌐 Portfolio: ${AUTHOR.portfolio}`, "color:#2563eb"],
  [`🐙 GitHub: ${AUTHOR.github}`, "color:#2563eb"],
  [`☕ Buy me a coffee: ${AUTHOR.coffee}`, "color:#b45309;font-weight:bold"],
];

/** Inline script that prints the signature once per page load. Must never throw. */
export const CONSOLE_SIGNATURE_SCRIPT = `try{if(!window.__pujoSig){window.__pujoSig=1;${LINES.map(
  ([text, css]) => `console.log(${JSON.stringify(`%c${text}`)},${JSON.stringify(css)});`,
).join("")}}}catch(e){}`;
