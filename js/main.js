var mealsHome = [];
var mealsDetails = [];
var mealsArea = [];
var SelectedCategoryMeals = [];
var mealsIngredient = [];
var SelectedingredientMeals = [];
var mealsSearch = [];
var mealsSearchLetter = [];

var areabtn = document.querySelector(".areabtn");
var searchbtn = document.querySelector(".searchbtn");
var searchbtnLetter = document.querySelector(".searchbtnLetter");
var categorybtn = document.querySelector(".categorybtn");
var contactbtn = document.querySelector(".contactbtn");
var ingredientbtn = document.querySelector(".ingredientbtn");

// home section
async function getMeals() {
  try {
    var response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=a`
    );
    var alldata = await response.json();
    mealsHome = alldata.meals;
    console.log(mealsHome);
    displayMeal();
  } catch (error) {
    console.log("error");
  }
}
function displayMeal() {
  cart = "";

  for (var i = 0; i < mealsHome.length; i++) {
    cart += `<div class="col-md-3">
            <div class="card h-100 hoverimg position-relative overflow-hidden">
              <div class="inner position-relative">
              <img src="${mealsHome[i].strMealThumb}" class="card-img-top mealImg" data-id="${mealsHome[i].idMeal}" /> 
                <div class="card-body hover-body">
                  <h5 class="card-title text-dark fw-bold">${mealsHome[i].strMeal}</h5>
                </div>
              </div>
            </div>
          </div>`;
  }
  document.querySelector("#meal-cards").innerHTML = cart;
}
getMeals();

// details section
document.querySelector("#meal-cards").addEventListener("click", function (e) {
  if (e.target.classList.contains("mealImg")) {
    let idFromImg = e.target.getAttribute("data-id");
    getDetails(idFromImg);
  }
});
async function getDetails(idFromImg) {
  try {
    var response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idFromImg}`
    );
    var alldata = await response.json();
    mealsDetails = alldata.meals;
    console.log(mealsDetails);
    DisplayDetails();
  } catch (error) {
    console.log("error");
  }
}
function DisplayDetails() {
  document.querySelector("main").classList.replace("d-block", "d-none");
  document.querySelector(".details").classList.replace("d-none", "d-block");
  document
    .querySelector(".search-section")
    .classList.replace("d-block", "d-none");
  var detail = `<div class="container my-5 position-relative">
    <div class="row g-4">
        <div class="col-md-4">
            <img src="${mealsDetails[0].strMealThumb}" class="img-fluid w-100 mb-3 me-3 rounded-3">
            <h3>${mealsDetails[0].strMeal}</h3>
        </div>

        <div class="col-md-8">
        
            <h2 class="mt-0">Instructions</h2>
            <p>${mealsDetails[0].strInstructions}</p>

            <h4>Area : <span class="fw-light fs-5">${mealsDetails[0].strArea}</span></h4>
            <h4>Category : <span class="fw-light fs-5">${mealsDetails[0].strCategory}</span></h4>
    
                <h4 class="mt-3">Recipes :</h4>
                <div class="d-flex flex-wrap gap-2"><input class="btn btn-primary" type="button" value="Input">
                <input class="btn btn-primary" type="button" value="${mealsDetails[0].strIngredient1}">
                <input class="btn btn-primary" type="button" value="${mealsDetails[0].strIngredient2}">
                <input class="btn btn-primary" type="button" value="${mealsDetails[0].strIngredient3}">
                <input class="btn btn-primary" type="button" value="${mealsDetails[0].strIngredient4}"></div>
    
                <h4 class="mt-4">Links :</h4>
                <div class="d-flex gap-2">  
                    <a href="${mealsDetails[0].strYoutube}" target="_blank" class="btn btn-success">Source</a>
                    <a href="${mealsDetails[0].strYoutube}" target="_blank" class="btn btn-danger">Youtube</a>
                </div>
        </div>

        </div>

    </div>`;

  document.querySelector("#detailPage").innerHTML = detail;
}

