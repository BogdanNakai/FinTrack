import ButtonLinkPrimary from "@/components/buttons/ButtonLinkPrimary";
import ButtonPrimary from "@/components/buttons/ButtonPrimary";
import Input from "@/components/form/Input";
import InputPassword from "@/components/form/InputPassword";
import type {
  ILoginFormType,
  TOnSubmitFormLogin,
} from "@/components/form/Form.type";
import { getActiveUser, loginUser } from "@/services/auth";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<ILoginFormType>({ mode: "onSubmit" });

  const navigate = useNavigate();

  const onSubmit: TOnSubmitFormLogin = async (data) => {
    const result = await loginUser(data.email, data.password);

    if (!result.ok) {
      setError(result.field === "email" ? "email" : "password", {
        type: "manual",
        message: result.message,
      });
      return;
    }

    navigate("/dashboard", { replace: true });
  };

  if (getActiveUser()) {
    return <Navigate replace to="/dashboard" />;
  }

  return (
    <>
      <div className="flex-[0_0_100%]">
        <div className="max-w-[800px] h-full mx-auto px-3.5">
          <div className="min-[768px]:w-[60%] gap-[20px] h-[100%] py-14 flex flex-col justify-center">
            <p className="text-[32px] text-center font-bold text-ink">
              Sign in to FinTrack
            </p>
            <p className="text-center text-sm text-muted">Use your account</p>
            <div className="flex justify-center">
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="w-[300px]"
              >
                <div className="grid gap-[20px] place-items-center">
                  <div className="w-full max-w-[320px]">
                    <Input
                      name="email"
                      type="email"
                      placeholder="Email"
                      register={register}
                      errors={errors.email}
                      autoComplete="email"
                    />
                  </div>
                  <div className="w-full max-w-[300px]">
                    <InputPassword
                      type="password"
                      name="password"
                      placeholder="Password"
                      register={register}
                      errors={errors.password}
                      autoComplete="current-password"
                    />
                  </div>
                  <div>
                    <Link
                      to="/forgot-password"
                      className="inline-flex min-h-11 items-center px-2 text-sm text-muted transition hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                    >
                      Forgot your password?
                    </Link>
                  </div>
                  <div className="flex justify-center w-[160px]">
                    <ButtonPrimary
                      type="submit"
                      textButton={isSubmitting ? "Signing in…" : "Sign In"}
                      loading={isSubmitting}
                    />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="min-[768px]:flex-[0_0_40%] min-[768px]:-translate-x-full max-[768px]:h-auto max-[768px]:py-10 max-w-full px-[20px] bg-[linear-gradient(332.9deg,_#185a4d_29.38%,_#4dd0b1_100%)] max-h-[100%] flex items-center gap-[12px] flex-col justify-center">
        <h2 className="text-4xl text-white text-center">Hello, Friend!</h2>
        <p className="text-[14px] leading-[143%] text-white text-center ">
          Enter your personal details and start your journey with FinTrack
        </p>
        <div className="flex justify-center w-[160px]">
          <ButtonLinkPrimary link="/sign-up" textButton="Sign Up" />
        </div>
      </div>
    </>
  );
};

export default Login;
