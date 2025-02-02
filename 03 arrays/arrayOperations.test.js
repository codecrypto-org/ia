const { union, unionAll, intersection, difference, allMatch } = require('./arrayOperations');

describe('Array Operations', () => {
    const arr1 = [1, 2, 3, 4, 5];
    const arr2 = [4, 5, 6, 7, 8];

    test('union debe retornar elementos únicos de ambos arrays', () => {
        expect(union(arr1, arr2)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    });

    test('unionAll debe retornar todos los elementos', () => {
        expect(unionAll(arr1, arr2)).toEqual([1, 2, 3, 4, 5, 4, 5, 6, 7, 8]);
    });

    test('intersection debe retornar elementos comunes', () => {
        expect(intersection(arr1, arr2)).toEqual([4, 5]);
    });

    test('difference A-B debe retornar elementos únicos de A', () => {
        expect(difference(arr1, arr2)).toEqual([1, 2, 3]);
    });

    test('difference B-A debe retornar elementos únicos de B', () => {
        expect(difference(arr2, arr1)).toEqual([6, 7, 8]);
    });

    describe('allMatch', () => {
        test('debe retornar true si todos los elementos cumplen la condición', () => {
            const numbers = [2, 4, 6, 8];
            expect(allMatch(numbers, num => num % 2 === 0)).toBe(true);
        });

        test('debe retornar false si algún elemento no cumple la condición', () => {
            const numbers = [2, 4, 5, 8];
            expect(allMatch(numbers, num => num % 2 === 0)).toBe(false);
        });

        test('debe funcionar con array vacío', () => {
            expect(allMatch([], num => num > 0)).toBe(true);
        });
    });
}); 