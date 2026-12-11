
// BUSCADOR DE PERSONAJES

const buscador = document.getElementById("buscador");

const personajes = document.querySelectorAll(".personaje");

buscador.addEventListener("input", function () {

    const texto = buscador.value.toLowerCase().trim();

    let encontrados = 0;

    personajes.forEach(function (personaje) {

        const nombre = personaje.querySelector("h3")
            .textContent.toLowerCase();

        if (nombre.includes(texto)) {

            personaje.hidden = false;
            encontrados++;

        } else {

            personaje.hidden = true;

        }

    });

    document.getElementById("sin-resultados").hidden =
        encontrados !== 0;

});


// INFORMACIÓN DE LOS PERSONAJES

const informacion = {

    caballero: {
        nombre: "El Caballero",
        descripcion: "El protagonista de Hollow Knight. Explora las ruinas de Hallownest utilizando su aguijón y adquiriendo nuevas habilidades durante su aventura."
    },

    hornet: {
        nombre: "Hornet",
        descripcion: "Una misteriosa guerrera que utiliza una aguja y un hilo como armas. Tiene una importante conexión con la historia de Hallownest."
    },

    quirrel: {
        nombre: "Quirrel",
        descripcion: "Un explorador amistoso que recorre el reino en busca de respuestas sobre su pasado y la historia de Hallownest."
    },

    cornifer: {
        nombre: "Cornifer",
        descripcion: "Un cartógrafo que viaja por las distintas regiones del reino dibujando mapas. Su característico tarareo permite localizarlo."
    }

};


// VENTANA EMERGENTE

const modal = document.getElementById("modal");

const botonesDetalle = document.querySelectorAll(".detalle");

botonesDetalle.forEach(function (boton) {

    boton.addEventListener("click", function () {

        const personaje = boton.dataset.personaje;

        document.getElementById("modal-titulo").textContent =
            informacion[personaje].nombre;

        document.getElementById("modal-texto").textContent =
            informacion[personaje].descripcion;

        modal.showModal();

    });

});

document.getElementById("cerrar")
    .addEventListener("click", function () {

        modal.close();

    });


// PROGRESO DE LOS JEFES

const casillas = document.querySelectorAll(
    ".jefe input[type='checkbox']"
);

const barra = document.getElementById("barra-progreso");

const textoProgreso = document.getElementById("texto-progreso");

const porcentajeTexto = document.getElementById("porcentaje");


// Recuperar el progreso guardado

casillas.forEach(function (casilla) {

    const guardado = localStorage.getItem(
        "hallownest-" + casilla.id
    );

    casilla.checked = guardado === "true";

    casilla.addEventListener("change", function () {

        localStorage.setItem(
            "hallownest-" + casilla.id,
            casilla.checked
        );

        actualizarProgreso();
        aplicarFiltro();

    });

});


// Calcular el progreso

function actualizarProgreso() {

    let derrotados = 0;

    casillas.forEach(function (casilla) {

        const tarjeta = casilla.closest(".jefe");

        if (casilla.checked) {

            derrotados++;

            tarjeta.classList.add("derrotado");

        } else {

            tarjeta.classList.remove("derrotado");

        }

    });

    const porcentaje = Math.round(
        derrotados / casillas.length * 100
    );

    barra.style.width = porcentaje + "%";

    porcentajeTexto.textContent = porcentaje + "%";

    textoProgreso.textContent =
        derrotados + " de " + casillas.length +
        " jefes derrotados";

}


// FILTROS DE JEFES

const filtros = document.querySelectorAll(".filtro");

let filtroActual = "todos";

filtros.forEach(function (boton) {

    boton.addEventListener("click", function () {

        filtros.forEach(function (filtro) {

            filtro.classList.remove("seleccionado");

        });

        boton.classList.add("seleccionado");

        filtroActual = boton.dataset.filtro;

        aplicarFiltro();

    });

});


// Mostrar los jefes según el filtro

function aplicarFiltro() {

    let visibles = 0;

    casillas.forEach(function (casilla) {

        const tarjeta = casilla.closest(".jefe");

        if (filtroActual === "todos") {

            tarjeta.hidden = false;

        } else if (filtroActual === "derrotados") {

            tarjeta.hidden = !casilla.checked;

        } else if (filtroActual === "pendientes") {

            tarjeta.hidden = casilla.checked;

        }

        if (!tarjeta.hidden) {
            visibles++;
        }

    });

    document.getElementById("sin-jefes").hidden =
        visibles !== 0;

}


// REINICIAR PROGRESO

document.getElementById("reiniciar")
    .addEventListener("click", function () {

        const confirmar = confirm(
            "¿Seguro que quieres reiniciar tu progreso?"
        );

        if (confirmar) {

            casillas.forEach(function (casilla) {

                casilla.checked = false;

                localStorage.removeItem(
                    "hallownest-" + casilla.id
                );

            });

            actualizarProgreso();
            aplicarFiltro();

        }

    });


// Actualizar al cargar la página

actualizarProgreso();
aplicarFiltro();
