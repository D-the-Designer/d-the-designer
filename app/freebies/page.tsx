import type { Metadata } from "next";
import { PageFrame, SiteShell } from "../components/SiteShell";

export const metadata: Metadata = { title: "Freebies | D The Designer", description: "Free tools, GPTs, and downloads from D The Designer." };
type Freebie = { title: string; body: string; href: string; action: string; extra?: { href: string; action: string } };
const tools: Freebie[] = [
  { title: "Gridder", body: "An art director's layout tool. Click through layout directions by document type and era/style, from Swiss and Bauhaus to punk zine, sci-fi HUD and Frutiger Aero. Tune the grid and edit zones, and hand off a measured spec (readable + JSON), a dimensioned reference image, a guide scaffold SVG, and, for websites, responsive CSS, plus a Claude Design brief. Free, no account, nothing saved.", href: "/gridder/", action: "Open tool →" },
  { title: "Stand-In Studio", body: "Low-poly posing studio for drawing reference, storyboarding, and AI previs. Dial body types, pose figures with props, block in rooms and mounts, frame shots, and export clean line-art stills, pose sheets, and depth and pose maps.", href: "/standinstudio/", action: "Open tool →" },
  { title: "MotionLib", body: "A motion reference library, Stand-In Studio's fixed sibling. Short downloadable clips of the famous beats performed by one gray stand-in figure (the door grin, the lean-back dodge, the sinking thumbs-up), each in a small set of camera treatments, plus public-domain film clips with their provenance shown. Made to use as previs and as motion reference for video tools. Free, no account.", href: "/motionlib/", action: "Open library →" },
  { title: "Palette Pal", body: "A retro desktop color studio. Pick a color, explore complementary, analogous and triadic harmonies on an artist's RYB or digital RGB wheel, then fine-tune chips and export PNG swatches, a printable PDF reference sheet, or a data file. No account. Palettes save in your browser.", href: "/palettepal/", action: "Open tool →", extra: { href: "/palettepal/palette-pal-guide.pdf", action: "User guide (PDF) →" } },
  { title: "Common Clip", body: "License-safe stock images from Wikimedia Commons, with copy-paste attribution and metadata preserved on every image. Now live.", href: "https://www.commonclip.com", action: "Open Common Clip →" },
  { title: "AI Prompt Compendium", body: "Searchable prompt library with per-prompt copy buttons.", href: "https://d-the-designer.github.io/prompt-compendium/", action: "Open tool →" },
  { title: "Prompt Compendium Builder", body: "Blank version of the compendium. Build your own prompt library, no install, nothing leaves your browser.", href: "https://github.com/D-the-Designer/prompt-compendium", action: "Get it on GitHub →" },
];
const cinematic: Freebie[] = [
  { title: "Prompt-o-Matic 9000", body: "Upload an image, choose a character budget, get a structured prompt brief for learning, iteration, and controlled alternates.", href: "https://github.com/D-the-Designer/prompt-graft-marketplace/tree/main/plugins/prompt-o-matic-9000", action: "Get the plug-in →", extra: { href: "https://t.co/zArSDHgaQ8", action: "ChatGPT plug-in →" } },
  { title: "Shot Coverage Engine", body: "Six camera angles from one image (establishing, hero, reverse/OTS, POV, inserts, dramatic), with strict continuity.", href: "https://github.com/D-the-Designer/prompt-graft-marketplace/tree/main/plugins/shot-coverage-engine", action: "Get the plug-in →", extra: { href: "https://t.co/ZIdl8G6RDp", action: "ChatGPT plug-in →" } },
  { title: "Character Isolator", body: "Isolates up to six individual characters from a group scene.", href: "https://github.com/D-the-Designer/prompt-graft-marketplace/tree/main/plugins/character-isolator", action: "Get the plug-in →", extra: { href: "https://chatgpt.com/g/g-699616a9b5fc8191810deda89c089c02-character-isolator", action: "ChatGPT plug-in →" } },
  { title: "Keyframe Maker", body: "Turns one image into four adjacent keyframes with locked continuity and cinematic camera coverage.", href: "https://github.com/D-the-Designer/prompt-graft-marketplace/tree/main/plugins/keyframe-maker", action: "Get the plug-in →", extra: { href: "https://chatgpt.com/g/g-69b897ea6b6881918c5f59884526e6f2-keyframe-maker", action: "ChatGPT plug-in →" } },
  { title: "2 Character Interaction Generator", body: "Drop in an image of two people or portraits, get a multi-angle contact sheet depicting their interaction.", href: "https://chatgpt.com/g/g-69963d3061f08191b06676a4a37f3be8-2-character-interaction-generator", action: "Open GPT →" },
  { title: "Photo Converter", body: "Converts drawings or line art into photos.", href: "https://github.com/D-the-Designer/prompt-graft-marketplace/tree/main/plugins/photo-converter", action: "Get the plug-in →", extra: { href: "https://chatgpt.com/g/g-6995431b4d98819184c9770fd293cb18-photo-converter", action: "ChatGPT plug-in →" } },
];
const illustration: Freebie[] = [
  { title: "Retro Futura", body: "The first custom GPT: sci-fi and surrealism illustrator.", href: "https://chatgpt.com/g/g-5o8AlCunk-retro-futura", action: "Open GPT →" },
  { title: "Retro Futura: Industrial Space", body: "Cinematic image generator based on 60s–80s sci-fi.", href: "https://chatgpt.com/g/g-696ec03166ac81919b416d633936a3e3-retro-futura-industrial-space", action: "Open GPT →" },
  { title: "Pulp-o-Rama!", body: "Pulp sci-fi image generator.", href: "https://chatgpt.com/g/g-nw65jxNYv-pulp-o-rama", action: "Open GPT →" },
];

