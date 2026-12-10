// Feature 5: Weekly Meal Planner - Noreen Omara
// FEATURE 5: Weekly Meal Planner

// 1. Days of the week
const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
];

// 2. Get HTML elements
const weeklyPlan = document.getElementById("weeklyPlan");
const plannerMessage = document.getElementById("plannerMessage");

// 3. Retrieve saved meals
let plan = JSON.parse(
    localStorage.getItem("pickMyMealWeeklyPlan") || "{}"
);

// 4. Save the weekly plan
function savePlan() {
    localStorage.setItem(
        "pickMyMealWeeklyPlan",
        JSON.stringify(plan)
    );
}

// 5. Display the weekly plan
function displayPlan() {

    weeklyPlan.innerHTML = "";

    days.forEach(function (day) {

        const meal = plan[day];

        const card = document.createElement("div");
        card.className = "planner-day-card";

        // Day name
        const dayLabel = document.createElement("div");
        dayLabel.className = "planner-day-label";
        dayLabel.textContent = day.slice(0, 3);

        // Meal information
        const mealInfo = document.createElement("div");
        mealInfo.className = "planner-meal-info";

        if (meal && meal.image) {

            const image = document.createElement("img");
            image.src = meal.image;
            image.alt = meal.name;
            image.className = "planner-meal-image";

            mealInfo.appendChild(image);
        }

        const mealName = document.createElement("span");

        mealName.textContent = meal
            ? meal.name
            : "No meal planned";

        if (!meal) {
            mealName.className = "planner-empty-meal";
        }

        mealInfo.appendChild(mealName);

        // Action buttons
        const actions = document.createElement("div");
        actions.className = "planner-actions";

        // Edit button
        const editButton = document.createElement("button");

        editButton.type = "button";
        editButton.className = "planner-edit-button";
        editButton.textContent = "Edit";
        editButton.setAttribute("aria-label", "Edit " + day);

        editButton.addEventListener("click", function () {
            editMeal(day);
        });

        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.className = "planner-delete-button";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", "Delete " + day);

        deleteButton.addEventListener("click", function () {
            deleteMeal(day);
        });

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        card.appendChild(dayLabel);
        card.appendChild(mealInfo);
        card.appendChild(actions);

        weeklyPlan.appendChild(card);

    });
}

// 6. Edit an existing meal
function editMeal(day) {

    if (!plan[day]) {

        plannerMessage.textContent =
            "No meal is planned for this day.";

        return;
    }

    window.location.href =
        "add-edit-meal.html?day=" + encodeURIComponent(day);
}

// 7. Delete an existing meal
function deleteMeal(day) {

    if (!plan[day]) {

        plannerMessage.textContent =
            "No meal is planned for this day.";

        return;
    }

    delete plan[day];

    savePlan();

    plannerMessage.textContent = "";

    displayPlan();
}

// 8. Initial page display
displayPlan();