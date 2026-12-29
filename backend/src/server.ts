import { createApp } from "./app.js";
import { loadConfig } from "./shared/config.js";

function startServer() {
  const config = loadConfig();
  const app = createApp();

  const server = app.listen(config.port, () => {
    console.log(`Сервер працює: http://localhost:${config.port}`);
  });

  server.on("error", (error) => {
    console.error("Не вдалося запустити сервер:", error.message);
    process.exit(1);
  });
}

startServer();



