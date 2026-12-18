var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    constructor(popupSelector, handleFormSubmit) {
        var _a;
        super(popupSelector);
        this.isLoading = false;
        this.handleFormSubmit = handleFormSubmit;
        this.form = this.popup.querySelector(".popup__form");
        this.inputs = Array.from(this.form.querySelectorAll(".popup__input"));
        this.submitButton = this.form.querySelector(".popup__button");
        this.originalButtonText =
            ((_a = this.submitButton.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || "Guardar";
    }
    getInputValues() {
        const values = {};
        this.inputs.forEach((input) => {
            values[input.name] = input.value;
        });
        return values;
    }
    renderLoading(isLoading) {
        this.isLoading = isLoading;
        this.submitButton.textContent = isLoading
            ? "Guardando..."
            : this.originalButtonText;
        this.submitButton.disabled =
            isLoading || !this.form.checkValidity();
    }
    setEventListeners() {
        const _super = Object.create(null, {
            setEventListeners: { get: () => super.setEventListeners }
        });
        super.setEventListeners();
        this.form.addEventListener("submit", (evt) => __awaiter(this, void 0, void 0, function* () {
            evt.preventDefault();
            if (this.isLoading || !this.form.checkValidity()) {
                return;
            }
            this.renderLoading(true);
            try {
                yield this.handleFormSubmit(this.getInputValues());
            }
            catch (err) {
                console.error("Error al enviar el formulario:", err);
            }
            finally {
                this.renderLoading(false);
            }
        }));
    }
    close() {
        super.close();
        this.form.reset();
    }
}
