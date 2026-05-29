let avatarSeleccionado = "";

/* Voz automática */

window.onload = function(){

    let mensaje = new SpeechSynthesisUtterance(

        "Bienvenido al mundo de las matemáticas. Debes ingresar tu nombre y escoger un avatar para comenzar."

    );

    mensaje.lang = "es-ES";

    speechSynthesis.speak(mensaje);
}

/* Seleccionar avatar */

function seleccionarAvatar(elemento){

    let avatars = document.querySelectorAll(".avatar");

    avatars.forEach(av => {
        av.classList.remove("seleccionado");
    });

    elemento.classList.add("seleccionado");

    avatarSeleccionado = elemento.src;
}

/* Entrar */

function entrar(){

    let nombre = document.getElementById("nombre").value;

    if(nombre === ""){

        alert("Debes escribir tu nombre");

        return;
    }

    if(avatarSeleccionado === ""){

        alert("Debes escoger un avatar");

        return;
    }

    /* Guardar datos */

    localStorage.setItem("nombreJugador", nombre);

    localStorage.setItem("avatarJugador", avatarSeleccionado);


    window.location.href = "HTML/bienvenida.html";

}