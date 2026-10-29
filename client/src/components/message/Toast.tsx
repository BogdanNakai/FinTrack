import { useContext } from "react";
import ok from "@/assets/icon_ok.svg";
import failed from "@/assets/icon_filed.svg";
import { ModalContext } from "@/context/ModalContext/useModalContext";

const Toast = () => {
  const { notification, dismissNotification } = useContext(ModalContext);
  const isSuccess = notification?.type === "success";

  return (
    <div
      className="pointer-events-none fixed right-4 top-[76px] z-[100] max-w-[min(420px,calc(100vw-2rem))]"
      role="status"
      aria-live="polite"
    >
      {notification ? (
        <div
          className={`pointer-events-auto flex items-start gap-3 rounded-[10px] px-4 py-3 shadow-[0_10px_30px_rgba(2,6,23,0.15)] ${
            isSuccess
              ? "bg-[#DCFCE7] text-[#065F46]"
              : "bg-[#FEE2E2] text-[#7F1D1D]"
          }`}
        >
          <img
            src={isSuccess ? ok : failed}
            alt=""
            aria-hidden="true"
            className="mt-0.5"
          />
          <p className="flex-1 text-sm leading-snug">{notification.text}</p>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={dismissNotification}
            className="-mr-2 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg leading-none opacity-70 transition hover:bg-black/5 hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
          >
            ×
          </button>
        </div>
      ) : null}
    </div>
  );
};

export default Toast;
