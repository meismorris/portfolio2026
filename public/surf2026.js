/* Surf AI case study: the banner reel plays only while it's on screen. With reduced motion it never
   plays, and surf2026.css shows its poster (the Surf logo lockup) instead. The demo video below uses the
   shared .fml-video handling in fml-case.js (pause button, on-screen play). */
(() => {
  const video = document.querySelector(".srf-banner__video");
  if (!video) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.removeAttribute("autoplay");
    video.pause();
    return;
  }
  if (!("IntersectionObserver" in window)) return;
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }, { threshold: 0.15 }).observe(video);
})();
