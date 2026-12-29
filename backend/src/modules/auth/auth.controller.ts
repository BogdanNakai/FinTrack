import { Request, Response } from "express";
import { AuthService } from "./auth.service.js";

const authService = new AuthService();

export async function register(req: Request, res: Response) {
  const user = await authService.registerUser(req.body);
  res.status(201).json(user);
}
