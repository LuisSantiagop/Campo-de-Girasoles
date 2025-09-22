const floresData = [
  {
    mensaje: "Eres el sol que ilumina mis días 💛",
    imagen: "https://placekitten.com/400/300"
  },
  {
    mensaje: "Gracias por estar siempre conmigo 🌼",
    imagen: "https://placebear.com/400/300"
  },
  {
    mensaje: "Tu sonrisa alegra mi mundo 💫",
    imagen: "https://picsum.photos/400/300?random=1"
  },
  {
    mensaje: "Cada flor es un pedacito de mi amor 🌻",
    imagen: "https://picsum.photos/400/300?random=2"
  },
  // Puedes duplicar o cambiar estos datos para tener 20 flores
];

const ramo = document.getElementById("ramo");

// Generar 20 flores
for (let i = 0; i < 20; i++) {
  const flor = document.createElement("div");
  flor.className = "flor";
  flor.dataset.index = i % floresData.length; // Para repetir si hay menos de 20
  flor.onclick = mostrarFlor;
  ramo.appendChild(flor);
}

function mostrarFlor(e) {
  const index = e.target.dataset.index;
  const data = floresData[index];
  document.getElementById("modalImg").src = data.imagen;
  document.getElementById("modalMsg").textContent = data.mensaje;
  document.getElementById("modal").style.display = "block";
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}
