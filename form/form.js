const form = document.querySelector('form');
const SPECIAL = /[`@#$%&*()_+=]/;

form.addEventListener('change', (e) => {
    const el = e.target;

    if (el.type === 'radio') {
        form.elements['queryType'].value
            ? clearError('queryType')
            : showError('queryType', 'Выберите вариант');
        return;
    }

    if (el.type === 'checkbox') {
        el.checked
            ? clearError('consent')
            : showError('consent', 'Нужно подтвердить согласие');
        return;
    }

    const value = el.value;
    if (value.length < 5 || value.length > 30) {
        showError(el.name, 'Длина каждого поля должна быть от 5 до 30 символов');
    } else if (SPECIAL.test(value) && el.name !== 'email') {
        showError(el.name, 'Нельзя использовать спецсимволы');
    } else {
        clearError(el.name);
    }
})

form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;

    ['first-name', 'last-name', 'email', 'message'].forEach(name => {
        if (form.elements[name].value.trim() === '') {
            showError(name, 'Поле не должно быть пустым');
            valid = false;
        }
    });

    if (!form.elements['queryType'].value) {
        showError('queryType', 'Выберите вариант');
        valid = false;
    }

    if (!form.elements['consent'].checked) {
        showError('consent', 'Нужно подтвердить согласие');
        valid = false;
    }

    if (!valid) return;

    const data = new FormData(form);
    const values = Object.fromEntries(data.entries())

    console.log(values);
})

function showError(name, message) {
    clearError(name)
    const field = getField(name);
    field.classList.add('field--error');
    field.querySelector('.error').textContent = message;
}

function clearError(name) {
    const field = getField(name);
    field.querySelector('.error').textContent = '';
    field.classList.remove('field--error');
}

function getField(name) {
    let el = form.elements[name];
    if (el instanceof RadioNodeList) el = el[0];
    return el.closest('.field, .consent');
}
