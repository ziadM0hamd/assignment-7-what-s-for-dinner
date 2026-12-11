// ===== Data =====
var meals = [
  {
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=900",
    difficulty: "Easy",
    cuisine: "Seafood",
    rating: 4.8,
    reviews: 356,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: ["400g large shrimp, peeled", "300g linguine pasta", "6 cloves garlic, minced", "1/2 cup white wine", "4 tablespoons butter", "2 tablespoons olive oil", "Fresh parsley, chopped", "Lemon juice and zest", "Red pepper flakes"],
    instructions: ["Boil the linguine in salted water until al dente.", "Melt butter with olive oil and saute the garlic for 1 minute.", "Add the shrimp and cook 2 minutes per side.", "Pour in the wine and lemon juice, simmer for 3 minutes.", "Toss the pasta in the sauce and finish with parsley and pepper flakes."],
    nutrition: { calories: 520, protein: "32g", carbs: "58g", fat: "18g", fiber: "3g", sodium: "720mg" },
    tips: ["Don't overcook shrimp - they cook very quickly", "Use good quality white wine for best flavor", "Toss pasta in sauce for maximum flavor absorption", "Add extra lemon for bright, fresh taste"]
  },
  {
    name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=900",
    difficulty: "Easy",
    cuisine: "American",
    rating: 4.7,
    reviews: 412,
    prepTime: 15,
    cookTime: 240,
    servings: 4,
    ingredients: ["1.5kg pork shoulder", "1 cup BBQ sauce", "2 tablespoons brown sugar", "1 tablespoon smoked paprika", "1 teaspoon garlic powder", "1 teaspoon onion powder", "1/2 cup apple cider vinegar", "Salt and black pepper", "Burger buns"],
    instructions: ["Rub the pork with sugar, paprika, garlic, onion powder, salt and pepper.", "Place in a slow cooker with the vinegar.", "Cook on low for 8 hours or in the oven at 150C for 4 hours.", "Shred the pork with two forks.", "Mix with BBQ sauce and serve on buns."],
    nutrition: { calories: 610, protein: "42g", carbs: "38g", fat: "30g", fiber: "2g", sodium: "890mg" },
    tips: ["Use pork shoulder for best results - it stays moist", "Let pork rest before shredding for juicier meat", "Make your own BBQ sauce for better flavor", "Leftovers freeze well for up to 3 months"]
  },
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=900",
    difficulty: "Easy",
    cuisine: "Italian",
    rating: 4.8,
    reviews: 234,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: ["400g spaghetti pasta", "200g pancetta or guanciale, diced", "4 large eggs", "100g Pecorino Romano cheese, grated", "50g Parmesan cheese, grated", "Freshly ground black pepper", "Salt for pasta water"],
    instructions: ["Boil the spaghetti in salted water until al dente, save 1 cup of pasta water.", "Fry the pancetta until crispy.", "Whisk the eggs with both cheeses and plenty of pepper.", "Toss hot pasta with the pancetta off the heat.", "Stir in the egg mixture, adding pasta water for a creamy sauce."],
    nutrition: { calories: 680, protein: "29g", carbs: "72g", fat: "28g", fiber: "3g", sodium: "810mg" },
    tips: ["Take the pan off the heat before adding eggs to avoid scrambling", "Always save some pasta water", "Use freshly grated cheese for a smoother sauce", "Serve immediately while it is creamy"]
  },
  {
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900",
    difficulty: "Intermediate",
    cuisine: "Mediterranean",
    rating: 4.7,
    reviews: 267,
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    ingredients: ["4 large onions, thinly sliced", "4 tablespoons butter", "1 liter beef broth", "1/2 cup white wine", "2 bay leaves", "Fresh thyme", "Baguette slices", "200g Gruyere cheese, grated"],
    instructions: ["Cook the onions in butter on low heat for 40 minutes until deep golden.", "Add the wine and let it reduce by half.", "Pour in the broth, bay leaves and thyme, simmer for 15 minutes.", "Ladle into oven-safe bowls and top with baguette and cheese.", "Broil until the cheese is bubbly and golden."],
    nutrition: { calories: 380, protein: "18g", carbs: "36g", fat: "18g", fiber: "4g", sodium: "980mg" },
    tips: ["Be patient - slow caramelizing is the secret", "Use a mix of Gruyere and Parmesan for extra flavor", "Toast the bread first so it stays crisp", "Soup tastes even better the next day"]
  },
  {
    name: "Chicken Alfredo",
    description: "Tender chicken over fettuccine in a rich cream sauce",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=900",
    difficulty: "Easy",
    cuisine: "Italian",
    rating: 4.6,
    reviews: 318,
    prepTime: 10,
    cookTime: 25,
    servings: 3,
    ingredients: ["2 chicken breasts", "300g fettuccine", "1 cup heavy cream", "3 tablespoons butter", "1 cup grated Parmesan", "3 cloves garlic, minced", "Salt, pepper and parsley"],
    instructions: ["Season and pan-sear the chicken until cooked through, then slice.", "Boil the fettuccine until al dente.", "Melt butter, saute the garlic, then add the cream.", "Stir in the Parmesan until the sauce thickens.", "Toss with the pasta and top with the chicken."],
    nutrition: { calories: 720, protein: "44g", carbs: "60g", fat: "34g", fiber: "3g", sodium: "940mg" },
    tips: ["Don't boil the cream - keep it at a gentle simmer", "Slice chicken against the grain", "Add a splash of pasta water if the sauce is too thick"]
  },
  {
    name: "Chicken Shawarma Wraps",
    description: "Juicy marinated chicken wrapped with garlic sauce and pickles",
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=900",
    difficulty: "Intermediate",
    cuisine: "Middle Eastern",
    rating: 4.9,
    reviews: 501,
    prepTime: 30,
    cookTime: 20,
    servings: 4,
    ingredients: ["700g chicken thighs, sliced", "1/2 cup yogurt", "3 tablespoons lemon juice", "1 tablespoon shawarma spice mix", "4 cloves garlic", "4 pita or saj breads", "Pickles, tomato and garlic sauce"],
    instructions: ["Marinate the chicken with yogurt, lemon, garlic and spices for at least 2 hours.", "Cook in a hot pan until charred at the edges.", "Warm the bread and spread garlic sauce.", "Add chicken, pickles and tomato, then roll tightly.", "Toast the wrap for 1 minute on each side."],
    nutrition: { calories: 560, protein: "38g", carbs: "46g", fat: "24g", fiber: "5g", sodium: "760mg" },
    tips: ["Marinate overnight for the best flavor", "Use chicken thighs - they stay juicy", "Cook on high heat for those crispy edges"]
  },
  {
    name: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=900",
    difficulty: "Intermediate",
    cuisine: "Mediterranean",
    rating: 4.8,
    reviews: 234,
    prepTime: 35,
    cookTime: 60,
    servings: 6,
    ingredients: ["3 large eggplants, sliced", "500g ground lamb", "400g canned tomatoes", "1 onion, diced", "3 cloves garlic, minced", "500ml béchamel sauce", "1 teaspoon cinnamon", "100g grated Parmesan"],
    instructions: ["Salt the eggplant slices and let them rest for 20 minutes, then pat dry.", "Brown the lamb with onion and garlic, then stir in tomatoes and cinnamon.", "Grill or pan-fry the eggplant slices until golden.", "Layer eggplant and lamb sauce in a baking dish.", "Spread béchamel over the top and bake at 180C until golden and bubbling."],
    nutrition: { calories: 480, protein: "28g", carbs: "32g", fat: "26g", fiber: "7g", sodium: "690mg" },
    tips: ["Salt eggplant first to remove excess moisture", "Let the moussaka rest before slicing", "Use freshly grated cheese for the best topping"]
  },
  {
    name: "Quinoa Power Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.5,
    reviews: 156,
    prepTime: 20,
    cookTime: 35,
    servings: 2,
    ingredients: ["1 cup quinoa, rinsed", "2 chicken breasts, grilled", "1 cup cherry tomatoes, halved", "1 cucumber, diced", "1/2 red onion, sliced", "1/2 cup olives", "3 tablespoons tahini", "2 tablespoons lemon juice"],
    instructions: ["Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.", "While quinoa cooks, prepare all vegetables and set aside.", "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.", "Fluff cooked quinoa with a fork and let cool slightly.", "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, olives, and chicken.", "Drizzle with tahini dressing and serve."],
    nutrition: { calories: 540, protein: "36g", carbs: "58g", fat: "18g", fiber: "9g", sodium: "620mg" },
    tips: ["Rinse quinoa well to remove bitterness", "Add a little water to thin the tahini dressing", "Swap chicken for chickpeas for a vegetarian bowl"]
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
    difficulty: "Easy",
    cuisine: "American",
    rating: 4.6,
    reviews: 421,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: ["500g ground beef (80/20)", "4 burger buns", "4 slices cheddar cheese", "Lettuce leaves", "Tomato slices", "Red onion, sliced", "Pickles", "Burger sauce or condiments"],
    instructions: ["Season the ground beef with salt and pepper, then shape into four patties.", "Cook patties in a hot pan or grill for 3-4 minutes per side.", "Add cheddar during the final minute and cover until melted.", "Toast the burger buns until lightly golden.", "Layer sauce, lettuce, tomato, patty, onion, and pickles on each bun.", "Serve immediately with your favorite sides."],
    nutrition: { calories: 620, protein: "34g", carbs: "42g", fat: "34g", fiber: "3g", sodium: "880mg" },
    tips: ["Handle the meat gently to keep burgers tender", "Make a small dimple in each patty so it cooks evenly", "Let the patties rest for a few minutes before serving"]
  }
];

