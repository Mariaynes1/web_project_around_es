# Tripleten web_project_around_es

## Descripción del proyecto

Aplicación web interactiva que permite editar el perfil de un usuario, agregar fotografías de diferentes lugares, eliminar tarjetas, dar Me gusta y visualizar imágenes ampliadas.

En esta etapa, el proyecto fue refactorizado utilizando TypeScript y los principios de la programación orientada a objetos (POO).

## Funcionalidades

- Edición del nombre y la descripción del perfil.
- Creación y eliminación de tarjetas.
- Interacción con el botón Me gusta.
- Visualización ampliada de fotografías.
- Validación de formularios.
- Gestión de ventanas emergentes.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- TypeScript
- Programación orientada a objetos (POO)
- Metodología BEM
- Git y GitHub

## Arquitectura del proyecto

El proyecto está organizado en siete clases:

- **FormValidator:** validación de formularios.
- **Card:** creación y gestión de tarjetas.
- **Section:** renderización e inserción de elementos.
- **Popup:** gestión de ventanas emergentes.
- **PopupWithImage:** visualización ampliada de imágenes.
- **PopupWithForm:** gestión de formularios.
- **UserInfo:** obtención y actualización de la información del usuario.

Se aplicaron los principios de encapsulación, herencia, polimorfismo y reutilización de código.

## Compilación

Para compilar los archivos de TypeScript:

```bash
npx tsc
```

Los archivos fuente se encuentran en la carpeta `src` y los archivos compilados en la carpeta `public`.