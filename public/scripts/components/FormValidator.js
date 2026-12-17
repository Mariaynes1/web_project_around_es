export class FormValidator {
    constructor(config, form) {
        this.config = config;
        this.form = form;
        this.inputs = Array.from(this.form.querySelectorAll(this.config.inputSelector));
        this.button = this.form.querySelector(this.config.submitButtonSelector);
    }
    showInputError(input) {
        const errorElement = this.form.querySelector(`#${input.id}-error`);
        input.classList.add(this.config.inputErrorClass);
        errorElement.textContent = input.validationMessage;
        errorElement.classList.add(this.config.errorClass);
    }
    hideInputError(input) {
        const errorElement = this.form.querySelector(`#${input.id}-error`);
        input.classList.remove(this.config.inputErrorClass);
        errorElement.textContent = "";
        errorElement.classList.remove(this.config.errorClass);
    }
    checkInputValidity(input) {
        if (!input.validity.valid) {
            this.showInputError(input);
        }
        else {
            this.hideInputError(input);
        }
    }
    hasInvalidInput() {
        return this.inputs.some((input) => {
            return !input.validity.valid;
        });
    }
    toggleButtonState() {
        const isInvalid = this.hasInvalidInput();
        this.button.disabled = isInvalid;
        this.button.classList.toggle(this.config.inactiveButtonClass, isInvalid);
    }
    setEventListeners() {
        this.toggleButtonState();
        this.inputs.forEach((input) => {
            input.addEventListener("input", (event) => {
                const currentInput = event.target;
                this.checkInputValidity(currentInput);
                this.toggleButtonState();
            });
        });
    }
    enableValidation() {
        this.setEventListeners();
    }
    resetValidation() {
        this.inputs.forEach((input) => {
            this.hideInputError(input);
        });
        this.toggleButtonState();
    }
}
