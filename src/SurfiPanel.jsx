import React from "react";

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
      </div>
    </a>
  );
}