// searchName section
searchbtn.addEventListener("click", function () {
  document
    .querySelector(".search-section")
    .classList.replace("d-none", "d-block");
  document.querySelector("main").classList.replace("d-block", "d-none");
  document.querySelector(".details").classList.replace("d-block", "d-none");
  document
    .querySelector(".area-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".category-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".ingredient-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".contact-section")
    .classList.replace("d-block", "d-none");
});

var searchInput = document.querySelector("#searchInput");
var searchBtn = document.querySelector("#searchBtn");

async function searchNameApi(sName) {
  try {
    var response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${sName}`
    );
    var alldata = await response.json();
    mealsSearch = alldata.meals;
    console.log(mealsSearch);
    displaysearch();
  } catch (error) {
    console.log("error", error);
  }
}

function search() {
  searchBtn.addEventListener("click", function () {
    searchNameApi(searchInput.value);
  });

  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      searchNameApi(searchInput.value);
    }
  });

  searchInput.addEventListener("input", function () {
    let sName = searchInput.value.trim();
    if (sName.length >= 2) {
      searchNameApi(sName);
    }
  });
}

function displaysearch() {
  cart = "";
  for (var i = 0; i < mealsSearch.length; i++) {
    cart += `<div class="col-md-3 m-2">
            <div class="card h-100 hoverimg position-relative overflow-hidden">
              <div class="inner position-relative">
              <img src="${mealsSearch[i].strMealThumb}" class="card-img-top mealImg" data-id="${mealsSearch[i].idMeal}" /> 
                <div class="card-body hover-body">
                  <h5 class="card-title text-dark fw-bold">${mealsSearch[i].strMeal}</h5>
                </div>
              </div>
            </div>
          </div>`;
  }
  document.querySelector(".rowsearch").innerHTML = cart;
}

document.querySelector(".rowsearch").addEventListener("click", function (e) {
  document
    .querySelector(".search-section")
    .classList.replace("d-block", "d-none");

  if (e.target.classList.contains("mealImg")) {
    let idFromImg = e.target.getAttribute("data-id");
    getDetails(idFromImg);
  }
});

search();

// searchLetter section
var searchInputLetter = document.querySelector("#searchInputLetter");
var searchBtnLetter = document.querySelector("#searchBtnLetter");

searchInputLetter.addEventListener("input", function () {
  let sLetter = searchInputLetter.value.trim();

  if (sLetter.length > 1) {
    searchInputLetter.value = sLetter[0];
    sLetter = sLetter[0];
  }

  if (sLetter.length === 1) {
    searchApiLetter(sLetter);
  }
});

async function searchApiLetter(sLetter) {
  try {
    var response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${sLetter}`
    );
    var alldata = await response.json();
    mealsSearchLetter = alldata.meals;
    console.log(mealsSearchLetter);
    displaysearchLetter();
  } catch (error) {
    console.log("error", error);
  }
}

function searchLetter() {
  searchBtnLetter.addEventListener("click", function () {
    searchApiLetter(searchInputLetter.value);
  });

  searchInputLetter.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      searchApiLetter(searchInputLetter.value);
    }
  });

  searchInputLetter.addEventListener("input", function () {
    let sLetter = searchInputLetter.value.trim();
    if (sLetter.length >= 1) {
      searchApiLetter(sLetter);
    }
  });
}

function displaysearchLetter() {
  cart = "";
  for (var i = 0; i < mealsSearchLetter.length; i++) {
    cart += `<div class="col-md-3">
            <div class="card h-100 hoverimg position-relative overflow-hidden">
              <div class="inner position-relative">
              <img src="${mealsSearchLetter[i].strMealThumb}" class="card-img-top mealImg" data-id="${mealsSearchLetter[i].idMeal}" /> 
                <div class="card-body hover-body">
                  <h5 class="card-title text-dark fw-bold">${mealsSearchLetter[i].strMeal}</h5>
                </div>
              </div>
            </div>
          </div>`;
  }
  document.querySelector(".rowsearchL").innerHTML = cart;
}

document.querySelector(".rowsearchL").addEventListener("click", function (e) {
  document
    .querySelector(".search-section")
    .classList.replace("d-block", "d-none");

  if (e.target.classList.contains("mealImg")) {
    let idFromImg = e.target.getAttribute("data-id");
    getDetails(idFromImg);
  }
});

searchLetter();

