function abrirPanel(idPanel) {
  var contenidos = document.getElementsByClassName("tabcontent");
  for (var i = 0; i < contenidos.length; i++) {
    contenidos[i].style.display = "none";
  }
  document.getElementById(idPanel).style.display = "block";
}
function abrirReceta(idReceta) {
  // Oculta todas las recetas (todas las secciones con la clase "tabcontent")
  var contenidos = document.getElementsByClassName("tabcontent");
  for (var i = 0; i < contenidos.length; i++) {
    contenidos[i].style.display = "none";
  }

  // Si se seleccionó una receta, la mostramos
  if (idReceta) {
    document.getElementById(idReceta).style.display = "block";
  }
}
function descargarReceta(idReceta) {
  var contenido = document.getElementById(idReceta).innerText;
  var blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });

  var enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(blob);
  enlace.download = idReceta + ".txt"; // El nombre del archivo

  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);
}
const btnAgregarEvento = document.getElementById('btnAgregarEvento');
const formEvento = document.getElementById('formEvento');
const listaEventos = document.getElementById('listaEventos');
const tituloForm = document.getElementById('tituloForm');

const inputNombre = document.getElementById('inputNombre');
const inputFechaInicio = document.getElementById('inputFechaInicio');
const inputFechaFin = document.getElementById('inputFechaFin');
const inputDescripcion = document.getElementById('inputDescripcion');

const btnGuardar = document.getElementById('btnGuardar');
const btnCancelar = document.getElementById('btnCancelar');

let editandoEvento = null;

btnAgregarEvento.addEventListener('click', () => {
  mostrarFormulario();
});

btnCancelar.addEventListener('click', () => {
  ocultarFormulario();
});

btnGuardar.addEventListener('click', () => {
  if (!inputNombre.value || !inputFechaInicio.value || !inputFechaFin.value) {
    alert('Por favor completa los campos obligatorios: Nombre, Fecha inicio y Fecha y hora de finalización.');
    return;
  }

  if (editandoEvento) {
    editarEvento(editandoEvento);
  } else {
    agregarEvento();
  }
  ocultarFormulario();
});

function mostrarFormulario(evento = null) {
  formEvento.style.display = 'block';

  if (evento) {
    tituloForm.textContent = 'Editar Evento';
    inputNombre.value = evento.querySelector('h3').textContent;
    inputFechaInicio.value = formatearFechaInput(evento.querySelector('p:nth-child(2)').textContent);
    inputFechaFin.value = formatearFechaHoraInput(evento.querySelector('p:nth-child(3)').textContent);
    inputDescripcion.value = evento.querySelector('p:nth-child(4)').textContent.replace('Descripción del plato: ', '');
    editandoEvento = evento;
  } else {
    tituloForm.textContent = 'Agregar Evento';
    inputNombre.value = '';
    inputFechaInicio.value = '';
    inputFechaFin.value = '';
    inputDescripcion.value = '';
    editandoEvento = null;
  }
}

function ocultarFormulario() {
  formEvento.style.display = 'none';
  editandoEvento = null;
}

function agregarEvento() {
  const eventoDiv = document.createElement('div');
  eventoDiv.className = 'evento';
  eventoDiv.innerHTML = `
    <h3>${inputNombre.value}</h3>
    <p><strong>Fecha inicio:</strong> ${inputFechaInicio.value.split('-').reverse().join('/')}</p>
    <p><strong>Fecha y hora de finalización:</strong> ${inputFechaFin.value.replace('T', ' ')}</p>
    <p><strong>Descripción del plato:</strong> ${inputDescripcion.value}</p>
    <button class="boton-editar">✏️ Editar</button>
    <button class="boton-eliminar">🗑️ Eliminar</button>
  `;

  listaEventos.appendChild(eventoDiv);
  asignarEventosBotones(eventoDiv);
}

function editarEvento(evento) {
  evento.querySelector('h3').textContent = inputNombre.value;
  evento.querySelector('p:nth-child(2)').innerHTML = `<strong>Fecha inicio:</strong> ${inputFechaInicio.value.split('-').reverse().join('/')}`;
  evento.querySelector('p:nth-child(3)').innerHTML = `<strong>Fecha y hora de finalización:</strong> ${inputFechaFin.value.replace('T', ' ')}`;
  evento.querySelector('p:nth-child(4)').textContent = `Descripción del plato: ${inputDescripcion.value}`;
}

function asignarEventosBotones(eventoDiv) {
  const btnEditar = eventoDiv.querySelector('.boton-editar');
  const btnEliminar = eventoDiv.querySelector('.boton-eliminar');

  btnEditar.addEventListener('click', () => {
    mostrarFormulario(eventoDiv);
  });

  btnEliminar.addEventListener('click', () => {
    if (confirm('¿Seguro que deseas eliminar este evento?')) {
      eventoDiv.remove();
    }
  });
}

// Asignar eventos a los botones existentes
document.querySelectorAll('#listaEventos .evento').forEach(eventoDiv => {
  asignarEventosBotones(eventoDiv);
});

// Funciones para formatear fechas
function formatearFechaInput(texto) {
  // texto ejemplo: "Fecha inicio: 10/09/2025"
  const fecha = texto.split(': ')[1];
  const partes = fecha.split('/');
  if (partes.length === 3) {
    return `${partes[2]}-${partes[1].padStart(2, '0')}-${partes[0].padStart(2, '0')}`;
  }
  return '';
}

function formatearFechaHoraInput(texto) {
  // texto ejemplo: "Fecha y hora de finalización: 2025-09-15 18:00"
  const fechaHora = texto.split(': ')[1];
  if (!fechaHora) return '';
  return fechaHora.replace(' ', 'T');
}
