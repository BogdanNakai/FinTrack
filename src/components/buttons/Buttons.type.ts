import type { ModalEntity } from "@/context/Context.type";

export interface IButtonProps {
  type?: "submit" | "reset" | "button";
  textButton?: string;
  link?: string;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

export interface IButtonPaginations {
  quantityCount: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export interface IButtonActionsProps {
  idRecord: string;
  entity: ModalEntity;
}

export interface IButtonPrimaryActionsProps extends IButtonProps {
  entity: ModalEntity;
}
