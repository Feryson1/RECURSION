// game_info.js

document.addEventListener('DOMContentLoaded', () => {
    // Используем новые классы
    const navItems = document.querySelectorAll('.info-nav-links .info-nav-item');
    const contentSections = document.querySelectorAll('.info-content .content-section');

    function showContent(targetId) {
        // Скрываем весь контент
        contentSections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Деактивируем все пункты меню
        navItems.forEach(item => {
            item.classList.remove('active');
        });
        
        // Активируем нужный контент и пункт меню
        const targetContent = document.getElementById(targetId);
        if (targetContent) {
            targetContent.classList.add('active');
        }

        // Ищем активный пункт по новому классу
        const activeNavItem = document.querySelector(`.info-nav-links .info-nav-item[data-content="${targetId}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }
    }

    // Обработчик кликов по меню
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('data-content');
            showContent(targetId);
        });
    });

    // Обработчик кликов по кнопке "Дальше"
    const nextButtons = document.querySelectorAll('.next-button');
    nextButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Находим текущий активный пункт меню
            const currentActive = document.querySelector('.info-nav-links .info-nav-item.active');
            
            // ИСПРАВЛЕНО: Упрощенная логика. 
            // 'nextElementSibling' найдет следующий 'li' или 'null'.
            const nextItem = currentActive.nextElementSibling;
            
            if (nextItem) { // Проверяем, что следующий элемент существует
                // Если есть следующий пункт, переключаемся на него
                const nextId = nextItem.getAttribute('data-content');
                showContent(nextId);
            }
        });
    });

    // Показываем контент для первого пункта при загрузке страницы
    showContent('philosophy');
});