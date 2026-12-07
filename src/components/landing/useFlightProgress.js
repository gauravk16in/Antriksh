import { useEffect } from 'react';

function between(progress, start, end) {
  return Math.max(0, Math.min(1, (progress - start) / (end - start)));
}

function fade(progress, start, end) {
  const t = between(progress, start, end);
  return t * t * (3 - 2 * t);
}

export default function useFlightProgress(sequenceRef, stageRef, videoRef) {
  useEffect(() => {
    const sequence = sequenceRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width: 760px)');
    let frame = 0;
    let travel = 0;
    let lastProgress = -1;
    let targetTime = 0;
    let nextSeekAt = 0;
    let seekTimer;

    function updateVideo() {
      if (!video || motion.matches || lastProgress <= 0.08 || lastProgress >= 1 || video.seeking || video.readyState < 2) return;
      if (Math.abs(video.currentTime - targetTime) <= 1 / 60) return;

      const now = performance.now();
      if (mobile.matches && now < nextSeekAt) {
        seekTimer ??= setTimeout(() => {
          seekTimer = undefined;
          updateVideo();
        }, nextSeekAt - now);
        return;
      }
      nextSeekAt = now + 1000 / 24;
      video.currentTime = targetTime;
    }

    function draw() {
      frame = 0;
      const progress = motion.matches || travel <= 0
        ? 0
        : between(-sequence.getBoundingClientRect().top, 0, travel);

      if (progress !== lastProgress) {
        lastProgress = progress;
        const introOpacity = 1 - fade(progress, 0.04, 0.21);
        stage.style.setProperty('--footage-opacity', fade(progress, 0.08, 0.21));
        stage.style.setProperty('--intro-opacity', introOpacity);
        stage.style.setProperty('--outro-opacity', fade(progress, 0.87, 1));
        stage.toggleAttribute('data-intro-complete', introOpacity === 0);
      }

      if (video && Number.isFinite(video.duration) && video.duration > 0) {
        targetTime = between(progress, 0.18, 0.91) * Math.max(0, video.duration - 1 / 30);
        updateVideo();
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function measure() {
      travel = sequence.offsetHeight - stage.offsetHeight;
    }

    measure();
    draw();
    const resizeObserver = new ResizeObserver(() => {
      measure();
      schedule();
    });
    resizeObserver.observe(sequence);
    resizeObserver.observe(stage);
    window.addEventListener('scroll', schedule, { passive: true });
    motion.addEventListener('change', schedule);
    video?.addEventListener('loadeddata', schedule);
    video?.addEventListener('seeked', updateVideo);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(seekTimer);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', schedule);
      motion.removeEventListener('change', schedule);
      video?.removeEventListener('loadeddata', schedule);
      video?.removeEventListener('seeked', updateVideo);
    };
  }, [sequenceRef, stageRef, videoRef]);
}
