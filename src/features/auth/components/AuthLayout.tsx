import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface IAuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  sideTitle: string;
  sideText: string;
  sideActionLabel: string;
  sideActionTo: string;
  /** Puts the brand panel first on desktop (sign-up screen). */
  panelFirst?: boolean;
}

const AuthLayout = ({
  title,
  subtitle,
  children,
  sideTitle,
  sideText,
  sideActionLabel,
  sideActionTo,
  panelFirst = false,
}: IAuthLayoutProps) => (
  <section className="flex flex-1 flex-col bg-white lg:flex-row">
    <div className="flex flex-1 items-center justify-center px-4 py-10 sm:px-8 lg:py-16">
      <div className="w-full max-w-[380px]">
        <h1 className="text-center text-[28px] font-bold leading-tight tracking-tight text-ink sm:text-[32px]">
          {title}
        </h1>
        <p className="mt-2 text-center text-sm leading-relaxed text-muted">
          {subtitle}
        </p>
        <div className="mt-8">{children}</div>
      </div>
    </div>

    <aside
      className={`flex flex-col items-center justify-center gap-4 bg-[linear-gradient(160deg,_#124b3f_0%,_#0f766e_55%,_#45c4a6_100%)] px-6 py-10 text-center lg:w-[420px] lg:shrink-0 lg:py-16 ${
        panelFirst ? "lg:order-first" : ""
      }`}
    >
      <h2 className="text-3xl font-semibold leading-tight text-white">
        {sideTitle}
      </h2>
      <p className="max-w-[280px] text-sm leading-relaxed text-white/85">
        {sideText}
      </p>
      <Link
        to={sideActionTo}
        className="mt-2 inline-flex min-h-11 w-[180px] items-center justify-center rounded-lg border border-white/60 bg-white/10 px-5 text-sm font-medium text-white transition duration-150 hover:bg-white hover:text-[#0f5f4a] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f5f4a]"
      >
        {sideActionLabel}
      </Link>
    </aside>
  </section>
);

export default AuthLayout;
