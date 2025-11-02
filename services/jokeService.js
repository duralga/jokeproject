// services/jokeService.js
import axios from "axios";

const API_URL = "https://v2.jokeapi.dev/joke/Any";

export async function fetchRandomJoke() {
  try {
    console.log('🔄 Делаем запрос к API...', API_URL);
    
    // Самый простой запрос без параметров
    const response = await axios.get(API_URL);
    
    console.log('✅ Ответ от API получен');

    const jokeData = response.data;

    // Проверяем, пришла ли ошибка от API
    if (jokeData.error) {
      console.log('❌ Ошибка в ответе API:', jokeData);
      throw new Error(jokeData.message || "Ошибка API");
    }

    console.log('Тип шутки:', jokeData.type);
    console.log('Категория:', jokeData.category);

    // Форматируем данные
    if (jokeData.type === "twopart") {
      return {
        type: "twopart",
        setup: jokeData.setup,
        delivery: jokeData.delivery,
        category: jokeData.category
      };
    } else {
      return {
        type: "single", 
        joke: jokeData.joke,
        category: jokeData.category
      };
    }

  } catch (error) {
    console.error('❌ Ошибка в fetchRandomJoke:');
    console.error('Сообщение:', error.message);
    console.error('Код:', error.code);
    
    if (error.response) {
      console.error('Статус ответа:', error.response.status);
    }
    
    // Более информативное сообщение об ошибке
    if (error.code === 'ENOTFOUND') {
      throw new Error("Проблемы с интернет-соединением или DNS");
    } else if (error.response) {
      throw new Error(`Ошибка API: ${error.response.status}`);
    } else {
      throw new Error(`Не удалось подключиться к сервису шуток: ${error.message}`);
    }
  }
}npm run dev