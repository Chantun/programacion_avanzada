const usuarioPredefinido = {
  nombre: "Santiago",
  contraseña: "1234",
};

const obtenerUsuarios = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
    const usuarios = await response.json();
    return usuarios;
  } catch (err) {
    console.error(err);
  }
};

const imprimirNombresDeUsuarios = async () => {
  const usuarios = await obtenerUsuarios();
  usuarios.forEach((e) => {
    console.log(e.name);
  });
};

const autenticarUsuario = ({ usuario, contraseña }) => {
  return (
    usuarioPredefinido.nombre == usuario &&
    usuarioPredefinido.contraseña == contraseña
  );
};

const mapearUsuarios = (usuarios) => {
  return usuarios.map((e) => ({ nombre: e.name, email: e.email }));
};

const validarFormulario = ({ nombre, email, password }) => {
  return nombre && email && password ? true : false;
};

const obtenerPagina = (datos, pagina) => {
  const result = [];
  for (let i = pagina * 5; i < pagina * 5 + 5; i++) {
    if (datos.length > i) result.push(datos[i]);
  }
  return result;
};

const enviarDatos = async (data) => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
    console.log(response);
    const resultado = await response.json();
    console.log(resultado);
  } catch (err) {
    console.error(err);
  }
};

const buscarUsuarioPorEmail = (usuarios, email) => {
  return usuarios.find((e) => e.email == email);
};

const generarToken = (usuario) => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(
    JSON.stringify({
      usuario: usuario.nombre,
      email: usuario.email,
      iat: Math.floor(Date.now() / 1000),
    }),
  );
  const signature = btoa("firma-secreta-simulada");
  return `${header}.${payload}.${signature}`;
};

const actualizarUsuario = (usuario, cambios) => {
  cambios.forEach((e) => {
    usuario[e.propiedad] = e.valor;
  });
};

(async () => {
  // Punto 1
  console.info("Punto 1");
  const usuarios = await obtenerUsuarios();
  console.log(usuarios);

  // Punto 2
  console.info("Punto 2");
  await imprimirNombresDeUsuarios();

  // Punto 3
  console.info("Punto 3");
  console.log(autenticarUsuario({ usuario: "Santiago", contraseña: "1234" }));
  console.log(autenticarUsuario({ usuario: "Santiao", contraseña: "1334" }));

  // Punto 4
  console.info("Punto 4");
  console.log(mapearUsuarios(usuarios));

  // Punto 5
  console.info("Punto 5");
  console.log(
    validarFormulario({
      nombre: "Santiago",
      email: "ejemplo@gmail.com",
      password: "1234",
    }),
  );
  console.log(
    validarFormulario({
      nombre: "Santiago",
      email: "ejemplo@gmail.com",
    }),
  );

  // Punto 6
  console.info("Punto 6");
  const datos = [
    { id: 1, nombre: "Juan", valor: 100 },
    { id: 2, nombre: "María", valor: 200 },
    { id: 3, nombre: "Pedro", valor: 150 },
    { id: 4, nombre: "Ana", valor: 300 },
    { id: 5, nombre: "Luis", valor: 250 },
    { id: 6, nombre: "Sofia", valor: 180 },
    { id: 7, nombre: "Carlos", valor: 220 },
    { id: 8, nombre: "Laura", valor: 190 },
    { id: 9, nombre: "Marco", valor: 240 },
    { id: 10, nombre: "Elena", valor: 310 },
    { id: 11, nombre: "Diego", valor: 270 },
    { id: 12, nombre: "Valentina", valor: 160 },
    { id: 13, nombre: "Andrés", valor: 290 },
    { id: 14, nombre: "Patricia", valor: 210 },
    { id: 15, nombre: "Roberto", valor: 320 },
    { id: 16, nombre: "Fernanda", valor: 140 },
    { id: 17, nombre: "Gabriel", valor: 260 },
    { id: 18, nombre: "Camila", valor: 200 },
    { id: 19, nombre: "Javier", valor: 330 },
    { id: 20, nombre: "Gabriela", valor: 170 },
    { id: 21, nombre: "Pablo", valor: 500 },
    { id: 22, nombre: "Matias", valor: 210 },
  ];

  console.log(obtenerPagina(datos, 1));

  // Punto 7
  console.info("Punto 7");
  await enviarDatos({
    title: "Test Post",
    body: "Este es un post de prueba",
    userId: 1,
  });

  // Punto 8
  console.info("Punto 8");
  const usuarioEncontrado = buscarUsuarioPorEmail(
    usuarios,
    "Julianne.OConner@kory.org",
  );
  console.log(usuarioEncontrado);

  // Punto 9
  console.info("Punto 9");
  console.log(generarToken(usuarioEncontrado));

  // Punto 10
  console.info("Punto 10");
  (actualizarUsuario(usuarioEncontrado, [
    { propiedad: "name", valor: "Nuevo Nombre" },
    { propiedad: "email", valor: "nuevo@gmail.com" },
  ]),
    console.log(usuarioEncontrado));
})();
