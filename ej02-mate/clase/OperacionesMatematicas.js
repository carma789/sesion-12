export default class OperacionesMatematicas {
    sumar(a, b) {
        return a + b;
    }

    restar(a, b) {
        return a - b;
    }

    multiplicar(a, b) {
        return a * b;
    }

    dividir(a, b) {
        if (b === 0) {
            throw new Error("No se puede dividir entre cero");
        }
        return a / b;
    }

    raizCuadrada(a) {
        if (a < 0) {
            throw new Error("No se puede calcular raíz cuadrada de número negativo");
        }
        return Math.sqrt(a);
    }
}