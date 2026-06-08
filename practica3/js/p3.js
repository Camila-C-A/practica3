document.getElementById("personalForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Evita el envío por defecto

    let nombre = document.getElementById("nombre").value.trim();
    let email = document.getElementById("email").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let fecha = document.getElementById("fecha").value;
    let genero = document.getElementById("genero").value;
    let mensaje = document.getElementById("mensaje");

    // Validaciones básicas
    if (!nombre || !email || !telefono || !fecha || !genero) {
        mensaje.textContent = "⚠️ Por favor, complete todos los campos.";
        mensaje.style.color = "red";
        return;
    }

    // Validar email con expresión regular
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        mensaje.textContent = "⚠️ Ingrese un correo válido.";
        mensaje.style.color = "red";
        return;
    }

    // Validar teléfono (solo números y longitud)
    let telRegex = /^[0-9]{8,15}$/;
    if (!telRegex.test(telefono)) {
        mensaje.textContent = "⚠️ El teléfono debe tener entre 8 y 15 dígitos.";
        mensaje.style.color = "red";
        return;
    }

    // Si todo está bien
    mensaje.textContent = "✅ Datos enviados correctamente.";
    mensaje.style.color = "green";

    // Aquí podrías enviar los datos a un servidor con fetch()
    // fetch('/guardar', { method: 'POST', body: JSON.stringify({nombre, email, telefono, fecha, genero}) })
});