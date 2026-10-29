import type { ReactNode } from "react";
import Copyright from "@/layouts/Copyright";
import Header from "@/layouts/Header";

interface IPageShellProps {
  active: string;
  children: ReactNode;
}

const PageShell = ({ active, children }: IPageShellProps) => (
  <>
    <Header active={active} />
    <main id="main-content" tabIndex={-1} className="flex-1">
      <section className="py-8 md:py-10">
        <div className="container">{children}</div>
      </section>
    </main>
    <Copyright />
  </>
);

export default PageShell;
