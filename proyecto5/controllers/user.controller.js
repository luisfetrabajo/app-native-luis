import * as usersService from "../services/users.services.js";

export const obtenerUsuarios = async (req, res) => {
  try {
	const usuarios = await userService.getUsuarios();
	res.json(usuarios);
  } catch (error) {
	res.status(500).json({ mensaje: error.message });
  }
};

export const obtenerUsuario = async (req, res) => {
  try {
	const id = parseInt(req.params.id);
	const usuario = await userService.getUsuarioById(id);

	res.json(usuario);
  } catch (error) {
	res.status(404).json({ mensaje: error.message });
  }
};

export const crearUsuario = async (req, res) => {
  try {
	const { nombre, email } = req.body;

	const nuevo = await userService.createUsuario({ nombre, email });

	res.status(201).json(nuevo);
  } catch (error) {
	res.status(500).json({ mensaje: error.message });
  }
};
