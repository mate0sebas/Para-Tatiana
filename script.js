function iniciar(){

    document.getElementById("inicio").style.display = "none";

    document.getElementById("sorpresa").style.display = "block";

    escribirTexto();
}

function escribirTexto(){

    const texto = "❤️ Me gustas mucho ❤️";

    let i = 0;

    const mensaje = document.getElementById("mensaje");

    mensaje.innerHTML = "";

    const intervalo = setInterval(() => {

        mensaje.innerHTML += texto.charAt(i);

        i++;

        if(i >= texto.length){

            clearInterval(intervalo);
        }

    },100);
}

function respuestaSi(){

    document.getElementById("respuesta").innerHTML =
    "🌹 Gracias por darme la oportunidad de seguir conociéndote ❤️";

    lluvia();
}

function respuestaNo(){

    document.getElementById("respuesta").innerHTML =
    "⚠️ Seleccione la opción SI ❤️";
}

function moverNo(){

    const boton = document.getElementById("no");

    boton.style.position = "absolute";

    boton.style.left = Math.random()*80 + "vw";

    boton.style.top = Math.random()*80 + "vh";
}

function lluvia(){

    const emojis = [
        "❤️","💕","💖","💗","💘",
        "🌹","🌷","🌺","🌸","🌼"
    ];

    for(let i=0;i<250;i++){

        const elemento = document.createElement("div");

        elemento.className = "elemento";

        elemento.innerHTML =
        emojis[Math.floor(Math.random()*emojis.length)];

        elemento.style.left =
        Math.random()*100 + "vw";

        elemento.style.fontSize =
        (20 + Math.random()*40) + "px";

        elemento.style.animationDuration =
        (4 + Math.random()*6) + "s";

        document.body.appendChild(elemento);

        setTimeout(() => {

            elemento.remove();

        },10000);
    }
}