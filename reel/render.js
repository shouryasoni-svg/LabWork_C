// node render.js still out.png 1.2 4.5 ...   -> contact sheet frames
// node render.js video out.mp4 [song-file]   -> full reel; audio is cut from the song at clipStartInSong
// node render.js mux silent.mp4 song-file out.mp4 -> add the song to a finished render without redrawing it
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync, spawn } = require('child_process');
const D = __dirname, T = JSON.parse(fs.readFileSync(path.join(D, 'timing.json')));
const b64 = f => fs.readFileSync(path.join(D, 'fonts', f)).toString('base64'), js = f => fs.readFileSync(path.join(D, f), 'utf8');
const html = `<style>@font-face{font-family:marker;src:url(data:font/woff2;base64,${b64('marker.woff2')})}@font-face{font-family:cursive1;src:url(data:font/woff2;base64,${b64('cursive.woff2')})}body{margin:0;background:#000}</style><canvas id=c></canvas>`;
async function open(b) { const p = await b.newPage(); p.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exitCode = 1; }); await p.setContent(html);
  await p.evaluate(() => Promise.all([document.fonts.load('50px marker'), document.fonts.load('50px cursive1')])); await p.evaluate(t => { window.TIMING = t; }, T);
  await p.addScriptTag({ content: js('lib.js') + js('chars.js') + js('scenes.js') + ';window.shot=(t,q)=>{frame(t);return cv.toDataURL("image/jpeg",q).split(",")[1]}' }); return p; }
// The song is only cut (sample-accurate, no filters, no volume change) and stored as 320k AAC, which Instagram needs.
const mux = (video, song, out) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', video, '-ss', String(T.clipStartInSong), '-t', String(T.duration), '-i', song, '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', out], { stdio: 'inherit' });
(async () => { const [mode, out, ...rest] = process.argv.slice(2); if (mode === 'mux') { mux(out, rest[0], rest[1]); return console.log('wrote', rest[1]); }
  const b = await chromium.launch(), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-'));
  if (mode === 'still') { const p = await open(b); for (const [i, t] of rest.entries()) fs.writeFileSync(`${tmp}/${String(i).padStart(3, '0')}.jpg`, Buffer.from(await p.evaluate(t => shot(t, .92), +t), 'base64'));
    const n = rest.length, c = Math.min(4, n); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${tmp}/%03d.jpg`, '-vf', `scale=${n > 2 ? 480 : 1080}:-1,tile=${c}x${Math.ceil(n / c)}`, '-frames:v', '1', out]); }
  else { // each worker draws and encodes its own slice at the same time, then the slices are joined
    const N = Math.round(T.duration * T.fps), K = 4, enc = (process.env.PRESET || 'medium'); let done = 0; const t0 = Date.now();
    await Promise.all(Array.from({ length: K }, async (_, w) => { const p = await open(b), from = Math.round(N * w / K), to = Math.round(N * (w + 1) / K);
      const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(T.fps), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
        '-c:v', 'libx264', '-threads', '2', '-preset', enc, '-crf', '20', '-maxrate', '11M', '-bufsize', '22M', `${tmp}/${w}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
      const end = new Promise((ok, no) => ff.on('close', c => c ? no(new Error('ffmpeg exit ' + c)) : ok()));
      for (let i = from; i < to; i++) { const buf = Buffer.from(await p.evaluate(([t, q]) => shot(t, q), [i / T.fps, .95]), 'base64'); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if (++done % 230 == 0) console.log(`${done}/${N} frames, ${((Date.now() - t0) / 1000) | 0}s`); }
      ff.stdin.end(); await end; }));
    fs.writeFileSync(`${tmp}/list.txt`, Array.from({ length: K }, (_, w) => `file '${w}.mp4'`).join('\n'));
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-i', `${tmp}/list.txt`, '-c:v', 'copy', '-movflags', '+faststart', rest[0] ? `${tmp}/silent.mp4` : out]); if (rest[0]) mux(`${tmp}/silent.mp4`, rest[0], out); }
  await b.close(); fs.rmSync(tmp, { recursive: true, force: true }); console.log('wrote', out); })();
