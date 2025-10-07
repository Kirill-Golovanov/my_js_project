// components.js

// функции создания элементов

// Создание элемента div
function createDiv(...classNames) {
  const div = document.createElement("div");
  div.classList.add(...classNames);
  return div;
}

// Создание элемента span
function createSpan(text, ...classNames) {
  const span = document.createElement("span");
  span.textContent = text;
  span.classList.add(...classNames);
  return span;
}

// Создание элемента img
function createImg(src, alt, ...classNames) {
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt;
  img.classList.add(...classNames);
  return img;
}

// Создание элемента ссылки
function createLink(href, ...classNames) {
  const link = document.createElement("a");
  link.href = href;
  link.classList.add(...classNames);
  return link;
}

// Создание SVG-иконки с элементом  <use>
function createSVGIcon(iconId, width = 24, height = 24) {
  // Создание SVG
  const svgEl = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svgEl.setAttribute("width", width);
  svgEl.setAttribute("height", height);
  svgEl.setAttribute("aria-hidden", "true");
  // Создание <use>
  const useEl = document.createElementNS("http://www.w3.org/2000/svg", "use");
  useEl.setAttributeNS(
    "http://www.w3.org/1999/xlink",
    "xlink:href",
    `images/sprite.svg#${iconId}`
  );
  // Добавляем <use> в SVG
  svgEl.appendChild(useEl);
  return svgEl;
}

// Создание элемента заголовка h2
function createTitleH2(text, ...classNames) {
  const titleH2 = document.createElement("h2");
  titleH2.textContent = text;
  titleH2.classList.add(...classNames);
  return titleH2;
}

// Создание элемента button
function createButton(...classNames) {
  const button = document.createElement("button");
  button.classList.add(...classNames);
  return button;
}

// Создание элемента ul
function createUl(...classNames) {
  const ul = document.createElement("ul");
  ul.classList.add(...classNames);
  return ul;
}

// Создание элемента li
function createLi(...classNames) {
  const li = document.createElement("li");
  li.classList.add(...classNames);
  return li;
}

export {
  createDiv,
  createSpan,
  createImg,
  createLink,
  createSVGIcon,
  createTitleH2,
  createButton,
  createUl,
  createLi,
};
