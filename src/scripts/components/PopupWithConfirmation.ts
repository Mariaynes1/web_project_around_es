import { Popup } from "./Popup.js";

export class PopupWithConfirmation extends Popup {
  private form: HTMLFormElement;
  private handleConfirm: (() => void) | null = null;

  constructor(popupSelector: string) {
    super(popupSelector);

    this.form = this.popup.querySelector(
      ".popup__form"
    ) as HTMLFormElement;
  }

  public setSubmitAction(action: () => void): void {
    this.handleConfirm = action;
  }

  public override setEventListeners(): void {
    super.setEventListeners();

    this.form.addEventListener("submit", (evt) => {
      evt.preventDefault();

      if (this.handleConfirm) {
        this.handleConfirm();
      }
    });
  }

  public override close(): void {
    super.close();
    this.handleConfirm = null;
  }
}