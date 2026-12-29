import { Request, Response } from "express";
import { AthService } from "./auth.service.js";

const athService = new AthService();

export async function register(req: Request, res: Response) {
  const user = await athService.registerUser(req.body);
  res.status(201).json(user);
}
