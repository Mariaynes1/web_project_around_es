import { FormValidator } from "./components/FormValidator.js";
import { defaultFormConfig, apiConfig } from "./utils/constants.js";
import { Card } from "./components/Card.js";
import { Section } from "./components/Section.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { PopupWithConfirmation } from "./components/PopupWithConfirmation.js";
import { UserInfo } from "./components/UserInfo.js";
import { Api } from "./components/Api.js";
import { CardData } from "./utils/types.js";

const api = new Api(apiConfig);

let currentUserId: string = "";

// -------------------------------------
// ELEMENTOS DEL DOM
// -------------------------------------

const editButton = document.querySelector(
  ".profile__edit-button"
) as HTMLButtonElement;

const addButton = document.querySelector(
  ".profile__add-button"
) as HTMLButtonElement;

const avatarEditButton = document.querySelector(
  ".profile__avatar-edit-button"
) as HTMLButtonElement;

const formElement = document.querySelector(
  "#edit-profile-form"
) as HTMLFormElement;

const addCardForm = document.querySelector(
  "#new-card-form"
) as HTMLFormElement;

const avatarForm = document.querySelector(
  "#avatar-form"
) as HTMLFormElement;

const nameInput = document.querySelector(
  "#profile-name"
) as HTMLInputElement;

const descriptionInput = document.querySelector(
  "#profile-description"
) as HTMLInputElement;

// -------------------------------------
// FORMVALIDATOR
// -------------------------------------

const editFormValidator = new FormValidator(
  defaultFormConfig,
  formElement
);

const addCardFormValidator = new FormValidator(
  defaultFormConfig,
  addCardForm
);

const avatarFormValidator = new FormValidator(
  defaultFormConfig,
  avatarForm
);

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

const confirmationPopup = new PopupWithConfirmation(
  "#confirmation-popup"
);

confirmationPopup.setEventListeners();

// -------------------------------------
// LIKES
// -------------------------------------

async function handleLikeClick(card: Card): Promise<void> {
  try {
    const updatedCard = card.getIsLiked()
      ? await api.removeLike(card.getId())
      : await api.addLike(card.getId());

    card.setLikeState(updatedCard.isLiked);

  } catch (err: unknown) {
    console.error("Error al actualizar el like:", err);
  }
}

// -------------------------------------
// ELIMINAR TARJETAS
// -------------------------------------

function handleDeleteClick(card: Card): void {
  confirmationPopup.setSubmitAction(async () => {
    try {
      await api.deleteCard(card.getId());

      card.removeCard();

      confirmationPopup.close();

    } catch (err: unknown) {
      console.error("Error al eliminar tarjeta:", err);
    }
  });

  confirmationPopup.open();
}

// -------------------------------------
// CARD
// -------------------------------------

function createCard(data: CardData): HTMLElement {
  const card = new Card(
    data,
    "#card-template",
    (name: string, link: string) => {
      imagePopup.open(name, link);
    },
    handleLikeClick,
    handleDeleteClick,
    currentUserId
  );

  return card.generateCard();
}

// -------------------------------------
// SECTION
// -------------------------------------

const cardSection: Section<CardData> = new Section<CardData>(
  {
    items: [],
    renderer: (item: CardData) => {
      cardSection.addItem(createCard(item));
    }
  },
  ".cards__list"
);

// -------------------------------------
// POPUPWITHFORM - EDITAR PERFIL
// -------------------------------------

const editProfilePopup = new PopupWithForm(
  "#edit-popup",
  async (values) => {
    try {
      const updatedUser = await api.updateUserInfo({
        name: values.name,
        about: values.description
      });

      userInfo.setUserInfo({
        name: updatedUser.name,
        job: updatedUser.about
      });

      editProfilePopup.close();

    } catch (err: unknown) {
      console.error("Error al actualizar el perfil:", err);
    }
  }
);

editProfilePopup.setEventListeners();

// -------------------------------------
// POPUPWITHFORM - AGREGAR TARJETA
// -------------------------------------

const newCardPopup = new PopupWithForm(
  "#new-card-popup",
  async (values) => {
    try {
      const newCard = await api.addCard({
        name: values["place-name"],
        link: values.link
      });

      cardSection.addItem(createCard(newCard));

      newCardPopup.close();

    } catch (err: unknown) {
      console.error("Error al agregar tarjeta:", err);
    }
  }
);

newCardPopup.setEventListeners();

// -------------------------------------
// POPUPWITHFORM - CAMBIAR AVATAR
// -------------------------------------

const avatarPopup = new PopupWithForm(
  "#avatar-popup",
  async (values) => {
    try {
      const updatedUser = await api.updateAvatar({
        avatar: values.avatar
      });

      userInfo.setAvatar(updatedUser.avatar);

      avatarPopup.close();

    } catch (err: unknown) {
      console.error("Error al actualizar el avatar:", err);
    }
  }
);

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

async function loadInitialData(): Promise<void> {
  try {
    const [userData, initialCards] = await Promise.all([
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

  } catch (err: unknown) {
    console.error("Fallo al cargar datos iniciales:", err);
  }
}

loadInitialData();