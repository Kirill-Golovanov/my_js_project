// productCard.js

import * as components from "./components.js";

import { initTippy } from "./tooltip.js";

// функция создание карточки каталога
export function createProductCard(product) {
  const productCardEl = components.createDiv("product-card");
  const visualEl = components.createDiv("product-card__visual");
  const productCardImgEl = components.createImg(
    product.image,
    product.name,
    "product-card__img"
  );
  productCardImgEl.height = 436;
  productCardImgEl.width = 290;
  const moreEl = createMoreBlock(product);
  const infoEl = components.createDiv("product-card__info");
  const titleEl = components.createTitleH2(product.name, "product-card__title");
  const oldEl = components.createSpan("", "product-card__old");
  const oldNumber = components.createSpan(
    `${product.price.old}`,
    "product-card__old-number"
  );
  const oldAdd = components.createSpan("₽", "product-card__old-add");
  const priceEl = components.createSpan("", "product-card__price");
  const priceNumber = components.createSpan(
    `${product.price.new}`,
    "product-card__price-number"
  );
  const priceAdd = components.createSpan("₽", "product-card__price-add");
  const tooltipEl = createTooltip(product);
  initTippy(tooltipEl);
  priceEl.append(priceNumber, priceAdd);
  oldEl.append(oldNumber, oldAdd);
  infoEl.append(titleEl, oldEl, priceEl, tooltipEl);
  visualEl.append(productCardImgEl, moreEl);
  productCardEl.append(visualEl, infoEl);

  return productCardEl;
}

// функция создание блока product-card__more
function createMoreBlock(product) {
  const moreBlock = components.createDiv("product-card__more");
  const addToCartLink = components.createLink(
    "#",
    "product-card__link",
    "btn",
    "btn--icon"
  );
  addToCartLink.setAttribute("data-id", product.id); // Добавляем атрибут data-id
  const addToCartLinkText = components.createSpan("В корзину", "btn__text");
  const iconBasket = components.createSVGIcon("icon-basket");
  const detailsLink = components.createLink(
    "#",
    "product-card__link",
    "btn",
    "btn--secondary"
  );
  const detailsLinkText = components.createSpan("Подробнее", "btn__text");
  addToCartLink.append(addToCartLinkText, iconBasket);
  detailsLink.append(detailsLinkText);
  moreBlock.append(addToCartLink, detailsLink);

  return moreBlock;
}

// функция создание блока Tooltip
function createTooltip(product) {
  if (!product || !product.availability) {
    console.error("Product or availability is undefined");
    return null;
  }
  const tooltip = components.createDiv("product-card__tooltip", "tooltip");
  const button = components.createButton("tooltip__btn");
  button.setAttribute("aria-label", "Показать подсказку");
  const svg = components.createSVGIcon("icon-i", 5, 10);
  svg.setAttribute("aria-hidden", "true");
  button.appendChild(svg);
  tooltip.appendChild(button);
  const content = components.createDiv("tooltip__content");
  const textSpan = components.createSpan(
    "Наличие товара по городам:",
    "tooltip__text"
  );
  content.appendChild(textSpan);
  const list = components.createUl("tooltip__list");
  Object.entries(product.availability).forEach(([city, count]) => {
    const listItem = components.createLi("tooltip__item");
    const citySpan = components.createSpan(`${city}:`, "tooltip__text");
    const countSpan = components.createSpan(count, "tooltip__count");
    citySpan.appendChild(countSpan);
    listItem.appendChild(citySpan);
    list.appendChild(listItem);
  });
  content.appendChild(list);
  tooltip.appendChild(content);

  return tooltip;
}
