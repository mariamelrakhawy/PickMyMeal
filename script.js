

let ingredients = JSON.parse(
    localStorage.getItem("pickMyMealIngredients")
) || ["Chicken", "Tomato", "Rice"];

let removedIngredient = null;
let removedIndex = null;



function saveIngredients() {

    localStorage.setItem(
        "pickMyMealIngredients",
        JSON.stringify(ingredients)
    );

}



function displayIngredients() {

    let list = document.getElementById("ingredientList");

    list.innerHTML = "";

    ingredients.forEach(function(ingredient, index) {

        let row = document.createElement("div");
        row.className = "ingredient-row";

        let name = document.createElement("span");
        name.textContent = ingredient;

        let button = document.createElement("button");
        button.textContent = "Remove";

        button.onclick = function() {
            removeIngredient(index);
        };

        row.appendChild(name);
        row.appendChild(button);

        list.appendChild(row);

    });

}



function addIngredient() {

    let input = document.getElementById("ingredientInput");

    let ingredient = input.value.trim();

    if (ingredient === "") {

        alert("Please enter an ingredient.");
        return;

    }

    let exists = ingredients.some(function(item) {

        return item.toLowerCase() === ingredient.toLowerCase();

    });

    if (exists) {

        alert("This ingredient already exists.");
        return;

    }

    ingredients.push(ingredient);

    input.value = "";

    saveIngredients();
    displayIngredients();

}



function removeIngredient(index) {

    removedIngredient = ingredients[index];
    removedIndex = index;

    ingredients.splice(index, 1);

    document.getElementById("undoButton").hidden = false;

    saveIngredients();
    displayIngredients();

}



function undoRemove() {

    if (removedIngredient !== null) {

        let exists = ingredients.some(function(item) {

            return item.toLowerCase() ===
                   removedIngredient.toLowerCase();

        });

        if (!exists) {

            ingredients.splice(
                removedIndex, 0, removedIngredient
            );

        }

        removedIngredient = null;

        document.getElementById("undoButton").hidden = true;

        saveIngredients();
        displayIngredients();

    }

}



const recipes = {

    chicken: {

        name: "Chicken Rice Bowl",

        image: "chicken.jpg",

        time: 25,

        ingredients: ["Chicken", "Tomato", "Rice"],

        required: ["chicken", "tomato", "rice"],

        instructions: [
            "Cook the rice",
            "Cook the chicken thoroughly",
            "Add chopped tomatoes",
            "Mix everything and serve"
        ]

    },

    tomato: {

        name: "Tomato Rice",

        image: "tomato.jpg",

        time: 20,

        ingredients: ["Salt (optional)", "Tomato", "Rice"],

        required: ["tomato", "rice"],

        instructions: [
            "Wash the rice",
            "Cook the rice",
            "Add chopped tomatoes and salt if available",
            "Mix everything and serve"
        ]

    }

};



function displayMeals() {

    let mealList = document.getElementById("mealList");

    let available = ingredients.map(function(item) {

        return item.toLowerCase();

    });

    mealList.innerHTML = "";

    Object.keys(recipes).forEach(function(key) {

        let recipe = recipes[key];

        let matches = recipe.required.every(function(item) {

            return available.includes(item);

        });

        if (matches) {

            mealList.innerHTML += `

                <div class="meal-card">

                    <img src="${recipe.image}"
                         alt="${recipe.name}">

                    <h3>${recipe.name}</h3>

                    <p>Cooking time: ${recipe.time} min</p>

                    <button onclick="window.location.href='recipe.html?meal=${key}'">
                        View Recipe
                    </button>

                </div>

            `;

        }

    });

    if (mealList.innerHTML === "") {

        mealList.innerHTML = `
            <p class="no-meals">
                No matching meals found.
                Try adding more ingredients!
            </p>
        `;

    }

}



function displayRecipe() {

    let params = new URLSearchParams(window.location.search);

    let meal = params.get("meal");

    if (meal !== "chicken" && meal !== "tomato") {

        window.location.replace("meals.html");
        return;

    }

    let recipe = recipes[meal];

    document.getElementById("recipeTitle").textContent =
        recipe.name;

    document.getElementById("recipeImage").src =
        recipe.image;

    document.getElementById("recipeImage").alt =
        recipe.name;

    document.getElementById("recipeInfo").textContent =
        recipe.time + " minutes | 2 servings";

    recipe.ingredients.forEach(function(item) {

        let li = document.createElement("li");

        li.textContent = item;

        document.getElementById("recipeIngredients")
                .appendChild(li);

    });

    recipe.instructions.forEach(function(step) {

        let li = document.createElement("li");

        li.textContent = step;

        document.getElementById("recipeInstructions")
                .appendChild(li);

    });

}



if (document.getElementById("ingredientList")) {

    displayIngredients();

}

if (document.getElementById("mealList")) {

    displayMeals();

}

if (document.getElementById("recipeTitle")) {

    displayRecipe();

}
