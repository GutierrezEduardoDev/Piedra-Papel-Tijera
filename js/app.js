let rondas = 0, rondaActual = 0, puntosJugador = 0, puntosPC = 0, nombre = "";

btnComenzar = document.getElementById("btncomenzar");
btnSi = document.getElementById("btns");
btnNo = document.getElementById("btnn");

btnComenzar.addEventListener("click", iniciarJuego);

document.getElementById("piedra").addEventListener("click", () => jugar(1));
document.getElementById("papel").addEventListener("click", () => jugar(2));
document.getElementById("tijera").addEventListener("click", () => jugar(3));

btnSi.addEventListener("click", reiniciar);
btnNo.addEventListener("click", () => alert("Gracias por jugar"));

function iniciarJuego() {
    nombre = document.getElementById("j1").value;
    rondas = parseInt(document.getElementById("rondas").value);

    document.getElementById("nj1").innerText = nombre;

    rondaActual = 0, puntosJugador = 0, puntosPC = 0;

    actualizarMarcador();
}

function jugar(eleccionJugador) {
    if (rondaActual >= rondas) return;

    pc = Math.floor(Math.random() * 3) + 1;

    document.getElementById("eleccionPC").innerText = pc;

    document.getElementById("imgJugador").src = "imagenes/" + eleccionJugador + ".png";
    document.getElementById("imgPC").src = "imagenes/" + pc + ".png";

    if (
        (eleccionJugador == 1 && pc == 3 || eleccionJugador == 2 && pc == 1 || eleccionJugador == 3 && pc == 2)
    ) {
        puntosJugador++;
    } 
    else {
        puntosPC++;
    }

    rondaActual++;
    actualizarMarcador();

    if (rondaActual == rondas) {
        finalizarJuego();
        document.querySelector('.panel-2').style.display = 'block';
        btnComenzar.disabled = true;
    }
}

function actualizarMarcador() {
    document.getElementById("puntaje1").innerText = puntosJugador;
    document.getElementById("puntaje2").innerText = puntosPC;
}

function finalizarJuego() {
    let resultado = `${nombre}: ${puntosJugador} | PC: ${puntosPC} | `;

    if (puntosJugador > puntosPC) {
        resultado += "Ganaste";
    } else if (puntosPC > puntosJugador) {
        resultado += "Perdiste";
    } else {
        resultado += "Empate";
    }

    document.getElementById("rj").innerText = resultado;
}

function reiniciar() {
    rondaActual = 0, puntosJugador = 0, puntosPC = 0;

    document.getElementById("j1").value = "";
    document.getElementById("rondas").value = "";

    document.getElementById("puntaje1").innerText = "0";
    document.getElementById("puntaje2").innerText = "0";

    document.getElementById("eleccionPC").innerText = "Esperando...";
    document.getElementById("rj").innerText = "";

    document.getElementById("imgJugador").src = "imagenes/0.png";
    document.getElementById("imgPC").src = "imagenes/0.png";

    document.querySelector('.panel-2').style.display = 'none';

    btnComenzar.disabled = false;
}