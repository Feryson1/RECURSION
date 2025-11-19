// gallery_filter.js

document.addEventListener('DOMContentLoaded', () => {
    // Выбираем все кнопки фильтрации
    const filterButtons = document.querySelectorAll('.gallery-filters .filter-button');
    // Выбираем все элементы галереи
    const galleryItems = document.querySelectorAll('.media-grid .gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            
            // 1. Управление активным состоянием кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Получаем класс, по которому нужно фильтровать (например, 'char-lilya')
            const filterValue = button.getAttribute('data-filter');

            // 2. Фильтрация элементов галереи
            galleryItems.forEach(item => {
                // Если выбрано 'all' ИЛИ элемент содержит нужный класс фильтра
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    // Показываем элемент
                    // Используем CSS-свойство 'display' из 'gallery.css' для отображения в сетке
                    item.style.display = 'block'; 
                } else {
                    // Скрываем элемент
                    item.style.display = 'none';
                }
            });
        });
    });
});