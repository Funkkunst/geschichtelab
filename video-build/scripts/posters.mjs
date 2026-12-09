import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { videos } from '../data/videos.mjs';
const ROOT=path.resolve('.');
for (const v of videos) {
  const img = path.join(ROOT,'video-build','images', v.scenes[0].img + '.jpg');
  const out = path.join(ROOT,'assets','videos', v.id + '.jpg');
  const filter = "[0:v]split=2[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3[bg];[b]scale=1920:1080:force_original_aspect_ratio=decrease[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,scale=1280:720";
  execFileSync('ffmpeg',['-y','-v','error','-loop','1','-i',img,'-filter_complex',filter,'-frames:v','1','-q:v','2',out]);
  console.log('poster',v.id,(fs.statSync(out).size/1024).toFixed(0)+' KB');
}
