import type { ReactNode } from "react";

interface IFilterBarProps {
  children: ReactNode;
}

export const FilterField = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => <div className={`w-full sm:w-56 ${className}`}>{children}</div>;

const FilterBar = ({ children }: IFilterBarProps) => (
  <div className="flex flex-col gap-3 pb-6 sm:flex-row sm:flex-wrap">
    {children}
  </div>
);

export default FilterBar;
