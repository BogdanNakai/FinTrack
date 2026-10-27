import ButtonPrimary from "@/components/buttons/ButtonPrimary";
import ButtonSecondary from "@/components/buttons/ButtonSecondary";
import InputPassword from "@/components/form/InputPassword";
import type { IChangePasswordFormType } from "@/components/form/Form.type";
import Modal from "@/components/modal/Modal";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import { changeUserPassword } from "@/services/auth";
import type { IUser } from "@/types/user.types";
import { useContext } from "react";
import { useForm } from "react-hook-form";

interface IChangePasswordModalProps {
  user: IUser;
  onClose: () => void;
}

const ChangePasswordModal = ({
  user,
  onClose,
}: IChangePasswordModalProps) => {
  const { showNotification } = useContext(ModalContext);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<IChangePasswordFormType>({ mode: "onSubmit" });

  const onSubmit = async (data: IChangePasswordFormType) => {
    const result = await changeUserPassword(
      user.id,
      data.currentPassword,
      data.password,
    );

    if (!result.ok) {
      setError("currentPassword", {
        type: "manual",
        message: result.message,
      });
      return;
    }

    showNotification("success", "Password changed successfully!");
    onClose();
  };

  return (
    <Modal title="Change Password" onClose={onClose} widthClass="max-w-[480px]">
      <form
        className="grid grid-cols-1 gap-3.5"
        onSubmit={handleSubmit(onSubmit)}
      >
        <InputPassword
          name="currentPassword"
          type="password"
          placeholder="Current Password"
          register={register}
          errors={errors.currentPassword}
          autoComplete="current-password"
          enforceComplexity={false}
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
        <div className="flex items-center justify-end gap-3 pt-1">
          <ButtonSecondary
            type="button"
            textButton="Cancel"
            onClick={onClose}
          />
          <ButtonPrimary
            type="submit"
            textButton={isSubmitting ? "Saving…" : "Save"}
            disabled={isSubmitting}
            loading={isSubmitting}
          />
        </div>
      </form>
    </Modal>
  );
};

export default ChangePasswordModal;
