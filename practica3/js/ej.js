async function obtenerClima(){
    var ciudad = document.getElementById("ciudad").value;
    var apiKey = "cdea98f8b018d41fe981673d40a25497"; // Reemplaza los guiones con tu clave real
    var url = `https://openweathermap.org{ciudad}&appid=${apiKey}&units=metric`;

    try {
        var respuesta = await fetch(url);
        if(!respuesta.ok){
            throw new Error("Ciudad no encontrada");
        }
        var datos = await respuesta.json();
        
        document.getElementById("resultado").innerHTML = 
            `El clima en ${ciudad} es ${datos.weather[0].description} con una temperatura de ${datos.main.temp}°C.`;
    }
    catch(error){
        document.getElementById("resultado").innerHTML = "Error al obtener el clima: " + error.message;
    }
}