# 🍷 Alma Andina · Bodega y degustaciones

Landing page de una bodega de altura del Valle de Uco, Mendoza, con reserva online de degustaciones.
Proyecto final de la materia **HTML, CSS y JavaScript**, hecho sin frameworks ni librerías.

> ⚠️ **Alma Andina es una bodega ficticia**, creada con fines académicos. Los vinos, precios y reservas son de ejemplo.

**🔗 Ver el sitio online:** https://TU-USUARIO.github.io/alma-andina-bodega/

![Vista previa de la portada](captura.png)

---

## ✨ Funcionalidades

| Función | Descripción |
|---|---|
| 🔞 **Verificación de edad** | Pop-up al ingresar (Ley 24.788). La respuesta se recuerda con `localStorage`. |
| 🍾 **Portada animada** | Ilustración SVG en loop: la botella se levanta, sirve la copa y se vuelve a llenar. Animada solo con CSS (`@keyframes`). |
| 🔢 **Contadores animados** | Los números de la sección "Nosotros" cuentan desde 0 al aparecer en pantalla. |
| 🍇 **Filtro de vinos** | Filtra la carta por tipo: tinto, rosado, blanco o espumante. |
| ❓ **Quiz "¿Qué vino va con vos?"** | 4 preguntas con sistema de puntaje que recomienda un vino. |
| 📅 **Reserva con agenda** | Pop-up de 3 pasos: calendario generado con JavaScript, horarios con cupo disponible, cálculo del total con descuento grupal y traslado, validación de datos y ticket con código de reserva. |
| ✉️ **Formulario de contacto** | Validación en tiempo real con expresiones regulares. |
| 📱 **Responsive** | Diseño adaptado a celular, tablet y escritorio. |

## 🛠️ Tecnologías

- **HTML5** semántico
- **CSS3**: variables, Grid, Flexbox, animaciones con `@keyframes`, media queries
- **JavaScript** (vanilla): manipulación del DOM, eventos, `IntersectionObserver`, `localStorage`, fechas con `Date`
- **SVG** para todas las ilustraciones (sin imágenes externas)
- Tipografías: [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) y [Jost](https://fonts.google.com/specimen/Jost) (Google Fonts)

## 📁 Estructura del proyecto

```
alma-andina-bodega/
├── index.html   → estructura, contenido y SEO
├── styles.css   → diseño, animaciones y responsive
├── script.js    → interactividad (9 bloques comentados)
└── README.md    → este archivo
```

## 🚀 Cómo verlo en tu computadora

1. Descargá o cloná el repositorio:
   ```bash
   git clone https://github.com/TU-USUARIO/alma-andina-bodega.git
   ```
2. Abrí la carpeta en **Visual Studio Code**.
3. Con la extensión **Live Server**, hacé clic derecho en `index.html` → **Open with Live Server**.

## 💡 Conceptos aplicados

**SEO**
- Etiquetas `title`, `meta description`, `canonical` y Open Graph.
- Datos estructurados **JSON-LD** de tipo `Winery` (schema.org).
- Jerarquía de títulos (un solo `h1`) y etiquetas semánticas (`header`, `nav`, `main`, `section`, `article`, `footer`).

**Accesibilidad**
- Pop-ups con la etiqueta nativa `<dialog>`.
- Atributos `aria-label` y `aria-expanded`, y `label` asociados a cada campo.
- El contenido se ve completo aunque JavaScript esté desactivado.

**Seguridad**
- Todo lo que escribe el usuario se muestra con `textContent` y nunca con `innerHTML`, para prevenir ataques **XSS**.
- Validación de formularios con expresiones regulares y límite de caracteres (`maxlength`).

## 📌 Limitaciones conocidas

La disponibilidad de la agenda es **simulada**: las reservas de ejemplo se calculan con una fórmula y las nuevas se guardan en el `localStorage` del navegador. En un sitio real, las reservas se guardarían en un servidor con base de datos, para que todos los visitantes vean los mismos cupos. Los formularios tampoco envían emails, porque un sitio estático necesita un backend para eso.

## 👩‍💻 Autora

**Julieta Ailen Cuenca**
Desarrolladora web · Estudiante de la Tecnicatura en Redes y Ciberseguridad (Instituto Superior Manuel Belgrano)
[LinkedIn](https://www.linkedin.com/in/julieta-cuenca/) · [GitHub](https://github.com/Julicuenca)
