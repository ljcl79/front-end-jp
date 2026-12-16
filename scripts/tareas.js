//Referencias a objetos del DOM              


const inputTarea = document.querySelector('#tarea');
const fechaVencimiento = document.getElementById('fecha_vencimiento');
const selectResponsable = document.querySelector('#responsable');
const checkStatus = document.querySelector('#status');
const btnGuardar = document.querySelector('#btn-guardar');
const elementoTareas = document.querySelector('#lista-tareas');
const urlAPI = 'http://localhost:3000/tareas';

btnGuardar.addEventListener('click', async function () {
    const objetoTarea = JSON.stringify({
        nombre: inputTarea.value,
        responsable: selectResponsable.value,
        fecha_vencimiento: fechaVencimiento.value,
    });

    const res = await fetch(urlAPI, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: objetoTarea
    });

    inputTarea.value = '';
    selectResponsable.value = '';
    fechaVencimiento.value = '';

    await actualizarListaTareas();
});

async function eliminarTarea(id) {
    const res = await fetch(`${urlAPI}/${id}`, {
        method: 'DELETE'
    });

    if (!res.ok && res.status !== 404) {
        alert('No se pudo eliminar la tarea');
        return;
    }

    await actualizarListaTareas();
}

async function actualizarListaTareas() {

    const res = await fetch(urlAPI, {
        method: 'GET'
    });
    const listaTareas = await res.json();

    let htmlListaTareas = '';

    for (let i = 0; i < listaTareas.length; i++) {
        const finalizada = listaTareas[i]?.status === '1' ? 'background-color:red' : '';

        htmlListaTareas += `<li class="task-item" style="${finalizada}">
            <span class="task-text">${listaTareas[i].nombre}</span> - <span>[${listaTareas[i].responsable}]</span> | <span>[${listaTareas[i].fecha_vencimiento}]</span>
            <button onclick="eliminarTarea(${listaTareas[i].id});" class="btn-eliminar" type="button" aria-label="Eliminar tarea" title="Eliminar">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
            </button>
        </li>`;
    }

    elementoTareas.innerHTML = htmlListaTareas;
}

actualizarListaTareas();