// mainMenu.js

// функция переключения режимов бургерного меню
export const toggleBurgerMenu = () => {
  const openButton = document.querySelector(".header__catalog-btn");
  const closeButton = document.querySelector(".main-menu__close");
  const menu = document.querySelector(".main-menu");

  const openMenu = () => {
    menu.classList.add("main-menu--active");
  };

  const closeMenu = () => {
    menu.classList.remove("main-menu--active");
  };

  openButton.addEventListener("click", openMenu);
  closeButton.addEventListener("click", closeMenu);
};
