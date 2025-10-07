// basket.js

import { createBasketItem } from "./basketItem.js";
import { incrementItemCount, decrementItemCount } from "./itemCount.js";

// 3 функции для управление идентификаторами товаров, добавляемых в корзину
// 1. Функция для получения ID добавленных товаров из localStorage
const getAddedProductIds = () => {
  const storedIds = localStorage.getItem("addedProductIds");
  return storedIds ? new Set(JSON.parse(storedIds)) : new Set();
};
// 2.Функция для сохранения ID добавленных товаров в localStorage
const saveAddedProductIds = (ids) => {
  localStorage.setItem("addedProductIds", JSON.stringify(Array.from(ids)));
};
// 3.Создание объекта для хранения ID добавленных в корзину товаров.
let addedProductIds = getAddedProductIds();

// Функция открыть/закрыть корзину
export const toggleBasket = () => {
  const basketElement = document.querySelector(".basket");
  const basketButton = document.getElementById("productBasket");
  basketButton.addEventListener("click", () => {
    basketElement.classList.toggle("basket--active");
  });
};

// Функция добавления продукта в корзину
export function addProductToBasket(productId, product) {
  if (addedProductIds.has(productId)) {
    return;
  }

  addedProductIds.add(productId);
  saveAddedProductIds(addedProductIds);
  const productCard = createBasketItem(product);
  const productContainer = document.getElementById("basket_product-list");
  const basket = document.querySelector(".basket");
  productContainer.appendChild(productCard);

  incrementItemCount();

  const basketLink = document.querySelector(".basket__link");
  const emptyBlock = document.querySelector(".basket__empty-block");
  if (basket.children.length > 0) {
    emptyBlock.style.display = "none";
    basketLink.style.display = "block";
  }

  const link = document.querySelector(
    `.product-card__link[data-id="${productId}"]`
  );
  if (link) {
    link.textContent = "Добавлено в корзину";
    link.classList.add("product-card__link--disabled");
  }
}

export function closeButtonClick(event) {
  event.stopPropagation();
  const basketItemEl = event.target.closest(".basket__item");
  if (!basketItemEl) return;

  const productId = basketItemEl.getAttribute("data-id");
  basketItemEl.remove();

  addedProductIds.delete(productId);
  saveAddedProductIds(addedProductIds);

  decrementItemCount();

  const basket = document.querySelector(".basket__list");
  const emptyBlock = document.querySelector(".basket__empty-block");
  const basketLink = document.querySelector(".basket__link");
  if (basket.children.length === 0) {
    emptyBlock.style.display = "block";
    basketLink.style.display = "none";
  }

  const link = document.querySelector(
    `.product-card__link[data-id="${productId}"]`
  );
  if (link) {
    link.textContent = "В корзину";
    link.classList.remove("product-card__link--disabled");
  }
}
