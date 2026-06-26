const modal = document.getElementById('modal')
const content = document.getElementById('content')
const backdrop = document.getElementById('backdrop')
const progress = document.getElementById('progress')
const APP_TITLE = document.title

const form = document.getElementById('form')
const LS_KEYS = 'TECHNOLOGIES';

content.addEventListener('click', openCard)
backdrop.addEventListener('click', closeModal)
modal.addEventListener('change', toggleTech)
form.addEventListener('submit', createTechnologies)

const technologies = getState()

function createTechnologies(e) {
    e.preventDefault()

    const { title, description} = e.target

    if (title.value.trim() !== '' && description.value.trim() !== '') {
        const newTechnology = {
            title: title.value,
            description: description.value,
            type: title.value.toLowerCase(),
            done: false
        }
        technologies.push(newTechnology)

        title.value = ''
        description.value = ''
        setState()
        initModal()
    } else {
        title.classList.add('invalid')
        description.classList.add('invalid')

        setTimeout(() => {
            title.classList.remove('invalid')
            description.classList.add('invalid')
        }, 2000)
        return
    }
}

function openCard(event) {
    const data = event.target.dataset.type
    const techno = technologies.find(t => t.type === data)
    if (!techno) return

    openModal(toModal(techno), techno.title)
}

function toModal(techno) {
    return `
        <h2>${techno.title}</h2>
        <p>${techno.description}</p>
        <hr>
        <div>
            <input type="checkbox"  id="done" ${techno.done ? 'checked' : ''} data-type="${techno.type}">
            <label for="done">Выучил</label>
        </div>
    `
}

function openModal(html, title = APP_TITLE) {
    document.title = `${title} | ${APP_TITLE}`
    modal.innerHTML = html;
    modal.classList.add('open')
}

function closeModal() {
    document.title = APP_TITLE
    modal.classList.remove('open')
}

function toggleTech(event) {
    const data = event.target.dataset.type
    const techno = technologies.find(t => t.type === data)
    techno.done = !techno.done
    setState()
    initModal()
}

function initModal() {
    renderCards();
    renderProgress();
}

function renderProgress() {
    const percent = computePercent();
    let color;
    if (percent < 30) {
        color = 'red'
    } else if (percent > 30 && percent <= 70) {
        color = 'yellow'
    } else {
        color = 'green'
    }

    progress.style.backgroundColor = color
    progress.style.width = `${percent}%`;
    progress.textContent = `${percent}%`;
}

function computePercent() {
    if (technologies.length === 0) {
        return 0
    }
    const done = technologies.reduce((acc, cur) => {
        if (cur.done) acc++
        return acc
    }, 0)
    return Math.round(done / technologies.length * 100)
}

function renderCards() {
    if (technologies. length === 0) {
        content.innerHTML = '<p class="empty">Технологий пока нет. Добавьте первую</р>'
    } else {
        content.innerHTML = technologies.map(toCard).join('')
    }
}

function toCard(technology) {
    return `
        <div class="card ${technology.done && 'done'}" data-type="${technology.type}">
            <h3 data-type="${technology.type}">${technology.title}</h3>
        </div>
    `
}

function setState() {
    localStorage.setItem(LS_KEYS, JSON.stringify(technologies))
}

function getState() {
    const raw = localStorage.getItem(LS_KEYS)
    return raw ? JSON.parse(raw) : []
}


initModal()
