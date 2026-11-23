// Домашняя работа 07. События: страница отвечает
console.log('Старт! Файл подключён');

// Ваш код — ниже.

const name = document.querySelector('h1').textContent = "Пульт питомца";

const feeding = document.querySelector('#attack');
feeding.textContent = 'Кормление';
feeding.addEventListener('click', () => 
{
    const hp = document.querySelector('#energy');
    let current = Number(hp.textContent)
    current += 10;
    if(current > 100)
    {
        current = 100;
    }
    hp.textContent = current;
    console.log(hp.textContent);
});

const play = document.createElement('button');
play.id = 'play';
play.textContent = 'Поиграть';
play.addEventListener('click', () => 
{
    const hp = document.querySelector('#energy');
    let current = Number(hp.textContent)
    current -= 10;
    if(current < 0)
    {
        current = 0;
    }
    hp.textContent = current;
    console.log(hp.textContent);
});
feeding.after(play); // использовал after вместо append

const theme = document.querySelector('#theme');
theme.addEventListener('click', () => 
{
    document.body.classList.toggle("active");
})

const result = document.querySelector('#result');
const help = document.querySelector('#help');
help.addEventListener('click', (event) => 
{
    event.preventDefault();
    result.textContent = 'Справка открыта';
})

const command = document.querySelector('#command');

command.addEventListener('keydown', (event) => 
{
    if (event.key === "Enter")
    {
        result.textContent = command.value;
    }
});

const team = document.querySelector('#team');
team.addEventListener('click', (event) => 
{
    const button = event.target.closest(
      '[data-action="remove"]'
    );
    if(button)
    {
        const card = button.closest('.card');
        card.remove();
    }
    else
    {
        return;
    }
});

const add = document.querySelector('#add');
add.textContent = 'Новый питомец';
let next_id = 2;
add.addEventListener('click', () => 
{
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.id = next_id++;
    card.textContent = command.value;

    const remove = document.createElement('button');
    remove.dataset.action = 'remove';
    remove.textContent = 'Убрать';
    card.append(remove);
    team.append(card);
});

document.querySelector('#selection').addEventListener('click', () => 
{
    const result = document.querySelector('#result');
    const selected = window.getSelection().toString();
    if(selected === '')
    {
        result.textContent = 'Ничего не выделено';
    }
    else
    {
        result.textContent = selected;
    }
})