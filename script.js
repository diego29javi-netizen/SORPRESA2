/* =========================================================
   SCRIPT.JS
   PÁGINA ROMÁNTICA — ANDREA 🌻💗
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("🌻 Página iniciada correctamente");

    /* =====================================================
       VARIABLES GENERALES
    ===================================================== */

    const pantallas = document.querySelectorAll(".pantalla");

    let pantallaActual = 0;

    let temporizadoresCielo = [];

    let intervaloEstrellas = null;

    let cieloActivo = false;


    /* =====================================================
       CAMBIO DE PANTALLA
    ===================================================== */

    function mostrarPantalla(numero) {

        if (!pantallas.length) {
            console.error("No existen elementos .pantalla");
            return;
        }

        if (
            numero < 0 ||
            numero >= pantallas.length
        ) {
            console.warn("Pantalla no válida:", numero);
            return;
        }

        /* Detener cielo si salimos de la pantalla 6 */

        if (pantallaActual === 6 && numero !== 6) {
            detenerCielo();
        }


        pantallas.forEach((pantalla, index) => {

            if (index === numero) {

                pantalla.classList.add("activa");

                pantalla.setAttribute(
                    "aria-hidden",
                    "false"
                );

                pantalla.style.display = "block";

            } else {

                pantalla.classList.remove("activa");

                pantalla.setAttribute(
                    "aria-hidden",
                    "true"
                );

                pantalla.style.display = "none";

            }

        });


        pantallaActual = numero;


        /* Subir al inicio */

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
        });


        console.log(
            "📺 Pantalla actual:",
            pantallaActual
        );


        /* Iniciar cielo */

        if (numero === 6) {
            iniciarCielo();
        }

    }


    /* =====================================================
       BOTONES SIGUIENTE
    ===================================================== */

    const botonesSiguiente =
        document.querySelectorAll("[data-siguiente]");


    console.log(
        "➡️ Botones siguiente:",
        botonesSiguiente.length
    );


    botonesSiguiente.forEach(boton => {

        boton.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();


            const destino =
                Number(
                    this.getAttribute("data-siguiente")
                );


            if (
                Number.isInteger(destino) &&
                destino >= 0 &&
                destino < pantallas.length
            ) {

                mostrarPantalla(destino);

            } else {

                console.warn(
                    "Destino incorrecto:",
                    this.getAttribute("data-siguiente")
                );

            }

        });

    });


    /* =====================================================
       BOTONES ATRÁS
    ===================================================== */

    const botonesAtras =
        document.querySelectorAll("[data-anterior]");


    botonesAtras.forEach(boton => {

        boton.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();


            const destino =
                Number(
                    this.getAttribute("data-anterior")
                );


            if (
                Number.isInteger(destino) &&
                destino >= 0 &&
                destino < pantallas.length
            ) {

                mostrarPantalla(destino);

            }

        });

    });


    /* =====================================================
       BOTONES CON data-pantalla
    ===================================================== */

    const botonesPantalla =
        document.querySelectorAll("[data-pantalla]");


    botonesPantalla.forEach(boton => {

        boton.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();


            const destino =
                Number(
                    this.getAttribute("data-pantalla")
                );


            if (
                Number.isInteger(destino) &&
                destino >= 0 &&
                destino < pantallas.length
            ) {

                mostrarPantalla(destino);

            }

        });

    });


    /* =====================================================
       SENTIMIENTOS
    ===================================================== */

    const botonesSentimiento =
        document.querySelectorAll(".sentimiento");


    const respuestaSentimiento =
        document.getElementById(
            "respuestaSentimiento"
        );


    botonesSentimiento.forEach(boton => {

        boton.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();


            const mensaje =
                this.getAttribute("data-mensaje");


            if (respuestaSentimiento) {

                respuestaSentimiento.textContent =
                    mensaje || "";

                respuestaSentimiento.classList.add(
                    "mostrar"
                );

            }


            botonesSentimiento.forEach(item => {

                item.classList.remove(
                    "sentimiento-seleccionado"
                );

            });


            this.classList.add(
                "sentimiento-seleccionado"
            );

        });

    });


    /* =====================================================
       LABERINTO
    ===================================================== */

    const tablero =
        document.getElementById(
            "tableroLaberinto"
        );


    const jugador =
        document.getElementById(
            "jugador"
        );


    const meta =
        document.getElementById(
            "metaLaberinto"
        );


    const mensajeLaberinto =
        document.getElementById(
            "mensajeLaberinto"
        );


    const mapaLaberinto = [

        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],

        [0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],

        [1,1,1,1,0,1,0,1,1,1,1,1,1,0,1],

        [1,0,0,0,0,0,0,1,0,0,0,0,1,0,1],

        [1,0,1,1,1,1,1,1,0,1,1,0,1,0,1],

        [1,0,0,0,0,0,0,0,0,1,0,0,1,0,1],

        [1,1,1,1,1,1,1,1,0,1,0,1,1,0,1],

        [1,0,0,0,0,0,0,1,0,0,0,1,0,0,1],

        [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1],

        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],

        [1,1,1,1,1,1,1,1,1,1,1,1,1,0,1]

    ];


    const filas = mapaLaberinto.length;

    const columnas =
        mapaLaberinto[0].length;


    let posicionJugador = {
        fila: 1,
        columna: 0
    };


    const posicionMeta = {
        fila: 9,
        columna: 13
    };


    /* =====================================================
       CREAR LABERINTO
    ===================================================== */

    function crearLaberinto() {

        if (!tablero) {
            console.warn(
                "No existe #tableroLaberinto"
            );
            return;
        }


        tablero.innerHTML = "";


        for (
            let fila = 0;
            fila < filas;
            fila++
        ) {

            for (
                let columna = 0;
                columna < columnas;
                columna++
            ) {

                const casilla =
                    document.createElement("div");


                casilla.classList.add(
                    "casilla"
                );


                if (
                    mapaLaberinto[fila][columna] === 1
                ) {

                    casilla.classList.add(
                        "pared"
                    );

                } else {

                    casilla.classList.add(
                        "camino"
                    );

                }


                tablero.appendChild(
                    casilla
                );

            }

        }


        actualizarJugador();

        actualizarMeta();

    }


    /* =====================================================
       POSICIÓN JUGADOR
    ===================================================== */

    function actualizarJugador() {

        if (!jugador) return;


        const porcentajeX =
            (
                posicionJugador.columna /
                columnas
            ) * 100;


        const porcentajeY =
            (
                posicionJugador.fila /
                filas
            ) * 100;


        jugador.style.left =
            `${porcentajeX}%`;


        jugador.style.top =
            `${porcentajeY}%`;

    }


    /* =====================================================
       POSICIÓN META
    ===================================================== */

    function actualizarMeta() {

        if (!meta) return;


        const porcentajeX =
            (
                posicionMeta.columna /
                columnas
            ) * 100;


        const porcentajeY =
            (
                posicionMeta.fila /
                filas
            ) * 100;


        meta.style.left =
            `${porcentajeX}%`;


        meta.style.top =
            `${porcentajeY}%`;

    }


    /* =====================================================
       MOVER JUGADOR
    ===================================================== */

    function moverJugador(direccion) {

        let nuevaFila =
            posicionJugador.fila;


        let nuevaColumna =
            posicionJugador.columna;


        switch (direccion) {

            case "arriba":
                nuevaFila--;
                break;

            case "abajo":
                nuevaFila++;
                break;

            case "izquierda":
                nuevaColumna--;
                break;

            case "derecha":
                nuevaColumna++;
                break;

        }


        /* No salir del tablero */

        if (
            nuevaFila < 0 ||
            nuevaFila >= filas ||
            nuevaColumna < 0 ||
            nuevaColumna >= columnas
        ) {

            return;

        }


        /* No atravesar paredes */

        if (
            mapaLaberinto[nuevaFila][nuevaColumna] === 1
        ) {

            return;

        }


        posicionJugador.fila =
            nuevaFila;


        posicionJugador.columna =
            nuevaColumna;


        actualizarJugador();

        comprobarVictoria();

    }


    /* =====================================================
       VICTORIA LABERINTO
    ===================================================== */

    function comprobarVictoria() {

        if (
            posicionJugador.fila ===
            posicionMeta.fila &&

            posicionJugador.columna ===
            posicionMeta.columna
        ) {

            if (mensajeLaberinto) {

                mensajeLaberinto.classList.add(
                    "mostrar"
                );

            }

        }

    }


    /* =====================================================
       CONTROLES DEL LABERINTO
    ===================================================== */

    const controles =
        document.querySelectorAll(
            ".control-movimiento"
        );


    controles.forEach(boton => {

        boton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();


                const direccion =
                    this.getAttribute(
                        "data-movimiento"
                    );


                if (direccion) {

                    moverJugador(
                        direccion
                    );

                }

            }
        );

    });


    /* =====================================================
       TECLADO LABERINTO
    ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (pantallaActual !== 3) {
                return;
            }


            const teclas = {

                ArrowUp: "arriba",
                ArrowDown: "abajo",
                ArrowLeft: "izquierda",
                ArrowRight: "derecha",

                w: "arriba",
                W: "arriba",

                s: "abajo",
                S: "abajo",

                a: "izquierda",
                A: "izquierda",

                d: "derecha",
                D: "derecha"

            };


            const direccion =
                teclas[event.key];


            if (direccion) {

                event.preventDefault();

                moverJugador(
                    direccion
                );

            }

        }
    );


    /* =====================================================
       GIRASOLES
    ===================================================== */

    const girasoles =
        document.querySelectorAll(
            ".girasol"
        );


    const mensajeGirasol =
        document.getElementById(
            "mensajeGirasol"
        );


    console.log(
        "🌻 Girasoles:",
        girasoles.length
    );


    girasoles.forEach(girasol => {

        /* IMPORTANTE:
           Solo click.
           No usamos mouseover.
           No usamos mouseenter.
           No eliminamos el girasol.
        */

        girasol.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();


                const mensaje =
                    this.getAttribute(
                        "data-mensaje"
                    );


                if (mensajeGirasol) {

                    mensajeGirasol.textContent =
                        mensaje || "";

                    mensajeGirasol.classList.add(
                        "mostrar"
                    );

                }


                /* Animación */

                this.classList.remove(
                    "girasol-tocado"
                );


                void this.offsetWidth;


                this.classList.add(
                    "girasol-tocado"
                );


                setTimeout(() => {

                    this.classList.remove(
                        "girasol-tocado"
                    );

                }, 800);

            }
        );

    });


    /* =====================================================
       CIELO ESTRELLADO
    ===================================================== */

    const cielo =
        document.getElementById(
            "cieloEstrellado"
        );


    const constelacion =
        document.getElementById(
            "constelacionGeminis"
        );


    const mensajeCielo =
        document.getElementById(
            "mensajeCielo"
        );


    const mensajeGeminis =
        document.getElementById(
            "mensajeGeminis"
        );


    const esperaEstrellas =
        document.getElementById(
            "esperaEstrellas"
        );


    const deseoFinal =
        document.getElementById(
            "deseoFinal"
        );


    const mensajeDespedida =
        document.getElementById(
            "mensajeDespedida"
        );


    /* =====================================================
       LIMPIAR TEMPORIZADORES
    ===================================================== */

    function limpiarTemporizadoresCielo() {

        temporizadoresCielo.forEach(
            temporizador => {

                clearTimeout(
                    temporizador
                );

            }
        );


        temporizadoresCielo = [];

    }


    /* =====================================================
       CREAR ESTRELLAS
    ===================================================== */

    function crearEstrellas() {

        if (!cielo) return;


        let capa =
            document.getElementById(
                "capaEstrellasJS"
            );


        if (!capa) {

            capa =
                document.createElement("div");


            capa.id =
                "capaEstrellasJS";


            capa.style.position =
                "absolute";


            capa.style.inset =
                "0";


            capa.style.width =
                "100%";


            capa.style.height =
                "100%";


            capa.style.pointerEvents =
                "none";


            capa.style.zIndex =
                "1";


            cielo.appendChild(
                capa
            );

        }


        capa.innerHTML = "";


        for (
            let i = 0;
            i < 100;
            i++
        ) {

            const estrella =
                document.createElement("span");


            const tamaño =
                Math.random() * 3 + 1;


            estrella.className =
                "estrella-real";


            estrella.style.position =
                "absolute";


            estrella.style.width =
                `${tamaño}px`;


            estrella.style.height =
                `${tamaño}px`;


            estrella.style.borderRadius =
                "50%";


            estrella.style.background =
                "#ffffff";


            estrella.style.left =
                `${Math.random() * 100}%`;


            estrella.style.top =
                `${Math.random() * 100}%`;


            estrella.style.opacity =
                `${Math.random() * 0.7 + 0.3}`;


            estrella.style.boxShadow =
                "0 0 6px rgba(255,255,255,.9)";


            estrella.style.animation =
                `parpadeoEstrella ${
                    Math.random() * 3 + 2
                }s ease-in-out infinite`;


            estrella.style.animationDelay =
                `${Math.random() * 4}s`;


            capa.appendChild(
                estrella
            );

        }

    }


    /* =====================================================
       ESTRELLA FUGAZ
    ===================================================== */

    function crearEstrellaFugaz() {

        if (
            !cielo ||
            pantallaActual !== 6
        ) {
            return;
        }


        const estrella =
            document.createElement("div");


        estrella.className =
            "estrella-fugaz";


        estrella.style.position =
            "absolute";


        estrella.style.left =
            `${Math.random() * 75 + 10}%`;


        estrella.style.top =
            `${Math.random() * 35 + 5}%`;


        estrella.style.width =
            `${Math.random() * 80 + 100}px`;


        estrella.style.height =
            "2px";


        estrella.style.background =
            "linear-gradient(to right, transparent, white)";


        estrella.style.borderRadius =
            "50%";


        estrella.style.boxShadow =
            "0 0 8px white, 0 0 15px rgba(190,210,255,.9)";


        estrella.style.zIndex =
            "3";


        estrella.style.pointerEvents =
            "none";


        cielo.appendChild(
            estrella
        );


        const animacion =
            estrella.animate(

                [
                    {
                        opacity: 0,
                        transform:
                            "translate(0,0) rotate(-35deg)"
                    },

                    {
                        opacity: 1
                    },

                    {
                        opacity: 0,
                        transform:
                            "translate(-220px,150px) rotate(-35deg)"
                    }

                ],

                {
                    duration: 1400,
                    easing: "ease-out"
                }

            );


        animacion.onfinish = () => {

            estrella.remove();

        };

    }


    /* =====================================================
       INICIAR ESTRELLAS FUGACES
    ===================================================== */

    function iniciarEstrellasFugaces() {

        if (intervaloEstrellas) {

            clearInterval(
                intervaloEstrellas
            );

        }


        intervaloEstrellas =
            setInterval(() => {

                if (
                    pantallaActual === 6
                ) {

                    crearEstrellaFugaz();

                }

            }, 3500);

    }


    /* =====================================================
       CONSTELACIÓN GÉMINIS
    ===================================================== */

    function crearConstelacionGeminis() {

        if (!constelacion) return;


        constelacion.innerHTML = "";


        const estrellas = [

            { x: 24, y: 15 },
            { x: 43, y: 18 },
            { x: 56, y: 32 },
            { x: 67, y: 47 },
            { x: 73, y: 64 },

            { x: 15, y: 22 },
            { x: 31, y: 29 },
            { x: 43, y: 43 },
            { x: 52, y: 59 },
            { x: 58, y: 76 }

        ];


        const conexiones = [

            [0, 1],
            [1, 2],
            [2, 3],
            [3, 4],

            [5, 6],
            [6, 7],
            [7, 8],
            [8, 9],

            [1, 6],
            [2, 7]

        ];


        const svg =
            document.createElementNS(
                "http://www.w3.org/2000/svg",
                "svg"
            );


        svg.setAttribute(
            "viewBox",
            "0 0 100 100"
        );


        svg.setAttribute(
            "width",
            "100%"
        );


        svg.setAttribute(
            "height",
            "100%"
        );


        svg.style.position =
            "absolute";


        svg.style.inset =
            "0";


        svg.style.pointerEvents =
            "none";


        /* Líneas */

        conexiones.forEach(
            ([aIndex, bIndex]) => {

                const a =
                    estrellas[aIndex];


                const b =
                    estrellas[bIndex];


                const linea =
                    document.createElementNS(
                        "http://www.w3.org/2000/svg",
                        "line"
                    );


                linea.setAttribute(
                    "x1",
                    a.x
                );


                linea.setAttribute(
                    "y1",
                    a.y
                );


                linea.setAttribute(
                    "x2",
                    b.x
                );


                linea.setAttribute(
                    "y2",
                    b.y
                );


                linea.setAttribute(
                    "stroke",
                    "rgba(210,220,255,.8)"
                );


                linea.setAttribute(
                    "stroke-width",
                    ".35"
                );


                svg.appendChild(
                    linea
                );

            }
        );


        /* Estrellas */

        estrellas.forEach(info => {

            const grupo =
                document.createElementNS(
                    "http://www.w3.org/2000/svg",
                    "g"
                );


            const brillo =
                document.createElementNS(
                    "http://www.w3.org/2000/svg",
                    "circle"
                );


            brillo.setAttribute(
                "cx",
                info.x
            );


            brillo.setAttribute(
                "cy",
                info.y
            );


            brillo.setAttribute(
                "r",
                "2.5"
            );


            brillo.setAttribute(
                "fill",
                "rgba(200,215,255,.15)"
            );


            const punto =
                document.createElementNS(
                    "http://www.w3.org/2000/svg",
                    "circle"
                );


            punto.setAttribute(
                "cx",
                info.x
            );


            punto.setAttribute(
                "cy",
                info.y
            );


            punto.setAttribute(
                "r",
                "1.25"
            );


            punto.setAttribute(
                "fill",
                "white"
            );


            grupo.appendChild(
                brillo
            );


            grupo.appendChild(
                punto
            );


            svg.appendChild(
                grupo
            );

        });


        constelacion.appendChild(
            svg
        );

    }


    /* =====================================================
       OCULTAR MENSAJES DEL CIELO
    ===================================================== */

    function ocultarMensajesCielo() {

        const elementos = [

            mensajeCielo,
            constelacion,
            mensajeGeminis,
            esperaEstrellas,
            deseoFinal,
            mensajeDespedida

        ];


        elementos.forEach(elemento => {

            if (!elemento) return;


            elemento.classList.remove(
                "mostrar"
            );


            elemento.style.opacity =
                "0";


            elemento.style.visibility =
                "hidden";


        });

    }


    /* =====================================================
       MOSTRAR ELEMENTO
    ===================================================== */

    function mostrarElemento(elemento) {

        if (!elemento) return;


        elemento.style.visibility =
            "visible";


        elemento.style.opacity =
            "1";


        elemento.classList.add(
            "mostrar"
        );

    }


    /* =====================================================
       OCULTAR ELEMENTO
    ===================================================== */

    function ocultarElemento(elemento) {

        if (!elemento) return;


        elemento.classList.remove(
            "mostrar"
        );


        elemento.style.opacity =
            "0";


        elemento.style.visibility =
            "hidden";

    }


    /* =====================================================
       INICIAR CIELO
    ===================================================== */

    function iniciarCielo() {

        if (!cielo) return;


        limpiarTemporizadoresCielo();


        cieloActivo = true;


        crearEstrellas();

        crearConstelacionGeminis();

        iniciarEstrellasFugaces();


        /* Limpiar todo */

        ocultarMensajesCielo();


        /* ===============================================
           MENSAJE 1
        =============================================== */

        mostrarElemento(
            mensajeCielo
        );


        temporizadoresCielo.push(

            setTimeout(() => {

                if (
                    !cieloActivo ||
                    pantallaActual !== 6
                ) return;


                ocultarElemento(
                    mensajeCielo
                );


                mostrarElemento(
                    constelacion
                );


            }, 2500)

        );


        /* ===============================================
           MENSAJE GÉMINIS
        =============================================== */

        temporizadoresCielo.push(

            setTimeout(() => {

                if (
                    !cieloActivo ||
                    pantallaActual !== 6
                ) return;


                mostrarElemento(
                    mensajeGeminis
                );


            }, 4000)

        );


        /* ===============================================
           ESPERA
        =============================================== */

        temporizadoresCielo.push(

            setTimeout(() => {

                if (
                    !cieloActivo ||
                    pantallaActual !== 6
                ) return;


                ocultarElemento(
                    mensajeGeminis
                );


                mostrarElemento(
                    esperaEstrellas
                );


            }, 8500)

        );


        /* ===============================================
           DESEO
        =============================================== */

        temporizadoresCielo.push(

            setTimeout(() => {

                if (
                    !cieloActivo ||
                    pantallaActual !== 6
                ) return;


                ocultarElemento(
                    esperaEstrellas
                );


                mostrarElemento(
                    deseoFinal
                );


            }, 11000)

        );


        /* ===============================================
           DESPEDIDA
        =============================================== */

        temporizadoresCielo.push(

            setTimeout(() => {

                if (
                    !cieloActivo ||
                    pantallaActual !== 6
                ) return;


                mostrarElemento(
                    mensajeDespedida
                );


            }, 14500)

        );

    }


    /* =====================================================
       DETENER CIELO
    ===================================================== */

    function detenerCielo() {

        cieloActivo = false;


        limpiarTemporizadoresCielo();


        if (intervaloEstrellas) {

            clearInterval(
                intervaloEstrellas
            );

            intervaloEstrellas = null;

        }


        /* Eliminar estrellas fugaces */

        if (cielo) {

            cielo
                .querySelectorAll(
                    ".estrella-fugaz"
                )
                .forEach(elemento => {

                    elemento.remove();

                });

        }

    }


    /* =====================================================
       CSS DE SEGURIDAD GENERADO POR JS
    ===================================================== */

    const estilo =
        document.createElement("style");


    estilo.textContent = `

        /* Las estrellas no bloquean botones */

        #capaEstrellasJS,
        .estrella-real,
        .estrella-fugaz,
        #constelacionGeminis {

            pointer-events: none !important;

        }


        /* Los girasoles siempre visibles */

        .girasol {

            opacity: 1 !important;

            visibility: visible !important;

            pointer-events: auto !important;

        }


        /* Animación girasol */

        .girasol-tocado {

            animation:
                girasolTocado
                .8s ease-in-out;

        }


        @keyframes girasolTocado {

            0% {

                transform:
                    scale(1)
                    rotate(0deg);

            }

            30% {

                transform:
                    scale(1.08)
                    rotate(-3deg);

            }

            60% {

                transform:
                    scale(1.05)
                    rotate(3deg);

            }

            100% {

                transform:
                    scale(1)
                    rotate(0deg);

            }

        }


        /* Estrellas */

        @keyframes parpadeoEstrella {

            0% {

                opacity: .25;

                transform:
                    scale(.8);

            }

            50% {

                opacity: 1;

                transform:
                    scale(1.35);

            }

            100% {

                opacity: .25;

                transform:
                    scale(.8);

            }

        }


        .estrella-fugaz {

            will-change:
                transform,
                opacity;

            pointer-events:
                none !important;

        }


        /* Evitar problemas de selección */

        .control-movimiento,
        [data-siguiente],
        [data-anterior],
        [data-pantalla],
        .sentimiento,
        .girasol {

            position: relative;

            z-index: 20;

        }

    `;


    document.head.appendChild(
        estilo
    );


    /* =====================================================
       INICIALIZAR LABERINTO
    ===================================================== */

    crearLaberinto();


    /* =====================================================
       INICIAR EN LA PRIMERA PANTALLA
    ===================================================== */

    mostrarPantalla(0);


    console.log(
        "🌻💗 Página romántica cargada correctamente"
    );

});