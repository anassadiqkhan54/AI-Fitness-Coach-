/* =====================================================
   FITAI — COMPLETE JAVASCRIPT
===================================================== */


/* ================= DATA ================= */

let data = JSON.parse(
    localStorage.getItem("fitAIData")
) || {

    name: "",
    goal: "",
    water: 0,
    meals: 0,
    workouts: 0,
    streak: 0,
    workoutPlan: ""

};


/* ================= DOM READY ================= */

document.addEventListener("DOMContentLoaded", () => {

    setDate();

    updateUI();

    if (!data.name) {

        const modalElement =
            document.getElementById("loginModal");

        const modal =
            new bootstrap.Modal(modalElement);

        modal.show();

    }

});


/* ================= DATE ================= */

function setDate() {

    const dateElement =
        document.getElementById("todayDate");

    if (!dateElement) return;

    const today = new Date();

    dateElement.textContent =
        today.toLocaleDateString(
            "en-US",
            {
                weekday: "short",
                month: "short",
                day: "numeric"
            }
        );

}


/* ================= SAVE ================= */

function saveData() {

    localStorage.setItem(
        "fitAIData",
        JSON.stringify(data)
    );

    updateUI();

}


/* ================= UPDATE UI ================= */

function updateUI() {

    const userName =
        document.getElementById("userName");

    if (userName)
        userName.textContent =
            data.name || "Athlete";


    const streak =
        document.getElementById("streak");

    if (streak)
        streak.textContent =
            data.streak;


    const water =
        document.getElementById("waterCount");

    if (water)
        water.textContent =
            data.water;


    const workouts =
        document.getElementById("workoutCount");

    if (workouts)
        workouts.textContent =
            data.workouts;


    const goal =
        document.getElementById("goalDisplay");

    if (goal)
        goal.textContent =
            data.goal || "—";


    const waterLabel =
        document.getElementById("waterLabel");

    if (waterLabel)
        waterLabel.textContent =
            `${data.water} / 8 glasses`;


    const mealLabel =
        document.getElementById("mealLabel");

    if (mealLabel)
        mealLabel.textContent =
            `${data.meals} / 3 meals`;


    const workoutLabel =
        document.getElementById("workoutLabel");

    if (workoutLabel)
        workoutLabel.textContent =
            `${data.workouts} workout${data.workouts === 1 ? "" : "s"} today`;


    const heroStreak =
        document.getElementById("heroStreak");

    if (heroStreak)
        heroStreak.textContent =
            data.streak;


    const heroWater =
        document.getElementById("heroWater");

    if (heroWater)
        heroWater.textContent =
            data.water;


    const heroWorkout =
        document.getElementById("heroWorkout");

    if (heroWorkout)
        heroWorkout.textContent =
            data.workouts;


    const heroGoal =
        document.getElementById("heroGoal");

    if (heroGoal)
        heroGoal.textContent =
            data.goal || "Choose your goal";


    const workoutPlan =
        document.getElementById("workoutPlan");

    if (workoutPlan)
        workoutPlan.textContent =
            data.workoutPlan ||
            "No workout selected yet.";


    updateProgress();

}


/* ================= PROGRESS ================= */

function updateProgress() {

    const waterProgress =
        Math.min(data.water, 8);

    const mealProgress =
        Math.min(data.meals, 3);

    const workoutProgress =
        data.workouts > 0 ? 1 : 0;


    const total =
        waterProgress +
        mealProgress +
        workoutProgress;


    const percentage =
        Math.round(
            (total / 12) * 100
        );


    const progressBar =
        document.getElementById("progressBar");

    const progressText =
        document.getElementById("progressText");

    const heroProgress =
        document.getElementById("heroProgress");

    const heroProgressBar =
        document.getElementById("heroProgressBar");


    if (progressBar)
        progressBar.style.width =
            `${percentage}%`;


    if (progressText)
        progressText.textContent =
            `${percentage}%`;


    if (heroProgress)
        heroProgress.textContent =
            `${percentage}%`;


    if (heroProgressBar)
        heroProgressBar.style.width =
            `${percentage}%`;


    const circle =
        document.querySelector(".progress-circle");


    if (circle) {

        const degrees =
            percentage * 3.6;

        circle.style.background = `
            radial-gradient(
                circle,
                #0b2922 58%,
                transparent 59%
            ),
            conic-gradient(
                var(--primary) ${degrees}deg,
                rgba(255,255,255,.08) ${degrees}deg
            )
        `;

    }

}


