// Punto 1
console.info("Punto 1");

const frutas = ["manzana", "banana", "pera"];

frutas.push("naranja");
console.log(frutas);

frutas.pop();
console.log(frutas);

// Punto 2
console.info("Punto 2");

const matriz = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(matriz[1][1]);

// Punto 3
console.info("Punto 3");

for (const fruta of frutas) {
  console.log(fruta);
}

// Punto 4
console.info("Punto 4");

const elevarAlCuadrado = (numeros) => {
  return numeros.map((e) => e ** 2);
};

console.log(elevarAlCuadrado([2, 6, -2, 7, 10]));

// Punto 5
console.info("Punto 5");

const filtrarMayoresDe = (numeros, valor) => {
  return numeros.filter((e) => e > valor);
};

console.log(filtrarMayoresDe([1, 2, 3, 4, 5, 6], 3));

// Punto 6
console.info("Punto 6");

const sumarElementos = (numeros) => {
  return numeros.reduce((acumulador, valorActual) => acumulador + valorActual);
};

console.log(sumarElementos([1, 2, 3, 4]));

// Punto 7
console.info("Punto 7");

let numeros = [1, 4, 7, 11];
console.log(numeros.some((e) => e > 10));

numeros.pop();
console.log(numeros.some((e) => e > 10));

// Punto 8
console.info("Punto 8");

console.log(numeros.every((e) => e >= 0));

numeros = [1, -3, 7];
console.log(numeros.every((e) => e >= 0));

// Punto 9
console.info("Punto 9");

const personas = [
  {
    nombre: "Santiago",
    edad: 21,
  },
  {
    nombre: "Pedro",
    edad: 27,
  },
  {
    nombre: "Marcos",
    edad: 32,
  },
  {
    nombre: "Axel",
    edad: 43,
  },
];

console.log(personas.find((e) => e.edad > 30));

// Punto 10
console.info("Punto 10");

const palabras = ["Hola", "Chau", "Bien", "Palabra", "Casa"];

palabras.sort();
console.log(palabras);
