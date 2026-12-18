import { API_TOKEN } from "./token.js";
export const defaultFormConfig = {
    inputSelector: ".popup__input",
    submitButtonSelector: ".popup__button",
    inactiveButtonClass: "popup__button_disabled",
    inputErrorClass: "popup__input_type_error",
    errorClass: "popup__error_visible"
};
export const apiConfig = {
    baseUrl: "https://around-api.es.tripleten-services.com/v1",
    headers: {
        authorization: API_TOKEN,
        "Content-Type": "application/json"
    }
};