/* ================= LOGIN ================= */

function login() {

    const input =
        document.getElementById("loginName");

    const name =
        input.value.trim();


    if (!name) {

        showToast(
            "Please enter your name."
        );

        input.focus();

        return;

    }


    data.name = name;

    saveData();


    const modalElement =
        document.getElementById("loginModal");

    const modal =
        bootstrap.Modal.getInstance(
            modalElement
        );


    if (modal)
        modal.hide();


    showToast(
        `Welcome to FitAI, ${name}! 👋`
    );

}


function handleLoginEnter(event) {

    if (event.key === "Enter") {

        login();

    }

}


/* ================= RESET ================= */

function resetApp() {

    const confirmed =
        confirm(
            "Are you sure you want to reset all FitAI data?"
        );


    if (!confirmed)
        return;


    localStorage.removeItem(
        "fitAIData"
    );


    location.reload();

}


/* ================= GOAL ================= */

function selectGoal(goal) {

    data.goal = goal;

    if (data.streak < 1)
        data.streak = 1;


    saveData();


    document
        .querySelectorAll(".goal-card")
        .forEach(card => {

            card.classList.remove(
                "selected"
            );

        });


    event.currentTarget.classList.add(
        "selected"
    );


    showToast(
        `${goal} selected! 🎯`
    );

}


/* ================= WATER ================= */

function addWater() {

    if (data.water >= 8) {

        showToast(
            "You've reached your 8-glass demo target! 💧"
        );

        return;

    }


    data.water++;

    saveData();


    if (data.water === 8) {

        showToast(
            "Great! Water target completed. 💧"
        );

    }

    else {

        showToast(
            "Water added! 💧"
        );

    }

}


/* ================= MEAL ================= */

function addMeal() {

    if (data.meals >= 3) {

        showToast(
            "You've already tracked 3 meals today."
        );

        return;

    }


    data.meals++;

    saveData();


    showToast(
        "Meal tracked! 🍽️"
    );

}


/* ================= WORKOUT ================= */

function completeWorkout() {

    data.workouts++;

    data.streak =
        Math.max(
            data.streak,
            1
        );


    saveData();


    showToast(
        "Workout completed! Great job! 💪"
    );

}


/* ================= WORKOUT PLAN ================= */

function saveWorkout() {

    const select =
        document.getElementById(
            "workoutSelect"
        );


    const value =
        select.value;


    if (!value) {

        showToast(
            "Please choose a workout first."
        );

        return;

    }


    data.workoutPlan =
        value;


    saveData();


    showToast(
        "Workout plan saved! 🏋️"
    );

}


/* ================= BMI ================= */

function calculateBMI() {

    const height =
        parseFloat(
            document.getElementById(
                "height"
            ).value
        );


    const weight =
        parseFloat(
            document.getElementById(
                "weight"
            ).value
        );


    const result =
        document.getElementById(
            "bmiResult"
        );


    if (
        !height ||
        !weight ||
        height <= 0 ||
        weight <= 0
    ) {

        result.innerHTML =
            "Please enter valid height and weight.";

        return;

    }


    const bmi =
        weight /
        Math.pow(
            height / 100,
            2
        );


    let status;


    if (bmi < 18.5) {

        status =
            "Below the common adult BMI range";

    }

    else if (bmi < 25) {

        status =
            "Within the common adult BMI range";

    }

    else if (bmi < 30) {

        status =
            "Above the common adult BMI range";

    }

    else {

        status =
            "30 or above";

    }


    result.innerHTML = `

        <strong>
            BMI: ${bmi.toFixed(1)}
        </strong>

        <br>

        ${status}.

        <br>

        <small>
            BMI is a general screening measure,
            not a diagnosis.
        </small>

    `;


    showToast(
        "BMI calculated successfully."
    );

}


/* ================= CALORIES ================= */

function calculateCalories() {

    const age =
        parseFloat(
            document.getElementById(
                "age"
            ).value
        );


    const weight =
        parseFloat(
            document.getElementById(
                "calWeight"
            ).value
        );


    const height =
        parseFloat(
            document.getElementById(
                "calHeight"
            ).value
        );


    const gender =
        document.getElementById(
            "gender"
        ).value;


    const result =
        document.getElementById(
            "calorieResult"
        );


    if (
        !age ||
        !weight ||
        !height ||
        age <= 0 ||
        weight <= 0 ||
        height <= 0
    ) {

        result.textContent =
            "Please enter valid details.";

        return;

    }


    let bmr;


    if (gender === "male") {

        bmr =
            (10 * weight) +
            (6.25 * height) -
            (5 * age) +
            5;

    }

    else {

        bmr =
            (10 * weight) +
            (6.25 * height) -
            (5 * age) -
            161;

    }


    const calories =
        Math.round(
            bmr * 1.35
        );


    result.innerHTML = `

        <strong>
            ${calories.toLocaleString()} kcal/day
        </strong>

        <br>

        Estimated maintenance level.

        <br>

        <small>
            General estimate only.
        </small>

    `;


    showToast(
        "Calorie estimate calculated."
    );

}


