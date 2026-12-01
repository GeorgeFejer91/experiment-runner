# Video format compatibility

Runner plays files with WebView2's HTML video decoder on Windows. The desktop
Planners can prepare an H.264 MP4 playback copy during explicit video import.
Runner uses the saved media identity, so each imported copy should be previewed
in the Planner before saving a recipe.

## Windows qualification on 2026-12-01

VLC 3.0.20 displayed a first picture and reached the end of all 30 synthetic
originals. The same source matrix was played three times with WebView2
158.0.4370.45. In every round, 14 originals played directly and 30 H.264 MP4
preparations played to completion. The preparations used FFmpeg 9.1.

| Source family | Representative codecs | Direct WebView2 playback |
| --- | --- | --- |
| MP4 and M4V | H.264 with AAC, AC-3 or silence, 10-bit H.264, fragmented H.264, H.264 at 1080p60, AV1 with AAC | Passed on this machine |
| MP4, MOV and MKV | HEVC and 10-bit HEVC | Rejected |
| MOV | H.264 with PCM, ProRes with PCM | H.264 passed. ProRes was rejected. |
| WebM | VP8/Vorbis, VP9/Opus and AV1/Opus | Passed |
| MKV | H.264 with AAC | Passed |
| 3GP | H.264 with AAC | Passed |
| AVI | MPEG-4 Part 2 with MP3, Motion JPEG with PCM | Rejected |
| MPEG-PS, TS and M2TS | MPEG-2/MP2, H.264/AAC and H.264/AC-3 | Rejected |
| WMV, FLV and Ogg video | WMV2/WMA, Flash Video/MP3 and Theora/Vorbis | Rejected |
| MXF, DV, RealMedia and NUT | MPEG-2/PCM, DV/PCM, RealVideo/AC-3 and MPEG-4 Part 2/PCM | Rejected |

A run passes only after observed video start, advancing media time, decoded
frame callbacks, positive picture dimensions, one observed end and media
release. The baseline MP4 also exercises pause and resume. Each round checks
corrupt media rejection. On the baseline build, five unsupported originals
reached the end through their audio tracks with zero picture frames. The Runner
now rejects those cases before reporting a video start.

The matrix covers representative files on one Windows decoder configuration.
It uses a disposable Runner WebView, muted audio and loopback HTTP in place of
the native media URL grant. Timing qualification, device-dependent codecs,
recording, and participant-visible or audible onset require separate evidence.

## Reproduce the matrix

Run with Node 24, a Windows `affect-runner.exe`, `ffmpeg` and `ffprobe`.
The tools can also be selected through `AFFECT_RESEARCH_FFMPEG` and
`AFFECT_RESEARCH_FFPROBE`. The script saves generated clips and a JSON receipt
in the supplied output directory. Use an ignored directory for local evidence.

```powershell
node scripts/qualification/runner-video-format-stress.mjs path/to/affect-runner.exe .for-ai-local/video-formats 3
```

Set `RUNNER_STRESS_SOURCE_DIR` to reuse the generated originals. Set
`RUNNER_STRESS_PREPARED_DIR` to test files exported by the native Planner import
test. The harness requires one import per original and accepts the original
filename, `<original>_remuxed.mp4`, `<original>_playback.mp4`, or the earlier
`<original>_converted.mp4`. The receipt records the file identities, codecs,
frame counts and lifecycle observations.
The two Planners use the same import and preparation implementation. See the
[Ledger import guide](https://github.com/GeorgeFejer91/experiment-planner-ledger#desktop-video-imports)
and the [Classic import guide](https://github.com/GeorgeFejer91/experiment-planner-classic#desktop-video-imports).

Run the same player and lifecycle checks with an isolated headless Chrome
profile and loopback HTTP range delivery using `--chrome`.

```powershell
node scripts/qualification/runner-video-format-stress.mjs --chrome 'C:/Program Files/Google/Chrome/Application/chrome.exe' .for-ai-local/video-formats-chrome 3
```

This qualifies decoding and player lifecycle in the tested Chrome build. The
browser workspace picker, recipe intake and session recording need separate checks.
