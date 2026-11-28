document.addEventListener('DOMContentLoaded', () => {
    let currentStep = 2;
    const totalSteps = 8; // Теперь 8 шагов

    const screens = document.querySelectorAll('.screen');
    const progressBarsContainer = document.getElementById('progressBars');
    const nextBtn = document.getElementById('nextBtn');
    const bottomAction = document.getElementById('bottomAction');
    const stepName = document.getElementById('stepName');
    const stepCount = document.getElementById('stepCount');
    const scrollContent = document.getElementById('scrollContainer');

    // Названия шагов (для шапки)
    const stepNames = {
        2: 'Кто ест',
        3: 'Приёмы пищи',
        4: 'Бюджет',
        5: 'Пол',
        6: 'Тип питания',
        7: 'Вкусы',
        8: 'Финиш'
    };

    // Динамически создаем 7 полосок прогресс-бара (для шагов со 2 по 8)
    for (let i = 0; i < (totalSteps - 1); i++) {
        const bar = document.createElement('div');
        bar.className = 'progress-bar';
        progressBarsContainer.appendChild(bar);
    }
    const progressBars = document.querySelectorAll('.progress-bar');

    // Функция обновления интерфейса при переходе
    function updateUI() {
        // Скрыть все экраны
        screens.forEach(screen => screen.classList.remove('active'));
        
        // Показать текущий экран
        const currentScreen = document.getElementById(`screen-${currentStep}`);
        if(currentScreen) currentScreen.classList.add('active');

        // Обновить прогресс-бар (закрашиваем пройденные)
        progressBars.forEach((bar, index) => {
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
        // Нумерация для пользователя: Шаг 1 из 8, Шаг 2 из 8...
        stepCount.textContent = `Шаг ${currentStep - 1} из ${totalSteps - 1}`;
        
        // Скрываем нижнюю кнопку "Далее" на последнем шаге (там своя кнопка отправки)
        if (currentStep === 8) {
            bottomAction.style.display = 'none';
        } else {
            bottomAction.style.display = 'block';
        }

        // Скролл наверх при смене экрана
        scrollContent.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Обработчик кнопки "Далее"
    nextBtn.addEventListener('click', () => {
        if (currentStep < 8) {
            currentStep++;
            updateUI();
        }
    });

    // --- Логика для экрана 2 (Счетчик) ---
    const minusBtn = document.querySelector('.minus');
    const plusBtn = document.querySelector('.plus');
    const adultsCount = document.getElementById('adultsCount');
    const infoBoxText = document.getElementById('infoBoxText');

    if(minusBtn && plusBtn) {
        plusBtn.addEventListener('click', () => {
            let count = parseInt(adultsCount.textContent) + 1;
            adultsCount.textContent = count;
            updateInfoBox(count);
        });

        minusBtn.addEventListener('click', () => {
            let count = parseInt(adultsCount.textContent);
            if (count > 1) {
                count--;
                adultsCount.textContent = count;
                updateInfoBox(count);
            }
        });
    }

    function updateInfoBox(count) {
        if(infoBoxText) {
            infoBoxText.textContent = `Готовим на ${count} человек${count > 4 ? '' : 'а'}`;
        }
    }

    // --- Логика для экрана 4 (Бюджет в BYN) ---
    const budgetSlider = document.getElementById('budgetSlider');
    const budgetValue = document.getElementById('budgetValue');
    const perPersonBudget = document.getElementById('perPersonBudget');

    if (budgetSlider) {
        budgetSlider.addEventListener('input', (e) => {
            const val = parseInt(e.target.value);
            budgetValue.textContent = val + ' BYN';
            
            // Считаем примерно на 2 взрослых
            const perPerson = Math.round(val / 2);
            perPersonBudget.textContent = perPerson;
        });
    }

    // --- Логика для экрана 5 (Пол - мультивыбор) ---
    const cardFemale = document.getElementById('card-female');
    const cardMale = document.getElementById('card-male');

    function toggleCard(card) {
        if(card) card.classList.toggle('selected');
    }

    if(cardFemale) cardFemale.addEventListener('click', () => toggleCard(cardFemale));
    if(cardMale) cardMale.addEventListener('click', () => toggleCard(cardMale));

    // --- Логика для экрана 6 (Тип питания - одиночный выбор) ---
    const dietCards = document.querySelectorAll('#screen-6 .select-card');
    dietCards.forEach(card => {
        card.addEventListener('click', function() {
            // Снимаем выделение со всех
            dietCards.forEach(c => c.classList.remove('selected'));
            // Выделяем текущую
            this.classList.add('selected');
        });
    });

    // --- Логика для кнопки на 8 шаге (Финиш) ---
    const finishBtn = document.getElementById('finishBtn');
    const emailInput = document.getElementById('emailInput');

    if (finishBtn) {
        finishBtn.addEventListener('click', () => {
            const email = emailInput.value.trim();
            if(email && email.includes('@')) {
                finishBtn.textContent = 'Отправлено!';
                finishBtn.style.background = '#4caf50';
                finishBtn.style.boxShadow = '0 5px 15px rgba(76, 175, 80, 0.4)';
                emailInput.disabled = true;
            } else {
                alert('Пожалуйста, введите корректный email.');
            }
        });
    }

    // Инициализация при загрузке
    updateUI();
});