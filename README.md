# Around the U.S.

Proyecto web interactivo desarrollado durante el programa de Desarrollo Web de TripleTen.

## Descripción

Around the U.S. permite editar la información del perfil, agregar nuevas tarjetas de lugares, marcar tarjetas con "Me gusta", eliminar tarjetas y abrir imágenes en una ventana emergente.

Los formularios cuentan con validación en tiempo real y los popups pueden cerrarse mediante el botón de cierre, haciendo clic en la superposición o pulsando la tecla Escape.

## Tecnologías y técnicas utilizadas

- HTML5
- CSS3
- JavaScript
- Programación orientada a objetos
- Clases ES6
- Módulos JavaScript
- Validación de formularios con ValidityState
- Metodología BEM
- Diseño responsivo

## Estructura de JavaScript

- `Card.js`: clase responsable de crear y controlar las tarjetas.
- `FormValidator.js`: clase responsable de validar formularios.
- `Section.js`: clase responsable de renderizar una lista de elementos en el contenedor.
- `Popup.js`: clase base para abrir y cerrar ventanas emergentes.
- `PopupWithImage.js`: clase que extiende `Popup` para mostrar imágenes en una ventana emergente.
- `PopupWithForm.js`: clase que extiende `Popup` para los formularios de las ventanas emergentes.
- `UserInfo.js`: clase responsable de mostrar y actualizar la información del perfil.
- `index.js`: inicialización de la aplicación y conexión entre módulos.

## GitHub Pages

https://marcocancun.github.io/web_project_around_es/
