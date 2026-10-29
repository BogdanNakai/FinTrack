import type {
  UseFormRegister,
  FieldValues,
  Path,
  FieldError,
  Control,
} from "react-hook-form";

export interface ILoginFormType {
  email: string;
  password: string;
}

export interface IRegisterFormType {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface IResetPasswordFormType {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface IProfileFormType {
  name: string;
  email: string;
}

export interface IChangePasswordFormType {
  currentPassword: string;
  password: string;
  confirmPassword: string;
}

export interface IInput<T extends FieldValues> {
  type?: string;
  placeholder?: string;
  name: Path<T>;
  register: UseFormRegister<T>;
  errors?: FieldError | undefined;
  autoComplete?: string;
}

export interface IDataInput<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  placeholder?: string;
  includeTime?: boolean;
  validate?: (value: string, formValues: T) => true | string;
}

export interface IPopapInput<T extends FieldValues> {
  register: UseFormRegister<T>;
  name: Path<T>;
  placeholder: string;
  type: string;
  errors?: FieldError | undefined;
  autoComplete?: string;
}

export interface IMoneyInput<T extends FieldValues> {
  register: UseFormRegister<T>;
  name: Path<T>;
  placeholder: string;
  type: string;
  errors?: FieldError | undefined;
  isExpense?: boolean;
}

export interface IMonthInput {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  label?: string;
}

export interface IFormInputMonth<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  errors?: FieldError | undefined;
}

export interface ISelectOption {
  value: string;
  label: string;
}

export interface SelectFilterProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  control: Control<T>;
  options: ReadonlyArray<ISelectOption>;
  errors?: FieldError | undefined;
}

export type TOnSubmitFormRegister = (
  data: IRegisterFormType,
) => void | Promise<void>;

export type TOnSubmitFormLogin = (
  data: ILoginFormType,
) => void | Promise<void>;

export type TOnSubmitFormReset = (
  data: IResetPasswordFormType,
) => void | Promise<void>;
