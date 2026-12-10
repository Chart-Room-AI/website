import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";

const copy = [
  "How we build",
  "Built carefully. Released with confidence.",
  "Every tool we set up for your business goes through the same disciplined process, so it works on day one and keeps working.",
  "At Chart Room AI, we pair AI-assisted development with old-fashioned engineering discipline. Our process was refined over 18 months of hands-on building by our founder, Marc Cheatham. AI helps us move faster. The process makes sure faster never means sloppier.",
  "How it helps you",
  "Fewer surprises",
  "Every project starts with tough questions and a written scope before anything is built. You know what you're getting, what it costs, and what's out of bounds before work begins.",
  "Tested before it ships",
  'We write the checks for "done" first, in plain language you can read. The work isn\'t finished until those checks pass, so "it\'s done" means it actually works.',
  "Careful releases",
  "Every change is reviewed, including by more than one AI model, and goes out through a gated release. Nothing reaches your live systems without passing review.",
  "Always know where things stand",
  "Our tickets and status updates stay in step with the work, in GitHub, ClickUp, or Jira, whichever you use. You never have to chase us for an update.",
  "What we build with",
  "Python and Django, ASP.NET Core, Angular, PowerShell, and Azure infrastructure. Each one is backed by our own reusable standards and AI skills, not one-off prompts.",
  "See it in action",
  "This website was built the same way: planned, tested, reviewed, and released through our gated pipeline. The same care goes into every back-office tool we set up for clients.",
  "Let's build something that works on day one.",
  "Book a 15-minute intro call",
];

const stepNumbers = ["1", "2", "3", "4"];
const strip = "Planned Tested Reviewed Released";
const capacity = "Limited fractional capacity. Current engagements are prioritized by urgency and fit.";

const expected = [
  ...copy.slice(0, 5),
  ...[5, 7, 9, 11].flatMap((i, n) => [stepNumbers[n], copy[i], copy[i + 1]]),
  ...copy.slice(13, 17),
  strip,
  copy[17],
  capacity,
  copy[18],
].join(" ");

let server: ChildProcess;
let base: string;

async function freePort() {
  const probe = createServer();
  await new Promise<void>((resolve) => probe.listen(0, resolve));
  const { port } = probe.address() as { port: number };
  await new Promise((resolve) => probe.close(resolve));
  return port;
}

before(async () => {
  if (!existsSync(".next/BUILD_ID")) {
    const build = spawnSync("npx", ["next", "build"], { stdio: "inherit" });
    assert.equal(build.status, 0, "next build failed");
  }
  const port = await freePort();
  base = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], {
    stdio: "ignore",
  });
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(base);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error("next start did not come up");
});

after(() => {
  server?.kill();
});

function decode(text: string) {
  return text
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"');
}

function mainOf(html: string) {
  const match = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  assert.ok(match, "no <main> in page");
  return match[1];
}

test("How We Build page text is the approved copy and only the allowed extras", async () => {
  const html = await (await fetch(`${base}/how-we-build`)).text();
  const text = decode(mainOf(html).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
  assert.equal(text, expected);
});

test("How We Build CTA links to the contact form anchor", async () => {
  const html = await (await fetch(`${base}/how-we-build`)).text();
  const cta = mainOf(html).match(/<a[^>]*href="([^"]*)"[^>]*>\s*Book a 15-minute intro call\s*<\/a>/);
  assert.ok(cta, "CTA button not found");
  assert.equal(cta[1], "/contact#diagnostic-form");
  const contact = await (await fetch(`${base}/contact`)).text();
  assert.match(contact, /id="diagnostic-form"/);
});
