const express = require("express");
const router = express.Router();
const estudianteController = require("../controllers/estudiante.controller");

router.get("/", estudianteController.getAll);                    
router.get("/:id", estudianteController.getById);                
router.post("/", estudianteController.create);                   
router.put("/:id", estudianteController.update);                 
router.delete("/:id", estudianteController.delete);             
router.get("/:id/prestamos", estudianteController.getPrestamos);

module.exports = router;
