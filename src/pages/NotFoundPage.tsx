import PageShell from "@/components/layout/PageShell";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <PageShell active="">
      <div className="mx-auto flex min-h-[50vh] max-w-[520px] flex-col items-center justify-center gap-4 py-12 text-center">
        <p className="text-6xl font-bold leading-none text-brand-strong">404</p>
        <h1 className="text-2xl font-semibold text-ink">Page not found</h1>
        <p className="text-sm leading-relaxed text-muted">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/dashboard"
          className="mt-2 rounded-lg bg-brand-strong px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#065f46] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2"
        >
          Back to dashboard
        </Link>
      </div>
    </PageShell>
  );
};

export default NotFoundPage;
