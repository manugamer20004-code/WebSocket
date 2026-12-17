const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Sirve los archivos de la carpeta "public" (nuestra web)
app.use(express.static(path.join(__dirname, "public")));

// Se ejecuta cada vez que un usuario abre el chat
io.on("connection", (socket) => {
  console.log("Usuario conectado:", socket.id);

  // Cuando un usuario envía un mensaje, se lo reenviamos a TODOS
  socket.on("mensaje", (texto) => {
    io.emit("mensaje", texto);
  });

  socket.on("disconnect", () => {
    console.log("Usuario desconectado:", socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Servidor listo en http://localhost:${PORT}`);
});