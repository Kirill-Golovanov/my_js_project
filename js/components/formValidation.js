// formValidation.js

// функция валидации  с помощью библиотеки Just Validate.

export function initFormValidation(formSelector) {
  const validate = new JustValidate(formSelector);

  validate.addField("#name", [
    {
      rule: "required",
      errorMessage: "Введите имя",
    },
    {
      rule: "minLength",
      value: 3,
      errorMessage: "Минимальная длина 3 символа",
    },
    {
      rule: "maxLength",
      value: 20,
      errorMessage: "Максимальная длина 20 символов",
    },
  ]);

  validate.addField("#email", [
    {
      rule: "required",
      errorMessage: "Введите почту",
    },
    {
      rule: "email",
      errorMessage: "Почта введена не верно",
    },
  ]);

  validate.addField("#agree", [
    {
      rule: "required",
      errorMessage: "Согласие обязательно",
    },
  ]);

  // Возвращаем объект валидации, чтобы использовать его в обработчике отправки формы
  return validate;
}
