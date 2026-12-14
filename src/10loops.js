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


// 4 cosas más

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