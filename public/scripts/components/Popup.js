export class Popup {
    constructor(popupSelector) {
        this.handleEscClose = (evt) => {
            if (evt.key === "Escape") {
                this.close();
            }
        };
        this.popup = document.querySelector(popupSelector);
    }
    open() {
        this.popup.classList.add("popup_is-opened");
        document.addEventListener("keydown", this.handleEscClose);
    }
    close() {
        this.popup.classList.remove("popup_is-opened");
        document.removeEventListener("keydown", this.handleEscClose);
    }
    setEventListeners() {
        this.popup.addEventListener("click", (evt) => {
            const target = evt.target;
            if (target === this.popup ||
                target.closest(".popup__close")) {
                this.close();
            }
        });
    }
}
