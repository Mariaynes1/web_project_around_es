import { Popup } from "./Popup.js";

interface FormValues {
  [key: string]: string;
}

type FormSubmitHandler = (values: FormValues) => void | Promise<void>;

export class PopupWithForm extends Popup {
  private form: HTMLFormElement;
  private inputs: HTMLInputElement[];
  private handleFormSubmit: FormSubmitHandler;
  private submitButton: HTMLButtonElement;
  private originalButtonText: string;
  private isLoading: boolean = false;

  constructor(
    popupSelector: string,
    handleFormSubmit: FormSubmitHandler
  ) {
    super(popupSelector);

    this.handleFormSubmit = handleFormSubmit;

    this.form = this.popup.querySelector(
      ".popup__form"
    ) as HTMLFormElement;

    this.inputs = Array.from(
      this.form.querySelectorAll<HTMLInputElement>(
        ".popup__input"
      )
    );

    this.submitButton = this.form.querySelector(
      ".popup__button"
    ) as HTMLButtonElement;

    this.originalButtonText =
      this.submitButton.textContent?.trim() || "Guardar";
  }

  private getInputValues(): FormValues {
    const values: FormValues = {};

    this.inputs.forEach((input) => {
      values[input.name] = input.value;
    });

    return values;
  }

  public renderLoading(isLoading: boolean): void {
    this.isLoading = isLoading;

    this.submitButton.textContent = isLoading
      ? "Guardando..."
      : this.originalButtonText;

    this.submitButton.disabled =
      isLoading || !this.form.checkValidity();
  }

  public override setEventListeners(): void {
    super.setEventListeners();

    this.form.addEventListener("submit", async (evt: SubmitEvent) => {
      evt.preventDefault();

      if (this.isLoading || !this.form.checkValidity()) {
        return;
      }

      this.renderLoading(true);

      try {
        await this.handleFormSubmit(this.getInputValues());

      } catch (err: unknown) {
        console.error("Error al enviar el formulario:", err);

      } finally {
        this.renderLoading(false);
      }
    });
  }

  public override close(): void {
    super.close();

    this.form.reset();
  }
}