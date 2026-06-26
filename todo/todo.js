let todos = [
    { id: 1, text: 'First task', done: false },
    { id: 2, text: 'Second task', done: true },
]

const searchInput = document.getElementById('search-input');
const filterSelect = document.getElementById('filter-select');
const modal = document.getElementById('modal')
const todoInput = document.getElementById('todo-text');
const todoList = document.getElementById('todo-list')
const clearButton = document.getElementById('clear-button');

function modalHandler () {
    modal.classList.toggle('show');
}

function renderTodoList () {
    const query = searchInput.value.toLowerCase();
    const filter = filterSelect.value;

    const visible = todos.filter( todo => {
        const matchSearch = todo.text.toLowerCase().includes(query);
        const matchFilter =
            filter === 'all' ? true :
                filter === 'complete' ? todo.done : !todo.done;
        return matchSearch && matchFilter;
    })

    clearButton.classList.toggle('is-hidden', todos.length === 0);
    todoList.innerHTML = visible.map(todoTemplate).join('');
}

function todoTemplate(todo) {
    return `
        <li class="todo-item" data-id="${todo.id}">
            <div>
                <label class="checkbox">
                    <input type="checkbox" ${todo.done ? 'checked' : ''}>
                    <span class="checkbox__box"></span>
                </label>
                <input class="todo-item__text ${todo.done ? 'complete' : ''}" value="${todo.text}"/>
            </div>
            <div>
                <img src="bucket.svg" class="svg-item delete-button"/>
            </div>
        </li>`;
}

function addTodo () {
    const text = todoInput.value;
    todos.push({id: Date.now(), text, done: false});
    modalHandler();
    todoInput.value = '';
    renderTodoList();
}

document.getElementById('modal-button').onclick = modalHandler;
document.getElementById('cancel-button').onclick = modalHandler;
document.getElementById('add-button').onclick = addTodo;

todoList.addEventListener('click', e => {
    if (e.target.classList.contains('delete-button')) {
        const id = Number(e.target.closest('.todo-item').dataset.id);
        todos = todos.filter(t => t.id !== id);
        renderTodoList();
    }
});

todoList.addEventListener('change', e => {
    if (e.target.type === 'checkbox') {
        const id = Number(e.target.closest('.todo-item').dataset.id)
        const todo = todos.find(todo => todo.id === id);
        todo.done = e.target.checked;
        renderTodoList();
    }

    if (e.target.classList.contains('todo-item__text')) {
        const id = Number(e.target.closest('.todo-item').dataset.id);
        const todo = todos.find(todo => todo.id === id);
        todo.text = e.target.value;
        renderTodoList();
    }
});

clearButton.addEventListener('click', () => {
    todos = [];
    renderTodoList();
});


searchInput.addEventListener('input', renderTodoList);
filterSelect.addEventListener('change', renderTodoList);
renderTodoList();