import ForgotPassword from "@/features/auth/components/ForgotPassword";

const ForgotPasswordPage = () => {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="min-[768px]:flex overflow-hidden h-full">
        <ForgotPassword />
      </section>
    </main>
  );
};

export default ForgotPasswordPage;
