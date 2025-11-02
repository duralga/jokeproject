// controllers/jokeController.js

import { fetchRandomJoke } from "../services/jokeService.js";

// Контроллер для главной страницы
export async function getJokePage(req, res) {
  try {
    // 1. Звоним нашему "рабочему" (jokeService) и просим дать шутку
    const joke = await fetchRandomJoke();

    // 2. Отправляем данные в "комнату презентаций" (index.ejs)
    res.render("index", {
      title: "Случайная Шутка",
      joke: joke, // Передаем объект с шуткой
      error: null, // Ошибок пока нет
    });

  } catch (error) {
    // 3. Если что-то пошло не так (например, API не работает)
    console.error("Ошибка контроллера:", error.message);

    // Отправляем пользователя на ту же страницу, но с сообщением об ошибке
    res.render("index", {
      title: "Ошибка",
      joke: null,
      error: error.message, // Передаем текст ошибки
    });
  }
}