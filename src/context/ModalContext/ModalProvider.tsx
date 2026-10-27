import { useEffect, useMemo, useState } from "react";
import type {
  ContextProviderProps,
  INotification,
  IModalContextValue,
  ModalEntity,
  ModalMode,
  NotificationType,
} from "../Context.type";
import { ModalContext } from "./useModalContext";

export const ContextProvider = ({ children }: ContextProviderProps) => {
  const [entity, setEntity] = useState<ModalEntity | null>(null);
  const [mode, setMode] = useState<ModalMode>("add");
  const [editId, setEditId] = useState("");
  const [deleteEntity, setDeleteEntity] = useState<ModalEntity | null>(null);
  const [deleteId, setDeleteId] = useState("");
  const [notification, setNotification] = useState<INotification | null>(null);

  const openAddModal = (nextEntity: ModalEntity) => {
    setEntity(nextEntity);
    setMode("add");
    setEditId("");
    setDeleteEntity(null);
    setDeleteId("");
  };

  const openEditModal = (nextEntity: ModalEntity, idRecord: string) => {
    setEntity(nextEntity);
    setMode("edit");
    setEditId(idRecord);
  };

  const closeModal = () => {
    setEntity(null);
    setMode("add");
    setEditId("");
  };

  const openDeleteModal = (nextEntity: ModalEntity, idRecord: string) => {
    setDeleteEntity(nextEntity);
    setDeleteId(idRecord);
  };

  const closeDeleteModal = () => {
    setDeleteEntity(null);
    setDeleteId("");
  };

  const showNotification = (type: NotificationType, text: string) => {
    setNotification({ type, text });
  };

  const dismissNotification = () => setNotification(null);

  useEffect(() => {
    if (!notification) return;

    const timer = window.setTimeout(() => setNotification(null), 3500);

    return () => window.clearTimeout(timer);
  }, [notification]);

  const value = useMemo<IModalContextValue>(
    () => ({
      entity,
      mode,
      editId,
      deleteEntity,
      deleteId,
      notification,
      openAddModal,
      openEditModal,
      closeModal,
      openDeleteModal,
      closeDeleteModal,
      showNotification,
      dismissNotification,
    }),
    [entity, mode, editId, deleteEntity, deleteId, notification],
  );

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
};

export default ContextProvider;
