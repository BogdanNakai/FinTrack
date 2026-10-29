import type { ReactNode } from "react";

interface ISectionHeadingProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

const SectionHeading = ({
  title,
  subtitle,
  action,
}: ISectionHeadingProps) => (
  <div className="flex flex-wrap items-end justify-between gap-3 pb-4">
    <div>
      <h2 className="text-lg font-semibold tracking-tight text-ink md:text-xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-1 text-sm text-muted">{subtitle}</p> : null}
    </div>
    {action}
  </div>
);

export default SectionHeading;
