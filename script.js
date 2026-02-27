var cantidadInput = document.getElementById("cantidad");
var botonGenerar = document.getElementById("generar");
var botonCopiar = document.getElementById("copiar");
var botonCopiarNombres = document.getElementById("copiar-nombres");
var tooltip = document.getElementById("copy-tooltip");
var tooltipNombres = document.getElementById("copy-tooltip-nombres");
var tablaBody = document.querySelector("#cuit-table tbody");
var nombresBody = document.querySelector("#names-table tbody");

var generarDni = () => (Math.random() * 89999999 + 10000000 | 0).toString();

var calcularVerificador = (base) => {
    let suma = 0;
    for (let i = 0; i < base.length; i++) {
        suma += parseInt(base[base.length - i - 1], 10) * (2 + (i % 6));
    }
    let verificador = 11 - (suma % 11);
    return verificador == 11 ? 0 : verificador;
};

var generarCuit = () => {
    let prefijo = [20, 24, 27, 30, 34][Math.random() * 4.9 | 0].toString();
    let dni = generarDni();
    let base = prefijo + dni;
    let verificador = calcularVerificador(base);
    if (verificador == 10) {
        return generarCuit();
    }
    return { dni: dni, cuit: base + verificador };
};

var limpiarTabla = () => {
    tablaBody.innerHTML = "";
    nombresBody.innerHTML = "";
};

var nombres = [
    "Juan", "Maria", "Carlos", "Lucia", "Pedro", "Ana", "Julian", "Valentina",
    "Sofia", "Mateo", "Camila", "Lautaro", "Agustina", "Martin", "Florencia",
    "Nicolas", "Micaela", "Gonzalo", "Julieta", "Facundo"
];

var apellidos = [
    "Gonzalez", "Rodriguez", "Garcia", "Fernandez", "Lopez", "Martinez", "Perez",
    "Sanchez", "Romero", "Diaz", "Alvarez", "Torres", "Ruiz", "Ramirez", "Sosa",
    "Acosta", "Benitez", "Medina", "Suarez", "Herrera"
];

var generarNombre = () => nombres[Math.random() * nombres.length | 0];
var generarApellido = () => apellidos[Math.random() * apellidos.length | 0];

var renderFilas = (cantidad) => {
    limpiarTabla();
    for (let i = 0; i < cantidad; i++) {
        let generado = generarCuit();
        let fila = document.createElement("tr");
        let dniCelda = document.createElement("td");
        let cuitCelda = document.createElement("td");

        dniCelda.textContent = generado.dni;
        cuitCelda.textContent = generado.cuit;

        fila.appendChild(dniCelda);
        fila.appendChild(cuitCelda);
        tablaBody.appendChild(fila);

        let filaNombre = document.createElement("tr");
        let apellidoCelda = document.createElement("td");
        let nombreCelda = document.createElement("td");

        apellidoCelda.textContent = generarApellido();
        nombreCelda.textContent = generarNombre();

        filaNombre.appendChild(apellidoCelda);
        filaNombre.appendChild(nombreCelda);
        nombresBody.appendChild(filaNombre);
    }
};

var obtenerCantidad = () => {
    let cantidad = parseInt(cantidadInput.value, 10);
    if (Number.isNaN(cantidad) || cantidad < 1) {
        return 1;
    }
    return Math.min(cantidad, 500);
};

botonGenerar.addEventListener("click", () => {
    renderFilas(obtenerCantidad());
});

var obtenerTablaComoTexto = () => {
    let filas = Array.from(tablaBody.querySelectorAll("tr"));
    let salida = ["DNI\tCUIT"]; 
    filas.forEach((fila) => {
        let celdas = fila.querySelectorAll("td");
        if (celdas.length >= 2) {
            salida.push(`${celdas[0].textContent}\t${celdas[1].textContent}`);
        }
    });
    return salida.join("\n");
};

var obtenerNombresComoTexto = () => {
    let filas = Array.from(nombresBody.querySelectorAll("tr"));
    let salida = ["Apellido\tNombre"];
    filas.forEach((fila) => {
        let celdas = fila.querySelectorAll("td");
        if (celdas.length >= 2) {
            salida.push(`${celdas[0].textContent}\t${celdas[1].textContent}`);
        }
    });
    return salida.join("\n");
};

var mostrarTooltip = () => {
    tooltip.classList.add("visible");
    clearTimeout(tooltip._timer);
    tooltip._timer = setTimeout(() => tooltip.classList.remove("visible"), 1200);
};

var mostrarTooltipNombres = () => {
    tooltipNombres.classList.add("visible");
    clearTimeout(tooltipNombres._timer);
    tooltipNombres._timer = setTimeout(() => tooltipNombres.classList.remove("visible"), 1200);
};

botonCopiar.addEventListener("click", async () => {
    let texto = obtenerTablaComoTexto();
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(texto);
            mostrarTooltip();
            return;
        }
        throw new Error("Clipboard API no disponible");
    } catch (error) {
        try {
            let textarea = document.createElement("textarea");
            textarea.value = texto;
            textarea.setAttribute("readonly", "");
            textarea.style.position = "absolute";
            textarea.style.left = "-9999px";
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
            mostrarTooltip();
        } catch (fallbackError) {
            console.error("No se pudo copiar", fallbackError);
        }
    }
});

botonCopiarNombres.addEventListener("click", async () => {
    let texto = obtenerNombresComoTexto();
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(texto);
            mostrarTooltipNombres();
            return;
        }
        throw new Error("Clipboard API no disponible");
    } catch (error) {
        try {
            let textarea = document.createElement("textarea");
            textarea.value = texto;
            textarea.setAttribute("readonly", "");
            textarea.style.position = "absolute";
            textarea.style.left = "-9999px";
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
            mostrarTooltipNombres();
        } catch (fallbackError) {
            console.error("No se pudo copiar", fallbackError);
        }
    }
});

renderFilas(obtenerCantidad());
