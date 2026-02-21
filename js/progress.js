// progress.js - Управление прогрессом обучения

// Ключи для хранения в localStorage
const STORAGE_KEYS = {
    course1: 'course1_progress',
    course2: 'course2_progress',
    course3: 'course3_progress',
    course4: 'course4_progress',
    course5: 'course5_progress',
    course6: 'course6_progress'
};

// Сохранить прогресс курса
function saveProgress(courseId, progress) {
    localStorage.setItem(STORAGE_KEYS[courseId], progress);
    updateMainPageProgress(courseId, progress);
}

// Загрузить прогресс всех курсов
function loadAllProgress() {
    for (let courseId in STORAGE_KEYS) {
        const progress = localStorage.getItem(STORAGE_KEYS[courseId]) || 0;
        updateMainPageProgress(courseId, progress);
    }
}

// Обновить отображение прогресса на главной странице
function updateMainPageProgress(courseId, progress) {
    // Находим элементы на главной странице
    const badge = document.getElementById(`progress-${courseId}`);
    const bar = document.getElementById(`progress-bar-${courseId}`);
    const card = document.getElementById(`${courseId}-card`);
    
    if (badge) {
        badge.textContent = progress + '%';
    }
    
    if (bar) {
        bar.style.width = progress + '%';
        
        // Меняем цвет в зависимости от прогресса
        if (progress >= 100) {
            bar.style.backgroundColor = '#2ecc71'; // зеленый
        } else if (progress >= 50) {
            bar.style.backgroundColor = '#f39c12'; // оранжевый
        } else if (progress > 0) {
            bar.style.backgroundColor = '#e74c3c'; // красный
        } else {
            bar.style.backgroundColor = '#bdc3c7'; // серый
        }
    }
    
    if (card) {
        // Обновляем класс карточки
        card.classList.remove('completed', 'in-progress', 'not-started');
        
        if (progress >= 100) {
            card.classList.add('completed');
        } else if (progress > 0) {
            card.classList.add('in-progress');
        } else {
            card.classList.add('not-started');
        }
    }
}

// Сбросить прогресс всех курсов (для тестирования)
function resetAllProgress() {
    for (let courseId in STORAGE_KEYS) {
        localStorage.removeItem(STORAGE_KEYS[courseId]);
        updateMainPageProgress(courseId, 0);
    }
}

// Загружаем прогресс при загрузке страницы
document.addEventListener('DOMContentLoaded', loadAllProgress);