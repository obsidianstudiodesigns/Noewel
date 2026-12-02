import React from 'react';

// Full-width editorial brand banner shown between the hero and the About section.
// The image is displayed at its native proportions so the model and the NOEWEL emblem are never cropped.
export const BrandBanner: React.FC = () => {
  return (
    <section aria-label="NOEWEL" className="relative bg-[#1C1A17]">
      <div className="h-px bg-gradient-to-r from-transparent via-[#C9A063]/70 to-transparent" />
      <img
        src="images/noewel-banner.jpg"
        alt="NOEWEL by Marcelle Van Wyk: model in a teal evening gown beside the gold NOEWEL emblem"
        width={1927}
        height={816}
        loading="lazy"
        decoding="async"
        className="block w-full h-auto"
      />
      <div className="h-px bg-gradient-to-r from-transparent via-[#C9A063]/70 to-transparent" />
    </section>
  );
};
