const tabs = [
    {id: 1, label: 'Tab1'},
    {id: 2, label: 'Tab2'},
    {id: 3, label: 'Tab3'},
    {id: 4, label: 'Tab4'},
    {id: 5, label: 'Tab5'},
    {id: 6, label: 'Tab6'},
    {id: 7, label: 'Tab7'},
];

const tabsList = document.getElementById('tabs');

const tabToHtml = tab => {
    return `
        <li>
            <button class="tab" data-id="${tab.id}">
                <span>${tab.label}</span>
            </button>
        </li>
    `;
};

function renderTabs(tabs) {
    tabsList.innerHTML = tabs.map(tabToHtml).join('');
    tabsList.querySelector('.tab').classList.add('active');
}

tabsList.addEventListener('click', e => {
    const tab = e.target.closest('.tab');
    if (!tab) return;

    tabsList.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
});

renderTabs(tabs);
