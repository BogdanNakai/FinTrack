import ButtonPrimary from "@/components/buttons/ButtonPrimary";
import Input from "@/components/form/Input";
import InputPassword from "@/components/form/InputPassword";
import ButtonLinkPrimary from "@/components/buttons/ButtonLinkPrimary";
import type {
  IRegisterFormType,
  TOnSubmitFormRegister,
} from "@/components/form/Form.type";
import { getActiveUser, registerUser } from "@/services/auth";
import { Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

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
    <>
      <div className="min-[768px]:flex-[0_0_40%]  max-[768px]:h-auto max-[768px]:py-10 max-w-full px-[20px] bg-[linear-gradient(332.9deg,_#185a4d_29.38%,_#4dd0b1_100%)] max-h-[100%] flex items-center gap-[12px] flex-col justify-center">
        <h2 className="text-4xl text-white text-center">Welcome Back!</h2>
        <p className="text-[14px] leading-[143%] text-white text-center ">
          Log in to manage your finances.
        </p>
        <div className="flex justify-center w-[160px]">
          <ButtonLinkPrimary link="/login" textButton="Sign In" />
        </div>
      </div>
      <div className="flex-1">
        <div className="max-w-[800px] flex justify-center h-full mx-auto px-3.5">
          <div className="w-full max-w-[500px] gap-[20px] h-[100%] py-14 flex flex-col justify-center">
            <p className="text-[32px] text-center font-bold text-ink">
              Create Account
            </p>
            <p className="text-center text-sm text-muted">
              Use your email for registration
            </p>
            <div className="flex justify-center">
              <form
                className="w-[320px]"
                noValidate
                onSubmit={handleSubmit(onSubmit)}
              >
                <div className="grid gap-[20px] place-items-center">
                  <div className="w-full max-w-[300px]">
                    <Input
                      name="name"
                      type="text"
                      placeholder="Name"
                      register={register}
                      errors={errors.name}
                      autoComplete="name"
                    />
                  </div>
                  <div className="w-full max-w-[300px]">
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
                      name="password"
                      type="password"
                      placeholder="Password"
                      register={register}
                      errors={errors.password}
                      autoComplete="new-password"
                    />
                  </div>
                  <div className="w-full max-w-[300px]">
                    <InputPassword
                      name="confirmPassword"
                      type="password"
                      placeholder="Confirm Password"
                      register={register}
                      errors={errors.confirmPassword}
                      autoComplete="new-password"
                    />
                  </div>
                  <div className="flex justify-center w-[160px]">
                    <ButtonPrimary
                      type="submit"
                      textButton={
                        isSubmitting ? "Creating account…" : "Create Account"
                      }
                      loading={isSubmitting}
                    />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
