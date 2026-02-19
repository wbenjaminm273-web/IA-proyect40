const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/chat", (req, res) => {
  const pregunta = req.body.mensaje || "";

  let respuesta = "Hola 👋 pregúntame lo que quieras, puedo ayudarte con tareas y dudas.";

  if (pregunta.toLowerCase().includes("colon")) {
    respuesta = "Cristóbal Colón fue un navegante que llegó a América en 1492.";
  }

  res.json({ respuesta });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🧠 IA activa en el puerto ${PORT}`);
});
