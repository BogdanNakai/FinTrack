import ButtonChanges from "@/components/buttons/ButtonChanges";
import ButtonPrimary from "@/components/buttons/ButtonPrimary";
import { getActiveUser } from "@/services/auth";
import type { IUser } from "@/types/user.types";
import { useState } from "react";
import ChangePasswordModal from "../ChangePasswordModal";
import EditProfileModal from "../EditProfileModal";

const UserInfo = () => {
  const [user, setUser] = useState<IUser | null>(() => getActiveUser());
  const [activeModal, setActiveModal] = useState<"profile" | "password" | null>(
    null,
  );

  return (
    <>
      <div className="card flex w-full max-w-[400px] flex-col items-center gap-5 p-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-strong text-2xl font-semibold uppercase text-white">
            {(user?.name ?? "U").slice(0, 1)}
          </div>
          <p className="text-lg font-semibold text-ink">
            {user?.name ?? "User"}
          </p>
          <p className="break-all text-sm text-muted">
            {user?.email ?? "No email available"}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <ButtonPrimary
            type="button"
            textButton="Edit Profile"
            onClick={() => setActiveModal("profile")}
          />
          <ButtonChanges
            type="button"
            textButton="Change Password"
            onClick={() => setActiveModal("password")}
          />
        </div>
        <p className="text-center text-xs leading-relaxed text-muted">
          Your account and records stay in this browser. Nothing is uploaded.
        </p>
      </div>
      {activeModal === "profile" && user ? (
        <EditProfileModal
          user={user}
          onClose={() => setActiveModal(null)}
          onSaved={setUser}
        />
      ) : null}
      {activeModal === "password" && user ? (
        <ChangePasswordModal
          user={user}
          onClose={() => setActiveModal(null)}
        />
      ) : null}
    </>
  );
};

export default UserInfo;
