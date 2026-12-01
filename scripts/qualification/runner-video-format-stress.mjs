// Runs the production playback actor in a disposable Runner WebView or Chrome against synthetic clips.
// Loopback serves the fixture bytes with HTTP range support.
import assert from "node:assert/strict";
import { execFile, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { copyFile, mkdir, mkdtemp, readdir, readFile, writeFile } from "node:fs/promises";
import { extname, join, resolve } from "node:path";
import { setTimeout as wait } from "node:timers/promises";
import { promisify } from "node:util";

const chrome = process.argv[2] === "--chrome";
const generateOnly = process.argv[2] === "--generate-only";
const [exe, destination, repetitionCount = "2"] = process.argv.slice(chrome || generateOnly ? 3 : 2);
const repetitions = Number(repetitionCount);
assert.ok(generateOnly ? exe && !destination : exe && destination && Number.isSafeInteger(repetitions) && repetitions > 0,
  "Usage: node scripts/qualification/runner-video-format-stress.mjs <affect-runner.exe | --chrome chrome.exe> <output-dir> [repetitions], or --generate-only <source-dir>");
const output = resolve(generateOnly ? exe : destination);
await mkdir(output, { recursive: true });
const ffmpeg = process.env.AFFECT_RESEARCH_FFMPEG || "ffmpeg";
const ffprobe = process.env.AFFECT_RESEARCH_FFPROBE || "ffprobe";
const exec = promisify(execFile);
const run = (tool, args) => exec(tool, args, { windowsHide: true, timeout: 90000 });
const h264 = ["-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "ultrafast"];
const hevc = ["-c:v", "libx265", "-preset", "ultrafast", "-x265-params", "pools=1:frame-threads=1"];
const av1 = ["-c:v", "libaom-av1", "-cpu-used", "8"];
const matrix = [
  ["h264-aac.mp4", [...h264, "-c:a", "aac", "-movflags", "+faststart"]],
  ["h264-silent.mp4", [...h264, "-an"]],
  ["h264-fragmented.mp4", [...h264, "-c:a", "aac", "-movflags", "+frag_keyframe+empty_moov"]],
  ["h264-ac3.mp4", [...h264, "-c:a", "ac3"]],
  ["h264-10bit.mp4", [...h264, "-pix_fmt", "yuv420p10le", "-c:a", "aac"]],
  ["hevc-aac.mp4", [...hevc, "-tag:v", "hvc1", "-c:a", "aac"]],
  ["hevc-main10.mov", [...hevc, "-pix_fmt", "yuv420p10le", "-tag:v", "hvc1", "-c:a", "aac"]],
  ["av1-aac.mp4", [...av1, "-c:a", "aac"]],
  ["h264-aac.m4v", [...h264, "-c:a", "aac", "-f", "mp4"]],
  ["h264-pcm.mov", [...h264, "-c:a", "pcm_s16le"]],
  ["prores-pcm.mov", ["-c:v", "prores_ks", "-c:a", "pcm_s16le"]],
  ["vp8-vorbis.webm", ["-c:v", "libvpx", "-deadline", "realtime", "-c:a", "libvorbis"]],
  ["vp9-opus.webm", ["-c:v", "libvpx-vp9", "-deadline", "realtime", "-c:a", "libopus"]],
  ["av1-opus.webm", [...av1, "-c:a", "libopus"]],
  ["h264-aac.mkv", [...h264, "-c:a", "aac"]],
  ["hevc-opus.mkv", [...hevc, "-c:a", "libopus"]],
  ["mpeg4-mp3.avi", ["-c:v", "mpeg4", "-c:a", "libmp3lame"]],
  ["mjpeg-pcm.avi", ["-c:v", "mjpeg", "-c:a", "pcm_s16le"]],
  ["mpeg2-mp2.mpg", ["-c:v", "mpeg2video", "-c:a", "mp2"]],
  ["h264-aac.ts", [...h264, "-c:a", "aac"]],
  ["h264-ac3.m2ts", [...h264, "-c:a", "ac3"]],
  ["wmv2-wma.wmv", ["-c:v", "wmv2", "-c:a", "wmav2"]],
  ["flv1-mp3.flv", ["-c:v", "flv", "-c:a", "libmp3lame"]],
  ["theora-vorbis.ogv", ["-c:v", "libtheora", "-c:a", "libvorbis"]],
  ["h264-aac.3gp", [...h264, "-c:a", "aac"]],
  ["mpeg2-pcm.mxf", ["-c:v", "mpeg2video", "-c:a", "pcm_s16le"]],
  ["dv-pcm.dv", ["-vf", "scale=720:576", "-pix_fmt", "yuv420p", "-c:v", "dvvideo", "-ac", "2", "-c:a", "pcm_s16le"]],
  ["realvideo-ac3.rm", ["-c:v", "rv10", "-c:a", "ac3"]],
  ["mpeg4-pcm.nut", ["-c:v", "mpeg4", "-c:a", "pcm_s16le"]],
  ["h264-1080p60.mp4", [...h264, "-vf", "scale=1920:1080,fps=60", "-c:a", "aac"]],
  ["h264-annexb.h264", [...h264, "-an", "-f", "h264"]],
  ["hevc-annexb.hevc", [...hevc, "-an", "-f", "hevc"]],
  ["mpeg1-elementary.m1v", ["-c:v", "mpeg1video", "-an", "-f", "mpeg1video"]],
  ["mpeg2-elementary.m2v", ["-c:v", "mpeg2video", "-an", "-f", "mpeg2video"]],
  ["h263-elementary.263", ["-vf", "scale=352:288", "-c:v", "h263", "-an", "-f", "h263"]],
  ["mpeg4-elementary.m4v", ["-c:v", "mpeg4", "-an", "-f", "m4v"], { mimeType: "video/mp4v-es" }],
  ["mjpeg-elementary.mjpeg", ["-c:v", "mjpeg", "-an", "-f", "mjpeg"]],
  ["uncompressed.y4m", ["-pix_fmt", "yuv420p", "-an", "-f", "yuv4mpegpipe"], { video: "testsrc2=size=128x96:rate=25" }],
  ["vp9.ivf", ["-c:v", "libvpx-vp9", "-deadline", "realtime", "-an", "-f", "ivf"]],
  ["av1.obu", [...av1, "-an", "-f", "obu"]],
  ["mpeg2-ac3.wtv", ["-c:v", "mpeg2video", "-c:a", "ac3", "-f", "wtv"]],
  ["mpeg2-ac3.vob", ["-c:v", "mpeg2video", "-c:a", "ac3", "-f", "vob"]],
  ["h264-aac.3g2", [...h264, "-c:a", "aac", "-f", "3g2"]],
  ["h264-aac.f4v", [...h264, "-c:a", "aac", "-f", "f4v"]],
  ["wmv1-wma.asf", ["-c:v", "wmv1", "-c:a", "wmav1", "-f", "asf"]],
  ["ffv1-pcm.mkv", ["-c:v", "ffv1", "-pix_fmt", "yuv422p10le", "-c:a", "pcm_s24le"]],
  ["huffyuv-pcm.avi", ["-c:v", "huffyuv", "-pix_fmt", "yuv422p", "-c:a", "pcm_s16le"]],
  ["cinepak-pcm.mov", ["-c:v", "cinepak", "-c:a", "pcm_s16le"]],
  ["animation-rle.mov", ["-c:v", "qtrle", "-pix_fmt", "argb", "-an"]],
  ["go-pro-cineform.mov", ["-c:v", "cfhd", "-pix_fmt", "yuv422p10le", "-c:a", "pcm_s24le"]],
  ["rv20-ac3.rm", ["-c:v", "rv20", "-c:a", "ac3"]],
  ["h264-portrait.MP4", [...h264, "-c:a", "aac"], { video: "testsrc2=size=144x256:rate=25", displaySize: [144, 256] }],
  ["h264-anamorphic.mp4", [...h264, "-vf", "setsar=4/3", "-c:a", "aac"]],
  ["h264-rotated.mov", [], { alias: "h264-pcm.mov", rotate: 90, displaySize: [240, 320] }],
  ["h264-rgb-odd-size.mkv", ["-c:v", "libx264rgb", "-preset", "ultrafast", "-an"], { video: "testsrc=size=321x241:rate=25" }],
  ["h264-vfr.mkv", [...h264, "-vf", "select=not(mod(n\\,3))+gt(n\\,15)", "-fps_mode", "vfr", "-c:a", "aac"]],
  ["h264-one-frame.mp4", [...h264, "-frames:v", "1", "-an"]],
  ["vp8-subsecond.webm", ["-c:v", "libvpx", "-deadline", "realtime", "-an"], { duration: "0.16" }],
  ["MP4 über unbekannt.video-fixture", [], { alias: "h264-aac.mp4", mimeType: "video/mp4" }],
  ["extensionless-h264", [], { alias: "h264-aac.mkv", mimeType: "video/x-matroska" }],
  ["riff-with-mp4-name.mp4", [], { alias: "mjpeg-pcm.avi", mimeType: "video/x-msvideo" }],
];
const mime = {
  mp4: "video/mp4", m4v: "video/x-m4v", mov: "video/quicktime", webm: "video/webm",
  mkv: "video/x-matroska", avi: "video/x-msvideo", mpg: "video/mpeg", ts: "video/mp2t",
  m2ts: "video/mp2t", wmv: "video/x-ms-wmv", flv: "video/x-flv", ogv: "video/ogg",
  "3gp": "video/3gpp", mxf: "application/mxf", dv: "video/dv", rm: "application/vnd.rn-realmedia", nut: "video/x-nut",
  h264: "video/h264", hevc: "video/h265", m1v: "video/mpeg", m2v: "video/mpeg", "263": "video/h263",
  mjpeg: "video/x-motion-jpeg", y4m: "application/octet-stream", ivf: "application/octet-stream",
  obu: "application/octet-stream", wtv: "video/x-ms-wtv", vob: "video/mpeg", "3g2": "video/3gpp2",
  f4v: "video/mp4", asf: "video/x-ms-asf",
};
const version = (await run(ffmpeg, ["-version"])).stdout.split(/\r?\n/u)[0];
const files = new Map();
const cases = [];
const plannerCopies = !generateOnly && process.env.RUNNER_STRESS_PREPARED_DIR;
const plannerFiles = plannerCopies && new Set(await readdir(plannerCopies));
const sourceCorpus = !generateOnly && process.env.RUNNER_STRESS_SOURCE_DIR;

async function fixture(name, path, mimeType = mime[extname(name).slice(1).toLowerCase()]) {
  const contents = await readFile(path);
  assert.ok(mimeType, `Missing fixture MIME type for ${name}`);
  const key = `/clips/${encodeURIComponent(name)}`;
  if (!generateOnly) files.set(key, { contents, mimeType });
  const { stdout } = await run(ffprobe, ["-v", "error", "-show_entries",
    "stream=codec_name,codec_type,pix_fmt,width,height,sample_aspect_ratio,r_frame_rate,avg_frame_rate,nb_frames:stream_side_data=rotation:format=format_name,duration", "-of", "json", path]);
  const probe = JSON.parse(stdout);
  assert.ok(probe.streams.some(stream => stream.codec_type === "video" && stream.width > 0 && stream.height > 0),
    `Fixture has no video stream: ${name}`);
  return {
    name, key, mimeType,
    byteLength: contents.length,
    sha256: createHash("sha256").update(contents).digest("hex"),
    probe,
  };
}

// Mirror the Planner's documented H.264/AAC preparation profile. The native
// workspace preparation operation has its own integration checks.
for (const [name, encoding, { alias, rotate, mimeType, displaySize, duration = "1.4", video = "testsrc2=size=320x240:rate=25" } = {}] of matrix) {
  const source = join(sourceCorpus || output, name);
  const preparedName = `${name}-prepared.mp4`;
  if (!sourceCorpus) {
    const flags = ["-hide_banner", "-loglevel", "error", "-nostdin", "-y"];
    if (rotate) {
      await run(ffmpeg, [...flags, "-display_rotation", String(rotate), "-i", join(output, alias), "-map", "0", "-c", "copy", source]);
    } else if (alias) {
      await copyFile(join(output, alias), source);
    } else {
      await run(ffmpeg, [...flags, "-f", "lavfi", "-i", video, "-f", "lavfi", "-i", "sine=frequency=440:sample_rate=48000",
        "-t", duration, "-threads", "2", ...encoding, source]);
    }
  }
  const original = await fixture(name, source, mimeType);
  if (generateOnly) {
    cases.push(original);
    continue;
  }
  if (plannerCopies) {
    const matches = [name, `${name}_remuxed.mp4`, `${name}_playback.mp4`, `${name}_converted.mp4`]
      .filter(candidate => plannerFiles.has(candidate));
    assert.equal(matches.length, 1, `Expected one Planner import for ${name}, found ${matches.join(", ") || "none"}`);
    const [importedName] = matches;
    const servedName = importedName === name ? `imported-${name}` : importedName;
    const prepared = await fixture(servedName, join(plannerCopies, importedName), importedName === name ? mimeType : undefined);
    if (importedName === name) assert.equal(prepared.sha256, original.sha256, `Unchanged Planner import hash: ${name}`);
    cases.push({ source: original, prepared, importedName, displaySize });
  } else {
    const prepared = join(output, preparedName);
    await run(ffmpeg, ["-hide_banner", "-loglevel", "error", "-nostdin", "-y", "-protocol_whitelist", "file", "-i", source,
      "-map", "0:V:0", "-map", "0:a?", "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2",
      "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
      "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", "-map_metadata", "-1",
      "-sn", "-dn", prepared]);
    cases.push({ source: original, prepared: await fixture(preparedName, prepared), displaySize });
  }
}
if (generateOnly) {
  const manifest = `${output}-manifest.json`;
  await writeFile(manifest, `${JSON.stringify({ ffmpeg: version, cases }, null, 2)}\n`);
  console.log(`Generated ${cases.length} video sources in ${output}\nManifest ${manifest}`);
  process.exit(0);
}

function control(name, contents, mimeType) {
  const key = `/clips/${name}`;
  files.set(key, { contents, mimeType });
  return { name, key, mimeType, byteLength: contents.length, sha256: createHash("sha256").update(contents).digest("hex") };
}
const audioPath = join(output, "audio-only.mp4");
await run(ffmpeg, ["-hide_banner", "-loglevel", "error", "-nostdin", "-y", "-f", "lavfi", "-i",
  "sine=frequency=440:sample_rate=48000", "-t", "1.4", "-c:a", "aac", audioPath]);
const controls = [
  control("invalid.mp4", Buffer.from("deliberately invalid synthetic video\n"), "video/mp4"),
  control("audio-only.mp4", await readFile(audioPath), "audio/mp4"),
];
const player = await readFile(new URL("../../experiment-runner/src/html-video-player.js", import.meta.url));
const driver = await readFile(new URL("./runner-video-format-stress-page.mjs", import.meta.url));

const server = createServer((request, response) => {
  if (request.url === "/") {
    response.writeHead(200, { "Content-Type": "text/html" });
    response.end('<!doctype html><meta charset="utf-8"><title>Runner media stress test</title><div id="video-host"></div><script type="module" src="/test-page.mjs"></script>');
    return;
  }
  if (request.url === "/test-page.mjs" || request.url === "/player.mjs") {
    response.writeHead(200, { "Content-Type": "text/javascript" });
    response.end(request.url === "/player.mjs" ? player : driver);
    return;
  }
  const file = files.get(request.url);
  if (!file) { response.writeHead(404).end(); return; }
  const length = file.contents.length;
  const range = /^bytes=(\d+)-(\d*)$/u.exec(request.headers.range ?? "");
  const start = range ? Number(range[1]) : 0;
  const end = range && range[2] ? Math.min(Number(range[2]), length - 1) : length - 1;
  if (request.headers.range && (!range || start > end)) {
    response.writeHead(416, { "Content-Range": `bytes */${length}` }).end();
    return;
  }
  const headers = { "Content-Type": file.mimeType, "Content-Length": end - start + 1, "Accept-Ranges": "bytes" };
  if (range) headers["Content-Range"] = `bytes ${start}-${end}/${length}`;
  response.writeHead(range ? 206 : 200, headers);
  response.end(file.contents.subarray(start, end + 1));
});
const engine = chrome ? "Chrome" : "Runner WebView2";
const profilePath = chrome ? await mkdtemp(join(output, "chrome-")) : join(output, `webview-${process.pid}`);
await new Promise((ready, reject) => server.once("error", reject).listen(0, "127.0.0.1", ready));
let debugPort = chrome ? 0 : Number(process.env.RUNNER_STRESS_DEBUG_PORT || 9446);
const playbackArgs = [`--remote-debugging-port=${debugPort}`, "--autoplay-policy=no-user-gesture-required", "--mute-audio"];
const chromeArgs = ["--headless=new", "--no-first-run", "--no-default-browser-check", "--disable-background-networking",
  `--user-data-dir=${profilePath}`, ...playbackArgs, "about:blank"];
const runner = spawn(resolve(exe), chrome ? chromeArgs : [], {
  env: chrome ? process.env : { ...process.env, WEBVIEW2_USER_DATA_FOLDER: profilePath, WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: playbackArgs.join(" ") },
  stdio: "ignore", windowsHide: true,
});
let launchError = null;
runner.once("error", error => { launchError = error; });
let socket;
const rounds = [];

try {
  let target;
  for (let attempt = 0; attempt < 160 && !target; attempt += 1) {
    if (launchError) throw launchError;
    if (runner.exitCode !== null) throw new Error(`${engine} exited (${runner.exitCode}) before debugger startup`);
    try {
      if (chrome && !debugPort) {
        const portFile = await readFile(join(profilePath, "DevToolsActivePort"), "utf8");
        debugPort = Number(portFile.split("\n")[0]);
      }
      const tabs = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`, { signal: AbortSignal.timeout(1000) })).json();
      target = tabs.find(tab => (chrome ? tab.type === "page" && tab.url === "about:blank" : tab.title === "Experiment Runner")
        && tab.webSocketDebuggerUrl);
    } catch { /* Wait for this disposable engine to start. */ }
    if (!target) await wait(100);
  }
  assert.ok(target, `Disposable ${engine} debug target did not start`);
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((open, reject) => {
    socket.addEventListener("open", open, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  let id = 0;
  const pending = new Map();
  socket.addEventListener("message", event => {
    const reply = JSON.parse(event.data);
    pending.get(reply.id)?.(reply);
  });
  async function send(method, params = {}) {
    const commandId = ++id;
    const response = await new Promise((reply, reject) => {
      const timeout = setTimeout(() => reject(new Error(`${engine} timed out on ${method}`)), 22000);
      pending.set(commandId, value => { clearTimeout(timeout); reply(value); });
      socket.send(JSON.stringify({ id: commandId, method, params }));
    }).finally(() => pending.delete(commandId));
    if (response.error) throw new Error(response.error.message);
    return response.result;
  }
  async function evaluate(expression) {
    const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    return result.result.value;
  }
  const browser = await (await fetch(`http://127.0.0.1:${debugPort}/json/version`)).json();
  await send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/` });
  for (let attempt = 0; attempt < 60 && !await evaluate("typeof window.testVideoFormat === 'function'"); attempt += 1) {
    await wait(100);
  }
  assert.equal(await evaluate("typeof window.testVideoFormat"), "function", `${engine} stress page failed to load`);
  for (let repeat = 0; repeat < repetitions; repeat += 1) {
    const round = [];
    rounds.push(round);
    const ordered = repeat % 2 === 0 ? cases : [...cases].reverse();
    for (const { source, prepared } of ordered) {
      for (const [path, clip] of [["direct", source], ["prepared", prepared]]) {
        const exerciseControls = source.name === "h264-aac.mp4";
        const result = await evaluate(`window.testVideoFormat(${JSON.stringify(clip)}, ${exerciseControls})`);
        console.log(`${repeat + 1} ${path.padEnd(8)} ${source.name.padEnd(24)} ${result.passed ? "PASS" : result.error}`);
        round.push({ source: source.name, path, ...result });
      }
    }
    for (const clip of controls) {
      const result = await evaluate(`window.testVideoFormat(${JSON.stringify(clip)})`);
      console.log(`${repeat + 1} invalid  ${clip.name.padEnd(24)} ${result.rejectedSafely ? "Rejected safely" : "FAIL"}`);
      round.push({ source: clip.name, path: "invalid", ...result });
    }
  }
  const receipt = { engine, browser: browser.Browser, ffmpeg: version, actualPlannerImports: Boolean(plannerCopies), repetitions, cases, controls, rounds };
  await writeFile(join(output, "format-stress.json"), `${JSON.stringify(receipt, null, 2)}\n`);
  for (const round of rounds) {
    assert.ok(round.filter(row => row.path === "prepared").every(row => row.passed), "At least one prepared case failed");
    assert.ok(round.find(row => row.path === "direct" && row.source === "h264-aac.mp4").passed, "Baseline H.264/AAC failed");
    assert.ok(round.filter(row => row.path === "direct" && !row.passed).every(row => row.rejectedSafely),
      "An unsupported original emitted a false video start or completion");
    assert.ok(round.filter(row => row.path === "invalid").every(row => row.rejectedSafely), "Invalid media did not fail cleanly");
    for (const { source, displaySize } of cases.filter(clip => clip.displaySize)) {
      for (const row of round.filter(row => row.source === source.name && row.passed)) {
        assert.deepEqual([row.width, row.height], displaySize, `Unexpected display size for ${row.path} ${source.name}`);
      }
    }
  }
} finally {
  socket?.close();
  runner.kill();
  server.close();
  server.closeAllConnections();
}
