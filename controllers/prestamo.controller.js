const db = require("../models");
const Prestamo = db.Prestamo;
const Libro = db.Libro;
const Estudiante = db.Estudiante;

exports.asignarPrestamo = async (req, res) => {
  const { libroId, estudianteId } = req.body;

  try {
    const libro = await Libro.findByPk(libroId);
    if (!libro) return res.status(404).json({ message: "Libro no encontrado" });
    if (!libro.disponible) return res.status(400).json({ message: "Libro no disponible" });

    const estudiante = await Estudiante.findByPk(estudianteId);
    if (!estudiante) return res.status(404).json({ message: "Estudiante no encontrado" });

    const prestamo = await Prestamo.create({
      libroId,
      estudianteId,
      fechaPrestamo: new Date()
    });

    await libro.update({ disponible: false });

    res.status(201).json(prestamo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.devolverLibro = async (req, res) => {
  try {
    const prestamo = await Prestamo.findByPk(req.params.id);
    if (!prestamo) return res.status(404).json({ message: "Préstamo no encontrado" });

    if (prestamo.fechaDevolucion) {
      return res.status(400).json({ message: "Este libro ya fue devuelto" });
    }

    prestamo.fechaDevolucion = new Date();
    await prestamo.save();

    const libro = await Libro.findByPk(prestamo.libroId);
    await libro.update({ disponible: true });

    res.json({ message: "Libro devuelto exitosamente", prestamo });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
