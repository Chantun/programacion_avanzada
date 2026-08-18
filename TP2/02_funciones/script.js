// Punto 1
console.info("Punto 1");

function sumar(num1, num2) {
  return num1 + num2;
}

console.log(`3 + 4 = ${sumar(3, 4)}`);
console.log(`7 + 2 = ${sumar(7, 2)}`);

// Punto 2
console.info("Punto 2");

function multiplicar(num1, num2) {
  return num1 * num2;
}

console.log(`3 x 4 = ${multiplicar(3, 4)}`);
console.log(`9 x 2 = ${multiplicar(9, 2)}`);

// Punto 3
console.info("Punto 3");

function saludar(nombre = "invitado") {
  return `Hola! ${nombre}`;
}

console.log(saludar("Mateo"));
console.log(saludar());

// Punto 4
console.info("Punto 4");

function crearPersona(nombre, edad) {
  return {
    nombre: nombre,
    edad: edad,
  };
}

const persona = crearPersona("Santiago", 21);
console.log(persona);

// Punto 5
console.info("Punto 5");

function actualizarEdad(persona, nuevaEdad) {
  persona.edad = nuevaEdad;
}

actualizarEdad(persona, 22);
console.log(persona);

// Punto 6
console.info("Punto 6");

function factorial(num) {
  if (num <= 1) return 1;
  return num * factorial(num - 1);
}

console.log(`5! = ${factorial(5)}`);

// Punto 7
console.info("Punto 7");

function despedir() {
  function adios() {
    return "Adios!";
  }
  return adios();
}

console.log(despedir());

// Punto 8
console.info("Punto 8");

function procesarArray(array, func) {
  for (const i in array) array[i] = func(array[i]);
}

const numeros = [1, 3, 5, 2];
console.log(`Antes: ${numeros}`);

procesarArray(numeros, (x) => x * 2);
console.log(`Despues: ${numeros}`);

// Punto 9
console.info("Punto 9");

function crearMultiplicador(x) {
  return (num) => num * x;
}

const mult3 = crearMultiplicador(3);
console.log(`crearMutiplicador(3): 5 x 3 = ${mult3(5)}`);
console.log(`crearMutiplicador(2)(7): ${crearMultiplicador(2)(7)}`);

// Punto 10
console.info("Punto 10");

const sumarAnonima = (num1, num2) => num1 + num2;
console.log(`sumarAnonima(2, 3): ${sumarAnonima(2, 3)}`);
