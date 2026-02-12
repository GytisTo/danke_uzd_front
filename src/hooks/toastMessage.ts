import toast from "react-hot-toast";
import type { ToastOptions } from "react-hot-toast";

type ToastType = "success" | "error" | "warning";

export const toastMessage = (type: ToastType, message: string) => {
  const baseOptions: ToastOptions = {
    position: "top-right",
  };

  switch (type) {
    case "success":
      toast.success(message, baseOptions);
      break;

    case "error":
      toast.error(message, {
        ...baseOptions,
        style: {
          backgroundColor: "#DC2626",
          color: "#FFFFFF",
        },
        icon: "❌",
      });
      break;

    case "warning":
      toast(message, {
        ...baseOptions,
        icon: "⚠️",
        style: {
          backgroundColor: "#F59E0B",
          color: "#FFFFFF",
        },
      });
      break;

    default:
      break;
  }
};
