# Alrededor de los EE. UU.

## Descripción del proyecto

Aplicación web interactiva que permite compartir fotografías de diferentes lugares, editar el perfil del usuario, agregar y eliminar tarjetas y dar likes.

## Funcionalidades

- Edición del nombre y descripción del perfil.
- Actualización de la fotografía del perfil.
- Creación y eliminación de tarjetas.
- Confirmación antes de eliminar tarjetas.
- Visualización de imágenes ampliadas.
- Sistema de likes.
- Validación de formularios.
- Integración con la API de TripleTen.
- Persistencia de datos en el servidor.
- Indicadores de carga durante las solicitudes.

## Tecnologías utilizadas

- HTML5
- CSS3
- TypeScript
- Programación orientada a objetos (POO)
- Metodología BEM
- Fetch API
- API REST
- Promesas y async/await
- Git

## Instalación y ejecución

1. Instalar las dependencias con `npm install`.
2. Compilar TypeScript con `npx tsc`.
3. Abrir `public/index.html` mediante Live Server.

## Sprint 9

Integración de la aplicación con el servidor mediante una API REST, utilizando solicitudes HTTP y autenticación mediante token.

## Configuración de la API

Por seguridad, el token personal no se incluye en el repositorio.

Para ejecutar el proyecto:

1. Copiar el archivo `src/scripts/utils/token.example.ts` y renombrar la copia como `token.ts`.
2. Sustituir `TU_TOKEN_AQUI` por un token válido de la API de TripleTen.
3. Ejecutar `npm install`.
4. Ejecutar `npx tsc`.
5. Abrir `public/index.html` mediante Live Server.