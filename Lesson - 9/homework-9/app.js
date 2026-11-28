// Домашняя работа 09. Валидация, RegExp и cookie
console.log('Старт! Файл подключён');

// Ваш код — ниже.

//============================================================
function validName(value) 
{
    return /^[^\s]{2,}$/.test(value.trim());
}

function validEmail(value)
{
    return /^[^@]+@[^@]+\.[^@]+$/.test(value);
}

function validPassword(value) 
{
    return /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(value);
}

function validCheck(name, email, password)
{
    if(!validName(name))
    {
        return "Check your name";
    };
    if(!validEmail(email))
    {
        return "Check your email";
    };
    if(!validPassword(password))
    {
        return "Check your password";
    };
    return '';
}

//============================================================

const forms = document.querySelector('#form');
const result = document.querySelector('#result');

forms.addEventListener('submit', (event) => 
{
    event.preventDefault();
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;

    const check = validCheck(name, email, password);
    if(check === "")
    {
        result.textContent = 'All correct';
    }
    else
    {
        result.textContent = check;
    }
})

//===============
const save = document.querySelector('#save');
save.addEventListener('click', () => 
{
    const name = document.querySelector('#name').value;
    document.cookie =
    'guildName=' +
    encodeURIComponent(name) +
    '; Max-Age=3600; Path=/';
})

//===============

function readNameCookie()
{
    const cookies = document.cookie.split('; ')
    let guildCookies;
    for(const c of cookies)
    {
        if(c.startsWith('guildName='))
        {
            guildCookies = c;
        }
    }
    if(guildCookies)
    {
        const name = guildCookies.split('=')[1];
        return document.querySelector('#name').value = decodeURIComponent(name);
    }
    return '';
}

const load = document.querySelector('#load');
load.addEventListener('click', () => 
{
    result.textContent = readNameCookie();
})

//================

const remove = document.querySelector('#remove');
remove.addEventListener('click', () => 
{
    document.cookie = 'guildName=; Max-Age=0; Path=/';
})
