import { writable,get } from "svelte/store";

export const recipes = ([
    { name: "Mac and Cheese", tags: "Vegetarian", img: "images/recipies/mac_and_cheese.jpg", ingredients:["Macaroni","Cheddar Cheese"], link:"https://www.budgetbytes.com/extra-cheesy-homemade-mac-and-cheese/" }, // 'active' adds the purple border
    { name: "Baked Chicken Drumsticks", tags: "Chicken", img: "images/recipies/baked_drumsticks.jpeg", ingredients:["Chicken Drumsticks"], link:"https://www.budgetbytes.com/baked-chicken-drumsticks/" },
    { name: "Honey Sriracha Tofu", tags: "Vegan", img: "images/recipies/honey_sriracha_tofu.webp", ingredients:["Tofu"], link:"https://www.budgetbytes.com/honey-sriracha-tofu/" },
    { name: "Chili Roasted Sweet Potatoes", tags: "Vegan", img: "images/recipies/chili_roasted_sweet_potatoes.jpg", ingredients:["Sweet Potatoes"], link:"https://www.budgetbytes.com/chili-roasted-sweet-potatoes/" },
  ]);

export const food = ([
    { name: "Cheddar Cheese", tags: "Not: Vegan", img: "images/food/cheddar.jpg"},
    { name: "Macaroni", tags: "Vegan", img: "images/food/macaroni.jpg" },
    { name: "Tofu", tags: "Vegan", img: "images/food/tofu.jpg" },
    { name: "Chicken Drumsticks", tags: "Not: Vegetarian, Vegan", img: "images/food/chicken_drumsticks.jpg" },
    { name: "Rice", tags: "Vegan", img: "images/food/rice.jpg" },
    { name: "Sweet Potatoes", tags:"Vegan", img: "images/food/sweet_potatoes.jpg"}
  ]);

export let pantry = writable(
    []
);
export let available = writable([]);

 // Add recipies based on user's pantry
  export function updateRecipies(){
    const $pantry = get(pantry);
    let food = $pantry.map(item => item.name)

    // Reset the available recipes
    available.set([])
    // Check if the recipie can be made with the ingredients
    recipes.forEach(recipe => {
      if(recipe.ingredients.every(ingredient => {return food.includes(ingredient)})){
        available.update(currentItems => [...currentItems,recipe])
      }
    });

  }
