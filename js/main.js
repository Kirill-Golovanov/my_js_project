// main.js

import { toggleBurgerMenu } from "./components/mainMenu.js";
import { selectLocation } from "./components/location.js";
import { toggleBasket } from "./components/basket.js";
import { setupFormSubmission } from "./components/formHandler.js";
import { initAccordion } from "./components/accordion.js";
import { filterProducts, resetFilters } from "./components/filters.js";
import { initialize } from "./components/render.js";
import { sortProducts } from "./components/sorting.js";
import { createSlides } from "./components/slider.js";

window.addEventListener("DOMContentLoaded", () => {
  initialize();
  toggleBurgerMenu();
  toggleBasket();
  selectLocation();
  filterProducts();
  sortProducts();
  resetFilters();
  initAccordion();
  setupFormSubmission();
  createSlides();
});