function FreebieSection({ title, items, accent = false }: { title: string; items: Freebie[]; accent?: boolean }) {
  return <section className="freebies-section"><h2 className={accent ? "accent-heading" : ""}>{title}</h2><div className="freebie-grid">{items.map((item) => <article className="freebie-card" key={item.title}><h3>{item.title}</h3><p>{item.body}</p><a href={item.href} target="_blank" rel="noreferrer">{item.action}</a>{item.extra && <a href={item.extra.href} target="_blank" rel="noreferrer">{item.extra.action}</a>}</article>)}</div></section>;
}

export default function FreebiesPage() {
  const career: Freebie = { title: "Skill Stack Builder", body: "Upload a resume (or roughly describe it) and it talks you through everything that isn't on a traditional resume (hobbies, volunteer work, anything), mapping it to employment categories and billable services. Follow @D_the_Designer for an updated link.", href: "https://x.com/D_the_Designer", action: "Follow for updates →" };
  const funStuff: Freebie[] = [
    { title: "Morse Practice Game", body: "The MORSE XLT-1 TRAINING TERMINAL. Learn Morse code by playing it: decode by ear, encode, match pairs, copy whole words, and send on the big key yourself. Five modes, phone-first, same phosphor-green terminal as the Translator.", href: "/morse-practice/", action: "Play the game →" },
    { title: "Dead Carrier", body: "An Infocom-style text adventure built with Claude. A working piece of interactive fiction: narrative systems, interface logic, and a ship that is not answering.", href: "https://d-the-designer.github.io/Orphan-Sky-public-content/dead-carrier.html", action: "Play the game →" },
    { title: "Morse Translator", body: "The MORSE XLT-1 TRANSLATION TERMINAL. Translate text to and from Morse code in the browser, play it as tone, flash it, or export it as a WAV file.", href: "https://d-the-designer.github.io/toys/morse-translator.html", action: "Open tool →" },
    { title: "TeaGPT", body: "Your gossip columnist knows all the dirt.", href: "https://chatgpt.com/g/g-67d9f167bd508191bb092d7016d5a4a3-teagpt", action: "Open GPT →" },
  ];
  return <SiteShell current="freebies"><PageFrame className="subpage freebies-page"><div className="subpage-intro"><h1>Freebies</h1><p>A design technologist&apos;s working archive of tools, GPTs, and downloads, free to use, no strings.</p></div><FreebieSection title="Tools & Apps" items={tools} accent /><FreebieSection title="Cinematic & Visual Production" items={cinematic} /><FreebieSection title="Illustration Generators" items={illustration} /><FreebieSection title="Career" items={[career]} /><FreebieSection title="Fun Stuff" items={funStuff} /></PageFrame></SiteShell>;
}

