// 1. Decoración flotante en el fondo
function crearDecoracionFondo() {
    const contenedor = document.getElementById("decoracion-flotante");
    if (!contenedor) return;

    const simbolos = ["✦", "✧", "💜", "💙", "🤍", "⋆", "•"];
    const colores = ["#b892ff", "#8cc3ff", "#d4b8ff", "#ffffff", "#a280e8"];

    for (let i = 0; i < 36; i++) {
        const span = document.createElement("span");
        span.classList.add("elemento-flotante");
        span.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
        span.style.left = Math.random() * 96 + "%";
        span.style.top = Math.random() * 96 + "%";
        span.style.fontSize = (Math.random() * 14 + 12) + "px";
        span.style.color = colores[Math.floor(Math.random() * colores.length)];
        span.style.animationDelay = (Math.random() * 3) + "s";
        contenedor.appendChild(span);
    }
}

// 2. Navegación entre pantallas
function ocultarTodasLasPantallas() {
    document.querySelectorAll(".pantalla").forEach(p => p.classList.remove("activa"));
}

function irAPantalla(numero) {
    ocultarTodasLasPantallas();
    const pantallaObjetivo = document.getElementById("pantalla-" + numero);
    if (pantallaObjetivo) {
        pantallaObjetivo.classList.add("activa");
    }

    const barra = document.getElementById("titulo-barra");
    const titulos = {
        1: "sistema_corazon.exe",
        2: "pregunta_importante.exe",
        3: "dilema_amoroso.exe",
        4: "busca_el_si.exe",
        5: "atrapa_el_amor.exe",
        6: "dedicatoria_sincera.exe",
        7: "cartitas_para_ti.exe"
    };
    barra.textContent = titulos[numero] || "sistema_corazon.exe";

    if (numero === 4) generarCorazonesFinales();
    if (numero === 5) iniciarBotonEscapista();
    if (numero === 7) generarCartitas();
}

// 3. Pantalla de "Perdiste"
function mostrarPerdiste(nivelAnterior) {
    ocultarTodasLasPantallas();
    document.getElementById("titulo-barra").textContent = "error_404_amor.exe";
    document.getElementById("pantalla-perdiste").classList.add("activa");

    document.getElementById("btn-reintentar").onclick = function () {
        irAPantalla(nivelAnterior);
    };
}

// 4. Dilema lógico
function resolverDilema(eleccion) {
    const mensaje = document.getElementById("mensaje-dilema");
    mensaje.classList.remove("oculto");

    if (eleccion === "si") {
        mensaje.textContent = "Dijiste que SÍ quieres... ¡entonces somos novios ahora! 💜";
    } else {
        mensaje.textContent = "Dijiste que NO rechazas ser mi novia... ¡entonces somos novios ahora! 💙";
    }

    setTimeout(function () {
        mensaje.classList.add("oculto");
        irAPantalla(4);
    }, 2200);
}

// 5. Los 8 corazones con "Sí"
function generarCorazonesFinales() {
    const campo = document.getElementById("campo-corazones");
    const aviso = document.getElementById("aviso-corazon");
    campo.innerHTML = "";
    aviso.textContent = "";

    const tipos = ["sirve", "sirve", "no_sirve", "no_sirve", "perdiste", "perdiste", "perdiste", "perdiste"];
    const mezclados = tipos.sort(() => Math.random() - 0.5);
    const iconosCorazon = ["💜", "💙", "🩵", "🩷"];

    mezclados.forEach((tipo, index) => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "corazon-btn";

        const colorCorazon = iconosCorazon[index % iconosCorazon.length];
        boton.innerHTML = `
            <span class="corazon-forma">${colorCorazon}</span>
            <span class="corazon-texto">Sí</span>
        `;

        boton.onclick = function () {
            if (tipo === "sirve") {
                irAPantalla(5);
            } else if (tipo === "no_sirve") {
                boton.classList.add("corazon-roto");
                aviso.textContent = "¡Ups! Este 'Sí' está de adorno y no funciona, prueba otro corazón ✨";
            } else {
                mostrarPerdiste(4);
            }
        };

        campo.appendChild(boton);
    });
}

