// Lagar public/index.html (heil side for Cloudflare) og artifact/index.html (utan skjelett, for Claude-artefakten)
import { readFile, writeFile, mkdir } from "node:fs/promises";

const body = await readFile(new URL("../src/index.body.html", import.meta.url), "utf8");
const head = `<title>Hvor går pengene?</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="Se hvor pengene kommer fra og hva de går til – i statsbudsjettet, fylket og alle norske kommuner.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="style.css">`;

const full = `<!doctype html>
<html lang="nb">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<!--OG-->
<meta property="og:title" content="Hvor går pengene?">
<meta property="og:description" content="Se hvor pengene kommer fra og hva de går til – i statsbudsjettet, fylket og alle norske kommuner.">
<meta property="og:image" content="https://hvorgarpengene.olemart.in/og/default.jpg">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<!--/OG-->
<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>
${head}
</head>
<body>
${body}
</body>
</html>
`;
await writeFile(new URL("../public/index.html", import.meta.url), full);
await mkdir(new URL("../artifact/", import.meta.url), { recursive: true });
await writeFile(new URL("../artifact/index.html", import.meta.url), head + "\n" + body);
console.log("index.html og artifact/index.html laga");
