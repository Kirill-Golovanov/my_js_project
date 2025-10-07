// accordion.js

// функция инициация аккордеона в блоке «Ответы на частые вопросы»
export function initAccordion() {
  document.querySelectorAll(".accordion__btn").forEach((button) => {
    button.addEventListener("click", () => {
      // Находим текущий открытый аккордеон
      const activeButton = document.querySelector(".accordion__btn--active");
      const activeContent = document.querySelector(".accordion__content.show");
      // Если нажата другая кнопка, закрываем активный аккордеон
      if (activeButton && activeButton !== button) {
        activeButton.classList.remove("accordion__btn--active");
        activeContent.classList.remove("show");
      }
      // Переключаем класс активности для текущей кнопки
      button.classList.toggle("accordion__btn--active");
      // Получаем содержимое аккордеона
      const content = button.nextElementSibling;
      // Показываем или скрываем содержимое
      if (content.classList.contains("show")) {
        content.classList.remove("show");
      } else {
        content.classList.add("show");
      }
    });
  });
}
