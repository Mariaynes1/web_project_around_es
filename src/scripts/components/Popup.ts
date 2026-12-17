export class Popup {
  protected popup: HTMLElement;

  constructor(popupSelector: string) {
    this.popup = document.querySelector(
      popupSelector
    ) as HTMLElement;
  }

  public open(): void {
    this.popup.classList.add("popup_is-opened");

    document.addEventListener(
      "keydown",
      this.handleEscClose
    );
  }

  public close(): void {
    this.popup.classList.remove("popup_is-opened");

    document.removeEventListener(
      "keydown",
      this.handleEscClose
    );
  }

  private handleEscClose = (evt: KeyboardEvent): void => {
    if (evt.key === "Escape") {
      this.close();
    }
  };

  public setEventListeners(): void {
    this.popup.addEventListener("click", (evt: MouseEvent) => {
      const target = evt.target as HTMLElement;

      if (
        target === this.popup ||
        target.closest(".popup__close")
      ) {
        this.close();
      }
    });
  }
}