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
}) => <div className={`w-full sm:w-auto sm:flex-1 sm:max-w-80 ${className}`}>{children}</div>;

const FilterBar = ({ children }: IFilterBarProps) => (
  <div className="flex flex-col gap-3 pb-6 sm:flex-row sm:flex-wrap sm:items-start">
    {children}
  </div>
);

export default FilterBar;
