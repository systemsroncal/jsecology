/** Asigna el tiempo del video 1:1 al progreso de scroll (sin inercia ni playbackRate) */
export function syncScrubVideo(
  video: HTMLVideoElement,
  progress: number
): void {
  if (!Number.isFinite(video.duration) || video.duration <= 0) return;

  const p = Math.max(0, Math.min(1, progress));
  const target = p * Math.max(0, video.duration - 0.001);

  if (Math.abs(video.currentTime - target) < 0.0001) return;

  if (!video.paused) video.pause();
  video.currentTime = target;
}
