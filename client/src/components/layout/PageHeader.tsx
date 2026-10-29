import type { ReactNode } from "react";

interface IPageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

const PageHeader = ({ title, subtitle, actions }: IPageHeaderProps) => (
  <div className="flex flex-wrap items-start justify-between gap-4 pb-6">
    <div className="min-w-0">
      <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
      {subtitle ? (
        <p className="mt-1 text-sm text-muted">{subtitle}</p>
      ) : null}
    </div>
    {actions ? (
      <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>
    ) : null}
  </div>
);

export default PageHeader;
