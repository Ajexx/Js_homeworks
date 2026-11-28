// Домашняя работа 10. JSON и сохранение данных
console.log('Старт! Файл подключён');

// Ваш код — ниже.

const h1 = document.querySelector('h1');
h1.textContent = 'Архив экспедиции';

let currentTeamArray = [];

class Hero
{
    constructor(name, hp)
    {
        this.name = name;
        this.hp = hp;
    }
    toJSON() 
    {
        return { name: this.name, hp: this.hp };
    }
}
const test = new Hero('Ада', 90);
console.log(JSON.stringify(test));

const list = document.querySelector('#list');
const load = document.querySelector('#load');
const result = document.querySelector('#result');
const exportData = document.querySelector('#export');
const save = document.querySelector('#save');
const restore = document.querySelector('#restore');
const clear = document.querySelector('#clear');

function parseTeam(text)
{
    const teamArray = JSON.parse(text);
    if (!Array.isArray(teamArray)) 
    {
        throw new Error('Incorrect array!');
    }

    for(const h of teamArray)
    {
        if(h === 'null'               ||
           typeof h      !== 'object' ||
           typeof h.name !== 'string' ||
           typeof h.hp   !== 'number')
        {
            throw new Error('Incorrect hero!');
        }
    }
    return teamArray;
}

function renderTeam(team)
{
    list.replaceChildren();
    for(const m of team)
    {
        const card = document.createElement('div');
        card.className = 'card';
        card.textContent = m.name + ' - HP: ' + m.hp;
        list.append(card);
    }
}

function serializeTeam(team)
{

    return JSON.stringify(team, null, 2)
}

clear.addEventListener('click', () => 
{
    localStorage.removeItem('guild');
    result.textContent = 'Element deleted';
})

restore.addEventListener('click', () => 
{
    const saved = localStorage.getItem('guild');

    if (saved === null)
    {
        result.textContent = 'No saving';
        return;
    }

    try 
    {
        currentTeamArray = parseTeam(saved);
        renderTeam(currentTeamArray);
        result.textContent = 'Restored: ' + currentTeamArray.length;
    } 
    catch (error) 
    {
        result.textContent = error.message;
    }
})

save.addEventListener('click', () => 
{
    result.textContent = 'Saved';
    localStorage.setItem('guild', serializeTeam(currentTeamArray));
})

exportData.addEventListener('click', () => 
{
    document.querySelector('#json').value = serializeTeam(currentTeamArray);
})

load.addEventListener('click', () => 
{
    try 
    {
        const json = document.querySelector('#json').value;
        const team = parseTeam(json);
        currentTeamArray = team;
        renderTeam(currentTeamArray);
        result.textContent = 'Loading: ' + team.length;
    } 
    catch (error) 
    {
        result.textContent = error.message;
        console.error('Parse error JSON:', error.message);
    }
})