// category section
categorybtn.addEventListener("click", function () {
  document
    .querySelector(".category-section")
    .classList.replace("d-none", "d-block");

  document.querySelector("main").classList.replace("d-block", "d-none");
  document.querySelector(".details").classList.replace("d-block", "d-none");
  document
    .querySelector(".area-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".ingredient-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".contact-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".search-section")
    .classList.replace("d-block", "d-none");
  categoryApi();
});

async function categoryApi() {
  try {
    var response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/categories.php`
    );
    var alldata = await response.json();
    mealsCategory = alldata.categories;
    console.log(mealsCategory);
    categoryMealsHome();
  } catch (error) {
    console.log("error", error);
  }
}

function categoryMealsHome() {
  let cart = "";
  for (var i = 0; i < mealsCategory.length; i++) {
    cart += `<div class="col-md-3">
              <div class="innercat text-white d-flex flex-column">
                <img src="${mealsCategory[i].strCategoryThumb}" class="card-img-top" data-id="${mealsCategory[i].strCategory}"/>
                <h5 class=" text-center mb-2 area-click" >${mealsCategory[i].strCategory}</h5>
              </div>
          </div>`;
  }
  document.querySelector("#category-cards").innerHTML = cart;
}

document
  .querySelector("#category-cards")
  .addEventListener("click", function (e) {
    if (e.target.classList.contains("area-click")) {
      let cat = e.target.innerHTML;
      DisplaycategoryMeals(cat);
    }

    if (e.target.tagName === "IMG") {
      let cat = e.target.getAttribute("data-id");
      DisplaycategoryMeals(cat);
    }
  });

async function DisplaycategoryMeals(cat) {
  try {
    var response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`
    );
    var alldata = await response.json();
    SelectedCategoryMeals = alldata.meals;
    console.log(SelectedCategoryMeals);
    displaySelectedCategoryMeals();
  } catch (error) {
    console.log("error", error);
  }
}

function displaySelectedCategoryMeals() {
  if (!SelectedCategoryMeals || !Array.isArray(SelectedCategoryMeals)) {
    document.querySelector("#category-cards").innerHTML = "";
    return;
  }

  let cart = "";
  for (let i = 0; i < SelectedCategoryMeals.length; i++) {
    cart += `<div class="col-md-3">
            <div class="card h-100 hoverimg position-relative overflow-hidden">
              <div class="inner position-relative">
              <img src="${SelectedCategoryMeals[i].strMealThumb}" class="card-img-top mealImg" data-id="${SelectedCategoryMeals[i].idMeal}" /> 
                <div class="card-body hover-body">
                  <h5 class="card-title text-dark fw-bold">${SelectedCategoryMeals[i].strMeal}</h5>
                </div>
              </div>
            </div>
          </div>`;
  }
  document.querySelector("#category-cards").innerHTML = cart;
}

document
  .querySelector("#category-cards")
  .addEventListener("click", function (e) {
    if (e.target.classList.contains("mealImg")) {
      let idFromImg = e.target.getAttribute("data-id");
      getDetails(idFromImg);
    }
  });

// area section
areabtn.addEventListener("click", function () {
  document
    .querySelector(".area-section")
    .classList.replace("d-none", "d-block");
  document.querySelector("main").classList.replace("d-block", "d-none");
  document.querySelector(".details").classList.replace("d-block", "d-none");
  document
    .querySelector(".category-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".ingredient-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".contact-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".search-section")
    .classList.replace("d-block", "d-none");
  areaApi();
});

async function areaApi() {
  try {
    var response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
    );
    var alldata = await response.json();
    mealsArea = alldata.meals;
    console.log(mealsArea);
    areaMealsHome();
  } catch (error) {
    console.log("error", error);
  }
}

function areaMealsHome() {
  let cart = "";
  for (var i = 0; i < mealsArea.length; i++) {
    cart += `<div class="col-md-3">
              <div class="inner text-white d-flex flex-row justify-content-center align-items-center">
              <i class="fa-solid fa-house-laptop fa-1x me-1 text-center mb-1" data-area="${mealsArea[i].strArea}"></i>
              <h4 class="area-click" >${mealsArea[i].strArea}</h4>
            </div>
          </div>`;
  }
  document.querySelector("#area-cards").innerHTML = cart;
}

document.querySelector("#area-cards").addEventListener("click", function (e) {
  if (e.target.classList.contains("area-click")) {
    let are = e.target.innerHTML;
    DisplayAreaMeals(are);
  }

  if (e.target.tagName === "i") {
    let are = e.target.getAttribute("data-area");
    DisplayAreaMeals(are);
  }
});

