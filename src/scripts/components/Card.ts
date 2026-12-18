import { CardData } from "../utils/types.js";

type CardClickHandler = (name: string, link: string) => void;
type LikeClickHandler = (card: Card) => void;
type DeleteClickHandler = (card: Card) => void;

export class Card {
  private name: string;
  private link: string;
  private id: string;
  private owner: string;
  private isLiked: boolean;
  private currentUserId: string;
  private templateSelector: string;
  private handleCardClick: CardClickHandler;
  private handleLikeClick: LikeClickHandler;
  private handleDeleteClick: DeleteClickHandler;
  private element!: HTMLElement;

  constructor(
    data: CardData,
    templateSelector: string,
    handleCardClick: CardClickHandler,
    handleLikeClick: LikeClickHandler,
    handleDeleteClick: DeleteClickHandler,
    currentUserId: string
  ) {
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

  private getTemplate(): HTMLElement {
    const template = document.querySelector(
      this.templateSelector
    ) as HTMLTemplateElement;

    return template.content
      .querySelector(".card")!
      .cloneNode(true) as HTMLElement;
  }

  public getId(): string {
    return this.id;
  }

  public getOwner(): string {
    return this.owner;
  }

  public getIsLiked(): boolean {
    return this.isLiked;
  }

  public setLikeState(isLiked: boolean): void {
    this.isLiked = isLiked;

    const likeButton = this.element.querySelector(
      ".card__like-button"
    ) as HTMLButtonElement;

    likeButton.classList.toggle(
      "card__like-button_is-active",
      this.isLiked
    );
  }

  public removeCard(): void {
    this.element.remove();
  }

  private setEventListeners(): void {
    const likeButton = this.element.querySelector(
      ".card__like-button"
    ) as HTMLButtonElement;

    const deleteButton = this.element.querySelector(
      ".card__delete-button"
    ) as HTMLButtonElement;

    const cardImage = this.element.querySelector(
      ".card__image"
    ) as HTMLImageElement;

    likeButton.addEventListener("click", () => {
      this.handleLikeClick(this);
    });

    if (this.owner === this.currentUserId) {
      deleteButton.addEventListener("click", () => {
        this.handleDeleteClick(this);
      });
    } else {
      deleteButton.remove();
    }

    cardImage.addEventListener("click", () => {
      this.handleCardClick(this.name, this.link);
    });
  }

  public generateCard(): HTMLElement {
    this.element = this.getTemplate();

    const cardTitle = this.element.querySelector(
      ".card__title"
    ) as HTMLElement;

    const cardImage = this.element.querySelector(
      ".card__image"
    ) as HTMLImageElement;

    cardTitle.textContent = this.name;
    cardImage.src = this.link;
    cardImage.alt = this.name;

    this.setLikeState(this.isLiked);
    this.setEventListeners();

    return this.element;
  }
}