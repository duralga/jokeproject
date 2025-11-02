// index.js

import express from "express";
import indexRouter from "./routes/index.js"; // Импортируем карту маршрутов

const app = express();
const port = 3000;

// 1. Установка EJS как движка шаблонов
app.set("view engine", "ejs");

// 2. Указываем, где лежат статические файлы (CSS, картинки)
app.use(express.static("public"));

// 3. Главный маршрутизатор: все запросы направляем в routes/index.js
app.use("/", indexRouter);

// Запуск сервера
app.listen(port, () => {
  console.log(`Сервер запущен на порту ${port}`);
});