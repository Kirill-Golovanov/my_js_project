import * as components from "./components.js";

// Функция создания модального окна
export function createPopup() {
  const popupContainerEl = components.createDiv("custom-popup");
  const overlayEl = components.createDiv("custom-popup__overlay");
  overlayEl.id = "overlay";
  const popupEl = components.createDiv("custom-popup__popup");
  popupEl.id = "popup";
  const popupMessageEl = components.createSpan("", "custom-popup__popup-note");
  popupMessageEl.id = "popup-message";
  const closeButtonEl = components.createButton("custom-popup__popup-button");
  closeButtonEl.id = "close-popup";
  closeButtonEl.textContent = "Закрыть окно";
  popupEl.append(popupMessageEl, closeButtonEl);
  popupContainerEl.append(overlayEl, popupEl);
  document.body.appendChild(popupContainerEl);

  return popupContainerEl;
}
