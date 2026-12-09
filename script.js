
// =====================================
// 1. GET THE HTML ELEMENTS
// =====================================

const mainScreen = document.getElementById("mainScreen");
const resultScreen = document.getElementById("resultScreen");

const wheel = document.getElementById("wheel");
const resultWheel = document.getElementById("resultWheel");

const wheelLabels = document.getElementById("wheelLabels");
const resultWheelLabels =
    document.getElementById("resultWheelLabels");

const spinButton = document.getElementById("spinButton");
const spinAgainButton =
    document.getElementById("spinAgainButton");

const backButton = document.getElementById("backButton");

const mealForm = document.getElementById("mealForm");
const mealInput = document.getElementById("mealInput");
const mealList = document.getElementById("mealList");
const inputMessage = document.getElementById("inputMessage");

const selectedMealElement =
    document.getElementById("selectedMeal");

const recipeCard = document.getElementById("recipeCard");
const recipeContent = document.getElementById("recipeContent");


// =====================================
// 2. INITIAL MEAL OPTIONS
// =====================================

let meals = ["Pizza", "Burger", "Pasta", "Salad"];

let currentRotation = 0;
let isSpinning = false;
let selectedMeal = "";


// =====================================
// 3. FOOD ICONS
// =====================================

function getMealIcon(meal) {

    const name = meal.toLowerCase();

    if (name.includes("pizza")) return "🍕";
    if (name.includes("burger")) return "🍔";
    if (name.includes("pasta")) return "🍝";
    if (name.includes("salad")) return "🥗";
    if (name.includes("chicken")) return "🍗";
    if (name.includes("sushi")) return "🍣";
    if (name.includes("rice")) return "🍚";
    if (name.includes("sandwich")) return "🥪";
    if (name.includes("soup")) return "🍲";

    return "🍽️";
}


// =====================================
// 4. DRAW THE WHEEL
// =====================================

const wheelColors = [
    "#AFC9AE",
    "#AFC9AE",
    "#AFC9AE",
    "#AFC9AE",
    "#AFC9AE",
    "#AFC9AE"
];

function drawWheel() {

    const wheels = [
        { element: wheel, labels: wheelLabels },
        { element: resultWheel, labels: resultWheelLabels }
    ];

    wheels.forEach(function (wheelItem) {

        wheelItem.labels.innerHTML = "";

        if (meals.length === 0) {
            wheelItem.element.style.background = "#AFC9AE";
            return;
        }

        const sectionSize = 360 / meals.length;

        const colorParts = meals.map(function (meal, index) {

            const start = index * sectionSize;
            const end = start + sectionSize;

            const color = wheelColors[index % wheelColors.length];

            return `${color} ${start}deg ${end - 1}deg,
                    #24563D ${end - 1}deg ${end}deg`;
        });

        wheelItem.element.style.background =
            `conic-gradient(from 0deg, ${colorParts.join(", ")})`;

        meals.forEach(function (meal, index) {

            const angle = index * sectionSize + sectionSize / 2;

            const label = document.createElement("div");

            label.className = "wheel-label";

            label.innerHTML = `
                <span>${getMealIcon(meal)}</span>
                <br>
                <span>${meal}</span>
            `;

            label.style.transform =
                `translate(-50%, -50%)
                 rotate(${angle}deg)
                 translateY(-72px)
                 rotate(${-angle}deg)`;

            wheelItem.labels.appendChild(label);

        });

    });

    wheel.style.transform = `rotate(${currentRotation}deg)`;
    resultWheel.style.transform = `rotate(${currentRotation}deg)`;
}


// =====================================
// 5. DISPLAY THE MEAL OPTIONS
// =====================================

function displayMeals() {

    mealList.innerHTML = "";

    meals.forEach(function (meal, index) {

        const item = document.createElement("li");

        const name = document.createElement("span");
        name.textContent = meal;

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";
        removeButton.className = "remove-button";

        removeButton.addEventListener("click", function () {
            removeMeal(index);
        });

        item.appendChild(name);
        item.appendChild(removeButton);

        mealList.appendChild(item);

    });

    drawWheel();
}


// =====================================
// 6. ADD A MEAL
// =====================================

mealForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (isSpinning) return;

    const newMeal = mealInput.value.trim();

    inputMessage.textContent = "";

    if (newMeal === "") {

        inputMessage.textContent =
            "Please enter a meal name.";

        return;
    }

    const alreadyExists = meals.some(function (meal) {

        return meal.toLowerCase() === newMeal.toLowerCase();

    });

    if (alreadyExists) {

        inputMessage.textContent =
            "This meal has already been added.";

        return;
    }

    meals.push(newMeal);

    mealInput.value = "";

    inputMessage.textContent = "";

    displayMeals();

});


