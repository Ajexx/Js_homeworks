// Домашняя работа 11. Асинхронность и Promise
console.log('Старт! Файл подключён');

// Ваш код — ниже.

const success = document.querySelector('#success');
const failure = document.querySelector('#failure');
const retry = document.querySelector('#retry');
const resultButton = document.querySelector('#result'); // Назвал его так чтобы он не конфликтовал с переменной result в функции runOrder
const loading = document.querySelector('#loading');

function wait(ms)
{
    const prom = new Promise((resolve) => 
    {
        setTimeout(() => resolve('Заказ готов'), ms);
    });
    return prom;
}

function order(state = false)
{
    const prom = new Promise((resolve, reject) => 
    {
        if (state)
        {
            setTimeout(() => reject(new Error('Нет товара')), 40);
        }
        else
        {
            wait(40).then((result) => resolve(result));
        }
    });
    return prom;
}

function double(value)
{
    const prom = new Promise((resolve) => 
    {
        setTimeout(() => resolve(value * 2), 1000);
    });
    return prom;
}

function runOrder(state = false)
{
    resultButton.value = '';
    loading.textContent = 'Загрузка...';
    const prom = order(state)
        .then((result) => 
        {
            resultButton.value = result;
        })
        .catch((error) => 
        {
            resultButton.value = error.message;
        })
        .finally(() => 
        {
            loading.textContent = 'Готово';
        });
    return prom;
}

// Обработчики событий для кнопок

success.addEventListener('click', () => 
{
    runOrder(false);
});

failure.addEventListener('click', () => 
{
    runOrder(true);
});

retry.addEventListener('click', () => 
{
    runOrder(false);
});
