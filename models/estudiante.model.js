module.exports = (sequelize, DataTypes) => {
  const Estudiante = sequelize.define("Estudiante", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    carnet: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    correo: {
      type: DataTypes.STRING,
      allowNull: false
    }
  });

  return Estudiante;
};
