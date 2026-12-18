export class UserInfo {
  private nameElement: HTMLElement;
  private jobElement: HTMLElement;
  private avatarElement: HTMLImageElement;

  constructor(selectors: {
    nameSelector: string;
    jobSelector: string;
    avatarSelector: string;
  }) {
    this.nameElement = document.querySelector(
      selectors.nameSelector,
    ) as HTMLElement;

    this.jobElement = document.querySelector(
      selectors.jobSelector,
    ) as HTMLElement;

    this.avatarElement = document.querySelector(
      selectors.avatarSelector,
    ) as HTMLImageElement;
  }

  getUserInfo(): { name: string; job: string } {
    return {
      name: this.nameElement.textContent || "",
      job: this.jobElement.textContent || "",
    };
  }

  setUserInfo(data: { name: string; job: string }): void {
    this.nameElement.textContent = data.name;
    this.jobElement.textContent = data.job;
  }

  setAvatar(avatar: string): void {
    this.avatarElement.src = avatar;
  }
}