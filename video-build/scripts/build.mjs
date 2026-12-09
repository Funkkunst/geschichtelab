import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { videos } from '../data/videos.mjs';

const ROOT = path.resolve('.');
const BUILD = path.join(ROOT, 'video-build');
const TMP = path.join(BUILD, 'tmp', 'build');
const OUT = path.join(ROOT, 'assets', 'videos');
const IMG = path.join(BUILD, 'images');
const FONT = "C\\:/Windows/Fonts/segoeui.ttf";
const FONTB = "C\\:/Windows/Fonts/segoeuib.ttf";
const FPS = 25;
const W = 1280, H = 720;
const durations = JSON.parse(fs.readFileSync(path.join(BUILD, 'data', 'durations.json'), 'utf8'));
const credits = JSON.parse(fs.readFileSync(path.join(BUILD, 'data', 'credits.json'), 'utf8'));
fs.mkdirSync(TMP, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

const only = process.argv.find(a => a.startsWith('--only='));
const target = only ? only.split('=')[1] : null;

function run(bin, args, opts = {}) {
  execFileSync(bin, args, { stdio: 'inherit', ...opts });
}
function wrap(text, max) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > max && line) { lines.push(line); line = w; }
    else line = (line + ' ' + w).trim();
  }
  if (line) lines.push(line);
  return lines.join('\n');
}
function writeText(name, text) {
  const p = path.join(TMP, name);
  fs.writeFileSync(p, text, 'utf8');
  return p;
}
function escFilterPath(p) { return p.replace(/\\/g, '/').replace(/:/g, '\\:'); }

