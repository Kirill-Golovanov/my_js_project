// sorting.js

import { getProducts } from "./data.js";
import { filterProducts, filterByCheckboxes } from "./filters.js";
import { setupPagination } from "./pagination.js";
import { renderProducts } from "./render.js";

// Функция для сортировки продуктов
export function sortProducts(products, sortBy) {
  switch (sortBy) {
    case "price-min":
      return products.sort((a, b) => a.price.new - b.price.new);
    case "price-max":
      return products.sort((a, b) => b.price.new - a.price.new);
    case "rating-max":
      return products.sort((a, b) => b.rating - a.rating);
    default:
      return products;
  }
}

// Обработчик события для сортировки с учетом статуса
document
  .querySelector(".catalog__sort-select")
  .addEventListener("change", (event) => {
    console.log("Обработчик сработал из файла:");
    const sortBy = event.target.value;
    const products = getProducts();

    // Получаем выбранный статус из радиокнопок
    const selectedStatus =
      document.querySelector('input[name="status"]:checked')?.value || "all";

    // Фильтруем продукты по статусу и типам
    const filteredByStatus = filterProducts(products, selectedStatus);
    const filteredProducts = filterByCheckboxes(filteredByStatus);

    // Сортируем отфильтрованные продукты
    const sortedProducts = sortProducts(filteredProducts, sortBy);

    // Обновляем отображение продуктов и пагинацию
    renderProducts(sortedProducts);
    setupPagination(sortedProducts);
  });
