import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { videos } from '../data/videos.mjs';

const ROOT = path.resolve('.');
const IMG_DIR = path.join(ROOT, 'video-build', 'images');
fs.mkdirSync(IMG_DIR, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const files = [];
for (const v of videos) for (const s of v.scenes) if (!files.find(f => f.img === s.img)) files.push({ img: s.img, file: s.file });

function stripHtml(s){ return String(s || '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#039;/g,"'").replace(/\s+/g,' ').trim(); }

async function metaBatch(batch) {
  const titles = batch.map(b => 'File:' + b.file).join('|');
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1920&titles=' + encodeURIComponent(titles);
  for (let attempt = 0; attempt < 5; attempt++) {
    const r = await fetch(url, { headers: { 'User-Agent': 'GeschichteLab/1.0 (educational; school project)' } });
    if (r.status === 429) { await sleep(10000); continue; }
    const txt = await r.text();
    try {
      const j = JSON.parse(txt);
      const pages = j.query && j.query.pages ? Object.values(j.query.pages) : [];
      const map = {};
      for (const p of pages) {
        const ii = p.imageinfo && p.imageinfo[0];
        if (!ii) continue;
        const md = ii.extmetadata || {};
        map[p.title] = {
          title: p.title,
          artist: stripHtml(md.Artist && md.Artist.value),
          license: stripHtml(md.LicenseShortName && md.LicenseShortName.value),
          licenseUrl: stripHtml(md.LicenseUrl && md.LicenseUrl.value),
          credit: stripHtml(md.Credit && md.Credit.value),
          descriptionUrl: ii.descriptionurl,
          width: ii.width, height: ii.height,
          thumb: ii.thumburl || ii.url
        };
      }
      return map;
    } catch (e) { await sleep(10000); }
  }
  throw new Error('metadata batch failed');
}

const credits = {};
for (let i = 0; i < files.length; i += 8) {
  const batch = files.slice(i, i + 8);
  const map = await metaBatch(batch);
  for (const f of batch) {
    const key = 'File:' + f.file;
    if (!map[key]) { console.log('MISSING META', f.file); continue; }
    credits[f.img] = map[key];
    const out = path.join(IMG_DIR, f.img + '.jpg');
    if (fs.existsSync(out) && fs.statSync(out).size > 10000) { console.log('skip', f.img); continue; }
    const tmp = path.join(IMG_DIR, f.img + '.download');
    const res = await fetch(map[key].thumb, { headers: { 'User-Agent': 'GeschichteLab/1.0 (educational; school project)' } });
    if (!res.ok) { console.log('DOWNLOAD FAIL', f.img, res.status); continue; }
    fs.writeFileSync(tmp, Buffer.from(await res.arrayBuffer()));
    try {
      execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', tmp, '-vf', "scale='min(1920,iw)':-2", '-q:v', '2', out]);
      fs.unlinkSync(tmp);
      console.log('image', f.img, (fs.statSync(out).size/1024).toFixed(0) + ' KB');
    } catch (e) {
      console.log('CONVERT FAIL', f.img, String(e).slice(0,200));
    }
  }
  await sleep(3500);
}
fs.writeFileSync(path.join(ROOT, 'video-build', 'data', 'credits.json'), JSON.stringify(credits, null, 2));
console.log('credits', Object.keys(credits).length, '/', files.length);

