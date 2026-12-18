export class Card {
    constructor(data, templateSelector, handleCardClick, handleLikeClick, handleDeleteClick, currentUserId) {
        this.name = data.name;
        this.link = data.link;
        this.id = data._id;
        this.owner = data.owner;
        this.isLiked = data.isLiked;
        this.templateSelector = templateSelector;
        this.handleCardClick = handleCardClick;
        this.handleLikeClick = handleLikeClick;
        this.handleDeleteClick = handleDeleteClick;
        this.currentUserId = currentUserId;
    }
    getTemplate() {
        const template = document.querySelector(this.templateSelector);
        return template.content
            .querySelector(".card")
            .cloneNode(true);
    }
    getId() {
        return this.id;
    }
    getOwner() {
        return this.owner;
    }
    getIsLiked() {
        return this.isLiked;
    }
    setLikeState(isLiked) {
        this.isLiked = isLiked;
        const likeButton = this.element.querySelector(".card__like-button");
        likeButton.classList.toggle("card__like-button_is-active", this.isLiked);
    }
    removeCard() {
        this.element.remove();
    }
    setEventListeners() {
        const likeButton = this.element.querySelector(".card__like-button");
        const deleteButton = this.element.querySelector(".card__delete-button");
        const cardImage = this.element.querySelector(".card__image");
        likeButton.addEventListener("click", () => {
            this.handleLikeClick(this);
        });
        if (this.owner === this.currentUserId) {
            deleteButton.addEventListener("click", () => {
                this.handleDeleteClick(this);
            });
        }
        else {
            deleteButton.remove();
        }
        cardImage.addEventListener("click", () => {
            this.handleCardClick(this.name, this.link);
        });
    }
    generateCard() {
        this.element = this.getTemplate();
        const cardTitle = this.element.querySelector(".card__title");
        const cardImage = this.element.querySelector(".card__image");
        cardTitle.textContent = this.name;
        cardImage.src = this.link;
        cardImage.alt = this.name;
        this.setLikeState(this.isLiked);
        this.setEventListeners();
        return this.element;
    }
}
