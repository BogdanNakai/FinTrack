import SignUp from "@/features/auth/components/SignUp";


const SignUpPage = () => {
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <section className="min-[768px]:flex overflow-hidden h-full">
          <SignUp />
        </section>
      </main>
    </>
  );
};

export default SignUpPage;
