import { FormValidator } from "./components/FormValidator.js";
import { defaultFormConfig } from "./utils/constants.js";
import { Card } from "./components/Card.js";
import { Section } from "./components/Section.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { UserInfo } from "./components/UserInfo.js";

interface CardData {
  name: string;
  link: string;
}

const initialCards: CardData[] = [
  {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg"
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg"
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg"
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg"
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg"
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg"
  }
];

// -------------------------------------
// ELEMENTOS DEL DOM
// -------------------------------------

const editButton = document.querySelector(
  ".profile__edit-button"
) as HTMLButtonElement;

const addButton = document.querySelector(
  ".profile__add-button"
) as HTMLButtonElement;

const formElement = document.querySelector(
  "#edit-profile-form"
) as HTMLFormElement;

const addCardForm = document.querySelector(
  "#new-card-form"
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

editFormValidator.enableValidation();
addCardFormValidator.enableValidation();

// -------------------------------------
// USERINFO
// -------------------------------------

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  jobSelector: ".profile__description"
});

// -------------------------------------
// POPUPWITHIMAGE
// -------------------------------------

const imagePopup = new PopupWithImage("#image-popup");

imagePopup.setEventListeners();

// -------------------------------------
// CARD
// -------------------------------------

function createCard(data: CardData): HTMLElement {
  const card = new Card(
    data,
    "#card-template",
    (name: string, link: string) => {
      imagePopup.open(name, link);
    }
  );

  return card.generateCard();
}

// -------------------------------------
// SECTION
// -------------------------------------

const cardSection: Section<CardData> = new Section<CardData>(
  {
    items: initialCards,
    renderer: (item: CardData) => {
      cardSection.addItem(createCard(item));
    }
  },
  ".cards__list"
);

cardSection.renderItems();

// -------------------------------------
// POPUPWITHFORM - EDITAR PERFIL
// -------------------------------------

const editProfilePopup = new PopupWithForm(
  "#edit-popup",
  (values) => {
    userInfo.setUserInfo({
      name: values.name,
      job: values.description
    });

    editProfilePopup.close();
  }
);

editProfilePopup.setEventListeners();

// -------------------------------------
// POPUPWITHFORM - AGREGAR TARJETA
// -------------------------------------

const newCardPopup = new PopupWithForm(
  "#new-card-popup",
  (values) => {
    const cardElement = createCard({
      name: values["place-name"],
      link: values.link
    });

    cardSection.addItem(cardElement);

    newCardPopup.close();
  }
);

newCardPopup.setEventListeners();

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
  addCardFormValidator.resetValidation();

  newCardPopup.open();
});