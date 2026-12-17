// Conecta con el servidor
const socket = io();
// Pedimos el nombre al entrar
const miNombre = prompt("¿Cómo te llamas?") || "Anónimo";

// Buscamos los elementos de la página por su id
const mensajes = document.getElementById("mensajes");
const formulario = document.getElementById("formulario");
const texto = document.getElementById("texto");

// Al enviar el formulario, mandamos el mensaje al servidor
formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  if (texto.value.trim() === "") return;
  socket.emit("mensaje", { nombre: miNombre, texto: texto.value });
  texto.value = "";
});

// Cuando el servidor nos envía un mensaje, lo mostramos
socket.on("mensaje", (msg) => {
  const p = document.createElement("p");

  const autor = document.createElement("strong");
  autor.textContent = msg.nombre + ": ";

  const contenido = document.createElement("span");
  contenido.textContent = msg.texto;

  // Si el mensaje es mío, le añadimos una clase para darle estilo luego
  if (msg.nombre === miNombre) p.classList.add("propio");

  p.append(autor, contenido);
  mensajes.appendChild(p);
});