function buildTitleCard(v, out) {
  const bg = path.join(IMG, v.scenes[0].img + '.jpg');
  const titleFile = writeText('card-title-' + v.id + '.txt', wrap(v.title, 22));
  const subFile = writeText('card-sub-' + v.id + '.txt', v.subtitle + '\n' + 'Klasse 9 · GeschichteLab');
  const filter = [
    `[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},boxblur=22:3,eq=brightness=-0.22:saturation=0.9[bg]`,
    `[bg]drawbox=x=0:y=0:w=iw:h=ih:color=0x451016@0.74:t=fill,drawtext=text='GESCHICHTELAB':fontfile='${FONT}':fontcolor=0xe7c65a:fontsize=20:x=80:y=96,drawtext=textfile='${escFilterPath(titleFile)}':fontfile='${FONTB}':fontcolor=0xfff8ec:fontsize=66:line_spacing=8:x=80:y=150,drawtext=textfile='${escFilterPath(subFile)}':fontfile='${FONT}':fontcolor=0xd8cbb6:fontsize=24:line_spacing=8:x=80:y=h-190,drawbox=x=80:y=h-250:w=84:h=4:color=0xe7c65a@0.9:t=fill`
  ].join(',');
  run('ffmpeg', ['-y', '-v', 'error', '-loop', '1', '-i', bg, '-filter_complex', filter, '-frames:v', String(4 * FPS), '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '26', '-pix_fmt', 'yuv420p', out]);
  const wav = path.join(TMP, v.id + '-title.wav');
  run('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-t', '4', '-c:a', 'pcm_s16le', wav]);
  return { video: out, audio: wav, seconds: 4 };
}

function buildScene(v, scene, i, out) {
  const d = durations[v.id][i];
  const sd = Number((d + 0.7).toFixed(3));
  const frames = Math.round(sd * FPS);
  const img = path.join(IMG, scene.img + '.jpg');
  const capFile = writeText('cap-' + v.id + '-' + i + '.txt', wrap(scene.caption, 58));
  const titleFile = writeText('title-' + v.id + '-' + i + '.txt', scene.title);
  const kickerFile = writeText('kick-' + v.id + '-' + i + '.txt', 'GESCHICHTELAB · ' + scene.year);
  const filter = [
    `[0:v]split=2[va][vb]`,
    `[va]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3[bg]`,
    `[vb]scale=1920:1080:force_original_aspect_ratio=decrease[fg]`,
    `[bg][fg]overlay=(W-w)/2:(H-h)/2,zoompan=z='min(zoom+0.00045,1.09)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=${W}x${H}:fps=${FPS},fade=t=in:st=0:d=0.45,fade=t=out:st=${(sd - 0.45).toFixed(2)}:d=0.45`,
    `drawtext=textfile='${escFilterPath(kickerFile)}':fontfile='${FONT}':fontcolor=0xe7c65a:fontsize=18:x=60:y=42`,
    `drawtext=textfile='${escFilterPath(titleFile)}':fontfile='${FONTB}':fontcolor=0xfff8ec:fontsize=38:x=60:y=68`,
    `drawtext=textfile='${escFilterPath(capFile)}':fontfile='${FONT}':fontcolor=0xfff8ec:fontsize=25:line_spacing=7:box=1:boxcolor=0x451016@0.82:boxborderw=16:x=60:y=h-160`,
    `drawtext=text='GeschichteLab · Klasse 9':fontfile='${FONT}':fontcolor=0xfff8ec@0.55:fontsize=14:x=w-tw-40:y=h-30`
  ].join(',');
  run('ffmpeg', ['-y', '-v', 'error', '-loop', '1', '-i', img, '-filter_complex', filter, '-frames:v', String(frames), '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '26', '-pix_fmt', 'yuv420p', out]);
  const wav = path.join(TMP, v.id + '-s' + (i + 1) + '.wav');
  run('ffmpeg', ['-y', '-v', 'error', '-i', path.join(BUILD, 'audio', v.id, 's' + (i + 1) + '.mp3'), '-af', 'apad=pad_dur=0.7', '-t', String(sd), '-ar', '44100', '-ac', '2', '-c:a', 'pcm_s16le', wav]);
  return { video: out, audio: wav, seconds: sd, start: 0 };
}

function buildEndCard(v, out) {
  const bg = path.join(IMG, v.scenes[v.scenes.length - 1].img + '.jpg');
  const textFile = writeText('end-' + v.id + '.txt', wrap(v.merksatz, 56));
  const filter = [
    `[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},boxblur=28:3,eq=brightness=-0.3:saturation=0.6[bg]`,
    `[bg]drawbox=x=0:y=0:w=iw:h=ih:color=0x2b0d11@0.82:t=fill,drawtext=text='MERKSATZ':fontfile='${FONT}':fontcolor=0xe7c65a:fontsize=18:x=80:y=110,drawtext=textfile='${escFilterPath(textFile)}':fontfile='${FONT}':fontcolor=0xfff8ec:fontsize=34:line_spacing=14:x=80:y=170,drawtext=text='GeschichteLab · Klasse 9':fontfile='${FONT}':fontcolor=0xfff8ec@0.6:fontsize=16:x=80:y=h-70,drawbox=x=80:y=150:w=84:h=4:color=0xe7c65a@0.9:t=fill`
  ].join(',');
  run('ffmpeg', ['-y', '-v', 'error', '-loop', '1', '-i', bg, '-filter_complex', filter, '-frames:v', String(5 * FPS), '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '26', '-pix_fmt', 'yuv420p', out]);
  const wav = path.join(TMP, v.id + '-end.wav');
  run('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-t', '5', '-c:a', 'pcm_s16le', wav]);
  return { video: out, audio: wav, seconds: 5 };
}

function concatList(list, file) {
  fs.writeFileSync(file, list.map(p => `file '${p.replace(/\\/g, '/').replace(/'/g, "'\\''")}'`).join('\n') + '\n', 'utf8');
}

function buildVideo(v) {
  console.log('\n=== ' + v.id + ' ===');
  const segments = [];
  const title = buildTitleCard(v, path.join(TMP, v.id + '-title.mp4'));
  segments.push(title);
  let t = title.seconds;
  v.scenes.forEach((scene, i) => {
    const seg = buildScene(v, scene, i, path.join(TMP, v.id + '-s' + (i + 1) + '.mp4'));
    seg.start = t;
    t += seg.seconds;
    segments.push(seg);
    console.log('  scene', i + 1, seg.seconds + 's');
  });
  const end = buildEndCard(v, path.join(TMP, v.id + '-end.mp4'));
  end.start = t;
  t += end.seconds;
  segments.push(end);

  const vList = path.join(TMP, v.id + '-video.txt');
  const aList = path.join(TMP, v.id + '-audio.txt');
  concatList(segments.map(s => s.video), vList);
  concatList(segments.map(s => s.audio), aList);
  const videoOnly = path.join(TMP, v.id + '-video.mp4');
  const narration = path.join(TMP, v.id + '-narration.wav');
  run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', vList, '-c', 'copy', videoOnly]);
  run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', aList, '-c:a', 'pcm_s16le', narration]);

  const final = path.join(OUT, v.id + '.mp4');
  const fadeOut = Math.max(0, t - 3).toFixed(2);
  const afilter = `[1:a]volume=1.0[n];[2:a]volume=0.055,afade=t=in:st=0:d=2,afade=t=out:st=${fadeOut}:d=3[music];[n][music]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[a]`;
  run('ffmpeg', ['-y', '-v', 'error', '-i', videoOnly, '-i', narration, '-stream_loop', '-1', '-i', path.join(BUILD, 'audio', 'bed.wav'), '-filter_complex', afilter, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', final]);
  const poster = path.join(OUT, v.id + '.jpg');
  const firstImg = path.join(IMG, v.scenes[0].img + '.jpg');
  const posterFilter = "[0:v]split=2[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3[bg];[b]scale=1920:1080:force_original_aspect_ratio=decrease[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,scale=1280:720";
  run('ffmpeg', ['-y', '-v', 'error', '-loop', '1', '-i', firstImg, '-filter_complex', posterFilter, '-frames:v', '1', '-q:v', '2', poster]);
  console.log('  ->', path.basename(final), (fs.statSync(final).size / 1024 / 1024).toFixed(1) + ' MB', t.toFixed(1) + 's');

  const chapters = [{ t: 0, label: 'Intro', title: v.title, text: v.description }];
  segments.forEach((seg, idx) => {
    if (idx === 0 || idx === segments.length - 1) return;
    const scene = v.scenes[idx - 1];
    chapters.push({ t: Number(seg.start.toFixed(2)), label: scene.year + ' · ' + scene.title, title: scene.title, text: scene.caption + ' ' + scene.narr });
  });
  const used = [];
  v.scenes.forEach(sc => { if (!used.find(u => u.img === sc.img)) used.push(sc); });
  return {
    id: v.id, topic: v.topic, title: v.title, subtitle: v.subtitle, description: v.description,
    merksatz: v.merksatz, src: 'assets/videos/' + v.id + '.mp4', poster: 'assets/videos/' + v.id + '.jpg',
    duration: Number(t.toFixed(2)), durationLabel: (function(){ const sec = Math.round(t); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); })(),
    chapters,
    images: used.map(sc => {
      const c = credits[sc.img] || {};
      return { key: sc.img, title: c.title || sc.file, artist: c.artist || 'Unbekannt', license: c.license || 'Public domain', licenseUrl: c.licenseUrl || '', source: c.descriptionUrl || '' };
    })
  };
}

const out = [];
for (const v of videos) {
  if (target && v.id !== target) continue;
  out.push(buildVideo(v));
}
if (!target) {
  fs.writeFileSync(path.join(ROOT, 'assets', 'js', 'videos.js'), '/* Automatisch erzeugt von video-build/scripts/build.mjs */\nwindow.GESCHICHTE_VIDEOS = ' + JSON.stringify(out, null, 2) + ';\n', 'utf8');
  console.log('\nwrote assets/js/videos.js with', out.length, 'videos');
} else {
  console.log('\npartial build:', out.map(v => v.id).join(','));
}




