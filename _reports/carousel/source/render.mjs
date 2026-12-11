// Render 6 slide carousel (1080×1350, 4:5) dari carousel.html → ../slide-01.png … slide-06.png
// Jalankan dari folder ini: node render.mjs   (butuh Google Chrome terpasang & koneksi internet untuk font/ikon)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9420;
const W = 1080, H = 1350;

const profile = fs.mkdtempSync(path.join(fs.realpathSync(process.env.TEMP || '/tmp'), 'ppm-carousel-'));
const chrome = spawn(CHROME, ['--headless=new', '--hide-scrollbars', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank']);
const sleep = ms => new Promise(r => setTimeout(r, ms));

let tabs;
for (let i = 0; i < 60 && !tabs; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); } catch { await sleep(250); } }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pending = {};
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pending[m.id]) { pending[m.id](m); delete pending[m.id]; } };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = expression => send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });

await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: pathToFileURL(path.join(here, 'carousel.html')).href });
await sleep(4000);
await ev('document.fonts.ready');
await ev('Promise.all([...document.images].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; })))');
await sleep(800);

for (let n = 1; n <= 6; n++) {
  await ev(`document.querySelectorAll('.slide').forEach(s => s.style.display = s.id === 's${n}' ? 'flex' : 'none'); window.scrollTo(0, 0)`);
  await sleep(300);
  const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: W, height: H, scale: 1 } });
  const out = path.join(here, '..', `slide-0${n}.png`);
  fs.writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
  console.log('✔', path.relative(path.join(here, '..'), out));
}

ws.close(); chrome.kill();