async function DisplayAreaMeals(are) {
  try {
    var response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?a=${are}`
    );
    var alldata = await response.json();
    SelectedAreaMeals = alldata.meals;
    console.log(SelectedAreaMeals);
    displaySelectedAreaMeals();
  } catch (error) {
    console.log("error", error);
  }
}

function displaySelectedAreaMeals() {
  let cart = "";
  for (let i = 0; i < SelectedAreaMeals.length; i++) {
    cart += `<div class="col-md-3">
            <div class="card h-100 hoverimg position-relative overflow-hidden">
              <div class="inner position-relative">
              <img src="${SelectedAreaMeals[i].strMealThumb}" class="card-img-top mealImg" data-id="${SelectedAreaMeals[i].idMeal}" /> 
                <div class="card-body hover-body">
                  <h5 class="card-title text-dark fw-bold">${SelectedAreaMeals[i].strMeal}</h5>
                </div>
              </div>
            </div>
          </div>`;
  }
  document.querySelector("#area-cards").innerHTML = cart;
}
document.querySelector("#area-cards").addEventListener("click", function (e) {
  if (e.target.classList.contains("mealImg")) {
    let idFromImg = e.target.getAttribute("data-id");
    document
      .querySelector(".area-section")
      .classList.replace("d-block", "d-none");
    getDetails(idFromImg);
  }
});

// ingredient section
ingredientbtn.addEventListener("click", function () {
  document
    .querySelector(".ingredient-section")
    .classList.replace("d-none", "d-block");
  document
    .querySelector(".area-section")
    .classList.replace("d-block", "d-none");
  document.querySelector("main").classList.replace("d-block", "d-none");
  document.querySelector(".details").classList.replace("d-block", "d-none");
  document
    .querySelector(".category-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".area-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".contact-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".search-section")
    .classList.replace("d-block", "d-none");
  ingredientApi();
});

async function ingredientApi() {
  try {
    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
    );
    let allData = await response.json();
    mealsIngredient = allData.meals;
    mealsIngredient = mealsIngredient.slice(0, 20);
    console.log(mealsIngredient);
    ingredientMealsHome();
  } catch (error) {
    console.log("Error:", error);
  }
}
function ingredientMealsHome() {
  function shortDescription(text) {
    if (!text) return "";
    let words = text.split(" ");
    if (words.length > 15) {
      return words.slice(0, 15).join(" ");
    }
    return text;
  }

  let cart = "";

  for (var i = 0; i < mealsIngredient.length; i++) {
    cart += `<div class="col-md-3">
              <div class="inner text-white d-flex flex-column justify-content-center align-items-center">
              <i class="fa-solid fa-3x text-center mb-1 fa-drumstick-bite" data-area="${
                mealsIngredient[i].strIngredient
              }"></i>
              <h5 class="area-click" >${mealsIngredient[i].strIngredient}</h5>
              <p class="text-center" data-area="${
                mealsIngredient[i].strIngredient
              }">${shortDescription(mealsIngredient[i].strDescription)}</p>
            </div>
          </div>`;
  }
  document.querySelector("#ingredient-cards").innerHTML = cart;
}

document
  .querySelector("#ingredient-cards")
  .addEventListener("click", function (e) {
    if (e.target.classList.contains("area-click")) {
      let ing = e.target.innerHTML;
      DisplayingredientMeals(ing);
    }

    if (e.target.tagName === "i" || "p") {
      let ing = e.target.getAttribute("data-area");
      DisplayingredientMeals(ing);
    }
  });

async function DisplayingredientMeals(ing) {
  try {
    var response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`
    );
    var alldata = await response.json();
    SelectedingredientMeals = alldata.meals;
    displaySelectedingredientMeals();
  } catch (error) {
    console.log("error", error);
  }
}

function displaySelectedingredientMeals() {
  if (!SelectedingredientMeals || !Array.isArray(SelectedingredientMeals)) {
    document.querySelector("#ingredient-cards").innerHTML = "";
    return;
  }
  let cart = "";
  for (let i = 0; i < SelectedingredientMeals.length; i++) {
    cart += `<div class="col-md-3">
            <div class="card h-100 hoverimg position-relative overflow-hidden">
              <div class="inner position-relative">
              <img src="${SelectedingredientMeals[i].strMealThumb}" class="card-img-top mealImg" data-id="${SelectedingredientMeals[i].idMeal}" /> 
                <div class="card-body hover-body">
                  <h5 class="card-title text-dark fw-bold">${SelectedingredientMeals[i].strMeal}</h5>
                </div>
              </div>
            </div>
          </div>`;
  }
  document.querySelector("#ingredient-cards").innerHTML = cart;
}
document
  .querySelector("#ingredient-cards")
  .addEventListener("click", function (e) {
    if (e.target.classList.contains("mealImg")) {
      let idFromImg = e.target.getAttribute("data-id");
      getDetails(idFromImg);
    }
  });

