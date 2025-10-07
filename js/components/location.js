// location.js

// функция выбор города
export const selectLocation = () => {
  const citySelectorButton = document.querySelector(".location__city");
  const locationSublist = document.querySelector(".location__sublist");
  const cityNameSpan = document.querySelector(".location__city-name");
  const cityButtons = document.querySelectorAll(".location__sublink");

  citySelectorButton.addEventListener("click", () => {
    const currentOpacity = window.getComputedStyle(locationSublist).opacity;
    if (currentOpacity === "0") {
      citySelectorButton.classList.add("location__city--active");
    } else {
      citySelectorButton.classList.remove("location__city--active");
    }
  });

  cityButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      cityNameSpan.textContent = button.textContent;
      citySelectorButton.classList.remove("location__city--active");
    });
  });
};
