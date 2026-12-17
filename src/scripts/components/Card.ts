interface CardData {
  name: string;
  link: string;
}

type CardClickHandler = (name: string, link: string) => void;

export class Card {
  private name: string;
  private link: string;
  private templateSelector: string;
  private handleCardClick: CardClickHandler;
  private element!: HTMLElement;

  constructor(
    data: CardData,
    templateSelector: string,
    handleCardClick: CardClickHandler
  ) {
    this.name = data.name;
    this.link = data.link;
    this.templateSelector = templateSelector;
    this.handleCardClick = handleCardClick;
  }

  private getTemplate(): HTMLElement {
    const template = document.querySelector(
      this.templateSelector
    ) as HTMLTemplateElement;

    return template.content
      .querySelector(".card")!
      .cloneNode(true) as HTMLElement;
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
      likeButton.classList.toggle(
        "card__like-button_is-active"
      );
    });

    deleteButton.addEventListener("click", () => {
      this.element.remove();
    });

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

    this.setEventListeners();

    return this.element;
  }
}