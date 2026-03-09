// Загрузка данных из JSON
async function loadBreakfasts() {
    try {
        const response = await fetch('breakfasts.json');
        const breakfasts = await response.json();
        renderBreakfasts(breakfasts);
    } catch (error) {
        console.error('Ошибка загрузки завтраков:', error);
        document.getElementById('breakfasts-container').innerHTML = 
            '<p class="text-red-500 text-center col-span-full">Не удалось загрузить завтраки 😢</p>';
    }
}

// Отрисовка карточек
function renderBreakfasts(breakfasts) {
    const container = document.getElementById('breakfasts-container');
    
    container.innerHTML = breakfasts.map(breakfast => `
        <div class="breakfast-card bg-white rounded-2xl shadow-lg overflow-hidden transform transition hover:scale-105 hover:shadow-xl">
            <!-- Фото -->
            <div class="h-64 overflow-hidden">
                <img 
                    src="${breakfast.image}" 
                    alt="${breakfast.name}"
                    class="w-full h-full object-cover"
                    onerror="this.src='https://via.placeholder.com/400x300?text=Фото+скоро+будет'"
                >
            </div>
            
            <!-- Контент -->
            <div class="p-6">
                <h2 class="text-2xl font-bold text-gray-800 mb-3">
                    ${breakfast.name}
                </h2>
                <p class="text-gray-600 leading-relaxed">
                    ${breakfast.comment}
                </p>
            </div>
        </div>
    `).join('');
}

// Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', loadBreakfasts);
