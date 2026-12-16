import React, { useEffect, useRef } from "react";
import ProjectStats from "./ProjectStats.jsx";

const SURF_STATS = [
  { width: 1229, tint: "#e6f4ff", pad: 14.591, icon: "surf-score.svg", size: 111, text: <><strong>SEO score</strong> with this week’s fixes</> },
  { width: 1229, tint: "#efeaff", pad: 14.591, icon: "surf-stats.svg", size: 111, text: <>Visits, clicks, rank and visibility <strong>up front</strong></> },
  { width: 1229, tint: "#edf8f0", pad: 14.591, icon: "surf-trend.svg", size: 111, text: <><strong>Trend charts</strong> for visits, clicks and rank</> },
];

/* SurfAI (2026). Same card shell as FindMyLab (fml-panel__card / __banner / __caption),
   so it inherits the sizing, radius and caption type. Links to the case study at /surf2026. */
export default function SurfiPanel() {
  // The banner shows the Surf logo (the waves and wordmark on the dusk gradient). On hover or keyboard focus the logo fades
  // out and the case study's reel plays from the start; leaving fades the logo back and rewinds.
  // The reel downloads once the card is near the screen, so the first hover starts right away.
  // With reduced motion it never plays.
  const linkRef = useRef(null);
  const videoRef = useRef(null);
  useEffect(() => {
    const link = linkRef.current;
    const video = videoRef.current;
    if (!link || !video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let near;
    if ("IntersectionObserver" in window) {
      near = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        video.preload = "auto";
        near.disconnect();
      }, { rootMargin: "50% 0px" });
      near.observe(video);
    }
    let rewind;
    const start = () => { clearTimeout(rewind); video.currentTime = 0; video.play().catch(() => {}); };
    const stop = () => { rewind = setTimeout(() => { video.pause(); video.currentTime = 0; }, 400); }; // after the logo fades back in
    const focusIn = () => { if (link.matches(":focus-visible")) start(); };
    link.addEventListener("mouseenter", start);
    link.addEventListener("mouseleave", stop);
    link.addEventListener("focus", focusIn);
    link.addEventListener("blur", stop);
    return () => {
      near?.disconnect();
      clearTimeout(rewind);
      link.removeEventListener("mouseenter", start);
      link.removeEventListener("mouseleave", stop);
      link.removeEventListener("focus", focusIn);
      link.removeEventListener("blur", stop);
    };
  }, []);

  return (
    <a ref={linkRef} className="project-link fml-panel surfi-panel" href="/surf2026" aria-label="View Surf AI project: sped up team workflows with internal tools and a new site">
      <div className="fml-panel__card">
        <div className="fml-panel__banner surfi-panel__banner" aria-hidden="true">
          <video ref={videoRef} className="surfi-panel__reel" muted loop playsInline preload="none" poster="/posters/surf-reel.jpg" width="1920" height="1080">
            <source src="/videos/surf-reel.mp4" type="video/mp4" />
          </video>
          <div className="surfi-panel__still">
            <img className="surfi-panel__logo" src="/figma-projects/surfi-panel/surf-logo.svg" alt="" />
          </div>
        </div>
        <div className="fml-panel__caption">
          <p className="fml-panel__title">SurfAI <span>• 2026</span></p>
          <p className="fml-panel__subtitle">Sped up team workflows with internal tools and a new site</p>
        </div>
        <ProjectStats stats={SURF_STATS} />
      </div>
    </a>
  );
}
