module.exports = (sequelize, DataTypes) => {
  const Libro = sequelize.define("Libro", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false
    },
    autor: {
      type: DataTypes.STRING,
      allowNull: false
    },
    anioPublicacion: {
      type: DataTypes.INTEGER
    },
    genero: {
      type: DataTypes.STRING
    },
    disponible: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  });

  return Libro;
};
