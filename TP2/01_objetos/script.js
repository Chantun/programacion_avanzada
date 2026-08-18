// Punto 1
console.info("Punto 1");

const libro = {
  titulo: "Libro 1",
  autor: "Autor 1",
  añoDePublicacion: 2026,
};

console.log(libro);

// Punto 2
console.info("Punto 2");

const estudiante = {
  nombre: "Santiago",
  edad: 21,
  direccion: {
    calle: "calle falsa",
    ciudad: "Concepción de Uruguay",
    pais: "Argentina",
  },
};

console.log(estudiante.direccion);

// Punto 3
console.info("Punto 3");

libro.descripcion = function () {
  return `${this.titulo}, escrito por ${this.autor}`;
};

console.log(libro.descripcion());

// Punto 4
console.info("Punto 4");

const producto = {
  nombre: "Celular",
  precio: 999.99,
  disponible: true,
};

for (const clave in producto) {
  console.log(`${clave}: ${producto[clave]}`);
}

// Punto 5
console.info("Punto 5");

producto.precio = 1000;
console.log(producto);

// Punto 6
console.info("Punto 6");

const tienePropiedad = (obj, str) => {
  return str in obj;
};

console.log(tienePropiedad(libro, "precio"));
console.log(tienePropiedad(producto, "precio"));

// Punto 7
console.info("Punto 7");

console.log(producto);
delete producto.disponible;
console.log(producto);

// Punto 8
console.info("Punto 8");

const persona1 = {
  nombre1: "Pablo",
  apellido1: "Perez",
};

const persona2 = {
  nombre2: "Juan",
  apellido2: "Bonin",
};

const assign = Object.assign(persona1, persona2);
console.log(assign);

// Punto 9
console.info("Punto 9");

const estudianteCopia = JSON.parse(JSON.stringify(estudiante));

estudianteCopia.nombre = "Pedro";

console.log(estudiante);
console.log(estudianteCopia);

// Punto 10
console.info("Punto 10");

libro.setAño = function (año) {
  this.añoDePublicacion = año;
};

libro.getAño = function () {
  return this.añoDePublicacion;
};

libro.setAño(2017);
console.log(libro.getAño());
