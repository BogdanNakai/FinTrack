import ButtonPrimary from "@/components/buttons/ButtonPrimary";
import ButtonSecondary from "@/components/buttons/ButtonSecondary";
import Input from "@/components/form/Input";
import type { IProfileFormType } from "@/components/form/Form.type";
import Modal from "@/components/modal/Modal";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import { updateUserProfile } from "@/services/auth";
import type { IUser } from "@/types/user.types";
import { useContext } from "react";
import { useForm } from "react-hook-form";

interface IEditProfileModalProps {
  user: IUser;
  onClose: () => void;
  onSaved: (user: IUser) => void;
}

const EditProfileModal = ({
  user,
  onClose,
  onSaved,
}: IEditProfileModalProps) => {
  const { showNotification } = useContext(ModalContext);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<IProfileFormType>({
    mode: "onSubmit",
    defaultValues: { name: user.name, email: user.email },
  });

  const onSubmit = (data: IProfileFormType) => {
    const result = updateUserProfile(user.id, data);

    if (!result.ok) {
      setError(result.field === "name" ? "name" : "email", {
        type: "manual",
        message: result.message,
      });
      return;
    }

    onSaved(result.user);
    showNotification("success", "Profile updated successfully!");
    onClose();
  };

  return (
    <Modal title="Edit Profile" onClose={onClose} widthClass="max-w-[480px]">
      <form
        className="grid grid-cols-1 gap-3.5"
        onSubmit={handleSubmit(onSubmit)}
      >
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

export default EditProfileModal;
