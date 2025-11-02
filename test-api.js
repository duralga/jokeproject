import axios from 'axios';

async function testAPI() {
    try {
        console.log('🔄 Тестируем подключение к API...');
        const response = await axios.get('https://v2.jokeapi.dev/joke/Any?amount=1');
        console.log('✅ API работает!');
        console.log('Данные:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.log('❌ Ошибка подключения к API:');
        console.log('Сообщение:', error.message);
        console.log('Код ошибки:', error.code);
        if (error.response) {
            console.log('Статус:', error.response.status);
        }
    }
}

testAPI();