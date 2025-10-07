// data.js

let products = [];
let typeCounts = {
  pendant: 0,
  ceiling: 0,
  overhead: 0,
  point: 0,
  nightlights: 0,
};

// функция  загрузки данныч о продуктах из JSON-файла
export async function fetchProducts() {
  try {
    const response = await fetch("data/data.json");
    if (!response.ok) {
      throw new Error("Сетевая ошибка: " + response.status);
    }
    products = await response.json();

    // Обновляем счетчики
    updateTypeCounts();

    return products;
  } catch (error) {
    console.error("Ошибка:", error); // Обработка ошибок
  }
}

// функция обновления счетчиков для каждого типа продуктов
function updateTypeCounts() {
  for (const key in typeCounts) {
    typeCounts[key] = 0;
  }

  // Считаем количество продуктов для каждого типа
  products.forEach((product) => {
    product.type.forEach((type) => {
      if (typeCounts[type] !== undefined) {
        typeCounts[type]++;
      }
    });
  });

  updateHTMLCounts();
}
// функция обновления HTML-элементов на странице с количеством продуктов каждого типа
function updateHTMLCounts() {
  document
    .querySelectorAll(".custom-checkbox__count")
    .forEach((countElement) => {
      const type = countElement
        .closest(".custom-checkbox")
        .classList[1].split("--")[1]; // Получаем тип из класса
      countElement.textContent = typeCounts[type] || 0; // Устанавливаем количество или 0, если тип не найден
    });
}

// функция возврата массива products
export function getProducts() {
  return products;
}
