// filters.js

import { getProducts } from "./data.js";
import { renderProducts } from "./render.js";
import { setupPagination, resetPagination } from "./pagination.js";

// Функция фильтрации продуктов
export function filterProducts(products, selectedStatus) {
  if (selectedStatus === "instock") {
    return products.filter((product) => {
      return Object.values(product.availability).some((value) => value > 0);
    });
  } else {
    return products;
  }
}

// Обработчик изменения радиокнопок
const radioButtons = document.querySelectorAll('input[name="status"]');
radioButtons.forEach((radio) => {
  radio.addEventListener("change", (event) => {
    const selectedStatus = event.target.value; // Получаем выбранный статус
    const products = getProducts(); // Получаем текущие продукты
    const filteredByStatus = filterProducts(products, selectedStatus); // Фильтруем по статусу
    const filteredProducts = filterByCheckboxes(filteredByStatus); // Фильтруем по типам

    // Обновляем отображение продуктов и пагинацию
    renderProducts(filteredProducts);
    setupPagination(filteredProducts);
  });
});

// Функция получения значений всех выбранных чекбоксов
function getSelectedCheckboxes() {
  const checkboxes = document.querySelectorAll('input[name="type"]:checked');
  const selectedValues = Array.from(checkboxes).map(
    (checkbox) => checkbox.value
  );
  return selectedValues;
}

// Функция фильтрации продуктов по типам
export function filterByCheckboxes(products) {
  const selectedTypes = getSelectedCheckboxes();
  if (selectedTypes.length === 0) {
    return products; // Если нет выбранных типов, возвращаем все продукты
  }
  return products.filter((product) =>
    product.type.some((type) => selectedTypes.includes(type))
  );
}

// Обработчик изменения состояния чекбоксов
const checkboxes = document.querySelectorAll('input[name="type"]');
checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const products = getProducts(); // Получаем текущие продукты
    const filteredProducts = filterByCheckboxes(products); // Фильтруем продукты

    // Сбрасываем текущую страницу на первую
    resetPagination()

    // Обновляем отображение продуктов и пагинацию
    renderProducts(filteredProducts); // Обновляем отображение продуктов
    setupPagination(filteredProducts); // Обновляем пагинацию
  });
});


// Функция обработчик события для кнопки сбросить фильтры
export function resetFilters() {
  document
    .querySelector(".catalog-form__reset")
    .addEventListener("click", (event) => {
      event.preventDefault(); // Предотвращаем стандартное поведение формы

      // Сбрасываем все чекбоксы
      const checkboxes = document.querySelectorAll(
        '.catalog-form input[type="checkbox"]'
      );
      checkboxes.forEach((checkbox) => {
        checkbox.checked = false; // Сбрасываем состояние чекбоксов
      });

      // Сбрасываем радиокнопки, но оставляем "all-item" отмеченной
      const radioButtons = document.querySelectorAll('input[name="status"]');
      radioButtons.forEach((radio) => {
        if (radio.id === "all-item") {
          radio.checked = true;
        } else {
          radio.checked = false;
        }
      });

      const products = getProducts();
      renderProducts(products);
      setupPagination(products);
    });
}
