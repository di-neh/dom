const slider = document.querySelector('.pictures')

const prevButton = document.getElementById("prev-button");
const nextButton = document.getElementById("next-button");

const pictures = ['p', 'pi', 'pic', 'pict', 'pictu', 'pictur'];

let cur = pictures[0];
let next = pictures[1];
let prev = '';


function render(cur, next, prev) {
    const content = document.createElement('div');

    const prevImg = prev === ''
        ? `<img class="picture-left" style="visibility:hidden">`
        : `<img class="picture-left" src="pictures/${prev}.jpg">`;

    const nextImg = next === ''
        ? `<img class="picture-right" style="visibility:hidden">`
        : `<img class="picture-right" src="pictures/${next}.jpg">`;


    slider.innerHTML = '';
    content.innerHTML = `
            ${prevImg}
            <img src="pictures/${cur}.jpg">
            ${nextImg}
    `
    slider.appendChild(content)

    prevButton.disabled = prev === '';
    nextButton.disabled = next === '';
}

nextButton.addEventListener("click", () => {

    prev = cur;
    cur = next;

    next = pictures[pictures.indexOf(cur) + 1] ?? '';

    render(cur, next, prev)
});

prevButton.addEventListener("click", () => {
    next = cur;
    cur = prev;
    prev = pictures[pictures.indexOf(cur) - 1] ?? '';

    render(cur, next, prev)
});

render(cur, next, prev)
