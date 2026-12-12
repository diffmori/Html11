const searchInput = document.getElementById('search');
const grid = document.getElementById('grid');

function render(list) {
    grid.innerHTML = list.map(function (item) {
        return `
            <div class="card">
                <div class="card-emoji">${item.emoji}</div>
                <div class="card-name">${item.title}</div>
                <p class="card-description">${item.keywords}</p>
            </div>
        `;
    }).join('');
}

searchInput.addEventListener('input', function () {
    const query = searchInput.value.trim().toLowerCase();

    const filtered = emojis.filter(function (item) {
        return item.title.toLowerCase().includes(query) ||
               item.keywords.toLowerCase().includes(query);
    });

    render(filtered);
});

render(emojis);