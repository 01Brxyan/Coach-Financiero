// Objetivo SMART
const formObjetivo = document.getElementById('formObjetivo');
const objetivoGuardadoDiv = document.getElementById('objetivoGuardado');

formObjetivo.addEventListener('submit', e => {
  e.preventDefault();
  const especifico = document.getElementById('especifico').value;
  const medible = document.getElementById('medible').value;
  const alcanzable = document.getElementById('alcanzable').value;
  const relevante = document.getElementById('relevante').value;
  const tiempo = document.getElementById('tiempo').value;

  window.localStorage.setItem('objetivo', JSON.stringify({especifico, medible, alcanzable, relevante, tiempo}));
  mostrarObjetivo();
});

function mostrarObjetivo(){
  const obj = JSON.parse(window.localStorage.getItem('objetivo'));
  if (obj) {
    objetivoGuardadoDiv.innerHTML = `
      <h3>Tu Objetivo SMART</h3>
      <p><strong>Específico:</strong> ${obj.especifico}</p>
      <p><strong>Medible:</strong> ${obj.medible}</p>
      <p><strong>Alcanzable:</strong> ${obj.alcanzable}</p>
      <p><strong>Relevante:</strong> ${obj.relevante}</p>
      <p><strong>Tiempo:</strong> ${obj.tiempo}</p>
    `;
  }
}
mostrarObjetivo();

// Simulador de Ahorro
const formSimulador = document.getElementById('formSimulador');
const resultadoSimuladorDiv = document.getElementById('resultadoSimulador');

formSimulador.addEventListener('submit', e => {
  e.preventDefault();
  const montoInicial = Number(document.getElementById('montoInicial').value);
  const aporteSemanal = Number(document.getElementById('aporteSemanal').value);
  const semanas = Number(document.getElementById('semanas').value);

  const total = montoInicial + (aporteSemanal * semanas);
  resultadoSimuladorDiv.innerHTML = `<p>En ${semanas} semanas, ahorrarías: <strong>$${total.toLocaleString()}</strong></p>`;
});

// Bitácora Emocional
const formBitacora = document.getElementById('formBitacora');
const listaBitacoraUL = document.getElementById('listaBitacora');

formBitacora.addEventListener('submit', e => {
  e.preventDefault();
  const fecha = document.getElementById('fechaBitacora').value;
  const emocion = document.getElementById('emocionBitacora').value;
  const reflexion = document.getElementById('reflexionBitacora').value;

  const entrada = { fecha, emocion, reflexion };
  let bitacora = JSON.parse(window.localStorage.getItem('bitacora')) || [];
  bitacora.push(entrada);
  window.localStorage.setItem('bitacora', JSON.stringify(bitacora));
  mostrarBitacora();
  formBitacora.reset();
});

function mostrarBitacora(){
  const bitacora = JSON.parse(window.localStorage.getItem('bitacora')) || [];
  listaBitacoraUL.innerHTML = '';
  bitacora.forEach((e, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${e.fecha}</strong> — ${e.emocion}<br>${e.reflexion}`;
    listaBitacoraUL.append(li);
  });
}
mostrarBitacora();

// Microacciones (una idea simple)
const listaMicroaccionesUL = document.getElementById('listaMicroacciones');
const btnAgregarMicroaccion = document.getElementById('agregarMicroaccion');

btnAgregarMicroaccion.addEventListener('click', () => {
  const nueva = prompt('Describe una micro-acción semanal que te comprometes a cumplir:');
  if (nueva) {
    let acciones = JSON.parse(window.localStorage.getItem('microacciones')) || [];
    acciones.push({ texto: nueva, hecho: false });
    window.localStorage.setItem('microacciones', JSON.stringify(acciones));
    mostrarMicroacciones();
  }
});

function mostrarMicroacciones(){
  let acciones = JSON.parse(window.localStorage.getItem('microacciones')) || [];
  listaMicroaccionesUL.innerHTML = '';
  acciones.forEach((a, i) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <input type="checkbox" id="accion_${i}" ${a.hecho ? 'checked' : ''}>
      <label for="accion_${i}">${a.texto}</label>
    `;
    li.querySelector('input').addEventListener('change', e => {
      a.hecho = e.target.checked;
      window.localStorage.setItem('microacciones', JSON.stringify(acciones));
    });
    listaMicroaccionesUL.append(li);
  });
}
mostrarMicroacciones();
