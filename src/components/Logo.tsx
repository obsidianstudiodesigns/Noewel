import React from 'react';

interface LogoProps {
  variant?: 'full' | 'mark-only' | 'text-only';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  withImageFallback?: boolean;
}

// Official NOEWEL. logo (extracted from logo.jpg onto a transparent background)
export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  className = '',
  size = 'md',
}) => {
  const heightConfig = {
    sm: 'h-11 sm:h-12',
    md: 'h-16',
    lg: 'h-24 sm:h-28',
    xl: 'h-32 sm:h-40',
  };

  // The source logo is 900x440: wordmark occupies the top ~30%, emblem the bottom ~62%
  const crop = {
    full: { aspect: 'aspect-[900/440]', position: 'object-center' },
    'text-only': { aspect: 'aspect-[900/134]', position: 'object-top' },
    'mark-only': { aspect: 'aspect-[160/272]', position: 'object-bottom' },
  }[variant];

  return (
    <div className={`flex flex-col items-center justify-center select-none shrink-0 ${className}`}>
      <img
        src="images/noewel-logo-v2.png"
        alt="NOEWEL. Professional Makeup & Tanning"
        className={`${heightConfig[size]} ${crop.aspect} w-auto max-w-none shrink-0 object-cover ${crop.position}`}
        draggable={false}
      />
    </div>
  );
};
