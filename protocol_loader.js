// protocol_loader.js - ОБНОВЛЕНО ДЛЯ АНИМАЦИИ ПОЛОСЫ

document.addEventListener('DOMContentLoaded', () => {
    const loadingBar = document.getElementById('loadingBar');
    const protocolButton = document.getElementById('protocolButton');
    
    // Время, которое займет "загрузка" (в миллисекундах)
    const loadDuration = 3000; 
    // Интервал обновления прогресса (в миллисекундах)
    const updateInterval = 100; 
    
    let startTime = null;
    let isLoaded = false;
    
    // Функция для анимации полосы прогресса
    function animateLoading(timestamp) {
        if (!startTime) {
            startTime = timestamp;
        }

        const elapsed = timestamp - startTime;
        let progress = (elapsed / loadDuration) * 100;

        if (progress >= 100) {
            progress = 100;
            // 1. Завершение
            loadingBar.style.width = '100%';
            
            // 2. Активация кнопки
            protocolButton.classList.add('ready');
            protocolButton.textContent = "[ НАЖМИТЕ, ЧТОБЫ НАЧАТЬ ]";
            isLoaded = true;
            return; // Останавливаем анимацию
        }

        loadingBar.style.width = `${progress}%`;
        
        // Продолжаем анимацию
        requestAnimationFrame(animateLoading);
    }
    
    // Запуск анимации при загрузке страницы
    requestAnimationFrame(animateLoading);

    // Обработчик клика (сработает только после полной загрузки)
    protocolButton.addEventListener('click', function(event) {
        if (!isLoaded) {
            event.preventDefault(); // Запретить переход, пока не загружено
            return;
        }

        // Если загружено и пользователь кликнул
        // Меняем текст на финальный и переходим
        this.textContent = "ЗАПУСК...";
        
        // Делаем небольшую задержку для визуального эффекта
        setTimeout(() => {
            window.location.href = this.href;
        }, 300);
        
        // Предотвращаем стандартный переход, так как мы его контролируем
        event.preventDefault();
    });
});