interface FormConfig {
  inputSelector: string;
  submitButtonSelector: string;
  inactiveButtonClass: string;
  inputErrorClass: string;
  errorClass: string;
}

export class FormValidator {
  private config: FormConfig;
  private form: HTMLFormElement;
  private inputs: HTMLInputElement[];
  private button: HTMLButtonElement;

  constructor(config: FormConfig, form: HTMLFormElement) {
    this.config = config;
    this.form = form;

    this.inputs = Array.from(
      this.form.querySelectorAll<HTMLInputElement>(
        this.config.inputSelector
      )
    );

    this.button = this.form.querySelector(
      this.config.submitButtonSelector
    ) as HTMLButtonElement;
  }

  private showInputError(input: HTMLInputElement): void {
    const errorElement = this.form.querySelector(
      `#${input.id}-error`
    ) as HTMLElement;

    input.classList.add(this.config.inputErrorClass);
    errorElement.textContent = input.validationMessage;
    errorElement.classList.add(this.config.errorClass);
  }

  private hideInputError(input: HTMLInputElement): void {
    const errorElement = this.form.querySelector(
      `#${input.id}-error`
    ) as HTMLElement;

    input.classList.remove(this.config.inputErrorClass);
    errorElement.textContent = "";
    errorElement.classList.remove(this.config.errorClass);
  }

  private checkInputValidity(input: HTMLInputElement): void {
    if (!input.validity.valid) {
      this.showInputError(input);
    } else {
      this.hideInputError(input);
    }
  }

  private hasInvalidInput(): boolean {
    return this.inputs.some((input) => {
      return !input.validity.valid;
    });
  }

  private toggleButtonState(): void {
    const isInvalid = this.hasInvalidInput();

    this.button.disabled = isInvalid;

    this.button.classList.toggle(
      this.config.inactiveButtonClass,
      isInvalid
    );
  }

  private setEventListeners(): void {
    this.toggleButtonState();

    this.inputs.forEach((input) => {
      input.addEventListener("input", (event: Event) => {
        const currentInput = event.target as HTMLInputElement;

        this.checkInputValidity(currentInput);
        this.toggleButtonState();
      });
    });
  }

  public enableValidation(): void {
    this.setEventListeners();
  }

  public resetValidation(): void {
    this.inputs.forEach((input) => {
      this.hideInputError(input);
    });

    this.toggleButtonState();
  }
}