/* Obtener datos guardados */

let nombre = localStorage.getItem("nombreJugador");

let avatar = localStorage.getItem("avatarJugador");

/* Mostrar datos */

document.getElementById("saludo").innerHTML =
"Bienvenido " + nombre + " 🎉";

document.getElementById("avatarGrande").src = avatar;

/* Voz automática */

window.onload = function(){

    let mensaje = new SpeechSynthesisUtterance(

        "Hola " + nombre + ". Bienvenido al mundo de las matemáticas. Presiona el botón para comenzar el primer juego."

    );

    mensaje.lang = "es-ES";

    speechSynthesis.speak(mensaje);
}

/* Botón empezar */

function empezarJuego(){

    alert("Aquí comenzará el primer juego");

    /* Después conectaremos:
       window.location.href = "juego1.html";
    */
}