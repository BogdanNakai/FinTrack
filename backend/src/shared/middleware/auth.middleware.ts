import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { AppError } from "../errors.js";

export function AuthValidate(schema: z.ZodType) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
		 const { fieldErrors } = z.flattenError(result.error);		 
      return next(new AppError("Check the form fields", 400, fieldErrors));
    }
    req.body = result.data;
    next();
  };
}
