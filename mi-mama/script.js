const frases = [
    "Mami, eres mi ángel en la tierra. 💕",
    "Gracias por darme tu amor infinito. 🌸",
    "Tu sonrisa ilumina mi vida. 🌞",
    "Eres mi mejor amiga y mi inspiración. 🌹",
    "Si tengo tu amor, lo tengo todo. 💖",
    "Eres mi fuerza, mi guía y mi corazón. ❤️"
];

function mostrarFrase() {
    const fraseExtra = document.getElementById("fraseExtra");
    const randomIndex = Math.floor(Math.random() * frases.length);
    fraseExtra.textContent = frases[randomIndex];
}

// Función para crear corazones cayendo
function crearCorazon() {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon");
    corazon.innerHTML = "❤️";
    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.fontSize = Math.random() * 20 + 20 + "px";
    corazon.style.animationDuration = (Math.random() * 3 + 2) + "s";

    document.getElementById("corazones").appendChild(corazon);

    // Eliminar corazón después de la animación
    setTimeout(() => {
        corazon.remove();
    }, 5000);
}

// Crear corazones cada medio segundo
setInterval(crearCorazon, 500);
