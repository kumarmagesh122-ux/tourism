interface BrandLogoProps {
  /** Select logo artwork tuned for dark or light surfaces */
  variant?: 'dark' | 'light' | 'mark' | 'tile';
  /** When true, displays compact mark on small mobile (<640px) and full horizontal lockup on sm+ */
  responsive?: boolean;
  className?: string;
}

/**
 * Official WhereTo brand logo component rendering transparent PNG assets with
 * preserved aspect ratio (object-contain) and zero distortion.
 */
export function BrandLogo({
  variant = 'dark',
  responsive = false,
  className = 'h-9 sm:h-10 w-auto',
}: BrandLogoProps) {
  if (responsive) {
    const fullSrc = variant === 'light' ? '/whereto-logo-light.png' : '/whereto-logo-dark.png';
    return (
      <>
        <img
          src="/whereto-mark.png"
          alt="WhereTo"
          className="sm:hidden h-8 w-auto object-contain select-none shrink-0"
          draggable={false}
        />
        <img
          src={fullSrc}
          alt="WhereTo — Airways, Railways & Roadways"
          className={`hidden sm:block object-contain select-none shrink-0 ${className}`}
          draggable={false}
        />
      </>
    );
  }

  const srcMap = {
    dark: '/whereto-logo-dark.png',
    light: '/whereto-logo-light.png',
    mark: '/whereto-mark.png',
    tile: '/favicon.png',
  } as const;

  return (
    <img
      src={srcMap[variant]}
      alt="WhereTo"
      className={`object-contain select-none shrink-0 ${className}`}
      draggable={false}
    />
  );
}
