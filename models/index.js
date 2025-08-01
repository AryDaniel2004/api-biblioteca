const Sequelize = require("sequelize");
const sequelize = require("../config/db.config");

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Importar modelos
db.Libro = require("./libro.model.js")(sequelize, Sequelize.DataTypes);
db.Estudiante = require("./estudiante.model.js")(sequelize, Sequelize.DataTypes);
db.Prestamo = require("./prestamo.model.js")(sequelize, Sequelize.DataTypes);

// Relaciones
db.Libro.belongsToMany(db.Estudiante, {
  through: db.Prestamo,
  foreignKey: "libroId",
  otherKey: "estudianteId"
});

db.Estudiante.belongsToMany(db.Libro, {
  through: db.Prestamo,
  foreignKey: "estudianteId",
  otherKey: "libroId"
});

db.Prestamo.belongsTo(db.Libro, { foreignKey: "libroId" });
db.Prestamo.belongsTo(db.Estudiante, { foreignKey: "estudianteId" });

module.exports = db;
