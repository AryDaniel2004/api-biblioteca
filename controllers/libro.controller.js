const db = require("../models");
const Libro = db.Libro;

exports.getAll = async (req, res) => {
  try {
    const libros = await Libro.findAll();
    res.json(libros);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id);
    if (!libro) return res.status(404).json({ message: "Libro no encontrado" });
    res.json(libro);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const libro = await Libro.create(req.body);
    res.status(201).json(libro);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id);
    if (!libro) return res.status(404).json({ message: "Libro no encontrado" });

    await libro.update(req.body);
    res.json(libro);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id);
    if (!libro) return res.status(404).json({ message: "Libro no encontrado" });

    await libro.destroy();
    res.json({ message: "Libro eliminado" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
