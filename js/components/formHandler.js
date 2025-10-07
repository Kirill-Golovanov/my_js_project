// formHandler.js

import { initFormValidation } from "./formValidation.js";
import { createPopup } from "./customPopup.js";

// функция настроки отправки формы
export function setupFormSubmission() {
  createPopup();
  const form = document.getElementById("user-data-form");
  const popup = document.getElementById("popup");
  const popupMessage = document.getElementById("popup-message");
  const closePopup = document.getElementById("close-popup");
  const overlay = document.getElementById("overlay");

  // Инициализация валидации формы/ создание константы которая будет хранить результат работы валидации
  const validation = initFormValidation("#user-data-form");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const isValid = validation.isValid; // Получаем состояние валидации

    if (!isValid) {
      popupMessage.textContent = "Пожалуйста, заполните обязательные поля";
      popup.style.display = "block";
      overlay.style.display = "block";
      return;
    }

    try {
      const formData = new FormData(form);
      const response = await fetch("https://httpbin.org/post", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        popupMessage.textContent = "Благодарим за обращение";
        form.reset();
      } else {
        throw new Error("Ошибка при отправке данных");
      }
    } catch (error) {
      // Ошибка при отправке
      popupMessage.textContent =
        "Не удалось отправить обращение. Пожалуйста, попробуйте позже.";
    } finally {
      popup.style.display = "block";
      overlay.style.display = "block";
    }
  });

  // обработчик кнопки закрытия модальное окно
  closePopup.addEventListener("click", () => {
    popup.style.display = "none";
    overlay.style.display = "none";
  });
}
