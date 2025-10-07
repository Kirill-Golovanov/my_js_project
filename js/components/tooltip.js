// tooltip.js

// функция иниции подсказок с помощью библиотеки Tippy.js
export function initTippy(tooltipElement) {
  const contentElement = tooltipElement.querySelector(".tooltip__content");

  tippy(tooltipElement, {
    content: contentElement.innerHTML, // Передаем HTML-контент как строку
    allowHTML: true,
    interactive: true,

    placement: "left",
    arrow: true,

    animation: "fade",
    duration: [200, 200],

    trigger: "mouseenter focus",
    delay: [100, 0],
    theme: "lightwhite",
  });
}
