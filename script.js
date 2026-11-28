document.addEventListener('DOMContentLoaded', () => {
    let currentStep = 2;
    const totalSteps = 9;

    const screens = document.querySelectorAll('.screen');
    const progressBars = document.querySelectorAll('.progress-bar');
    const nextBtn = document.getElementById('nextBtn');
    const stepName = document.getElementById('stepName');
    const stepCount = document.getElementById('stepCount');

    const stepNames = {
        2: 'Кто ест',
        3: 'Приёмы пищи',
        4: 'Бюджет',
        5: 'Пол',
        6: 'Тип питания',
        7: 'Вкусы'
    };

    // Инициализация прогресс-бара
    function updateUI() {
        // Скрыть все экраны
        screens.forEach(screen => screen.classList.remove('active'));
        
        // Показать текущий
        const currentScreen = document.getElementById(`screen-${currentStep}`);
        if(currentScreen) currentScreen.classList.add('active');

        // Обновить прогресс-бар
        progressBars.forEach((bar, index) => {
            // Индекс бара начинается с 0, а шаг с 1
            if (index < currentStep - 1) {
                bar.classList.add('active');
            } else {
                bar.classList.remove('active');
            }
        });

        // Обновить текст шага
        if (stepNames[currentStep]) {
            stepName.textContent = stepNames[currentStep];
        }
        stepCount.textContent = `Шаг ${currentStep} из ${totalSteps}`;
        
        // Скролл наверх при смене экрана
        document.querySelector('.app-container').scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Обработчик кнопки "Далее"
    nextBtn.addEventListener('click', () => {
        if (currentStep < 7) { // Ограничил 7-м экраном для демо
            currentStep++;
            updateUI();
        } else {
            alert("Это был последний экран в демо-версии!");
        }
    });

    // --- Логика для экрана 2 (Счетчик) ---
    const minusBtn = document.querySelector('.minus');
    const plusBtn = document.querySelector('.plus');
    const adultsCount = document.getElementById('adultsCount');

    if(minusBtn && plusBtn) {
        plusBtn.addEventListener('click', () => {
            adultsCount.textContent = parseInt(adultsCount.textContent) + 1;
            updateInfoBox(parseInt(adultsCount.textContent));
        });

        minusBtn.addEventListener('click', () => {
            if (parseInt(adultsCount.textContent) > 1) {
                adultsCount.textContent = parseInt(adultsCount.textContent) - 1;
                updateInfoBox(parseInt(adultsCount.textContent));
            }
        });
    }

    function updateInfoBox(count) {
        const infoBoxText = document.querySelector('.info-box strong');
        if(infoBoxText) {
            infoBoxText.textContent = `Готовим на ${count} человек${count > 4 ? '' : 'а'}`;
        }
    }

    // --- Логика для экрана 4 (Бюджет) ---
    const budgetSlider = document.getElementById('budgetSlider');
    const budgetValue = document.getElementById('budgetValue');
    const perPersonBudget = document.getElementById('perPersonBudget');

    if (budgetSlider) {
        budgetSlider.addEventListener('input', (e) => {
            const val = parseInt(e.target.value);
            // Форматируем с пробелом
            budgetValue.textContent = val.toLocaleString('ru-RU') + ' ₽';
            
            // Считаем на человека (примерно на 2 взрослых)
            const perPerson = Math.round(val / 2);
            perPersonBudget.textContent = perPerson.toLocaleString('ru-RU');
        });
    }

    // --- Логика для экрана 6 (Карточки выбора) ---
    const selectCards = document.querySelectorAll('.select-card');
    selectCards.forEach(card => {
        card.addEventListener('click', function() {
            // Убираем выделение у соседей (только в текущем grid-контейнере)
            const parent = this.parentElement;
            parent.querySelectorAll('.select-card').forEach(c => {
                c.style.border = '1px solid rgba(0,0,0,0.02)';
                c.style.backgroundColor = 'var(--card-bg)';
            });
            
            // Выделяем выбранную
            this.style.border = '2px solid var(--orange)';
            this.style.backgroundColor = '#fff9f4';
        });
    });

    // Начальная инициализация
    updateUI();
});