// ===== Variables =====
var currentIndex = -1;
var currentMeal = meals[0];

// ===== Functions =====

function getRandomIndex() {
  return Math.floor(Math.random() * meals.length);
}

function showRandomMeal() {
  var index = getRandomIndex();

  
  while (index == currentIndex) {
    index = getRandomIndex();
  }

  currentIndex = index;
  currentMeal = meals[index];
  displayMeal(currentMeal);
}

function displayMeal(meal) {
  document.getElementById("recipeImage").src = meal.image;
  document.getElementById("recipeImageMobile").src = meal.image;
  document.getElementById("recipeRating").innerHTML = meal.rating;
  document.getElementById("recipeReviews").innerHTML = `(${meal.reviews} reviews)`;
  document.getElementById("prepTime").innerHTML = `${meal.prepTime} min`;
  document.getElementById("cookTime").innerHTML = `${meal.cookTime} min`;
  document.getElementById("servings").innerHTML = `${meal.servings} people`;
  document.getElementById("recipeCuisine").innerHTML = meal.cuisine;
  document.getElementById("recipeName").innerHTML = meal.name;
  document.getElementById("recipeDescription").innerHTML = meal.description;

  displayDifficulty(meal.difficulty);
  checkTime(meal);
  displayIngredients(meal.ingredients);
  displayInstructions(meal.instructions);
  displayNutrition(meal.nutrition);
  displayTips(meal.tips);
  openFirstTab();
}

