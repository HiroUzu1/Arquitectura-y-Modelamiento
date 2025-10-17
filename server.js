const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Simulador de base de datos en memoria
let paquetes = [];
let contador = 1;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Enviar paquete
app.post("/enviar", (req, res) => {
  const { destino, contenido } = req.body;
  const id = `PKG-${contador++}`; // Genera un ID único

  // Guardamos en la "base de datos"
  paquetes.push({ id, destino, contenido, estado: "En tránsito" });

  res.json({ mensaje: `📦 Paquete enviado a ${destino}`, id });
});

// Verificar envío
app.get("/verificar/:id", (req, res) => {
  const paquete = paquetes.find(p => p.id === req.params.id);

  if (paquete) {
    res.send(`✅ El paquete ${paquete.id} (${paquete.contenido}) está: ${paquete.estado}.`);
  } else {
    res.send(`⚠️ No se encontró ningún paquete con ID ${req.params.id}`);
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
