import express, { type Express, type Request, type Response } from "express";
import "dotenv/config"; 
import cors from 'cors'
import authRoutes from "./modules/auth/auth.routes.js";
import { errorHandler } from "./shared/errors.js";

export function createApp() {
  const app: Express = express();

  app.use(
    cors({
      origin: "http://localhost:5173",
      credentials: true, // якщо плануєш передавати cookies або авторизаційні заголовки
    }),
  );


  app.use(express.json({ limit: "1mb" }));
  app.use("/auth", authRoutes);
  app.use(errorHandler);

  return app;
}
