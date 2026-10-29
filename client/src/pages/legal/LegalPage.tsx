import PageShell from "@/components/layout/PageShell";
import { Link } from "react-router-dom";

export type TLegalPage = "privacy" | "terms" | "contact";

const content: Record<
  TLegalPage,
  { title: string; intro: string; sections: Array<{ heading: string; body: string }> }
> = {
  privacy: {
    title: "Privacy Policy",
    intro:
      "FinTrack stores your financial records locally in your browser. This page explains what is kept and how it is used.",
    sections: [
      {
        heading: "Data we store",
        body: "Your profile, transactions, budgets, goals and preferences are saved in your browser's localStorage. No data leaves your device.",
      },
      {
        heading: "Passwords",
        body: "Passwords are stored as salted SHA-256 hashes, never as plain text. Clearing your browser storage removes them permanently.",
      },
      {
        heading: "Your choices",
        body: "You can export or delete all of your data at any time from the Profile page.",
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    intro:
      "FinTrack is a personal finance tracker provided for informational purposes only.",
    sections: [
      {
        heading: "No financial advice",
        body: "Reports and budgets shown in the app are estimates based on the data you enter. They are not financial advice.",
      },
      {
        heading: "Your responsibility",
        body: "Keep backups of important data by exporting it regularly. Clearing browser storage deletes your records.",
      },
      {
        heading: "Acceptable use",
        body: "Use the app only for lawful personal finance tracking.",
      },
    ],
  },
  contact: {
    title: "Contact",
    intro: "Questions, feedback or bug reports are welcome.",
    sections: [
      {
        heading: "Support",
        body: "Write to support@fintrack.app and include the steps that reproduce the issue.",
      },
      {
        heading: "Feedback",
        body: "Feature requests are reviewed regularly. Tell us which report or budget view would help you most.",
      },
    ],
  },
};

const LegalPage = ({ page }: { page: TLegalPage }) => {
  const pageContent = content[page];

  return (
    <PageShell active="">
      <div className="mx-auto max-w-[800px]">
        <Link
          to="/dashboard"
          className="inline-block pb-6 text-sm font-medium text-brand-strong transition hover:text-[#065f46] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2"
        >
          ← Back to dashboard
        </Link>
        <h1 className="pb-3 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          {pageContent.title}
        </h1>
        <p className="pb-8 text-sm leading-relaxed text-muted">
          {pageContent.intro}
        </p>
        <div className="grid gap-5">
          {pageContent.sections.map((section) => (
            <div key={section.heading} className="card p-5 md:p-6">
              <h2 className="pb-2 text-base font-semibold text-ink">
                {section.heading}
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
};

export default LegalPage;
