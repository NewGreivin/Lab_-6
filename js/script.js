let tareas=[];

function CambiarTema() {
    const boton = document.getElementById("btnTema");
    const TemaActual = document.getElementById("temaActual");
    const tema = document.getElementById("tema");
    if (boton.innerText === "☀️") {
        boton.innerText = "🌙";
        TemaActual.innerHTML = "<strong>Oscuro</strong>";
        tema.setAttribute("href", "css/dark.css");
    } else {
        boton.innerText = "☀️";
        TemaActual.innerText = "Claro";
        tema.setAttribute("href", "css/light.css");
    }
}

function AgregarTarea(event) {
    event.preventDefault();
    const titulo = document.getElementById("titulo");
    tareas.push(titulo.value);
    titulo.value = "";
    MostrarTareas();
}

function MostrarTareas() {
    const contenedor = document.getElementById("contenedorTareas");
    contenedor.innerHTML = "";
    let tam = tareas.length;
    for (let i = 0; i < tam; i++) {
        const tarea = document.createElement("div");
        tarea.innerText = tareas[i];
        contenedor.appendChild(tarea);
    }
}


function EliminarTarea() {
    const tareas = document.getElementById("contenedorTareas");
    tareas.innerHTML = "";
}