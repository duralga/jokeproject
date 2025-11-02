import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import indexRouter from "./routes/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// Настройка EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Статические файлы
app.use(express.static(path.join(__dirname, "public")));

// Логирование запросов
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Маршруты
app.use("/", indexRouter);

// Обработка 404
app.use((req, res) => {
  res.status(404).render("index", {
    title: "Страница не найдена",
    joke: null,
    error: "Запрашиваемая страница не существует."
  });
});

// Запуск сервера
app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Сервер запущен на порту ${port}`);
  console.log(`📱 Откройте: http://localhost:${port}`);
  if (process.env.CODESPACE_NAME) {
    console.log(`🌐 Codespace URL: https://${process.env.CODESPACE_NAME}-${port}.app.github.dev`);
  }
});

export default app;