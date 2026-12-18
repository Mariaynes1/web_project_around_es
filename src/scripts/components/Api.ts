import {
  ApiOptions,
  CardData,
  CardFormData,
  UserData,
  UserFormData,
  AvatarFormData,
} from "../utils/types.js";

export class Api {
  private baseUrl: string;
  private headers: Record<string, string>;

  constructor(options: ApiOptions) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers;
  }

  // Comprobar la respuesta del servidor
  private async checkResponse<T>(res: Response): Promise<T> {
    if (res.ok) {
      return await res.json();
    }

    throw new Error(`Error: ${res.status}`);
  }

  // Obtener información del usuario
  async getUserInfo(): Promise<UserData> {
    const res = await fetch(`${this.baseUrl}/users/me`, {
      headers: this.headers,
    });

    return this.checkResponse<UserData>(res);
  }

  // Obtener las tarjetas iniciales
  async getInitialCards(): Promise<CardData[]> {
    const res = await fetch(`${this.baseUrl}/cards/`, {
      headers: this.headers,
    });

    return this.checkResponse<CardData[]>(res);
  }

  // Editar el perfil
  async updateUserInfo(data: UserFormData): Promise<UserData> {
    const res = await fetch(`${this.baseUrl}/users/me`, {
      method: "PATCH",
      headers: this.headers,
      body: JSON.stringify(data),
    });

    return this.checkResponse<UserData>(res);
  }

  // Agregar una tarjeta
  async addCard(data: CardFormData): Promise<CardData> {
    const res = await fetch(`${this.baseUrl}/cards/`, {
      method: "POST",
      headers: this.headers,
      body: JSON.stringify(data),
    });

    return this.checkResponse<CardData>(res);
  }

  // Eliminar una tarjeta
  async deleteCard(cardId: string): Promise<void> {
    const res = await fetch(`${this.baseUrl}/cards/${cardId}`, {
      method: "DELETE",
      headers: this.headers,
    });

    if (!res.ok) {
      throw new Error(`Error: ${res.status}`);
    }
  }

  // Dar me gusta
  async addLike(cardId: string): Promise<CardData> {
    const res = await fetch(`${this.baseUrl}/cards/${cardId}/likes`, {
      method: "PUT",
      headers: this.headers,
    });

    return this.checkResponse<CardData>(res);
  }

  // Quitar me gusta
  async removeLike(cardId: string): Promise<CardData> {
    const res = await fetch(`${this.baseUrl}/cards/${cardId}/likes`, {
      method: "DELETE",
      headers: this.headers,
    });

    return this.checkResponse<CardData>(res);
  }

  // Actualizar la foto de perfil
  async updateAvatar(data: AvatarFormData): Promise<UserData> {
    const res = await fetch(`${this.baseUrl}/users/me/avatar`, {
      method: "PATCH",
      headers: this.headers,
      body: JSON.stringify(data),
    });

    return this.checkResponse<UserData>(res);
  }
}