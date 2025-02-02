const Calculator = require('./calculator');

function main() {
    const calculator = new Calculator();
    
    // Ejemplos de uso
    console.log('Suma: 5 + 3 =', calculator.add(5, 3));
    console.log('Resta: 10 - 4 =', calculator.subtract(10, 4));
    console.log('Multiplicación: 6 x 7 =', calculator.multiply(6, 7));
    
    try {
        console.log('División: 15 ÷ 3 =', calculator.divide(15, 3));
        console.log('División por cero:', calculator.divide(5, 0));
    } catch (error) {
        console.error('Error:', error.message);
    }
}

main(); 