import { createRunnerHtmlVideoPlayer } from "/player.mjs";

const host = document.getElementById("video-host");
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
let caseNumber = 0;

window.testVideoFormat = async (fixture, exerciseControls = false) => {
  const occurrenceId = `clip-${++caseNumber}`;
  const events = [];
  let terminal;
  const finish = new Promise(resolve => { terminal = resolve; });
  const add = name => detail => {
    events.push({ name, occurrenceId: detail.occurrenceId, mediaTimeMs: detail.mediaTimeMs });
    if (name === "ended" || name === "failed") terminal(detail);
  };
  let released = 0;
  const controller = createRunnerHtmlVideoPlayer(host, {
    invoke: async () => ({ ...fixture, mediaUrl: new URL(fixture.key, location.href).href }),
    onStarted: add("started"), onEnded: add("ended"), onFailed: add("failed"),
    onInterrupted: detail => add(detail.reason)(detail), onResumed: add("resumed"),
    releaseMediaUrl: () => { released += 1; },
  });
  let timeout;
  let video;
  let frameCallback;
  let frames = 0;
  let presentedFrames = 0;
  let failure;
  try {
    const playing = controller.playStep({ occurrenceId, step: { kind: "video", payload: { asset: fixture } } });
    video = controller.video;
    const observe = () => {
      frames += 1;
      if (!video.ended) frameCallback = video.requestVideoFrameCallback(observe);
    };
    frameCallback = video.requestVideoFrameCallback(observe);
    await playing;
    if (exerciseControls) {
      await wait(220);
      controller.pause();
      const pausedAt = video.currentTime;
      await wait(120);
      if (!video.paused || video.currentTime !== pausedAt) throw new Error("Media clock advanced while paused");
      await controller.resume();
    }
    const result = await Promise.race([finish, new Promise((_, reject) => {
      timeout = setTimeout(() => reject(new Error("Video did not report a terminal event")), 4000);
    })]);
    if (result.error) throw result.error;
    const quality = video.getVideoPlaybackQuality();
    presentedFrames = quality.totalVideoFrames - quality.droppedVideoFrames;
    const videoStream = fixture.probe?.streams.find(stream => stream.codec_type === "video");
    const minimumFrames = videoStream?.nb_frames === "1" ? 1 : 2;
    const start = events.filter(event => event.name === "started");
    const end = events.filter(event => event.name === "ended");
    if (!video.ended || start.length !== 1 || end.length !== 1
      || end[0].mediaTimeMs <= 0 || end[0].mediaTimeMs < start[0].mediaTimeMs
      || Math.max(frames, presentedFrames) < minimumFrames || !video.videoWidth || !video.videoHeight
      || events.some(event => event.occurrenceId !== occurrenceId)) {
      throw new Error("Missing observed lifecycle, decoded frames, or time progression");
    }
    if (exerciseControls && (!events.some(event => event.name === "paused") || !events.some(event => event.name === "resumed"))) {
      throw new Error("Pause and resume lifecycle was incomplete");
    }
  } catch (error) {
    failure = String(error?.message ?? error);
  }
  clearTimeout(timeout);
  if (frameCallback !== undefined) video.cancelVideoFrameCallback(frameCallback);
  const result = {
    passed: !failure, error: failure, events, frames, presentedFrames, width: video?.videoWidth, height: video?.videoHeight,
  };
  controller.destroy();
  if (released !== 1 || host.childElementCount) throw new Error("Previous media was not released");
  result.released = released;
  result.rejectedSafely = Boolean(failure && !events.some(event => event.name === "started" || event.name === "ended")
    && events.filter(event => event.name === "failed").length === 1);
  return result;
};
