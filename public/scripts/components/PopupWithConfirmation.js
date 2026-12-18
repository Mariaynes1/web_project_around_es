import { Popup } from "./Popup.js";
export class PopupWithConfirmation extends Popup {
    constructor(popupSelector) {
        super(popupSelector);
        this.handleConfirm = null;
        this.form = this.popup.querySelector(".popup__form");
    }
    setSubmitAction(action) {
        this.handleConfirm = action;
    }
    setEventListeners() {
        super.setEventListeners();
        this.form.addEventListener("submit", (evt) => {
            evt.preventDefault();
            if (this.handleConfirm) {
                this.handleConfirm();
            }
        });
    }
    close() {
        super.close();
        this.handleConfirm = null;
    }
}
