const container = document.getElementById('cards-container');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeIcon = document.getElementById('theme-icon');
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

function createCard(data) {
    const card = document.createElement('article');
    card.classList.add('card');
    card.dataset.status = data.isActive ? 'active' : 'inactive';
    

    card.innerHTML = `
    
        <img src="${data.logo}">
        <div class="text">
            <h3>${data.name}</h3>
            <p>${data.description}</p>
        </div>
        <div class="actions">
            <button onclick="" class="remove-btn">Remove</button>
            <label class="switch">
                <input type="checkbox" ${data.isActive ? 'checked' : ''}>
                <span class="slider round"></span>
            </label>
        </div>
    
    `;

    const checkbox = card.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', () => {
        card.dataset.status = checkbox.checked ? 'active' : 'inactive';
    });

    const removeBtn = card.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
        card.remove(); 
    });

    container.appendChild(card);
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        const cards = container.querySelectorAll('.card');

        cards.forEach(card => {
            if (filter === "all") {
                card.style.display = "grid";
            } else if (card.dataset.status === filter) {
                card.style.display ="grid";
            } else {
                card.style.display = "none";
            }
        })

        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
    });
});




fetch('./data.json')
    .then(response => response.json())
    .then(data => {
        data.forEach(createCard);
        const defaultBtn = document.querySelector('.filter-btn[data-filter="all"]');
        defaultBtn.classList.add('active');
        defaultBtn.click();
    })
    .catch(error => console.error("Erreur:", error));


    toggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
    
        const isDark = body.classList.contains('dark-theme');
        themeIcon.src = isDark 
            ? "assets/images/icon-sun.svg" 
            : "assets/images/icon-moon.svg";
    
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });