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
    let frame = 0;
    let targetTime = 0;

    function updateVideo() {
      if (!video || motion.matches || video.seeking || video.readyState < 2) return;
      if (Math.abs(video.currentTime - targetTime) > 1 / 60) video.currentTime = targetTime;
    }

    function draw() {
      frame = 0;
      const travel = sequence.offsetHeight - stage.offsetHeight;
      const progress = motion.matches || travel <= 0
        ? 0
        : between(-sequence.getBoundingClientRect().top, 0, travel);

      stage.style.setProperty('--footage-opacity', fade(progress, 0.08, 0.21));
      stage.style.setProperty('--intro-opacity', 1 - fade(progress, 0.04, 0.21));
      stage.style.setProperty('--outro-opacity', fade(progress, 0.87, 1));

      if (video && Number.isFinite(video.duration) && video.duration > 0) {
        targetTime = between(progress, 0.18, 0.91) * Math.max(0, video.duration - 1 / 30);
        updateVideo();
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    draw();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    video?.addEventListener('loadeddata', schedule);
    video?.addEventListener('seeked', updateVideo);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
      video?.removeEventListener('loadeddata', schedule);
      video?.removeEventListener('seeked', updateVideo);
    };
  }, [sequenceRef, stageRef, videoRef]);
}
