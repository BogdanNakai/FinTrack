export function loadConfig() {
  const { PORT = "3000", DATABASE_URL } = process.env;

  if (!DATABASE_URL) {
    throw new Error("Не задано DATABASE_URL у .env");
  }

  return { port: Number(PORT), databaseUrl: DATABASE_URL };
}