document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupHomeInteraction();
  setupProfileInteraction();
});

function setupNavigation() {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (!navToggle || !nav) {
    return;
  }

  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function setupHomeInteraction() {
  const cycleButton = document.getElementById("cycle-focus");
  const title = document.getElementById("focus-title");
  const description = document.getElementById("focus-description");
  const teamMessage = document.getElementById("team-message");
  const focusCard = document.getElementById("focus-card");

  if (!cycleButton || !title || !description || !teamMessage || !focusCard) {
    return;
  }

  // Mensajes rotativos para darle una interacción visible a la portada.
  const focusItems = [
    {
      title: "Diseño adaptable",
      description: "La interfaz prioriza lectura rápida, jerarquía visual y navegación simple.",
      message:
        "Somos un equipo que combina diseño visual, estructura clara y una interfaz adaptable para presentar perfiles personales con una navegación simple y moderna.",
    },
    {
      title: "Código ordenado",
      description: "HTML, CSS y JavaScript están separados para facilitar edición y mantenimiento.",
      message:
        "El proyecto se apoya en buenas prácticas de estructura, con archivos diferenciados y comportamiento reutilizable entre páginas.",
    },
    {
      title: "Experiencia interactiva",
      description: "Cada pantalla incluye una acción pensada para sumar dinamismo sin romper claridad.",
      message:
        "La propuesta busca equilibrio entre estética y funcionalidad, con interacciones simples que refuerzan el contenido de cada sección.",
    },
  ];

  let currentIndex = 0;

  cycleButton.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % focusItems.length;
    const currentItem = focusItems[currentIndex];

    title.textContent = currentItem.title;
    description.textContent = currentItem.description;
    teamMessage.textContent = currentItem.message;

    focusCard.animate(
      [
        { transform: "translateY(0)", opacity: 0.75 },
        { transform: "translateY(-8px)", opacity: 1 },
        { transform: "translateY(0)", opacity: 1 },
      ],
      { duration: 420, easing: "ease-out" }
    );
  });
}

function setupProfileInteraction() {
  const toggleButton = document.querySelector("[data-profile-toggle]");
  const profileName = document.body.dataset.profileName;

  if (!toggleButton || !profileName) {
    return;
  }

  let highlighted = false;

  // Alterna una variante visual del perfil y actualiza el texto del botón.
  toggleButton.addEventListener("click", () => {
    highlighted = !highlighted;
    document.body.classList.toggle("profile-highlighted", highlighted);
    toggleButton.textContent = highlighted
      ? `Desactivar modo destacado de ${profileName}`
      : "Activar modo destacado";
  });
}