// contact section
contactbtn.addEventListener("click", function () {
  document
    .querySelector(".contact-section")
    .classList.replace("d-none", "d-block");
  document.querySelector("main").classList.replace("d-block", "d-none");
  document.querySelector(".details").classList.replace("d-block", "d-none");
  document
    .querySelector(".category-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".area-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".ingredient-section")
    .classList.replace("d-block", "d-none");
  document
    .querySelector(".search-section")
    .classList.replace("d-block", "d-none");
});

// validating inputs
var iname = document.querySelector("#inputName");
var iemail = document.querySelector("#inputEmail");
var iage = document.querySelector("#inputAge");
var iphone = document.querySelector("#inputPhone");
var ipassword = document.querySelector("#inputPassword");
var Submitbtn = document.querySelector(".Submitbtn");

function validName() {
  var regexName = /^[A-Za-z]{3,10}$/;
  var validName = iname.value;
  var alertName = document.querySelector("#alertName");
  if (regexName.test(validName) == true) {
    iname.classList.add("is-valid");
    iname.classList.remove("is-invalid");
    alertName.classList.add("d-none");

    return true;
  } else {
    iname.classList.remove("is-valid");
    iname.classList.add("is-invalid");
    alertName.classList.remove("d-none");

    return false;
  }
}

function validEmail() {
  var regexEmail = /^[A-Za-z0-9._]{3,15}@(gmail|yahoo)\.com$/i;
  var validEmail = iemail.value;
  var alertEmail = document.querySelector("#alertEmail");

  if (regexEmail.test(validEmail) == true) {
    iemail.classList.add("is-valid");
    iemail.classList.remove("is-invalid");
    alertEmail.classList.add("d-none");

    return true;
  } else {
    iemail.classList.remove("is-valid");
    iemail.classList.add("is-invalid");
    alertEmail.classList.remove("d-none");

    return false;
  }
}

function validAge() {
  var regexAge = /^(1[8-9]|[2-9][0-9])$/;
  var validAge = iage.value;
  var alertAge = document.querySelector("#alertAge");
  if (regexAge.test(validAge) == true) {
    iage.classList.add("is-valid");
    iage.classList.remove("is-invalid");
    alertAge.classList.add("d-none");

    return true;
  } else {
    iage.classList.remove("is-valid");
    iage.classList.add("is-invalid");
    alertAge.classList.remove("d-none");

    return false;
  }
}

function validPhone() {
  var regexPhone = /^01[0125][0-9]{8}$/;
  var validPhone = iphone.value;
  var alertPhone = document.querySelector("#alertPhone");
  if (regexPhone.test(validPhone) == true) {
    iphone.classList.add("is-valid");
    iphone.classList.remove("is-invalid");
    alertPhone.classList.add("d-none");

    return true;
  } else {
    iphone.classList.remove("is-valid");
    iphone.classList.add("is-invalid");
    alertPhone.classList.remove("d-none");

    return false;
  }
}

function validPassword() {
  var regexPassword = /^[A-Za-z0-9!@#$?]{8,20}$/;
  var validPassword = ipassword.value;
  var alertPassword = document.querySelector("#alertPassword");

  if (regexPassword.test(validPassword) == true) {
    ipassword.classList.add("is-valid");
    ipassword.classList.remove("is-invalid");
    alertPassword.classList.add("d-none");

    return true;
  } else {
    ipassword.classList.remove("is-valid");
    ipassword.classList.add("is-invalid");
    alertPassword.classList.remove("d-none");

    return false;
  }
}

function validRePassword() {
  var password = document.getElementById("inputPassword").value;
  var rePassword = document.getElementById("inputRePassword").value;
  var alertRePassword = document.getElementById("alertRePassword");

  if (rePassword === password && rePassword !== "") {
    document.getElementById("inputRePassword").classList.add("is-valid");
    document.getElementById("inputRePassword").classList.remove("is-invalid");
    alertRePassword.classList.add("d-none");
    return true;
  } else {
    document.getElementById("inputRePassword").classList.remove("is-valid");
    document.getElementById("inputRePassword").classList.add("is-invalid");
    alertRePassword.classList.remove("d-none");
    return false;
  }
}

Submitbtn.addEventListener("click", function (e) {
  e.preventDefault();
  var isNameValid = validName();
  var isEmailValid = validEmail();
  var isAgeValid = validAge();
  var isPhoneValid = validPhone();
  var isPasswordValid = validPassword();
  var isRePasswordValid = validRePassword();

  if (
    isNameValid &&
    isEmailValid &&
    isAgeValid &&
    isPhoneValid &&
    isPasswordValid &&
    isRePasswordValid
  ) {
    alert("Form submitted!");
  } else {
    alert("Please fill the required before submitting");
  }
});
