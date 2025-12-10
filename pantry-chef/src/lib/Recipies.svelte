<script>
    import { writable } from "svelte/store";
    import {available} from "./Store";

  let scrollContainer;

  const scrollLeft = () => {
    scrollContainer.scrollBy({ left: -300, behavior: 'smooth' });
  };


  const scrollRight = () => {
    scrollContainer.scrollBy({ left: 300, behavior: 'smooth' });
  };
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
      {#each $available as item}
        <div class="card">
          <a href={item.link} target="_blank">
            <img src={item.img} alt={item.name} />
          </a>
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
</style>