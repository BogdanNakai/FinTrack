export interface IUser {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
  passwordSalt?: string;
  /** Legacy plain-text password kept only to migrate old demo accounts. */
  password?: string;
}

export interface IUserPreferences {
  budgetAlerts: boolean;
  goalReminders: boolean;
  currency: "INR" | "USD" | "EUR";
}

export type TAuthField = "name" | "email" | "password" | "confirmPassword";

export type TAuthResult =
  | { ok: true; user: IUser }
  | { ok: false; field: TAuthField; message: string };
