document.getElementById("Formulario").addEventListener("submit", function(event) {
    event.preventDefault(); // Evita que el formulario recargue la página :3
    const valor = document.getElementById("valor").value.trim();
    const errorMsg = document.getElementById("errorMsg");
    const kelvinS = document.getElementById("kelvinS");
    const fahrenheitS = document.getElementById("fahrenheitS");
    // Validación
    if (valor === "") {
    errorMsg.textContent = "El campo no puede estar vacío.";
    kelvinS.textContent = "";
    fahrenheitS.textContent = "";
    return;
}
const temperatura = Number(valor);
    if(isNaN(temperatura)){
        errorMsg.textContent = "Por favor, ingrese un número válido.";
        kelvinS.textContent = "";
        fahrenheitS.textContent = "";
        return;
    }
    errorMsg.textContent = "";
    // Conversión
    const celsius = parseFloat(temperatura);
    const kelvin = celsius + 273.15;
    const fahrenheit = (celsius * 9/5) + 32;
    kelvinS.textContent = `Grados Kelvin: ${kelvin.toFixed(2)}`;
    fahrenheitS.textContent = `Grados Fahrenheit: ${fahrenheit.toFixed(1)}`;
});