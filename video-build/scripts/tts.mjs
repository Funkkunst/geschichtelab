import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { videos } from '../data/videos.mjs';

const ROOT = path.resolve('.');
const ENV = path.resolve('..', 'Film', '.env');
const VOICE_ID = '60UU378MZ8YbeLyaF7TI';
const sleep = ms => new Promise(r => setTimeout(r, ms));
function readEnv(file){ const out={}; for(const line of fs.readFileSync(file,'utf8').split(/\r?\n/)){ const m=line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)$/); if(m) out[m[1]]=m[2].trim().replace(/^["']|["']$/g,''); } return out; }
const key = readEnv(ENV).ELEVENLABS_API_KEY;
if(!key) throw new Error('No key');

function duration(file){ const out=execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',file],{encoding:'utf8'}); return parseFloat(out.trim()); }

async function tts(text, out) {
  if (fs.existsSync(out) && fs.statSync(out).size > 5000) { return duration(out); }
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      const res = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + VOICE_ID + '?output_format=mp3_44100_128', {
        method: 'POST',
        headers: { 'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
        body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.42, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true } })
      });
      if (res.status === 429) { console.log('  429, warte', 5*attempt); await sleep(5000*attempt); continue; }
      if (!res.ok) throw new Error(res.status + ' ' + (await res.text()).slice(0,160));
      fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
      const d = duration(out);
      console.log('  ', path.basename(path.dirname(out)) + '/' + path.basename(out), d.toFixed(1)+'s');
      return d;
    } catch (e) {
      if (attempt === 6) throw e;
      console.log('  retry', path.basename(out), String(e).slice(0,140));
      await sleep(2500*attempt);
    }
  }
}

const durations = {};
for (const v of videos) {
  console.log('\n##', v.id);
  const dir = path.join(ROOT, 'video-build', 'audio', v.id);
  fs.mkdirSync(dir, { recursive: true });
  durations[v.id] = [];
  for (let i = 0; i < v.scenes.length; i++) {
    const d = await tts(v.scenes[i].narr, path.join(dir, 's' + (i+1) + '.mp3'));
    durations[v.id].push(Number(d.toFixed(3)));
    await sleep(1200);
  }
}
fs.writeFileSync(path.join(ROOT,'video-build','data','durations.json'), JSON.stringify(durations,null,2));
console.log('\nfertig', Object.keys(durations).length, 'Videos');
