var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
export class Api {
    constructor(options) {
        this.baseUrl = options.baseUrl;
        this.headers = options.headers;
    }
    // Comprobar la respuesta del servidor
    checkResponse(res) {
        return __awaiter(this, void 0, void 0, function* () {
            if (res.ok) {
                return yield res.json();
            }
            throw new Error(`Error: ${res.status}`);
        });
    }
    // Obtener información del usuario
    getUserInfo() {
        return __awaiter(this, void 0, void 0, function* () {
            const res = yield fetch(`${this.baseUrl}/users/me`, {
                headers: this.headers,
            });
            return this.checkResponse(res);
        });
    }
    // Obtener las tarjetas iniciales
    getInitialCards() {
        return __awaiter(this, void 0, void 0, function* () {
            const res = yield fetch(`${this.baseUrl}/cards/`, {
                headers: this.headers,
            });
            return this.checkResponse(res);
        });
    }
    // Editar el perfil
    updateUserInfo(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const res = yield fetch(`${this.baseUrl}/users/me`, {
                method: "PATCH",
                headers: this.headers,
                body: JSON.stringify(data),
            });
            return this.checkResponse(res);
        });
    }
    // Agregar una tarjeta
    addCard(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const res = yield fetch(`${this.baseUrl}/cards/`, {
                method: "POST",
                headers: this.headers,
                body: JSON.stringify(data),
            });
            return this.checkResponse(res);
        });
    }
    // Eliminar una tarjeta
    deleteCard(cardId) {
        return __awaiter(this, void 0, void 0, function* () {
            const res = yield fetch(`${this.baseUrl}/cards/${cardId}`, {
                method: "DELETE",
                headers: this.headers,
            });
            if (!res.ok) {
                throw new Error(`Error: ${res.status}`);
            }
        });
    }
    // Dar me gusta
    addLike(cardId) {
        return __awaiter(this, void 0, void 0, function* () {
            const res = yield fetch(`${this.baseUrl}/cards/${cardId}/likes`, {
                method: "PUT",
                headers: this.headers,
            });
            return this.checkResponse(res);
        });
    }
    // Quitar me gusta
    removeLike(cardId) {
        return __awaiter(this, void 0, void 0, function* () {
            const res = yield fetch(`${this.baseUrl}/cards/${cardId}/likes`, {
                method: "DELETE",
                headers: this.headers,
            });
            return this.checkResponse(res);
        });
    }
    // Actualizar la foto de perfil
    updateAvatar(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const res = yield fetch(`${this.baseUrl}/users/me/avatar`, {
                method: "PATCH",
                headers: this.headers,
                body: JSON.stringify(data),
            });
            return this.checkResponse(res);
        });
    }
}
