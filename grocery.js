// Get the grocery list checkboxes

const checkboxes = document.querySelectorAll(
    '#groceryItems input[type="checkbox"]'
);


// Finish shopping

function finishShopping() {

    let allChecked = true;

    checkboxes.forEach(function(checkbox) {

        if (!checkbox.checked) {
            allChecked = false;
        }

    });

    if (allChecked) {

        document.getElementById("pageTitle").textContent =
            "Grocery List- Check off items!";

        document.getElementById("shoppingButtons").hidden = true;

        document.getElementById("completedSection").hidden = false;

        document.getElementById("emptyList").hidden = true;

        document.getElementById("userName").hidden = true;

    } else {

        alert("Please check off all grocery items first.");

    }

}


// Clear grocery list

function clearList() {

    document.getElementById("groceryBox").hidden = true;

    document.getElementById("emptyList").hidden = false;

    document.querySelector(".selected-meal").hidden = true;

    checkboxes.forEach(function(checkbox) {

        checkbox.checked = false;

    });

}


// Return to shopping if an item is unchecked

checkboxes.forEach(function(checkbox) {

    checkbox.addEventListener("change", function() {

        document.getElementById("completedSection").hidden = true;

        document.getElementById("shoppingButtons").hidden = false;

    });

});


// View recipe

function viewRecipe() {

    window.location.href = "pizza-recipe.html";

}


// Spin again

function spinAgain() {
    window.location.href = "meal-roulette.html";
}
