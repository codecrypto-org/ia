const { union, unionAll, intersection, difference, allMatch } = require('./arrayOperations');

// Arrays de prueba
const A = [1, 2, 3, 4, 5];
const B = [4, 5, 6, 7, 8];

console.log('Arrays originales:');
console.log('A:', A);
console.log('B:', B);

console.log('\nUnión (elementos únicos):', union(A, B));
console.log('Union all (todos los elementos):', unionAll(A, B));
console.log('Intersección:', intersection(A, B));
console.log('Diferencia A - B:', difference(A, B));
console.log('Diferencia B - A:', difference(B, A)); 
console.log('allMatch:', allMatch(A, (x) => x > 0));