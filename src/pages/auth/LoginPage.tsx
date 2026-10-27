import Login from "@/features/auth/components/Login";


const LoginPage = () => {
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <section className="min-[768px]:flex overflow-hidden h-full">
          <Login />
        </section>
      </main>
    </>
  );
};

export default LoginPage;
