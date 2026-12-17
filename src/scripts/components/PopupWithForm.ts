import { Popup } from "./Popup.js";

interface FormValues {
  [key: string]: string;
}

type FormSubmitHandler = (values: FormValues) => void;

export class PopupWithForm extends Popup {
  private form: HTMLFormElement;
  private inputs: HTMLInputElement[];
  private handleFormSubmit: FormSubmitHandler;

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
  }

  private getInputValues(): FormValues {
    const values: FormValues = {};

    this.inputs.forEach((input) => {
      values[input.name] = input.value;
    });

    return values;
  }

  public override setEventListeners(): void {
    super.setEventListeners();

    this.form.addEventListener("submit", (evt: SubmitEvent) => {
      evt.preventDefault();

      if (!this.form.checkValidity()) {
        return;
      }

      this.handleFormSubmit(this.getInputValues());
    });
  }

  public override close(): void {
    super.close();

    this.form.reset();
  }
}