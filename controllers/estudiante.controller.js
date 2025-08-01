const db = require("../models");
const Estudiante = db.Estudiante;
const Prestamo = db.Prestamo;
const Libro = db.Libro;

exports.getAll = async (req, res) => {
  try {
    const estudiantes = await Estudiante.findAll();
    res.json(estudiantes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const estudiante = await Estudiante.findByPk(req.params.id);
    if (!estudiante) return res.status(404).json({ message: "Estudiante no encontrado" });
    res.json(estudiante);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const estudiante = await Estudiante.create(req.body);
    res.status(201).json(estudiante);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const estudiante = await Estudiante.findByPk(req.params.id);
    if (!estudiante) return res.status(404).json({ message: "Estudiante no encontrado" });

    await estudiante.update(req.body);
    res.json(estudiante);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const estudiante = await Estudiante.findByPk(req.params.id);
    if (!estudiante) return res.status(404).json({ message: "Estudiante no encontrado" });

    await estudiante.destroy();
    res.json({ message: "Estudiante eliminado" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Obtener préstamos de un estudiante
exports.getPrestamos = async (req, res) => {
  try {
    const estudiante = await Estudiante.findByPk(req.params.id, {
      include: {
        model: Libro,
        through: {
          attributes: ['id', 'fechaPrestamo', 'fechaDevolucion']
        }
      }
    });

    if (!estudiante) return res.status(404).json({ message: "Estudiante no encontrado" });

    res.json(estudiante);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
