import React from 'react';

/**
 * CloudSkyLayer renders authentic, photorealistic distant clouds floating far away
 * across the Himalayan sky above Sagarmatha Himal Darsan Boarding School.
 *
 * Realism & Distance Principles:
 * - 100% photographic cloud textures extracted directly from the school courtyard photograph.
 * - Low-profile vertical scale (delicate, thin horizontal strata) placing the clouds miles away on the distant horizon.
 * - Multi-depth parallax: distant horizon cloud banks (180s crawl) and ultra-distant high cirrus wisps (240s crawl).
 * - Atmospheric aerial perspective with delicate cerulean haze and soft depth-of-field blending.
 * - Zero artificial vector shapes or synthetic geometric bubbles.
 */
export const CloudSkyLayer: React.FC = () => {
  return (
    <div
      className="absolute top-0 left-0 right-0 h-[26%] pointer-events-none overflow-hidden select-none z-10"
      style={{
        // Soft atmospheric feathering so distant clouds melt into the sky and stay clear of rooflines
        maskImage:
          'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 50%, rgba(0,0,0,0.3) 80%, rgba(0,0,0,0) 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 50%, rgba(0,0,0,0.3) 80%, rgba(0,0,0,0) 100%)',
      }}
      aria-hidden="true"
    >
      {/* =========================================================================
          LAYER 1: High-Altitude Distant Cirrus Wisps (210s slow crawl)
          Photographic high-altitude wisps floating deep in the background
          ========================================================================= */}
      <div className="absolute top-1 left-0 w-[200%] h-[45%] flex animate-cloud-drift-distant opacity-45 pointer-events-none">
        <div
          className="w-1/2 h-full bg-repeat-x bg-contain bg-top filter brightness-125 blur-[0.4px]"
          style={{
            backgroundImage: `url('/assets/aistudio/seamless_real_clouds.png')`,
            backgroundSize: '1200px 100%',
          }}
        />
        <div
          className="w-1/2 h-full bg-repeat-x bg-contain bg-top filter brightness-125 blur-[0.4px]"
          style={{
            backgroundImage: `url('/assets/aistudio/seamless_real_clouds.png')`,
            backgroundSize: '1200px 100%',
          }}
        />
      </div>

      {/* =========================================================================
          LAYER 2: Distant Horizon Cloud Bank (160s gentle drift)
          Main photorealistic pure white distant clouds floating along the valley horizon
          ========================================================================= */}
      <div className="absolute bottom-2 left-0 w-[200%] h-[65%] flex animate-cloud-drift-wispy opacity-75 pointer-events-none">
        <div
          className="w-1/2 h-full bg-repeat-x bg-contain bg-bottom filter brightness-135"
          style={{
            backgroundImage: `url('/assets/aistudio/seamless_real_clouds.png')`,
            backgroundSize: '1200px 100%',
          }}
        />
        <div
          className="w-1/2 h-full bg-repeat-x bg-contain bg-bottom filter brightness-135"
          style={{
            backgroundImage: `url('/assets/aistudio/seamless_real_clouds.png')`,
            backgroundSize: '1200px 100%',
          }}
        />
      </div>
    </div>
  );
};
