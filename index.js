// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when clicking on a link (mobile)
document.querySelectorAll('#navLinks a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ===== DUMMY DASHBOARD STATS + ANIMATION =====
const statsTargets = {
    stepsToday: 8423,
    caloriesBurned: 565,
    waterIntake: 7,
    activeMinutes: 48
};

function animateValue(id, target, duration = 1500) {
    const el = document.getElementById(id);
    if (!el) return;

    let start = 0;
    const startTime = performance.now();

    function update(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(progress * target);
        el.textContent = value.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    requestAnimationFrame(update);
}

window.addEventListener('load', () => {
    animateValue('stepsToday', statsTargets.stepsToday);
    animateValue('caloriesBurned', statsTargets.caloriesBurned);
    animateValue('waterIntake', statsTargets.waterIntake);
    animateValue('activeMinutes', statsTargets.activeMinutes);
});

// ===== PROGRESS BARS =====
function setProgress(idBar, idText, percent) {
    const bar = document.getElementById(idBar);
    const text = document.getElementById(idText);
    if (!bar || !text) return;

    // small timeout so CSS transition looks smooth
    setTimeout(() => {
        bar.style.width = percent + '%';
        text.textContent = percent + '%';
    }, 400);
}

window.addEventListener('load', () => {
    setProgress('stepsBar', 'stepsProgress', 76);
    setProgress('caloriesBar', 'caloriesProgress', 64);
    setProgress('workoutBar', 'workoutProgress', 52);
});

// ===== WORKOUT START (DEMO) =====
function startWorkout(type) {
    alert('Starting ' + type + ' workout! (Demo only, no timer yet)');
}

// ===== GOAL SAVE (DEMO) =====
function saveGoal(type) {
    alert(type + ' goal saved successfully! (Demo only, no backend)');
}

// ===== BMI CALCULATOR =====
function calculateBMI() {
    const weightInput = document.getElementById('bmiWeight');
    const heightInput = document.getElementById('bmiHeight');
    const resultBox = document.getElementById('bmiResult');
    const valueEl = document.getElementById('bmiValue');
    const catEl = document.getElementById('bmiCategory');
    const msgEl = document.getElementById('bmiMessage');

    const weight = parseFloat(weightInput.value);
    const heightCm = parseFloat(heightInput.value);

    if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
        alert('Please enter a valid weight and height.');
        return;
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);
    const rounded = bmi.toFixed(1);

    let category = '';
    let message = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        message = 'You may need to gain some healthy weight. Talk to a nutritionist or trainer.';
    } else if (bmi < 25) {
        category = 'Normal';
        message = 'Great! Maintain your current lifestyle and keep being active.';
    } else if (bmi < 30) {
        category = 'Overweight';
        message = 'Try adding more activity and focusing on balanced meals.';
    } else {
        category = 'Obese';
        message = 'Consider working with a healthcare professional to create a safe plan.';
    }

    valueEl.textContent = rounded;
    catEl.textContent = category;
    msgEl.textContent = message;
    resultBox.classList.add('show');
}

// ===== BACK TO TOP BUTTON =====
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
