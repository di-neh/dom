const selector = document.getElementById('selector')
const selectorList = document.getElementById('selector-list');
let isOpen = false
const SelectorText = document.getElementById('selector-text')

const options = ['Label1', 'Label2', 'Label3', 'Label4', 'Label5'];

selector.addEventListener('click', modalHandler)

selectorList.addEventListener('click', e => {
    SelectorText.textContent = e.target.textContent;
    e.target.classList.add('selected_opt');
    closeSelector();
})

const toHtml = option => {
    return `
        <li>${option}</li>
    `
}

function modalHandler() {
    isOpen ? closeSelector() : openSelector(options)
}


function openSelector(options) {
    const list = options.map(toHtml).join('')
    selectorList.classList.add('open')
    selector.classList.add('selected_btn')

    selectorList.insertAdjacentHTML('beforeend', list);
    isOpen = !isOpen;
}

function closeSelector() {
    selectorList.innerHTML = '';
    selectorList.classList.remove('open')
    selector.classList.remove('selected_btn')

    isOpen = !isOpen;
}
