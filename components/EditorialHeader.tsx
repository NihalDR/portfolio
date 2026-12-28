import React from 'react';

interface EditorialHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  inverted?: boolean;
  action?: React.ReactNode;
}

/**
 * Publication-style section opener with blueprint index marker,
 * bold Libre Bodoni display title, and horizontal rule.
 */
const EditorialHeader: React.FC<EditorialHeaderProps> = ({
  index,
  label,
  title,
  description,
  inverted = false,
  action,
}) => {
  const ruleColor = inverted ? 'border-paper/25' : 'border-ink';
  const labelColor = inverted ? 'text-accent-soft' : 'text-accent';
  const titleColor = inverted ? 'text-paper' : 'text-ink';
  const descColor = inverted ? 'text-paper/80' : 'text-ink-soft';

  return (
    <div className={`border-b-4 ${ruleColor} pb-5`}>
      <div className="mb-3 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em]">
        <span className={`tabular-nums ${labelColor}`}>{index}</span>
        <span aria-hidden="true" className={`inline-block h-[3px] w-8 ${inverted ? 'bg-paper/40' : 'bg-ink'}`} />
        <span className={inverted ? 'text-paper/80' : 'text-ink-soft'}>{label}</span>
      </div>

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className={`font-display text-[2.25rem] font-bold leading-[1.02] tracking-[-0.025em] sm:text-[2.85rem] lg:text-[3.15rem] ${titleColor}`}>
            {title}
          </h2>
          {description ? (
            <p className={`mt-3 max-w-[62ch] text-[1rem] leading-[1.7] ${descColor}`}>
              {description}
            </p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  );
};

export default EditorialHeader;
