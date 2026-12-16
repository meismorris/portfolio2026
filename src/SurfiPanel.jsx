import React from "react";
import ProjectStats from "./ProjectStats.jsx";

const SURF_STATS = [
  { width: 1229, tint: "#e6f4ff", pad: 14.591, icon: "surf-score.svg", size: 111, text: <><strong>SEO score</strong> with this week’s fixes</> },
  { width: 1229, tint: "#efeaff", pad: 14.591, icon: "surf-stats.svg", size: 111, text: <>Visits, clicks, rank and visibility <strong>up front</strong></> },
  { width: 1229, tint: "#edf8f0", pad: 14.591, icon: "surf-trend.svg", size: 111, text: <><strong>Trend charts</strong> for visits, clicks and rank</> },
];

/* SurfAI (2026). Same card shell as FindMyLab (fml-panel__card / __banner / __caption),
   so it inherits the sizing, radius and caption type. Links to the case study at /surf2026. */
export default function SurfiPanel() {
  return (
    <a className="project-link fml-panel surfi-panel" href="/surf2026" aria-label="View Surf AI project: sped up team workflows with internal tools and a new site">
      <div className="fml-panel__card">
        <div className="fml-panel__banner surfi-panel__banner" aria-hidden="true">
          <div className="surfi-panel__glow" />
          <img className="surfi-panel__logo" src="/figma-projects/surfi-panel/surf-logo.svg" alt="" />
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
