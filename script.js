var resultsContainer = document.getElementById("resultsContainer");
var loader = document.getElementById("loader");

var foodData = [];

function searchFood() {
  var query = document.getElementById("searchInput").value;

  if (query === "") {
    return;
  }

  loader.classList.remove("hidden");

  fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=" + query)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      if (data.meals) {
        foodData = data.meals;
        displayFood(foodData);
      } else {
        resultsContainer.innerHTML = "<p>No results found</p>";
      }
      loader.classList.add("hidden");
    })
    .catch(function () {
      resultsContainer.innerHTML = "<p>Error fetching data</p>";
      loader.classList.add("hidden");
    });
}

function displayFood(meals) {
  resultsContainer.innerHTML = "";

  for (var i = 0; i < meals.length; i++) {
    var meal = meals[i];

    var card = document.createElement("div");
    card.className = "card";

    card.innerHTML =
      '<img src="' + meal.strMealThumb + '">' +
      '<div class="card-content">' +
      "<h3>" + meal.strMeal + "</h3>" +
      "<p>Category: " + meal.strCategory + "</p>" +
      "<p>Origin: " + meal.strArea + "</p>" +
      "</div>";

    resultsContainer.appendChild(card);
  }
}

function filterCategory() {
  displayFood(foodData);
}
