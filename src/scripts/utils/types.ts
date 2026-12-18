// Datos para crear una tarjeta
export interface CardFormData {
  name: string;
  link: string;
}

// Datos de una tarjeta recibida del servidor
export interface CardData {
  _id: string;
  name: string;
  link: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

// Datos del usuario recibidos del servidor
export interface UserData {
  name: string;
  about: string;
  avatar: string;
  _id: string;
}

// Datos para editar el perfil
export interface UserFormData {
  name: string;
  about: string;
}

// Datos para actualizar el avatar
export interface AvatarFormData {
  avatar: string;
}

// Configuración de la API
export interface ApiOptions {
  baseUrl: string;
  headers: Record<string, string>;
}