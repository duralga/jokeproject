import axios from "axios";

const API_URL = "https://v2.jokeapi.dev/joke/Any";

/**
 * Получение случайной шутки из JokeAPI
 */
export async function fetchRandomJoke() {
  try {
    console.log('🔄 Запрос к JokeAPI...');
    
    const response = await axios.get(API_URL, {
      timeout: 10000,
      params: {
        amount: 1,
        lang: 'en',
        type: 'single,twopart',
        safe: true
      }
    });

    console.log('✅ Ответ от API получен, статус:', response.status);

    const jokeData = response.data;

    // Проверяем, пришла ли ошибка от API
    if (jokeData.error) {
      throw new Error(jokeData.message || "Ошибка API");
    }

    // Форматируем данные для шаблона
    if (jokeData.type === "twopart") {
      return {
        type: "twopart",
        setup: jokeData.setup,
        delivery: jokeData.delivery,
        category: jokeData.category,
        safe: jokeData.safe,
        id: jokeData.id
      };
    } else {
      return {
        type: "single", 
        joke: jokeData.joke,
        category: jokeData.category,
        safe: jokeData.safe,
        id: jokeData.id
      };
    }

  } catch (error) {
    console.error('❌ Ошибка при запросе к API:', error.message);
    
    if (error.code === 'ENOTFOUND') {
      throw new Error("Проблемы с интернет-соединением. Проверьте подключение к интернету.");
    } else if (error.code === 'ECONNABORTED') {
      throw new Error("Превышено время ожидания ответа от сервера шуток.");
    } else if (error.response) {
      throw new Error(`Ошибка API: ${error.response.status} - ${error.response.statusText}`);
    } else {
      throw new Error(`Не удалось подключиться к сервису шуток: ${error.message}`);
    }
  }
}