import { createContext } from "react";
import type { IModalContextValue } from "../Context.type";

export const ModalContext = createContext<IModalContextValue>({
  entity: null,
  mode: "add",
  editId: "",
  deleteEntity: null,
  deleteId: "",
  notification: null,
  openAddModal: () => undefined,
  openEditModal: () => undefined,
  closeModal: () => undefined,
  openDeleteModal: () => undefined,
  closeDeleteModal: () => undefined,
  showNotification: () => undefined,
  dismissNotification: () => undefined,
});
