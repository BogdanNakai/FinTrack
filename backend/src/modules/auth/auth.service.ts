import bcrypt from "bcrypt";
import { AppError, isErrnoException } from "../../shared/errors.js";

export class AthService {
  async registerUser({ data }: any) {
    const passwordHash = bcrypt.hash(data.password, 12);
    const { name, email, password } = data;

    try {
      console.log({ name, email, password, passwordHash });
    } catch (error) {
      // 23505: такий email уже є (колонка email має бути UNIQUE)
      if (isErrnoException(error) && error.code === "23505") {
        throw new AppError("Email уже зареєстрований", 409);
      }
      throw error;
    }
  }
}
