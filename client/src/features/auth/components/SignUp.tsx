import ButtonPrimary from "@/components/buttons/ButtonPrimary";
import Input from "@/components/form/Input";
import InputPassword from "@/components/form/InputPassword";
import type {
  IRegisterFormType,
  TOnSubmitFormRegister,
} from "@/components/form/Form.type";
import { getActiveUser, registerUser } from "@/services/auth";
import { Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import AuthLayout from "./AuthLayout";

const SignUp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<IRegisterFormType>({ mode: "onSubmit" });

  const navigate = useNavigate();

  const onSubmit: TOnSubmitFormRegister = async (data) => {
    const result = await registerUser({
      name: data.name,
      email: data.email,
      password: data.password,
    });

    if (!result.ok) {
      setError(result.field, {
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
      title="Create Account"
      subtitle="Use your email to create your FinTrack account."
      sideTitle="Welcome Back!"
      sideText="Already have an account? Log in to keep tracking your finances."
      sideActionLabel="Sign In"
      sideActionTo="/login"
      panelFirst
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
        <Input
          name="name"
          type="text"
          placeholder="Name"
          register={register}
          errors={errors.name}
          autoComplete="name"
        />
        <Input
          name="email"
          type="email"
          placeholder="Email"
          register={register}
          errors={errors.email}
          autoComplete="email"
        />
        <InputPassword
          name="password"
          type="password"
          placeholder="Password"
          register={register}
          errors={errors.password}
          autoComplete="new-password"
        />
        <InputPassword
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          register={register}
          errors={errors.confirmPassword}
          autoComplete="new-password"
        />
        <ButtonPrimary
          type="submit"
          textButton={isSubmitting ? "Creating account…" : "Create Account"}
          loading={isSubmitting}
        />
      </form>
    </AuthLayout>
  );
};

export default SignUp;
