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
import AuthLayout from "./AuthLayout";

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
    <AuthLayout
      title="Sign in to FinTrack"
      subtitle="Use your account to continue."
      sideTitle="Hello, Friend!"
      sideText="New to FinTrack? Create an account and start tracking your money today."
      sideActionLabel="Sign Up"
      sideActionTo="/sign-up"
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
        <Input
          name="email"
          type="email"
          placeholder="Email"
          register={register}
          errors={errors.email}
          autoComplete="email"
        />
        <InputPassword
          type="password"
          name="password"
          placeholder="Password"
          register={register}
          errors={errors.password}
          autoComplete="current-password"
        />
        <div className="flex justify-center">
          <Link
            to="/forgot-password"
            className="inline-flex min-h-11 items-center rounded px-2 text-sm text-muted transition hover:text-brand-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2"
          >
            Forgot your password?
          </Link>
        </div>
        <ButtonPrimary
          type="submit"
          textButton={isSubmitting ? "Signing in…" : "Sign In"}
          loading={isSubmitting}
        />
      </form>
    </AuthLayout>
  );
};

export default Login;
