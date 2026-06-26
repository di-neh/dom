let fruits = [
    {id: 1, title: 'Яблоки', price: 20, img: 'apples.jpg'},
    {id: 2, title: 'Апельсины', price: 30, img: 'oranges.webp'},
    {id: 3, title: 'Манго', price: 40, img: 'mango.jpg'},
]

const toHtml = fruit => `
    <div class="col">
            <div class="card">
                <img src="${fruit.img}" class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">${fruit.title}</h5>
                    <a href="#" class="btn btn-primary" data-btn="price" data-id="${fruit.id}">Посмотреть цену</a>
                    <a href="#" class="btn btn-danger" data-btn="delete" data-id="${fruit.id}">Удалить</a>
                </div>
            </div>
        </div>
    `

function render() {
    const html = fruits.map(toHtml).join('')

    const fruitsList = document.getElementById('fruits');
    fruitsList.innerHTML = html;

}

render()

const modal = $.modal({
    title: 'Цена',
    closable: true,
    width: '400px',
    footerButtons: [
        {text: 'Ok', type: 'primary', handler: () => {
            modal.close();
            }},

    ]
})

document.addEventListener('click', event => {
    event.preventDefault();
    const btnType = event.target.dataset.btn;
    const id = +event.target.dataset.id;
    const fruit = fruits.find(item => item.id === id);

    if (btnType === 'price') {
        modal.setContent(`
        <p>${fruit.price} рублей</p>
        `)
        modal.open();
    }
    if (btnType === 'delete') {
        $.confirm({
            title: 'Вы уверены?',
            content: `<p> Вы удаляете фрукт ${fruit.title}</p>`
        }).then(() => {
            fruits = fruits.filter(item => item.id !== id);
            render();
        }).catch(() => {
            console.log('cancel')
        })
    }
})