document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.querySelector(".transition-overlay");

    const openCurtain = () => {
        if (!overlay) return;
        overlay.classList.remove("no-transition", "active");
        overlay.classList.add("exit-up");
    };

    // 1. При загрузке: плавно убираем шторку вверх
    if (overlay) {
        requestAnimationFrame(() => {
            setTimeout(openCurtain, 100);
        });
    }

    // Страховка для кнопки "Назад" в браузере, чтобы экран не застрял чёрным
    window.addEventListener("pageshow", (event) => {
        if (event.persisted) {
            openCurtain();
        }
    });

    // 2. При клике на ссылки меню и кнопки перехода
    const links = document.querySelectorAll(".transition-trigger, .menu-link");

    links.forEach(link => {
        link.addEventListener("click", (e) => {
            const targetUrl = link.getAttribute("href");

            // Игнорируем пустые ссылки, якоря (#...), текущую страницу, внешние ссылки и открытие в новой вкладке
            if (
                !targetUrl ||
                targetUrl.startsWith("#") ||
                link.target === "_blank" ||
                link.classList.contains("active") ||
                (link.origin && link.origin !== window.location.origin) ||
                e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0
            ) {
                return;
            }

            e.preventDefault();

            if (!overlay) {
                window.location.href = targetUrl;
                return;
            }

            // Мгновенно перемещаем шторку вниз без анимации
            overlay.classList.add("no-transition");
            overlay.classList.remove("exit-up", "active");
            void overlay.offsetWidth; // заставляем браузер сразу применить позицию

            // Плавно поднимаем шторку снизу и ОСТАВЛЯЕМ её закрытой
            overlay.classList.remove("no-transition");
            overlay.classList.add("active");

            // Переходим на новую страницу после полного закрытия экрана
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 650);
        });
    });
});

// Переключение общежитий в альбомах
const dormButtons = document.querySelectorAll('.dorm-btn');
const dormViews = document.querySelectorAll('.dorm-view');

dormButtons.forEach(button => {
    button.addEventListener('click', () => {
        const dormName = button.dataset.dorm;
        const targetView = document.getElementById(`dorm-${dormName}`);

        dormButtons.forEach(btn => btn.classList.remove('active'));
        dormViews.forEach(view => view.classList.remove('active'));

        button.classList.add('active');

        if (targetView) {
            targetView.classList.add('active');
        } else {
            console.error(`Не найден блок dorm-${dormName}`);
        }
    });
});


document.addEventListener("DOMContentLoaded", () => {
    const charCards = document.querySelectorAll('.char-card');
    const modal = document.getElementById('char-modal');
    const modalImg = document.getElementById('modal-img');
    const modalClose = document.getElementById('modal-close');

    if (modal && modalImg) {
        // При клике на карточку персонажа
        charCards.forEach(card => {
            card.addEventListener('click', () => {
                const cardImgSrc = card.getAttribute('data-card');
                
                if (cardImgSrc) {
                    modalImg.src = cardImgSrc; // Устанавливаем ссылку на готовую картинку
                    modal.classList.add('active'); // Показываем окно
                }
            });
        });

        // Функция закрытия окна
        const closeModal = () => {
            modal.classList.remove('active');
        };

        // Закрытие по нажатию на крестик
        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }

        // Закрытие по клику на темный фон вокруг карточки
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Закрытие по клавише ESC на клавиатуре
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }
});

.hero-content img {
    display: block;
    max-width: 100%;
    height: auto;
    margin: 0 auto 20px;
}
