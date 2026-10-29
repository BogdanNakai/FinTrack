const encoder = new TextEncoder();

const toHex = (buffer: ArrayBuffer): string =>
  Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

const createSalt = (): string => {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return toHex(bytes.buffer);
};

const hashPassword = async (password: string, salt: string): Promise<string> => {
  const data = encoder.encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);

  return toHex(digest);
};

export const isPasswordHashingAvailable = (): boolean =>
  typeof globalThis.crypto !== "undefined" && "subtle" in globalThis.crypto;

export const createPasswordRecord = async (
  password: string,
): Promise<{ passwordHash: string; passwordSalt: string }> => {
  const passwordSalt = createSalt();
  const passwordHash = await hashPassword(password, passwordSalt);

  return { passwordHash, passwordSalt };
};

export const verifyPassword = async (
  password: string,
  passwordHash: string,
  passwordSalt: string,
): Promise<boolean> => {
  const candidate = await hashPassword(password, passwordSalt);

  return candidate === passwordHash;
};