/* ================= CHAT ================= */

function addChat(text, type) {

    const area =
        document.getElementById(
            "chatMessages"
        );


    const message =
        document.createElement(
            "div"
        );


    message.classList.add(
        "message",
        type === "user"
            ? "user-message"
            : "bot-message"
    );


    const avatar =
        document.createElement(
            "div"
        );


    avatar.className =
        "message-avatar";


    avatar.textContent =
        type === "user"
            ? "👤"
            : "🤖";


    const content =
        document.createElement(
            "div"
        );


    content.textContent =
        text;


    message.appendChild(
        avatar
    );


    message.appendChild(
        content
    );


    area.appendChild(
        message
    );


    area.scrollTop =
        area.scrollHeight;

}


/* ================= BOT RESPONSE ================= */

function getBotResponse(text) {

    const t =
        text.toLowerCase();


    if (
        t.includes("workout") ||
        t.includes("exercise") ||
        t.includes("gym")
    ) {

        return `
For a beginner, start with a simple full-body routine:
warm-up, bodyweight squats, push-ups, a pulling movement
if available, lunges and a cool-down. Focus on good form
and gradual progress rather than doing too much at once.
        `;

    }


    if (
        t.includes("water") ||
        t.includes("hydration")
    ) {

        return `
FitAI's demo tracker uses 8 glasses as a simple daily
tracking target. Keep water available throughout the day
and pay attention to thirst, activity and weather.
        `;

    }


    if (
        t.includes("bmi") ||
        t.includes("body mass")
    ) {

        return `
You can use the BMI Calculator in the Smart Tools section.
Enter your height and weight to get a general BMI estimate.
Remember that BMI is only a screening measure.
        `;

    }


    if (
        t.includes("motivat") ||
        t.includes("lazy") ||
        t.includes("start")
    ) {

        return `
Don't wait for perfect motivation. Choose one small action
you can complete today — a short walk, a simple workout or
one healthy habit. Consistency grows from small wins.
        `;

    }


    if (
        t.includes("diet") ||
        t.includes("food") ||
        t.includes("nutrition") ||
        t.includes("eat")
    ) {

        return `
For balanced meals, include a protein source, vegetables
or fruit, whole grains or another carbohydrate source,
and enough fluids. Your needs can vary depending on your
age, activity and goals.
        `;

    }


    if (
        t.includes("goal")
    ) {

        return `
FitAI currently offers three demo goals: Lose Weight,
Build Muscle and Stay Fit. Choose the one that best
matches what you want to focus on.
        `;

    }


    return `
I'm your FitAI Coach demo. I can help with workouts,
water tracking, BMI, nutrition basics, goals and motivation.
Try asking me one of those!
    `;

}


/* ================= SEND ================= */

function sendMessage() {

    const input =
        document.getElementById(
            "chatInput"
        );


    const text =
        input.value.trim();


    if (!text)
        return;


    addChat(
        text,
        "user"
    );


    input.value = "";


    setTimeout(() => {

        addChat(
            getBotResponse(text),
            "bot"
        );

    }, 400);

}


/* ================= ENTER ================= */

function handleEnter(event) {

    if (event.key === "Enter") {

        event.preventDefault();

        sendMessage();

    }

}


/* ================= QUICK ASK ================= */

function quickAsk(topic) {

    const prompts = {

        workout:
            "Give me a workout plan",

        water:
            "How should I track water?",

        motivation:
            "I need motivation",

        bmi:
            "How can I calculate BMI?",

        diet:
            "Give me nutrition advice"

    };


    const input =
        document.getElementById(
            "chatInput"
        );


    input.value =
        prompts[topic] || "";


    sendMessage();

}


/* ================= TOAST ================= */

let toastTimer;


function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    const toastMessage =
        document.getElementById(
            "toastMessage"
        );


    if (!toast || !toastMessage)
        return;


    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 2500);

}