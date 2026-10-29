import ButtonPrimary from "@/components/buttons/ButtonPrimary";
import Input from "@/components/form/Input";
import InputPassword from "@/components/form/InputPassword";
import type {
  IResetPasswordFormType,
  TOnSubmitFormReset,
} from "@/components/form/Form.type";
import { resetUserPassword } from "@/services/auth";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";

const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<IResetPasswordFormType>({ mode: "onSubmit" });
  const navigate = useNavigate();

  const onSubmit: TOnSubmitFormReset = async (data) => {
    const result = await resetUserPassword(data.email, data.password);

    if (!result.ok) {
      setError(result.field === "email" ? "email" : "password", {
        type: "manual",
        message: result.message,
      });
      return;
    }

    navigate("/login", { replace: true });
  };

  return (
    <AuthLayout
      title="Reset Password"
      subtitle="Choose a new password for your local FinTrack account."
      sideTitle="Local by design"
      sideText="Your accounts, transactions and goals stay in this browser. Nothing is uploaded."
      sideActionLabel="Sign In"
      sideActionTo="/login"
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
          name="password"
          type="password"
          placeholder="New Password"
          register={register}
          errors={errors.password}
          autoComplete="new-password"
        />
        <InputPassword
          name="confirmPassword"
          type="password"
          placeholder="Confirm New Password"
          register={register}
          errors={errors.confirmPassword}
          autoComplete="new-password"
        />
        <ButtonPrimary
          type="submit"
          textButton={isSubmitting ? "Resetting…" : "Reset Password"}
          loading={isSubmitting}
        />
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;