// =====================================
// 7. REMOVE A MEAL
// =====================================

function removeMeal(index) {

    if (isSpinning) return;

    meals.splice(index, 1);

    inputMessage.textContent = "";

    displayMeals();

    if (meals.length === 0) {

        inputMessage.textContent =
            "All meals have been removed. Add a meal to spin again.";

    }

}


// =====================================
// 8. SPIN THE WHEEL
// =====================================

function spinWheel(fromResultScreen) {

    if (isSpinning) return;

    if (meals.length === 0) {

        if (!fromResultScreen) {

            inputMessage.textContent =
                "Please add meal options before spinning.";

        }

        return;
    }

    isSpinning = true;

    spinButton.disabled = true;
    spinAgainButton.disabled = true;

    selectedMeal =
        meals[Math.floor(Math.random() * meals.length)];

    const selectedIndex = meals.indexOf(selectedMeal);

    const sectionSize = 360 / meals.length;

    const selectedAngle =
        selectedIndex * sectionSize + sectionSize / 2;

    const targetAngle = 360 - selectedAngle;

    const currentAngle =
        ((currentRotation % 360) + 360) % 360;

    const rotationNeeded =
        (targetAngle - currentAngle + 360) % 360;

    currentRotation += 360 * 5 + rotationNeeded;

    wheel.style.transform =
        `rotate(${currentRotation}deg)`;

    resultWheel.style.transform =
        `rotate(${currentRotation}deg)`;

    if (!fromResultScreen) {

        inputMessage.textContent = "";

    }

    setTimeout(function () {

        isSpinning = false;

        spinButton.disabled = false;
        spinAgainButton.disabled = false;

        showResult();

    }, 4300);

}


// =====================================
// 9. SHOW THE RESULT SCREEN
// =====================================

function showResult() {

    mainScreen.hidden = true;
    resultScreen.hidden = false;

    selectedMealElement.textContent =
        getMealIcon(selectedMeal) + " " +
        selectedMeal.toUpperCase() + "!";

    resultWheel.style.transform =
        `rotate(${currentRotation}deg)`;

    recipeCard.hidden = true;

    loadRecipe(selectedMeal);

}


// =====================================
// 10. RETURN TO THE MAIN SCREEN
// =====================================

function showMainScreen() {

    resultScreen.hidden = true;
    mainScreen.hidden = false;

    wheel.style.transform =
        `rotate(${currentRotation}deg)`;

    displayMeals();

}


// =====================================
// 11. BUTTON ACTIONS
// =====================================

spinButton.addEventListener("click", function () {

    spinWheel(false);

});

spinAgainButton.addEventListener("click", function () {

    spinWheel(true);

});

backButton.addEventListener("click", function () {

    showMainScreen();

});


// =====================================
// 12. LIVE RECIPE API
// =====================================

async function loadRecipe(mealName) {

    recipeCard.hidden = false;

    recipeContent.textContent =
        "Loading recipe information...";

    try {

        const apiURL =
            "https://www.themealdb.com/api/json/v1/1/search.php?s="
            + encodeURIComponent(mealName);

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        if (!data.meals || data.meals.length === 0) {

            recipeContent.textContent =
                "No recipe was found for " + mealName +
                ". You can still enjoy your roulette result!";

            return;
        }

        const recipe = data.meals[0];

        recipeContent.innerHTML = "";

        const content = document.createElement("div");
        content.className = "recipe-content";

        const image = document.createElement("img");
        image.src = recipe.strMealThumb;
        image.alt = recipe.strMeal;
        image.className = "recipe-image";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = recipe.strMeal;

        const category = document.createElement("p");
        category.textContent =
            "Category: " + (recipe.strCategory || "Not available");

        const area = document.createElement("p");
        area.textContent =
            "Cuisine: " + (recipe.strArea || "Not available");

        const link = document.createElement("a");

        link.href =
            recipe.strSource || recipe.strYoutube ||
            "https://www.themealdb.com/";

        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View Recipe";
        link.className = "recipe-link";

        details.appendChild(title);
        details.appendChild(category);
        details.appendChild(area);
        details.appendChild(link);

        content.appendChild(image);
        content.appendChild(details);

        recipeContent.appendChild(content);

    } catch (error) {

        recipeContent.textContent =
            "Recipe information is currently unavailable. " +
            "Please check your internet connection.";

        console.error(error);

    }

}


// =====================================
// 13. INITIAL PAGE DISPLAY
// =====================================

displayMeals();
