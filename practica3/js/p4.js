// Función para validar si el número es válido en la base seleccionada
function esNumeroValido(numero, base) {
    const patrones = {
        2: /^[01]+$/i,
        8: /^[0-7]+$/i,
        10: /^\d+$/i,
        16: /^[0-9a-f]+$/i
    };
    return patrones[base].test(numero);
}

document.getElementById("convertir").addEventListener("click", function () {
    const numero = document.getElementById("numero").value.trim();
    const baseOrigen = parseInt(document.getElementById("baseOrigen").value);

    // Validación de entrada
    if (!esNumeroValido(numero, baseOrigen)) {
        alert(`Número inválido para la base ${baseOrigen}`);
        return;
    }

    // Convertir a decimal
    const decimal = parseInt(numero, baseOrigen);

    // Mostrar resultados en todas las bases
    document.getElementById("binario").textContent = decimal.toString(2);
    document.getElementById("octal").textContent = decimal.toString(8);
    document.getElementById("decimal").textContent = decimal.toString(10);
    document.getElementById("hexadecimal").textContent = decimal.toString(16).toUpperCase();
});