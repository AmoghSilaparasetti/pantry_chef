<script>
  import { writable } from "svelte/store";
  import { recipes,pantry,available } from "./Store";
  

  // Reference to the scrollable DOM element
  let scrollContainer;

  // Function to slide left
  const scrollLeft = () => {
    scrollContainer.scrollBy({ left: -300, behavior: 'smooth' });
  };

  // Function to slide right
  const scrollRight = () => {
    scrollContainer.scrollBy({ left: 300, behavior: 'smooth' });
  };

  function removeItemFromPantry(name){
    pantry.update(currentPantry => {
        // Find the index of the item to remove
        const indexToRemove = currentPantry.findIndex(item => item.name === name);
        if (indexToRemove !== -1) {
            // Return a new array excluding the item at the found index..
            return currentPantry.filter((_, index) => index !== indexToRemove);
        }
        // If the item wasn't found, return the list unchanged.
        return currentPantry; 
    });
  }
</script>

<div class="wrapper">
  <!-- Carousel Section -->
  <div class="carousel-controls">
    <!-- Left Arrow -->
    <button on:click={scrollLeft} class="arrow-btn" aria-label="Scroll left">
      ←
    </button>

    <!-- Moving Area -->
    <div class="media-scroller" bind:this={scrollContainer}>
      {#each $pantry as item}
        <div class="card">
          <button on:click={() => removeItemFromPantry(item.name)} class="remove_button"aria-label="Remove {item.name}">
            X
          </button>
          <img src={item.img} alt={item.name} />
          <div class="card-info">
            <h3>{item.name}</h3>
            {#if item.tags}
              <p class="allergy">{item.tags}</p>
            {/if}
          </div>
        </div>
      {/each}
    </div>

    <!-- Right Arrow -->
    <button on:click={scrollRight} class="arrow-btn" aria-label="Scroll right">
      →
    </button>
  </div>
</div>

<style>
  .wrapper {
    padding: 20px;
    font-family: sans-serif;
  }

  .carousel-controls {
    display: flex;
    align-items: center;
    gap: 10px;
    border: 1px solid rgb(0, 53, 23);/* The dashed border from your image */
    padding: 20px;
    border-radius: 8px;
  }

  .media-scroller {
    display: flex;
    gap: 20px;
    overflow-x: auto;
    scroll-behavior: smooth;
    padding: 10px 0;
    width:90%;
  }
  
  /* Hides scrollbar for Chrome/Safari */
  .media-scroller::-webkit-scrollbar {
    display: none;
  }

  /* --- The Individual Cards --- */
  .card {
    flex: 0 0 200px; /* Fixes width so they don't squish */
    border: 1px solid #333;
    border-radius: 8px;
    overflow: hidden;
    background: white;
    transition: transform 0.2s;
  }

  .card img {
    width: 100%;
    height: 120px;
    object-fit: cover;
  }

  .card-info {
    padding: 10px;
  }

  .card-info h3 {
    margin: 0;
    font-size: 1rem;
    color: green;
  }

  .allergy {
    color: red;
    font-size: 0.85rem;
    margin: 5px 0 0 0;
    font-weight: bold;
  }

  /* --- Arrow Buttons --- */
  .arrow-btn {
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    padding: 0 10px;
  }
  
  .arrow-btn:hover {
    color: #555;
  }

  .remove_button {
  font-size: 0.75rem;        
  font-weight: 700;          
  line-height: 1;            
  margin-right: 0.25rem;      
  color: #6366f1;            
  transition: color 150ms ease-out; 
  float: right;
}

.remove_button:hover {
  color: #dc2626;            
}

</style>