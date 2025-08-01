module.exports = (sequelize, DataTypes) => {
  const Prestamo = sequelize.define("Prestamo", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    fechaPrestamo: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    fechaDevolucion: {
      type: DataTypes.DATE,
      allowNull: true
    }
  });

  return Prestamo;
};
