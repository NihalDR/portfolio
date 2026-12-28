import React, { useCallback, useRef } from 'react';

type SurfaceVariant = 'chrome' | 'surface' | 'subtle' | 'sheet';

interface GlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SurfaceVariant;
  rim?: boolean;
  spotlight?: boolean;
  children: React.ReactNode;
}

const VARIANT_CLASS: Record<SurfaceVariant, string> = {
  chrome: 'lg-chrome',
  surface: 'lg-surface',
  subtle: 'lg-subtle',
  sheet: 'lg-sheet',
};

/**
 * Reusable Liquid Glass surface primitive (React 19 — no forwardRef).
 * Pointer-responsive specular highlight updates CSS custom properties directly
 * on the DOM node to avoid React re-renders on mousemove.
 */
export const GlassSurface: React.FC<GlassSurfaceProps> = ({
  variant = 'surface',
  rim = true,
  spotlight = false,
  className = '',
  onPointerMove,
  children,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (spotlight && ref.current) {
        const rect = ref.current.getBoundingClientRect();
        ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }
      onPointerMove?.(e);
    },
    [spotlight, onPointerMove]
  );

  const classes = [
    VARIANT_CLASS[variant],
    rim ? 'lg-rim' : '',
    spotlight ? 'lg-spotlight' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={ref}
      onPointerMove={spotlight ? handlePointerMove : onPointerMove}
      className={classes}
      {...rest}
    >
      {children}
    </div>
  );
};

interface SectionHeadingProps {
  title: string;
  description?: string;
  trailing?: React.ReactNode;
}

/**
 * Restrained open-canvas editorial section heading.
 * Keeps glass surfaces rare so typography breathes directly over the atmosphere.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  description,
  trailing,
}) => (
  <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
    <div className="max-w-xl">
      <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.45rem] sm:leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-[0.98rem] leading-[1.65] text-muted">
          {description}
        </p>
      ) : null}
    </div>
    {trailing ? <div className="shrink-0">{trailing}</div> : null}
  </div>
);