// 6. Botón que se mueve ("Si atrapas el coso, ya son novios")
let escapes = 0;
function iniciarBotonEscapista() {
    escapes = 0;
    const btn = document.getElementById("btn-escapista");
    const arena = document.getElementById("arena-movimiento");
    const contador = document.getElementById("contador-escapes");
    
    btn.style.left = "50%";
    btn.style.top = "50%";
    btn.style.transform = "translate(-50%, -50%)";
    contador.textContent = "¡Intenta atraparlo!";

    function moverBoton(e) {
        if (escapes < 5) {
            if (e) e.preventDefault();
            escapes++;
            const maxX = arena.clientWidth - btn.offsetWidth - 10;
            const maxY = arena.clientHeight - btn.offsetHeight - 10;
            const nuevoX = Math.max(10, Math.floor(Math.random() * maxX));
            const nuevoY = Math.max(10, Math.floor(Math.random() * maxY));

            btn.style.transform = "none";
            btn.style.left = nuevoX + "px";
            btn.style.top = nuevoY + "px";

            const frases = [
                "¡Uy, casi! Muy lenta 😜",
                "¡Por aquí no! Intenta otra vez 💜",
                "¡Casi me atrapas!",
                "Un poquito más rápido... ✨",
                "¡Vale, ya me cansé de correr! Ahora sí atrápame 💙"
            ];
            contador.textContent = frases[escapes - 1];
        }
    }

    btn.onmouseover = moverBoton;
    btn.onclick = function (e) {
        if (escapes < 5) {
            moverBoton(e);
        } else {
            irAPantalla(6);
        }
    };
}

// 7. Respuesta a la pregunta de los colores
function responderColores(opcion) {
    const resp = document.getElementById("respuesta-colores");
    resp.classList.remove("oculto");
    if (opcion === "me-encantan") {
        resp.textContent = "¡Sabía que dirías eso! Lila, morado y azul pastel son la combinación perfecta 💜💙";
    } else {
        resp.textContent = "¡Verdad que sí! Tengo muy buen gusto para ti ✨";
    }

    setTimeout(() => {
        resp.classList.add("oculto");
        irAPantalla(7);
    }, 2200);
}

// 8. Cartitas blancas con sello de corazón rojo
function generarCartitas() {
    const grid = document.getElementById("grid-cartas");
    const visor = document.getElementById("visor-carta");
    const textoVisor = document.getElementById("texto-carta-abierta");
    const btnFinal = document.getElementById("btn-ir-final");

    grid.innerHTML = "";
    visor.classList.add("oculto");
    btnFinal.classList.add("oculto");

    const mensajesCartas = [
        { titulo: "Carta 1", texto: "Eres la mejor persona que pude haber conocido. ✨" },
        { titulo: "Carta 2", texto: "Te quiero muchísimo, más de lo que imaginas. 💜" },
        { titulo: "Carta 3", texto: "Muchos besos para ti 😘💋" },
        { titulo: "Carta 4", texto: "Un abrazo gigante de esos que reinician el día. 🤗💙" },
        { titulo: "Carta 5", texto: "Contigo todo se siente bonito, tranquilo y especial. 🌸" },
        { titulo: "Carta 6", texto: "Gracias por existir y por ser tú. ❤️" }
    ];

    let abiertas = 0;

    mensajesCartas.forEach((carta) => {
        const sobre = document.createElement("button");
        sobre.type = "button";
        sobre.className = "sobre-blanco";
        sobre.innerHTML = `
            <div class="solapa-sobre"></div>
            <div class="sello-rojo">❤️</div>
            <span class="etiqueta-sobre">${carta.titulo}</span>
        `;

        sobre.onclick = function () {
            if (!sobre.classList.contains("abierto")) {
                sobre.classList.add("abierto");
                abiertas++;
            }
            visor.classList.remove("oculto");
            textoVisor.textContent = carta.texto;

            if (abiertas >= mensajesCartas.length) {
                btnFinal.classList.remove("oculto");
            }
        };

        grid.appendChild(sobre);
    });
}

// 9. Pantalla Final y Reinicio
function mostrarFinal() {
    ocultarTodasLasPantallas();
    document.getElementById("titulo-barra").textContent = "novios_oficialmente.exe 💜";
    document.getElementById("pantalla-final").classList.add("activa");
}

function reiniciarJuego() {
    irAPantalla(1);
}

// Iniciar decoración al cargar
document.addEventListener("DOMContentLoaded", crearDecoracionFondo);