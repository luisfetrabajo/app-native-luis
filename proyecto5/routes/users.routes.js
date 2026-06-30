import { Router } from "express";
import {
  obtenerUsuarios,
  obtenerUsuario,
  crearUsuario
} from "../controllers/user.controller.js";

const router = Router();

router.get("/", obtenerUsuarios);
router.get("/:id", obtenerUsuario);
router.post("/", crearUsuario);

export default router;
