import { getStorage, removeStorage, setStorage } from "./localStorage";
import { emitAuthChange } from "./authEvents";
import {
  createPasswordRecord,
  isPasswordHashingAvailable,
  verifyPassword,
} from "./password";
import { STORAGE_KEYS } from "./storageKeys";
import type { IUser, TAuthResult } from "@/types/user.types";
import { createId } from "@/utils/id";

const { USERS, ACTIVE_USER_ID } = STORAGE_KEYS;

const CRYPTO_UNAVAILABLE =
  "Secure password storage is unavailable. Open FinTrack over HTTPS or localhost.";

export const getUsers = (): IUser[] => {
  const users = getStorage<IUser[]>(USERS, []);

  return Array.isArray(users) ? users : [];
};

export const saveUsers = (users: IUser[]): void => setStorage(USERS, users);

export const getActiveUser = (): IUser | null => {
  const userId = getStorage<string>(ACTIVE_USER_ID, "");

  if (!userId) return null;

  return getUsers().find((user) => user.id === userId) ?? null;
};

const normalizeEmail = (email: string) => email.trim().toLowerCase();

const isLegacyUser = (user: IUser) =>
  !user.passwordHash && Boolean(user.password);

const upgradeLegacyUser = async (
  user: IUser,
  password: string,
): Promise<IUser> => {
  const passwordRecord = await createPasswordRecord(password);
  const upgradedUser: IUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    ...passwordRecord,
  };
  const users = getUsers().map((item) =>
    item.id === user.id ? upgradedUser : item,
  );

  saveUsers(users);
  console.log(password);
  

  return upgradedUser;
};

export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
}): Promise<TAuthResult> => {
  if (!isPasswordHashingAvailable()) {
    return { ok: false, field: "password", message: CRYPTO_UNAVAILABLE };
  }

  const users = getUsers();
  const email = normalizeEmail(data.email);

  if (users.some((user) => normalizeEmail(user.email) === email)) {
    return {
      ok: false,
      field: "email",
      message: "A user with this email address already exists",
    };
  }

  const passwordRecord = await createPasswordRecord(data.password);
  const user: IUser = {
    id: createId("user"),
    name: data.name.trim(),
    email: data.email.trim(),
    ...passwordRecord,
  };

  saveUsers([...users, user]);
  setStorage(ACTIVE_USER_ID, user.id);
  emitAuthChange();

  return { ok: true, user };
};

export const loginUser = async (
  email: string,
  password: string,
): Promise<TAuthResult> => {
  const user = getUsers().find(
    (item) => normalizeEmail(item.email) === normalizeEmail(email),
  );

  if (!user) {
    return { ok: false, field: "email", message: "User not found" };
  }

  let authenticatedUser = user;

  if (isLegacyUser(user)) {
    if (user.password !== password) {
      return { ok: false, field: "password", message: "Incorrect password" };
    }

    if (isPasswordHashingAvailable()) {
      authenticatedUser = await upgradeLegacyUser(user, password);
    }
  } else if (
    !isPasswordHashingAvailable() ||
    !user.passwordHash ||
    !user.passwordSalt ||
    !(await verifyPassword(password, user.passwordHash, user.passwordSalt))
  ) {
    return {
      ok: false,
      field: "password",
      message: isPasswordHashingAvailable()
        ? "Incorrect password"
        : CRYPTO_UNAVAILABLE,
    };
  }

  setStorage(ACTIVE_USER_ID, authenticatedUser.id);
  emitAuthChange();

  return { ok: true, user: authenticatedUser };
};

export const resetUserPassword = async (
  email: string,
  password: string,
): Promise<TAuthResult> => {
  if (!isPasswordHashingAvailable()) {
    return { ok: false, field: "password", message: CRYPTO_UNAVAILABLE };
  }

  const users = getUsers();
  const user = users.find(
    (item) => normalizeEmail(item.email) === normalizeEmail(email),
  );

  if (!user) {
    return { ok: false, field: "email", message: "User not found" };
  }

  const passwordRecord = await createPasswordRecord(password);
  const updatedUser: IUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    ...passwordRecord,
  };

  saveUsers(users.map((item) => (item.id === user.id ? updatedUser : item)));

  return { ok: true, user: updatedUser };
};

export const changeUserPassword = async (
  userId: string,
  currentPassword: string,
  newPassword: string,
): Promise<TAuthResult> => {
  if (!isPasswordHashingAvailable()) {
    return { ok: false, field: "password", message: CRYPTO_UNAVAILABLE };
  }

  const users = getUsers();
  const user = users.find((item) => item.id === userId);

  if (!user) {
    return { ok: false, field: "password", message: "User not found" };
  }

  const passwordMatches = isLegacyUser(user)
    ? user.password === currentPassword
    : Boolean(
        user.passwordHash &&
          user.passwordSalt &&
          (await verifyPassword(
            currentPassword,
            user.passwordHash,
            user.passwordSalt,
          )),
      );

  if (!passwordMatches) {
    return {
      ok: false,
      field: "password",
      message: "Current password is incorrect",
    };
  }

  const passwordRecord = await createPasswordRecord(newPassword);
  const updatedUser: IUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    ...passwordRecord,
  };

  saveUsers(users.map((item) => (item.id === user.id ? updatedUser : item)));

  return { ok: true, user: updatedUser };
};

export const updateUserProfile = (
  userId: string,
  data: { name: string; email: string },
): TAuthResult => {
  const users = getUsers();
  const user = users.find((item) => item.id === userId);

  if (!user) {
    return { ok: false, field: "email", message: "User not found" };
  }

  const email = normalizeEmail(data.email);
  const emailTaken = users.some(
    (item) => item.id !== userId && normalizeEmail(item.email) === email,
  );

  if (emailTaken) {
    return {
      ok: false,
      field: "email",
      message: "A user with this email address already exists",
    };
  }

  const updatedUser: IUser = {
    ...user,
    name: data.name.trim(),
    email: data.email.trim(),
  };

  saveUsers(users.map((item) => (item.id === userId ? updatedUser : item)));

  return { ok: true, user: updatedUser };
};

export const logoutUser = (): void => {
  removeStorage(ACTIVE_USER_ID);
  emitAuthChange();
};
