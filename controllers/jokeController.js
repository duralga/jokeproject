import { fetchRandomJoke } from "../services/jokeService.js";

/**
 * Контроллер для главной страницы со шуткой
 */
export async function getJokePage(req, res) {
  try {
    console.log('🎭 Запрос новой шутки...');
    const joke = await fetchRandomJoke();
    
    console.log('✅ Шутка получена:', {
      type: joke.type,
      category: joke.category,
      id: joke.id
    });

    res.render("index", {
      title: "Случайная Шутка",
      joke: joke,
      error: null,
    });

  } catch (error) {
    console.error("❌ Ошибка в контроллере:", error.message);
    
    res.render("index", {
      title: "Ошибка",
      joke: null,
      error: error.message,
    });
  }
}