function displayDifficulty(level) {
  var badge = document.getElementById("recipeDifficulty");
  badge.innerHTML = level;

  if (level == "Easy") {
    badge.className = "badge rounded-pill px-3 py-2 fw-medium bg-success-subtle text-success";
  } else {
    badge.className = "badge rounded-pill px-3 py-2 fw-medium bg-warning-subtle text-warning-emphasis";
  }
}

// warning  45 minutes
function checkTime(meal) {
  var totalTime = meal.prepTime + meal.cookTime;
  var warning = document.getElementById("timeWarning");

  if (totalTime > 45) {
    warning.classList.remove("d-none");
  } else {
    warning.classList.add("d-none");
  }
}

function displayIngredients(array) {
  var cartona = "";
  for (var i = 0; i < array.length; i++) {
    cartona += `
      <li class="list-group-item bg-transparent border-0 d-flex align-items-center gap-3 list-text w-100">
        <span class="num">${i + 1}</span>
        <span class="flex-grow-1">${array[i]}</span>
      </li>`;
  }
  document.getElementById("ingredientsTab").innerHTML = `<ul class="list-group bg-soft rounded-4 p-3 w-100">${cartona}</ul>`;
}

function displayInstructions(array) {
  var cartona = "";
  for (var i = 0; i < array.length; i++) {
    cartona += `
      <li class="list-group-item bg-transparent border-0 d-flex align-items-start gap-3 list-text w-100">
        <span class="num">${i + 1}</span>
        <span class="flex-grow-1 pt-1">${array[i]}</span>
      </li>`;
  }
  document.getElementById("instructionsTab").innerHTML = `<ul class="list-group bg-soft rounded-4 p-3 w-100">${cartona}</ul>`;
}

function displayNutrition(info) {
  // every card = label + value + icon + color
  var items = [
    { label: "Calories",      value: info.calories + " kcal", icon: "bi-fire",                 color: "nutri-orange" },
    { label: "Protein",       value: info.protein,            icon: "bi-lightning-charge-fill", color: "nutri-blue" },
    { label: "Carbohydrates", value: info.carbs,              icon: "bi-basket-fill",           color: "nutri-yellow" },
    { label: "Fat",           value: info.fat,                icon: "bi-droplet-fill",          color: "nutri-red" },
    { label: "Fiber",         value: info.fiber,              icon: "bi-tree-fill",             color: "nutri-green" },
    { label: "Sodium",        value: info.sodium,             icon: "bi-box-fill",              color: "nutri-pink" }
  ];

  var cartona = "";
  for (var i = 0; i < items.length; i++) {
    cartona += `
      <div class="col-12 col-md-6">
        <div class="nutri-card rounded-4 d-flex align-items-center gap-3 p-3">
          <div class="nutri-icon ${items[i].color}"><i class="bi ${items[i].icon}"></i></div>
          <span class="fw-medium">${items[i].label}</span>
          <span class="ms-auto fs-5 fw-bold">${items[i].value}</span>
        </div>
      </div>`;
  }
  document.getElementById("nutritionTab").innerHTML = `<div class="row g-3">${cartona}</div>`;
}

function displayTips(array) {
  var cartona = "";
  for (var i = 0; i < array.length; i++) {
    cartona += `
      <li class="list-group-item border-0 border-start border-warning border-4 bg-soft mb-2 rounded d-flex align-items-center gap-3">
        <i class="bi bi-check-circle-fill text-success"></i>
        ${array[i]}
      </li>`;
  }
  document.getElementById("tipsTab").innerHTML = `<ul class="list-group">${cartona}</ul>`;
}
// ------------------------
function openFirstTab() {
  var firstTab = document.querySelector('[data-bs-target="#ingredientsTab"]');
  bootstrap.Tab.getOrCreateInstance(firstTab).show();
}

showRandomMeal();
