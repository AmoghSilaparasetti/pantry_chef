<script>
 import Food from "./lib/Food.svelte";
 import Recipies from "./lib/Recipies.svelte";
 import { pantry,food, recipes,available,updateRecipies } from "./lib/Store";
 import { derived } from "svelte/store";

// Derived Store: Automatically calculates which ingredients are MISSING
    // This is the array we use to populate the "Add Item" menu.
    export const missingIngredientsStore = derived(
        pantry,
        ($pantry) => {
            const currentPantryNames = $pantry.map(item => item.name);
            return food.filter(ingredient => 
                !currentPantryNames.includes(ingredient.name)
            ).sort(); // Sort for easy viewing
        }
    );

    // --- 2. COMPONENT STATE ---
    
    // State variable to control the visibility of the modal/popup
    let isModalOpen = false;

    // Function to open the menu
    function openAddMenu() {
        isModalOpen = true;
    }

    // Function to close the menu
    function closeAddMenu() {
        isModalOpen = false;
    }

    // Function placeholder for adding an item (will be implemented next)
    function addItemToPantry(ingredient) {
        console.log(`Placeholder: Adding ${ingredient.name} to pantry...`);
        pantry.update(currentItems => [...currentItems,ingredient])
        closeAddMenu();
    }

  // Calls at initial load and every time inventory changes
  pantry.subscribe(updateRecipies);
</script>
<div class="head">
  <h1>Pantry Chef</h1>
</div>

<div class="row">
  <h2>Pantry</h2>
  <button class="right" on:click={openAddMenu}>Add Food</button>
  {#if isModalOpen}
        <div class="menu-overlay" on:click|self={closeAddMenu}>
            <div class="menu-box">
                <div class="menu-header">
                    <h3 class="menu-header-title">Available Ingredients to Add</h3>
                    <button on:click={closeAddMenu} class="close-btn">
                        X
                    </button>
                </div>
                
                <!-- Ingredient List Body -->
                <div class="menu-body">
                    <p class="description">Select an ingredient to add it to your pantry:</p>
                    
                    <div class="ingredient-grid">
                        <!-- Use the Derived Store to show only what's missing -->
                        {#each $missingIngredientsStore as ingredient (ingredient.name)}
                            <button 
                                on:click={() => addItemToPantry(ingredient)}
                                class="ingredient-btn"
                            >
                                {ingredient.name}
                            </button>
                        {:else}
                            <p class="empty-message">
                                All known ingredients are already in your pantry! 🎉
                            </p>
                        {/each}
                    </div>
                </div>
            </div>
        </div>
  {/if}
  <div class="container">
    <Food/>
  </div>
</div>
 

<div class="row">
  <h2>Recipies</h2>
  <!--<button class="right">Filter</button> Couldn't implement it on time--->
  <div class="container">
    <Recipies/>
  </div>
</div>

