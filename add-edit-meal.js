// Feature 5: Weekly Meal Planner - Noreen Omara
// FEATURE 5: Add / Edit Meal

// 1. Get HTML elements
const plannerForm = document.getElementById("plannerForm");
const daySelect = document.getElementById("plannerDay");
const mealSelect = document.getElementById("plannerMeal");
const message = document.getElementById("plannerFormMessage");

const preview = document.getElementById("plannerPreview");
const previewImage = document.getElementById("plannerPreviewImage");
const previewName = document.getElementById("plannerPreviewName");

// 2. Retrieve saved weekly plan
let plan = JSON.parse(
    localStorage.getItem("pickMyMealWeeklyPlan") || "{}"
);

// 3. Local meals and food images
let meals = [
    { name: "Avocado Toast", image: "avacado toast.jpeg" },
    { name: "Banana Oats", image: "banana oats.jpeg" },
    { name: "Banana Smoothie", image: "banana smoothie.jpeg" },
    { name: "Berry Pancakes", image: "berry pancakes.jpeg" },
    { name: "Beef Burrito", image: "beef burrito.jpeg" },
    { name: "Chicken Tacos", image: "chick tacos.jpeg" },
    { name: "Chicken Ramen", image: "chicken ramen.jpeg" },
    { name: "Chicken Teriyaki", image: "chicken teriyaki.jpeg" },
    { name: "Chicken Parmesan", image: "chicken parmesian.jpeg" },
    { name: "Greek Yogurt Bowl", image: "greek yogurt bowl.jpeg" },
    { name: "Grilled Salmon Bowl", image: "Grilled-Salmon-Bowl.jpeg" },
    { name: "Creamy Mushroom Pasta", image: "creamy mushroom pasta.jpeg" },
    { name: "Mac and Cheese", image: "mac and cheese.jpeg" },
    { name: "Pepperoni Pizza", image: "pepperoni pizza.jpeg" },
    { name: "Vegetable Sushi", image: "veg sushi.jpeg" },
    { name: "Loaded Nachos", image: "loaded nachos.jpeg" },
    { name: "Classic Cheeseburger", image: "classic cheese burg.jpeg" },
    { name: "Strawberry Cheesecake", image: "strawberry cheesecake.jpeg" }
];

// 4. Check whether the user is editing
const parameters = new URLSearchParams(window.location.search);
const editingDay = parameters.get("day");

if (editingDay && plan[editingDay]) {

    daySelect.value = editingDay;
    daySelect.disabled = true;

    document.getElementById("plannerFormTitle").textContent =
        "Edit Meal";

    document.getElementById("plannerSave").textContent =
        "Save Changes";

    const savedMeal = plan[editingDay];

    const exists = meals.some(function (meal) {
        return meal.name === savedMeal.name;
    });

    if (!exists) {
        meals.push(savedMeal);
    }
}

// 5. Display meal options
function displayMealOptions() {

    const selectedValue = mealSelect.value;

    mealSelect.innerHTML =
        '<option value="">Choose a meal</option>';

    meals.forEach(function (meal, index) {

        const option = document.createElement("option");

        option.value = index;
        option.textContent = meal.name;

        mealSelect.appendChild(option);
    });

    mealSelect.value = selectedValue;
}

// 6. Display selected meal image
function displayPreview() {

    if (mealSelect.value === "") {

        preview.hidden = true;
        return;
    }

    const meal = meals[Number(mealSelect.value)];

    previewImage.src = meal.image;
    previewImage.alt = meal.name;
    previewName.textContent = meal.name;

    preview.hidden = false;
}

mealSelect.addEventListener("change", function () {

    message.textContent = "";
    displayPreview();

});

daySelect.addEventListener("change", function () {

    message.textContent = "";

});

// 7. Save the selected meal
plannerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const day = daySelect.value;
    const selectedMeal = mealSelect.value;

    if (day === "" || selectedMeal === "") {

        message.textContent =
            "Please select a day and a meal.";

        return;
    }

    const meal = meals[Number(selectedMeal)];

    plan[day] = {
        name: meal.name,
        image: meal.image
    };

    localStorage.setItem(
        "pickMyMealWeeklyPlan",
        JSON.stringify(plan)
    );

    window.location.href = "meal-planner.html";
});

// 8. Live API integration
async function loadLiveMeals() {

    const apiStatus = document.createElement("p");

    apiStatus.className = "planner-api-status";
    apiStatus.setAttribute("role", "status");
    apiStatus.textContent = "Loading additional meals...";

    mealSelect.insertAdjacentElement("afterend", apiStatus);

    try {

        const response = await fetch(
            "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken"
        );

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        if (data.meals && data.meals.length > 0) {

            data.meals.forEach(function (recipe) {

                const exists = meals.some(function (meal) {
                    return meal.name.toLowerCase() ===
                        recipe.strMeal.toLowerCase();
                });

                if (!exists) {

                    meals.push({
                        name: recipe.strMeal,
                        image: recipe.strMealThumb
                    });

                }

            });

            displayMealOptions();

            apiStatus.textContent =
                "Additional meals loaded successfully.";

        } else {

            apiStatus.textContent =
                "No additional meals found.";
        }

    } catch (error) {

        apiStatus.textContent =
            "Live meals unavailable. You can still select local meals.";

        console.error(error);
    }
}

// 9. Initial page display
displayMealOptions();

if (editingDay && plan[editingDay]) {

    const index = meals.findIndex(function (meal) {
        return meal.name === plan[editingDay].name;
    });

    if (index !== -1) {

        mealSelect.value = index;
        displayPreview();

    }
}

loadLiveMeals();