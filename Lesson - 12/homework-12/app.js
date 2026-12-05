// Домашняя работа 12. async/await и параллельные задачи
console.log('Старт! Файл подключён');

// Ваш код — ниже.

const load = document.querySelector('#load');
const fail = document.querySelector('#fail');
const result = document.querySelector('#result');
const loading = document.querySelector('#loading');

function delay(value,ms,fail=false)
{
    return new Promise((resolve, reject)=>
    {
        setTimeout(()=>
        {
            if(fail)
            {
                reject(new Error('Сбой'));
            }
            resolve(value);
        },ms);
    });
}

async function loadTeam(name)
{
    return await delay(name, 1000);
}

function loadAll()
{
    return Promise.all([loadTeam('A'), loadTeam('B')]);
}

async function safeLoad()
{
    try
    {
        return await delay('Отряд C', 1000, true);
    }
    catch(e)
    {
        result.textContent = e.message;
    }
}

function inspect()
{
    return Promise.allSettled([delay('A', 1000), delay('B', 1000, true)]);
}

function first()
{
    return Promise.race
        ([
            delay('A', 60),
            delay('B', 10),
        ]);
}

function fallback()
{
    return Promise.any
        ([
            delay('A', 60, true),
            delay('Резерв', 20),
        ]);
}

async function run(fail = false)
{
    try
    {
        if(fail)
        {
            await delay('', 1000, true);
        }
        const team = await loadAll();
        result.textContent = team.join(', ');
    }
    catch(e)
    {
        result.textContent = e.message;
    }
    finally
    {
        loading.textContent = 'Готово';
    }
}

load.addEventListener('click', ()=>
{
    loading.textContent = 'Загрузка...';
    run();
});

fail.addEventListener('click', ()=>
{
    loading.textContent = 'Загрузка...';
    run(true);
});
