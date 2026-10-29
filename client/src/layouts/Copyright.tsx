import { Link } from "react-router-dom";

const legalLinks = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Use", to: "/terms" },
  { label: "Contact", to: "/contact" },
];

const Copyright = () => {
  return (
    <section data-menu-outside className="border-t border-line bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <div className="flex flex-col items-center justify-between gap-2 py-5 text-muted sm:flex-row">
          <p className="text-xs">
            © {new Date().getFullYear()} FinTrack. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-1">
            {legalLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="block rounded px-3 py-2 text-sm transition duration-200 hover:text-brand-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Copyright;
