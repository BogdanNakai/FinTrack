
// ---------- Errors ----------
export class AppError extends Error {
  constructor(
    message: string,
    public status = 500,
  ) {
    super(message);
    this.name = new.target.name;
  }
}
export class BadRequestError extends AppError {
  constructor(message = "Неправильні дані") {
    super(message, 400);
  }
}
export class UnauthorizedError extends AppError {
  constructor(message = "Потрібен вхід") {
    super(message, 401);
  }
}
export class ForbiddenError extends AppError {
  constructor(message = "Доступ заборонено") {
    super(message, 403);
  }
}
export class NotFoundError extends AppError {
  constructor(message = "Не знайдено") {
    super(message, 404);
  }
}
export class ConflictError extends AppError {
  constructor(message = "Уже існує") {
    super(message, 409);
  }
}

export function isErrnoException(e: unknown): e is NodeJS.ErrnoException {
  if ("code" in (e as any)) return true;
  else return false;
}
