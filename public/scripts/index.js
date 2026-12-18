var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { FormValidator } from "./components/FormValidator.js";
import { defaultFormConfig, apiConfig } from "./utils/constants.js";
import { Card } from "./components/Card.js";
import { Section } from "./components/Section.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { PopupWithConfirmation } from "./components/PopupWithConfirmation.js";
import { UserInfo } from "./components/UserInfo.js";
import { Api } from "./components/Api.js";
const api = new Api(apiConfig);
let currentUserId = "";
// -------------------------------------
// ELEMENTOS DEL DOM
// -------------------------------------
const editButton = document.querySelector(".profile__edit-button");
const addButton = document.querySelector(".profile__add-button");
const avatarEditButton = document.querySelector(".profile__avatar-edit-button");
const formElement = document.querySelector("#edit-profile-form");
const addCardForm = document.querySelector("#new-card-form");
const avatarForm = document.querySelector("#avatar-form");
const nameInput = document.querySelector("#profile-name");
const descriptionInput = document.querySelector("#profile-description");
// -------------------------------------
// FORMVALIDATOR
// -------------------------------------
const editFormValidator = new FormValidator(defaultFormConfig, formElement);
const addCardFormValidator = new FormValidator(defaultFormConfig, addCardForm);
const avatarFormValidator = new FormValidator(defaultFormConfig, avatarForm);
editFormValidator.enableValidation();
addCardFormValidator.enableValidation();
avatarFormValidator.enableValidation();
// -------------------------------------
// USERINFO
// -------------------------------------
const userInfo = new UserInfo({
    nameSelector: ".profile__title",
    jobSelector: ".profile__description",
    avatarSelector: ".profile__image"
});
// -------------------------------------
// POPUPWITHIMAGE
// -------------------------------------
const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();
// -------------------------------------
// POPUPWITHCONFIRMATION
// -------------------------------------
const confirmationPopup = new PopupWithConfirmation("#confirmation-popup");
confirmationPopup.setEventListeners();
// -------------------------------------
// LIKES
// -------------------------------------
function handleLikeClick(card) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const updatedCard = card.getIsLiked()
                ? yield api.removeLike(card.getId())
                : yield api.addLike(card.getId());
            card.setLikeState(updatedCard.isLiked);
        }
        catch (err) {
            console.error("Error al actualizar el like:", err);
        }
    });
}
// -------------------------------------
// ELIMINAR TARJETAS
// -------------------------------------
function handleDeleteClick(card) {
    confirmationPopup.setSubmitAction(() => __awaiter(this, void 0, void 0, function* () {
        try {
            yield api.deleteCard(card.getId());
            card.removeCard();
            confirmationPopup.close();
        }
        catch (err) {
            console.error("Error al eliminar tarjeta:", err);
        }
    }));
    confirmationPopup.open();
}
// -------------------------------------
// CARD
// -------------------------------------
function createCard(data) {
    const card = new Card(data, "#card-template", (name, link) => {
        imagePopup.open(name, link);
    }, handleLikeClick, handleDeleteClick, currentUserId);
    return card.generateCard();
}
// -------------------------------------
// SECTION
// -------------------------------------
const cardSection = new Section({
    items: [],
    renderer: (item) => {
        cardSection.addItem(createCard(item));
    }
}, ".cards__list");
// -------------------------------------
// POPUPWITHFORM - EDITAR PERFIL
// -------------------------------------
const editProfilePopup = new PopupWithForm("#edit-popup", (values) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const updatedUser = yield api.updateUserInfo({
            name: values.name,
            about: values.description
        });
        userInfo.setUserInfo({
            name: updatedUser.name,
            job: updatedUser.about
        });
        editProfilePopup.close();
    }
    catch (err) {
        console.error("Error al actualizar el perfil:", err);
    }
}));
editProfilePopup.setEventListeners();
// -------------------------------------
// POPUPWITHFORM - AGREGAR TARJETA
// -------------------------------------
const newCardPopup = new PopupWithForm("#new-card-popup", (values) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const newCard = yield api.addCard({
            name: values["place-name"],
            link: values.link
        });
        cardSection.addItem(createCard(newCard));
        newCardPopup.close();
    }
    catch (err) {
        console.error("Error al agregar tarjeta:", err);
    }
}));
newCardPopup.setEventListeners();
// -------------------------------------
// POPUPWITHFORM - CAMBIAR AVATAR
// -------------------------------------
const avatarPopup = new PopupWithForm("#avatar-popup", (values) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const updatedUser = yield api.updateAvatar({
            avatar: values.avatar
        });
        userInfo.setAvatar(updatedUser.avatar);
        avatarPopup.close();
    }
    catch (err) {
        console.error("Error al actualizar el avatar:", err);
    }
}));
avatarPopup.setEventListeners();
// -------------------------------------
// EVENTOS
// -------------------------------------
editButton.addEventListener("click", () => {
    const currentUser = userInfo.getUserInfo();
    nameInput.value = currentUser.name;
    descriptionInput.value = currentUser.job;
    editFormValidator.resetValidation();
    editProfilePopup.open();
});
addButton.addEventListener("click", () => {
    if (!currentUserId) {
        return;
    }
    addCardFormValidator.resetValidation();
    newCardPopup.open();
});
avatarEditButton.addEventListener("click", () => {
    if (!currentUserId) {
        return;
    }
    avatarFormValidator.resetValidation();
    avatarPopup.open();
});
// -------------------------------------
// CARGAR DATOS DESDE EL SERVIDOR
// -------------------------------------
function loadInitialData() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const [userData, initialCards] = yield Promise.all([
                api.getUserInfo(),
                api.getInitialCards(),
            ]);
            currentUserId = userData._id;
            userInfo.setUserInfo({
                name: userData.name,
                job: userData.about,
            });
            userInfo.setAvatar(userData.avatar);
            initialCards.slice().reverse().forEach((item) => {
                cardSection.addItem(createCard(item));
            });
            console.log("Usuario:", userData);
            console.log("Tarjetas:", initialCards);
        }
        catch (err) {
            console.error("Fallo al cargar datos iniciales:", err);
        }
    });
}
loadInitialData();
