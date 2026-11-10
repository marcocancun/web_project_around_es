import Card from "./Card.js";
import FormValidator from "./FormValidator.js";
import { openPopup, closePopup } from "./utils.js";

const initialCards = [
  {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const validationConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

const cardsContainer = document.querySelector(".cards__list");
const profileEditButton = document.querySelector(".profile__edit-button");
const profileAddButton = document.querySelector(".profile__add-button");
const profileName = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");

const editProfileModal = document.querySelector("#edit-popup");
const editProfileCloseButton = editProfileModal.querySelector(".popup__close");
const editProfileForm = editProfileModal.querySelector(".popup__form");
const nameInput = editProfileModal.querySelector(".popup__input_type_name");
const descriptionInput = editProfileModal.querySelector(
  ".popup__input_type_description"
);

const newCardModal = document.querySelector("#new-card-popup");
const newCardCloseButton = newCardModal.querySelector(".popup__close");
const newCardForm = newCardModal.querySelector(".popup__form");
const cardNameInput = newCardModal.querySelector(".popup__input_type_card-name");
const cardLinkInput = newCardModal.querySelector(".popup__input_type_url");

const imageModal = document.querySelector("#image-popup");
const imageModalCloseButton = imageModal.querySelector(".popup__close");
const imageModalImage = imageModal.querySelector(".popup__image");
const imageModalCaption = imageModal.querySelector(".popup__caption");

const editFormValidator = new FormValidator(validationConfig, editProfileForm);
const newCardFormValidator = new FormValidator(validationConfig, newCardForm);

editFormValidator.setEventListeners();
newCardFormValidator.setEventListeners();

function handleCardClick(cardData) {
  imageModalImage.src = cardData.link;
  imageModalImage.alt = cardData.name;
  imageModalCaption.textContent = cardData.name;
  openPopup(imageModal);
}

function createCard(cardData) {
  return new Card(cardData, "#card-template", handleCardClick).generateCard();
}

function renderCard(cardData, container) {
  container.prepend(createCard(cardData));
}

function handleOpenEditModal() {
  nameInput.value = profileName.textContent;
  descriptionInput.value = profileDescription.textContent;
  editFormValidator.resetValidation();
  openPopup(editProfileModal);
}

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  profileName.textContent = nameInput.value;
  profileDescription.textContent = descriptionInput.value;

  closePopup(editProfileModal);
}

function handleCardFormSubmit(evt) {
  evt.preventDefault();

  renderCard(
    {
      name: cardNameInput.value,
      link: cardLinkInput.value,
    },
    cardsContainer
  );

  evt.target.reset();
  newCardFormValidator.resetValidation();
  closePopup(newCardModal);
}

function handlePopupOverlayClick(evt) {
  if (evt.target === evt.currentTarget) {
    closePopup(evt.currentTarget);
  }
}

profileEditButton.addEventListener("click", handleOpenEditModal);
editProfileCloseButton.addEventListener("click", () => {
  closePopup(editProfileModal);
});

profileAddButton.addEventListener("click", () => {
  newCardFormValidator.resetValidation();
  openPopup(newCardModal);
});
newCardCloseButton.addEventListener("click", () => {
  closePopup(newCardModal);
});

imageModalCloseButton.addEventListener("click", () => {
  closePopup(imageModal);
});

editProfileForm.addEventListener("submit", handleProfileFormSubmit);
newCardForm.addEventListener("submit", handleCardFormSubmit);

editProfileModal.addEventListener("mousedown", handlePopupOverlayClick);
newCardModal.addEventListener("mousedown", handlePopupOverlayClick);
imageModal.addEventListener("mousedown", handlePopupOverlayClick);

initialCards.forEach((cardData) => {
  renderCard(cardData, cardsContainer);
});
