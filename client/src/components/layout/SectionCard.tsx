import type { ReactNode } from "react";

interface ISectionCardProps {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

const SectionCard = ({
  title,
  subtitle,
  action,
  children,
  className = "",
  bodyClassName = "p-4 md:p-6",
}: ISectionCardProps) => (
  <div className={`card ${className}`}>
    {title || action ? (
      <div className="flex flex-wrap items-start justify-between gap-3 px-4 pt-4 md:px-6 md:pt-6">
        <div>
          {title ? (
            <h2 className="text-lg font-semibold tracking-tight text-ink">
              {title}
            </h2>
          ) : null}
          {subtitle ? (
            <p className="mt-1 text-sm text-muted">{subtitle}</p>
          ) : null}
        </div>
        {action}
      </div>
    ) : null}
    <div className={bodyClassName}>{children}</div>
  </div>
);

export default SectionCard;
