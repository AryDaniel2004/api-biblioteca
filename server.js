const express = require("express");
const cors = require("cors");
const db = require("./models");

const app = express();

app.use(cors());
app.use(express.json()); 

app.use("/libros", require("./routes/libro.routes"));
app.use("/estudiantes", require("./routes/estudiante.routes"));
app.use("/prestamos", require("./routes/prestamo.routes"));

const PORT = process.env.PORT || 4000;

db.sequelize.sync({ force: false }).then(() => {
  console.log("✅ Base de datos sincronizada");
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  });
});
