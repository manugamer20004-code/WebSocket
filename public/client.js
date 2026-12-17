// Conecta con el servidor
const socket = io();

// Buscamos los elementos de la página por su id
const mensajes = document.getElementById("mensajes");
const formulario = document.getElementById("formulario");
const texto = document.getElementById("texto");

// Al enviar el formulario, mandamos el mensaje al servidor
formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  if (texto.value.trim() === "") return;
  socket.emit("mensaje", texto.value);
  texto.value = "";
});

// Cuando el servidor nos envía un mensaje, lo mostramos
socket.on("mensaje", (msg) => {
  const p = document.createElement("p");
  p.textContent = msg;
  mensajes.appendChild(p);
});