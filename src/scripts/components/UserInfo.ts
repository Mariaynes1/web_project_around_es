interface UserInfoSelectors {
  nameSelector: string;
  jobSelector: string;
}

interface UserData {
  name: string;
  job: string;
}

export class UserInfo {
  private nameElement: HTMLElement;
  private jobElement: HTMLElement;

  constructor({
    nameSelector,
    jobSelector
  }: UserInfoSelectors) {
    this.nameElement = document.querySelector(
      nameSelector
    ) as HTMLElement;

    this.jobElement = document.querySelector(
      jobSelector
    ) as HTMLElement;
  }

  public getUserInfo(): UserData {
    return {
      name: this.nameElement.textContent || "",
      job: this.jobElement.textContent || ""
    };
  }

  public setUserInfo(data: UserData): void {
    this.nameElement.textContent = data.name;
    this.jobElement.textContent = data.job;
  }
}