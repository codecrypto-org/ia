/**
 * Realiza operaciones de conjuntos sobre arrays
 */

// Unión (elementos únicos de ambos arrays)
function union(arr1, arr2) {
    return [...new Set([...arr1, ...arr2])];
}

// Union all (todos los elementos, incluyendo duplicados)
function unionAll(arr1, arr2) {
    return [...arr1, ...arr2];
}

// Intersección (elementos que están en ambos arrays)
function intersection(arr1, arr2) {
    return arr1.filter(item => arr2.includes(item));
}

// Diferencia A - B (elementos en arr1 que no están en arr2)
function difference(arr1, arr2) {
    return arr1.filter(item => !arr2.includes(item));
}

// Verifica si todos los elementos cumplen una condición
function allMatch(arr, condition) {
    return arr.every(condition);
}

module.exports = {
    union,
    unionAll,
    intersection,
    difference,
    allMatch
}; 