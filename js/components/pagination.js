// pagination.js
import { renderProducts } from "./render.js";
import * as components from "./components.js";

export let productsPerPage = 6; // Количество продуктов на странице
export let currentPage = 1; // Переменная для отслеживания текущей страницы

// функция для сброса переменной currentPage на первую страницу, когда пользователь применяет новые фильтры.
export function resetPagination() {
  currentPage = 1;
}

// Функция для настройки пагинации
export function setupPagination(products) {
  const paginationContainer = document.querySelector(".catalog__pagination");
  paginationContainer.innerHTML = "";

  const totalPages = Math.ceil(products.length / productsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const paginationItem = components.createLi("catalog__pagination-item");

    const pageButton = components.createButton("catalog__pagination-link");
    pageButton.innerText = i;

    pageButton.addEventListener("click", () => {
      currentPage = i;
      renderProducts(products);
      setupPagination(products);
    });

    if (currentPage === i) {
      pageButton.classList.add("active"); // Добавляем класс для текущей страницы
    }

    paginationItem.appendChild(pageButton);
    paginationContainer.appendChild(paginationItem);
  }
}
