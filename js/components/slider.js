// slider.js

import { createProductCard } from "./productCard.js";
import { fetchProducts, getProducts } from "./data.js";

// функция создания слайдера
export async function createSlides() {
  const dayProductsList = document.querySelector(".day-products__list");
  dayProductsList.innerHTML = "";
  await fetchProducts();
  const products = getProducts();
  // Создаем фрагмент документа для оптимизации
  const fragment = document.createDocumentFragment();
  // Фильтруем товары по критерию goodsOfDay: true
  const filteredProducts = products.filter(
    (product) => product.goodsOfDay === true
  );
  // Создаем элементы <li> для каждого отфильтрованного товара
  filteredProducts.forEach((product) => {
    const slideItem = document.createElement("li");
    slideItem.classList.add("day-products__item", "swiper-slide");
    const productCard = createProductCard(product);
    slideItem.appendChild(productCard);
    // Добавляем элемент li в фрагмент
    fragment.appendChild(slideItem);
  });

  // Добавляем все элементы фрагмента в список за один раз
  dayProductsList.appendChild(fragment);

  initSwiper();
}

// функция инициации слайдера с помощью библиотеки Swiper
function initSwiper() {
  const swiper = new Swiper(".day-products__slider", {
    navigation: {
      nextEl: ".day-products__navigation-btn--next",
      prevEl: ".day-products__navigation-btn--prev",
    },
    spaceBetween: 20, // Отступы между слайдами
    slidesPerView: 4, // Количество видимых слайдов
  });
}
