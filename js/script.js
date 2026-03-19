let tareas = [];

document.addEventListener("DOMContentLoaded", function() {
    const descripcion = document.getElementById("descripcion");
    const categoria = document.getElementById("categoria");
    const btnLimpiar = document.getElementById("btnLimpiar");
    const contadorDescripcion = document.getElementById("contadorDescripcion");
    
    if (descripcion) {
        descripcion.addEventListener("input", ActualizarContador);
    }
    
    if (categoria) {
        categoria.addEventListener("change", ActualizarPrioridad);
    }
    
    if (btnLimpiar) {
        btnLimpiar.addEventListener("click", function() {
            setTimeout(() => {contadorDescripcion.innerText = "0 / 120 caracteres";}, 0);
        });
    }
});

function ActualizarContador() {
    const descripcion = document.getElementById("descripcion");
    const contadorDescripcion = document.getElementById("contadorDescripcion");
    const cantidad = descripcion.value.length;
    const maximo = descripcion.maxLength;
    
    contadorDescripcion.innerText = `${cantidad} / ${maximo} caracteres`;
}

function ActualizarPrioridad() {
    const categoria = document.getElementById("categoria").value;
    const prioridad = document.getElementById("prioridad");
    
    const reglas = {
        "Académica": "Alta",
        "Personal": "Media",
        "Recordatorio": "Baja"
    };
    
    if (reglas[categoria]) {
        prioridad.value = reglas[categoria];
    }
}

function ValidarFormulario() {
    const titulo = document.getElementById("titulo").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const prioridad = document.getElementById("prioridad").value.trim();
    
    if (titulo === "" || categoria === "" || prioridad === "") {
        alert("⚠️ Por favor, complete los campos obligatorios: Título, Categoría y Prioridad.");
        return false;
    }
    
    return true;
}

function CrearTarea() { //Crear objeto 
    const tarea = {
        titulo: document.getElementById("titulo").value.trim(),
        categoria: document.getElementById("categoria").value,
        prioridad: document.getElementById("prioridad").value,
        fechaLimite: document.getElementById("fechaLimite").value,
        estado: document.getElementById("estado").value,
        descripcion: document.getElementById("descripcion").value.trim()
    };
    return tarea;
}

function AgregarTarea(event) {
    event.preventDefault();
    
    if (!ValidarFormulario()) {
        return;
    }
    
    const nuevaTarea = CrearTarea();
    
    tareas.push(nuevaTarea);
    
    MostrarTareas();
    ActualizarContadores();
    LimpiarFormulario();
}

function MostrarTareas() {
    const contenedor = document.getElementById("contenedorTareas");
    contenedor.innerHTML = "";
    
    if (tareas.length === 0) {
        contenedor.innerHTML = '<p class="vacio">Aún no hay tareas registradas.</p>';
        return;
    }
    
    tareas.forEach((tarea, indice) => {
        const tarjetaTarea = CrearTarjetaTarea(tarea, indice);
        contenedor.appendChild(tarjetaTarea);
    });
}

function CrearTarjetaTarea(tarea, indice) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarea";
    
    if (tarea.estado === "Completada") {
        tarjeta.classList.add("completada");
    }
    
    const clasePrioridad = tarea.prioridad.toLowerCase();
    
    tarjeta.innerHTML = `
        <h3>${tarea.titulo}</h3>
        <p><strong>Descripción:</strong> ${tarea.descripcion || "Sin descripción"}</p>
        <div class="etiquetas">
            <span class="etiqueta">${tarea.categoria}</span>
            <span class="etiqueta ${clasePrioridad}">Prioridad: ${tarea.prioridad}</span>
            <span class="etiqueta">${tarea.estado}</span>
            ${tarea.fechaLimite ? `<span class="etiqueta">📅 ${tarea.fechaLimite}</span>` : ""}
        </div>
        <div class="acciones-tarea">
            <button type="button" onclick="MarcarCompletada(${indice})">
                ${tarea.estado === "Completada" ? "✓ Completada" : "Marcar como completada"}
            </button>
            <button type="button" onclick="EliminarTarea(${indice})">🗑️ Eliminar</button>
        </div>
    `;
    
    return tarjeta;
}

function MarcarCompletada(indice) {
    if (tareas[indice].estado === "Completada") {
        tareas[indice].estado = "Pendiente";
    } else {
        tareas[indice].estado = "Completada";
    }
    MostrarTareas();
    ActualizarContadores();
}

function EliminarTarea(indice) {
    if (confirm("¿Está seguro de que desea eliminar esta tarea?")) {
        tareas.splice(indice, 1);
        MostrarTareas();
        ActualizarContadores();
    }
}

function ActualizarContadores() {
    const totalTareas = tareas.length;
    const tareasCompletadas = tareas.filter(tarea => tarea.estado === "Completada").length;
    
    document.getElementById("totalTareas").innerText = totalTareas;
    document.getElementById("tareasCompletadas").innerText = tareasCompletadas;
}

function CambiarTema() {
    const boton = document.getElementById("btnTema");
    const temaActual = document.getElementById("temaActual");
    const tema = document.getElementById("tema");
    
    if (boton.innerText === "☀️") {
        boton.innerText = "🌙";
        temaActual.innerHTML = "<strong>Oscuro</strong>";
        tema.setAttribute("href", "css/dark.css");
    } else {
        boton.innerText = "☀️";
        temaActual.innerHTML = "<strong>Claro</strong>";
        tema.setAttribute("href", "css/light.css");
    }
}

function LimpiarFormulario() {
    document.getElementById("formTarea").reset();
    document.getElementById("contadorDescripcion").innerText = "0 / 120 caracteres";
    document.getElementById("prioridad").value = "";
}