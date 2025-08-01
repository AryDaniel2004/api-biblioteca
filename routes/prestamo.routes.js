const express = require("express");
const router = express.Router();
const prestamoController = require("../controllers/prestamo.controller");

router.post("/", prestamoController.asignarPrestamo);      
router.put("/:id", prestamoController.devolverLibro);      

module.exports = router;
