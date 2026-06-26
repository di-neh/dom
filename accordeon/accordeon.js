const accordions = [
    {id: 1, title: 'Первый', description: 'Первый текст'},
    {id: 2, title: 'Второй', description: 'Второй текст'},
    {id: 3, title: 'Третий', description: 'Третий текст'},
    {id: 4, title: 'Четвертый', description: 'Четвертый текст'},
    {id: 5, title: 'Пятый', description: 'Пятый текст'}
]

const accList = document.getElementById('accordeon');

const liToHTML = accordion => {
    return `
        <li class="accordeon-item">
            <div class="accordeon-item__header">
                <span class="accordeon-item__text">${accordion.title}</span>
                <img src="arrow.svg">
            </div>
            <div class="accordeon-item__body">
                <span>${accordion.description}</span>
                <button class="btn">Узнать больше</button>
            </div>
        </li>
    `
}

accList.addEventListener('click', (e) => {
    const header = e.target.closest('.accordeon-item__header');
    const item = header.closest('.accordeon-item');
    item.classList.toggle('open');
    const body = item.querySelector('.accordeon-item__body');
    body.classList.toggle('open');

})

function renderAccordion(accordions) {
    const li = document.createElement('li');
    li.innerHTML = accordions.map(liToHTML).join('');
    accList.appendChild(li);
}

renderAccordion(accordions)