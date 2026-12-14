// FOR
// i++ aumenta 1.
// i-- disminuye 1.
// i += 2 aumenta 2.
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

for (let i = 1; i <= 3; i++) {
    console.log(i);
}

for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}

for (let i = 5; i >= 1; i--) {
    console.log(i);
}


// 4 Cosas más sobre for:
 
// 1. Las tres partes del for
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
// let i = 1: dónde comienza.
// i <= 5: hasta cuándo se repite.
// i++: cómo cambia en cada repetición.

// 2. La condición puede cambiar
// No siempre tiene que ser <=.
for (let i = 1; i < 5; i++) {
    console.log(i);
}
// i < 5: llega hasta 4.
// i <= 5: llega hasta 5.

// 3. Puedes repetir instrucciones
// No solamente puedes mostrar números.
for (let i = 1; i <= 3; i++) {
    console.log('Hola');
}
// Esto muestra Hola tres veces.

// 4. Puedes recorrer una cantidad de repeticiones
// Por ejemplo, repetir una operación
for (let i = 1; i <= 5; i++) {
    console.log(i * 2);
}

// ¿qué pasa si el for nunca cumple su condición?
for (let i = 1; i <= 5; i++) {
    console.log('Hola');
}
// Se repite 5 veces.
// Pero si cambias algo y la condición nunca se vuelve falsa, puedes crear un bucle infinito (el código no deja de repetirse).
// Por eso siempre hay que revisar:
// 1. Dónde comienza.
// 2. Cuál es la condición.
// 3. Cómo cambia el contador.


// WHILE
// numero++ → aumenta de 1 en 1.
// numero += 2 → aumenta de 2 en 2.
// numero-- → disminuye de 1 en 1.
// numero -= 2 → disminuye de 2 en 2.
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

let vidas = 3;
while (vidas > 0) {
    console.log('¡Sigues jugando!');
    vidas--;
}
console.log('Fin del juego');

let numero = 5;
while (numero >= 1) {
    console.log(numero);
    numero--;
}

let numero1 = 2;
while (numero1 <= 10) {
    console.log(numero1);
    numero += 2;
}

// 5 Cosas más sobre while:

// 1. La condición se revisa primero
// Si la condición es falsa desde el principio, el ciclo no se ejecuta.
let numero2 = 10;
while (numero2 < 5) {
    console.log(numero2);
}
// No muestra nada porque 10 < 5 es falso.

// 2. Evitar ciclos infinitos
// ¡Esto es muy importante!
let numero3 = 1;
while (numero3 <= 5) {
    console.log(numero3);
}
// ¿Qué problema tiene? Nunca modificamos numero, así que siempre vale 1 y la condición nunca deja de cumplirse.

// 3. Puedes utilizar condiciones más complejas
let edad = 15;
while (edad < 18) {
    console.log(edad);
    edad++;
}

// 4. Puedes utilizar break
// Sirve para detener el ciclo antes de que la condición sea falsa.
let numero4 = 1;
while (numero <= 10) {
    if (numero === 5) {
        break;
    }
    console.log(numero);
    numero++;
}
// Resultado: 1, 2, 3, 4.

// 5. Puedes utilizar continue
// Sirve para saltar una repetición y continuar con la siguiente.
let numero5 = 0;
while (numero < 5) {
    numero++;
    if (numero === 3) {
        continue;
    }
    console.log(numero);
}
// Resultado: 1, 2, 4, 5.