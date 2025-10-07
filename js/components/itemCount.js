// itemCount.js

let itemCount = 0; // Изначальное значение счетчика

// Функция для обновления счетчика
export function updateItemCount() {
  const userCount = document.querySelector(".header__user-count");
  if (userCount) {
    userCount.textContent = itemCount;
  }
}

// Функция для увеличения счетчика
export function incrementItemCount() {
  itemCount++;
  updateItemCount();
}

// Функция для уменьшения счетчика
export function decrementItemCount() {
  if (itemCount > 0) {
    itemCount--;
    updateItemCount();
  }
}

// Функция для сброса счетчика
export function resetItemCount() {
  itemCount = 0;
  updateItemCount();
}

// Обнуляем счетчик при загрузке страницы
window.onload = function () {
  resetItemCount(); // Вызываем функцию сброса
};
