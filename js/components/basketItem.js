//basketItem

import * as components from "./components.js";
import { closeButtonClick } from "./basket.js";

// Функция для создания элемента карточки товара для корзины
export function createBasketItem(product) {
  const basketItemEl = components.createLi("basket__item");
  basketItemEl.setAttribute('data-id', product.id);
  const imgWrapperEl = components.createDiv("basket__img");
  const imgEl = components.createImg(product.image, product.name);
  imgEl.height = 60;
  imgEl.width = 60;
  const nameEl = components.createSpan(product.name, "basket__name");
  const priceEl = components.createSpan(
    `${product.price.new}`,
    "basket__price"
  );
  const closeButton = components.createButton("basket__close");
  closeButton.setAttribute("type", "button");
  const iconCloseButton = components.createSVGIcon("icon-close");
  iconCloseButton.classList.add("main-menu__icon");
  closeButton.append(iconCloseButton);
  imgWrapperEl.append(imgEl);
  basketItemEl.append(imgWrapperEl, nameEl, priceEl, closeButton);
  closeButton.addEventListener("click", closeButtonClick);

  return basketItemEl;
}


