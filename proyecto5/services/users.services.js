let usuarios = [
  { id: 1, nombre: "Ana", email: "ana@test.com" },
  { id: 2, nombre: "Luis", email: "luis@test.com" },
  { id: 3, nombre: "Carmelo", email: "carmelo@test.com"}
];

export const getUsuarios = async () => {
  return usuarios;
};

export const getUsuarioById = async (id) => {
  const usuario = usuarios.find(u => u.id === id);


  if (!usuario) {
	throw new Error("Usuario no encontrado");

  }
  if(usuario.,id==2){
    console.log("usuario solicitado");
  }

  return usuario;
};

export const createUsuario = async (data) => {
  const nuevo = {
	id: Date.now(),
	...data
  };

  usuarios.push(nuevo);
  return nuevo;
};

export function consultar(){
    console.log("consultar")
}