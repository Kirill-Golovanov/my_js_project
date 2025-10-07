// render.js

import { fetchProducts, getProducts } from "./data.js";
import { createProductCard } from "./productCard.js";
import { setupPagination, productsPerPage, currentPage } from "./pagination.js";
import { addProductToBasket } from "./basket.js";

// функция отображение списка продуктов на странице
export function renderProducts(products) {
  const productContainer = document.getElementById("productContainer");
  productContainer.innerHTML = "";
  const start = (currentPage - 1) * productsPerPage;
  const end = start + productsPerPage;
  const productsToDisplay = products.slice(start, end);

  const fragment = document.createDocumentFragment();
  productsToDisplay.forEach((product) => {
    const listItem = document.createElement("li");
    listItem.className = "catalog__item";
    const productCard = createProductCard(product);
    listItem.appendChild(productCard);
    fragment.appendChild(listItem);
  });

  productContainer.appendChild(fragment);

  // условие, чтобы обработчик событий добавлялся только один раз
  if (!productContainer.dataset.eventBound) {
    productContainer.addEventListener("click", handleProductClick);
    productContainer.dataset.eventBound = true;
  }
}

// Обработчик кликов по продуктам
function handleProductClick(event) {
  const addToCartLink = event.target.closest(".product-card__link[data-id]");

  if (addToCartLink) {
    event.preventDefault();
    const productId = addToCartLink.getAttribute("data-id");

    const product = getProducts().find((p) => p.id === Number(productId));
    if (product) {
      addProductToBasket(productId, product);
    }
  }
}

// функция инициализации приложения
export async function initialize() {
  await fetchProducts();
  const products = getProducts();
  renderProducts(products);
  setupPagination(products);
}
