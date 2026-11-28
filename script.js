document.addEventListener('DOMContentLoaded', () => {
    let currentStep = 2;
    const totalSteps = 8; // 8 шагов (с 2 по 8 экран)

    const screens = document.querySelectorAll('.screen');
    const progressBarsContainer = document.getElementById('progressBars');
    const nextBtn = document.getElementById('nextBtn');
    const bottomAction = document.getElementById('bottomAction');
    const stepName = document.getElementById('stepName');
    const stepCount = document.getElementById('stepCount');
    const scrollContent = document.getElementById('scrollContainer');

    const stepNames = {
        2: 'Кто ест',
        3: 'Приёмы пищи',
        4: 'Бюджет',
        5: 'Пол',
        6: 'Тип питания',
        7: 'Вкусы',
        8: 'Финиш'
    };

    // Генерируем полоски прогресс-бара
    for (let i = 0; i < (totalSteps - 1); i++) {
        const bar = document.createElement('div');
        bar.className = 'progress-bar';
        progressBarsContainer.appendChild(bar);
    }
    const progressBars = document.querySelectorAll('.progress-bar');

    function updateUI() {
        screens.forEach(screen => screen.classList.remove('active'));
        const currentScreen = document.getElementById(`screen-${currentStep}`);
        if(currentScreen) currentScreen.classList.add('active');

        progressBars.forEach((bar, index) => {
            if (index < currentStep - 1) {
                bar.classList.add('active');
            } else {
                bar.classList.remove('active');
            }
        });

        if (stepNames[currentStep]) {
            stepName.textContent = stepNames[currentStep];
        }
        stepCount.textContent = `Шаг ${currentStep - 1} из ${totalSteps - 1}`;
        
        // На 8 шаге прячем кнопку "Далее"
        if (currentStep === 8) {
            bottomAction.style.display = 'none';
        } else {
            bottomAction.style.display = 'block';
        }

        // Скролл наверх
        if (scrollContent) {
            scrollContent.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    nextBtn.addEventListener('click', () => {
        if (currentStep < 8) {
            currentStep++;
            updateUI();
        }
    });

    // Счетчик
    const minusBtn = document.querySelector('.minus');
    const plusBtn = document.querySelector('.plus');
    const adultsCount = document.getElementById('adultsCount');
    const infoBoxText = document.getElementById('infoBoxText');

    if(minusBtn && plusBtn) {
        plusBtn.addEventListener('click', () => {
            let count = parseInt(adultsCount.textContent) + 1;
            adultsCount.textContent = count;
            if(infoBoxText) infoBoxText.textContent = `Готовим на ${count} человек${count > 4 ? '' : 'а'}`;
        });

        minusBtn.addEventListener('click', () => {
            let count = parseInt(adultsCount.textContent);
            if (count > 1) {
                count--;
                adultsCount.textContent = count;
                if(infoBoxText) infoBoxText.textContent = `Готовим на ${count} человек${count > 4 ? '' : 'а'}`;
            }
        });
    }

    // Бюджет
    const budgetSlider = document.getElementById('budgetSlider');
    const budgetValue = document.getElementById('budgetValue');
    const perPersonBudget = document.getElementById('perPersonBudget');

    if (budgetSlider) {
        budgetSlider.addEventListener('input', (e) => {
            const val = parseInt(e.target.value);
            budgetValue.textContent = val + ' BYN';
            perPersonBudget.textContent = Math.round(val / 2);
        });
    }

    // Пол (мультивыбор)
    const cardFemale = document.getElementById('card-female');
    const cardMale = document.getElementById('card-male');

    function toggleCard(card) {
        if(card) card.classList.toggle('selected');
    }

    if(cardFemale) cardFemale.addEventListener('click', () => toggleCard(cardFemale));
    if(cardMale) cardMale.addEventListener('click', () => toggleCard(cardMale));

    // Тип питания (одиночный выбор)
    const dietCards = document.querySelectorAll('#screen-6 .select-card');
    dietCards.forEach(card => {
        card.addEventListener('click', function() {
            dietCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
        });
    });

    // Финиш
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

    updateUI();
});