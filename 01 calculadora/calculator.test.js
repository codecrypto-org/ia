const Calculator = require('./calculator');

describe('Calculator', () => {
    let calculator;

    beforeEach(() => {
        calculator = new Calculator();
    });

    test('suma dos números correctamente', () => {
        expect(calculator.add(2, 3)).toBe(5);
        expect(calculator.add(-1, 1)).toBe(0);
        expect(calculator.add(0, 0)).toBe(0);
    });

    test('resta dos números correctamente', () => {
        expect(calculator.subtract(5, 3)).toBe(2);
        expect(calculator.subtract(1, 1)).toBe(0);
        expect(calculator.subtract(0, 5)).toBe(-5);
    });

    test('multiplica dos números correctamente', () => {
        expect(calculator.multiply(2, 3)).toBe(6);
        expect(calculator.multiply(-2, 3)).toBe(-6);
        expect(calculator.multiply(0, 5)).toBe(0);
    });

    test('divide dos números correctamente', () => {
        expect(calculator.divide(6, 2)).toBe(3);
        expect(calculator.divide(5, 2)).toBe(2.5);
        expect(calculator.divide(0, 5)).toBe(0);
    });

    test('lanza error al dividir por cero', () => {
        expect(() => calculator.divide(5, 0)).toThrow('No se puede dividir por cero');
    });
}); 