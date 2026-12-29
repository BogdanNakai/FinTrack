import type { RequestHandler, Response } from "express";
import bcrypt from "bcrypt";

// ---------- Response ----------
export class ApiResponse {
  static ok<T>(res: Response, data: T) {
    return res.status(200).json({ data });
  }
  static created<T>(res: Response, data: T) {
    return res.status(201).json({ data });
  }
  static noContent(res: Response) {
    return res.status(204).end();
  }
}

// ---------- Reqest List ----------
export const requestLogger: RequestHandler = (req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(
      `${req.method} ${req.path} ${res.statusCode} ${Date.now() - start}ms`,
    );
  });
  next();
};

// ---------- Passwords ----------
export class Password {
  static hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, 12);
  }
  static verify(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash);
  }
}

// ---------- Validators ----------
export class Validator {
  static isEmail(value: unknown): value is string {
    return (
      typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    );
  }
  static hasLength(value: unknown, min: number, max = 255): value is string {
    return (
      typeof value === "string" && value.length >= min && value.length <= max
    );
  }
  static isPositiveNumber(value: unknown): value is number {
    return typeof value === "number" && Number.isFinite(value) && value > 0;
  }
}

// ---------- Pagination ----------
export function paginate<T>(items: T[], page = 1, limit = 10) {
  const safePage = Math.max(1, Math.floor(page) || 1);
  const safeLimit = Math.min(100, Math.max(1, Math.floor(limit) || 10));
  const start = (safePage - 1) * safeLimit;
  return {
    items: items.slice(start, start + safeLimit),
    page: safePage,
    limit: safeLimit,
    total: items.length,
  };
}

