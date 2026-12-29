import { db } from "../../prisma/db.js";
import { ConflictError } from "../../shared/errors.js";
import { Password } from "../../shared/tookit.js";

interface IRegisterUser {
  name: string;
  email: string;
  password: string;
}

export interface PublicUser {
  id: number;
  email: string;
  username: string;
}

export class AuthService {
  #db = db.orm.public.User;

  async registerUser({
    name,
    email,
    password,
  }: IRegisterUser): Promise<PublicUser> {
    if (await this.#db.where({ email }).first()) {
      throw this.#emailTaken();
    }

    const passwordHash = await Password.hash(password);

    try {
      const user = await this.#db.create({
        email,
        username: name,
        password: passwordHash,
      });

      return { id: user.id, email: user.email, username: user.username };
    } catch (error) {
      if ((error as { sqlState?: string }).sqlState === "23505") {
        throw this.#emailTaken();
      }
      throw error;
    }
  }

  #emailTaken() {
    return new ConflictError("Email is already registered", {
      email: ["Email is already registered"],
    });
  }
}
