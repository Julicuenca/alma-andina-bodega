/* =========================================================
   ALMA ANDINA · JAVASCRIPT
   1. Inicio y animaciones al scroll    5. Quiz
   2. Verificación de edad              6. Reserva: datos y precios
   3. Menú hamburguesa                  7. Reserva: calendario y horarios
   4. Filtro de vinos                   8. Reserva: datos, ticket
                                        9. Formulario de contacto
   ========================================================= */

// ---------------------------------------------------------
// 1. INICIO Y ANIMACIONES AL HACER SCROLL
// ---------------------------------------------------------
// Avisamos al CSS que JS funciona: recién ahí se ocultan los elementos animados
document.documentElement.classList.add('js');

// Formatea un número como pesos: 100000 -> "$100.000"
function pesos(numero) {
  return '$' + Math.round(numero).toLocaleString('es-AR');
}

// IntersectionObserver avisa cuando un elemento entra en la pantalla
const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visible');   // el CSS hace la animación
      // si adentro hay contadores (sección Nosotros), los animamos
      entrada.target.querySelectorAll('.contador').forEach(animarContador);
      observador.unobserve(entrada.target);      // se anima una sola vez
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.aparecer').forEach(function (el) {
  observador.observe(el);
});

// Cuenta desde 0 hasta el número de data-numero en 1,5 segundos
function animarContador(elemento) {
  const final = Number(elemento.dataset.numero);
  const duracion = 1500;
  const inicio = performance.now();   // momento en que arranca (en milisegundos)

  function paso(ahora) {
    const progreso = Math.min((ahora - inicio) / duracion, 1);  // de 0 a 1
    elemento.textContent = Math.round(final * progreso);
    if (progreso < 1) requestAnimationFrame(paso);              // sigue hasta llegar a 1
  }
  requestAnimationFrame(paso);
}

document.getElementById('anio').textContent = new Date().getFullYear();


// ---------------------------------------------------------
// 2. VERIFICACIÓN DE EDAD
// ---------------------------------------------------------
const modalEdad = document.getElementById('modalEdad');

// localStorage guarda datos en el navegador aunque se cierre la página.
// try/catch: si el navegador lo bloquea, no se rompe el resto del código.
function leerGuardado(clave) {
  try { return localStorage.getItem(clave); } catch (e) { return null; }
}
function guardar(clave, valor) {
  try { localStorage.setItem(clave, valor); } catch (e) { /* sin localStorage seguimos igual */ }
}

if (leerGuardado('mayorDeEdad') !== 'si') {
  modalEdad.showModal();   // abre el pop-up y bloquea el resto de la página
}

// Evitamos que se cierre con la tecla Esc sin responder
modalEdad.addEventListener('cancel', function (evento) {
  evento.preventDefault();
});

document.getElementById('edadSi').addEventListener('click', function () {
  guardar('mayorDeEdad', 'si');
  modalEdad.close();
});

document.getElementById('edadNo').addEventListener('click', function () {
  document.getElementById('edadTitulo').textContent = 'Te esperamos más adelante';
  document.getElementById('edadTexto').textContent = 'Este sitio es solo para mayores de 18 años.';
  document.getElementById('edadBotones').hidden = true;
});


// ---------------------------------------------------------
// 3. MENÚ HAMBURGUESA
// ---------------------------------------------------------
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

function cerrarMenu() {
  nav.classList.remove('abierto');
  menuBtn.classList.remove('abierto');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', function () {
  const abierto = nav.classList.toggle('abierto');   // toggle: pone o saca la clase
  menuBtn.classList.toggle('abierto', abierto);
  menuBtn.setAttribute('aria-expanded', abierto);
});

nav.querySelectorAll('a, button').forEach(function (elemento) {
  elemento.addEventListener('click', cerrarMenu);
});


// ---------------------------------------------------------
// 4. FILTRO DE VINOS
// ---------------------------------------------------------
const filtros = document.querySelectorAll('.filtro');
const vinos = document.querySelectorAll('.vino');

filtros.forEach(function (boton) {
  boton.addEventListener('click', function () {
    const tipo = boton.dataset.filtro;   // lee data-filtro

    filtros.forEach(function (b) { b.classList.remove('activo'); });
    boton.classList.add('activo');

    vinos.forEach(function (vino) {
      // se muestra si el filtro es "todos" o si coincide con su data-tipo
      const mostrar = tipo === 'todos' || vino.dataset.tipo === tipo;
      vino.classList.toggle('oculto', !mostrar);
    });
  });
});


// ---------------------------------------------------------
// 5. QUIZ: ¿QUÉ VINO VA CON VOS?
// ---------------------------------------------------------
// Cada opción suma 1 punto a un vino. Gana el que tenga más puntos.
const preguntas = [
  {
    texto: '¿Cuál es tu plan ideal?',
    opciones: [
      { texto: 'Asado con amigos', vino: 'malbec' },
      { texto: 'Tarde de pileta al sol', vino: 'rose' },
      { texto: 'Cena en un restaurante de comida asiática', vino: 'torrontes' },
      { texto: 'Un brindis para festejar algo', vino: 'brut' }
    ]
  },
  {
    texto: '¿Qué sabores preferís?',
    opciones: [
      { texto: 'Intensos y especiados', vino: 'malbec' },
      { texto: 'Frutales y frescos', vino: 'rose' },
      { texto: 'Florales y aromáticos', vino: 'torrontes' },
      { texto: 'Cítricos y secos', vino: 'brut' }
    ]
  },
  {
    texto: '¿Qué estación te representa?',
    opciones: [
      { texto: 'Invierno', vino: 'malbec' },
      { texto: 'Verano', vino: 'rose' },
      { texto: 'Primavera', vino: 'torrontes' },
      { texto: 'Fin de año', vino: 'brut' }
    ]
  },
  {
    texto: 'Elegí un postre',
    opciones: [
      { texto: 'Chocolate amargo', vino: 'malbec' },
      { texto: 'Frutillas con crema', vino: 'rose' },
      { texto: 'Lemon pie', vino: 'torrontes' },
      { texto: 'Macarons', vino: 'brut' }
    ]
  }
];

const resultados = {
  malbec:    { nombre: 'Malbec Reserva', color: '#7A0818', descripcion: 'Intenso y con carácter, como vos. Ciruela, violeta y un final especiado.' },
  rose:      { nombre: 'Malbec Rosé', color: '#E8A7AF', descripcion: 'Fresco y relajado. Frutilla, pomelo rosado y buena onda.' },
  torrontes: { nombre: 'Torrontés', color: '#EAD9A0', descripcion: 'Aromático y sorprendente. Flores blancas y durazno.' },
  brut:      { nombre: 'Extra Brut', color: '#F0E2B0', descripcion: 'Siempre lista para celebrar. Burbuja fina y manzana verde.' }
};

let preguntaActual = 0;
let puntos = {};

function iniciarQuiz() {
  preguntaActual = 0;
  puntos = { malbec: 0, rose: 0, torrontes: 0, brut: 0 };
  document.getElementById('quiz-caja').hidden = false;
  document.getElementById('quizResultado').hidden = true;
  mostrarPregunta();
}

function mostrarPregunta() {
  const pregunta = preguntas[preguntaActual];
  document.getElementById('quizProgreso').textContent =
    'Pregunta ' + (preguntaActual + 1) + ' de ' + preguntas.length;
  document.getElementById('quizPregunta').textContent = pregunta.texto;

  const contenedor = document.getElementById('quizOpciones');
  contenedor.innerHTML = '';   // borramos las opciones anteriores

  // Creamos un botón por cada opción
  pregunta.opciones.forEach(function (opcion) {
    const boton = document.createElement('button');
    boton.className = 'quiz__opcion';
    boton.textContent = opcion.texto;
    boton.addEventListener('click', function () {
      puntos[opcion.vino]++;   // suma un punto a ese vino
      preguntaActual++;
      if (preguntaActual < preguntas.length) {
        mostrarPregunta();
      } else {
        mostrarResultado();
      }
    });
    contenedor.append(boton);
  });
}

function mostrarResultado() {
  // Buscamos el vino con más puntos
  let ganador = 'malbec';
  for (const vino in puntos) {
    if (puntos[vino] > puntos[ganador]) ganador = vino;
  }

  const resultado = resultados[ganador];
  document.getElementById('quizVino').textContent = resultado.nombre;
  document.getElementById('quizDescripcion').textContent = resultado.descripcion;
  document.getElementById('quizCopa').style.setProperty('--liquido', resultado.color);

  document.getElementById('quiz-caja').hidden = true;
  document.getElementById('quizResultado').hidden = false;
}

document.getElementById('quizReiniciar').addEventListener('click', iniciarQuiz);
iniciarQuiz();


// ---------------------------------------------------------
// 6. RESERVA: DATOS Y PRECIOS
// ---------------------------------------------------------
const EXPERIENCIAS = {
  clasica:  { nombre: 'Degustación clásica', precio: 25000 },
  premium:  { nombre: 'Degustación premium', precio: 45000 },
  almuerzo: { nombre: 'Almuerzo maridaje', precio: 70000 }
};
const HORARIOS = ['11:00', '13:00', '15:00', '17:00'];
const CUPO_POR_HORARIO = 12;       // máximo de personas por turno
const PRECIO_TRASLADO = 15000;     // por persona
const MAX_PERSONAS = 10;

// "Estado" de la reserva: todo lo que el usuario va eligiendo
const reserva = {
  experiencia: 'clasica',
  personas: 2,
  fecha: null,     // texto "2026-12-10"
  hora: null
};

const modalReserva = document.getElementById('modalReserva');
const selectExperiencia = document.getElementById('rExperiencia');

// Todos los botones con clase "abrir-reserva" abren el pop-up
document.querySelectorAll('.abrir-reserva').forEach(function (boton) {
  boton.addEventListener('click', function () {
    // si el botón tiene data-experiencia, la dejamos elegida
    if (boton.dataset.experiencia) {
      reserva.experiencia = boton.dataset.experiencia;
      selectExperiencia.value = reserva.experiencia;
    }
    mostrarPaso(1);
    dibujarCalendario();
    modalReserva.showModal();
  });
});

document.getElementById('reservaCerrar').addEventListener('click', function () {
  modalReserva.close();
});

// Muestra solo el paso indicado (1, 2 o 3)
function mostrarPaso(numero) {
  for (let i = 1; i <= 3; i++) {
    document.getElementById('paso' + i).hidden = (i !== numero);
  }
  document.getElementById('reservaPaso').textContent = 'Paso ' + numero + ' de 3';
  // data-paso="1", "2" o "3": el CSS lo usa para pintar la barra de progreso
  modalReserva.dataset.paso = numero;
}

// Calcula el total con descuento y traslado
function calcularTotal(conTraslado) {
  const precio = EXPERIENCIAS[reserva.experiencia].precio;
  const subtotal = precio * reserva.personas;
  // Desde 6 personas: 10% de descuento
  const descuento = reserva.personas >= 6 ? subtotal * 0.10 : 0;
  const traslado = conTraslado ? PRECIO_TRASLADO * reserva.personas : 0;
  return {
    subtotal: subtotal,
    descuento: descuento,
    traslado: traslado,
    total: subtotal - descuento + traslado
  };
}

function actualizarTotal() {
  document.getElementById('totalPaso1').textContent = pesos(calcularTotal(false).total);
  // el botón "Siguiente" se habilita solo si eligió día y horario
  document.getElementById('irPaso2').disabled = !(reserva.fecha && reserva.hora);
}

selectExperiencia.addEventListener('change', function () {
  reserva.experiencia = selectExperiencia.value;
  actualizarTotal();
});

// Botones − y + de personas
function cambiarPersonas(cambio) {
  const nuevo = reserva.personas + cambio;
  if (nuevo < 1 || nuevo > MAX_PERSONAS) return;   // límite entre 1 y 10
  reserva.personas = nuevo;
  document.getElementById('rPersonas').textContent = nuevo;
  reserva.hora = null;          // con más personas puede que ese horario ya no alcance
  mostrarHorarios();
  actualizarTotal();
}
document.getElementById('menosPersonas').addEventListener('click', function () { cambiarPersonas(-1); });
document.getElementById('masPersonas').addEventListener('click', function () { cambiarPersonas(1); });


// ---------------------------------------------------------
// 7. RESERVA: CALENDARIO Y DISPONIBILIDAD
// ---------------------------------------------------------
const hoy = new Date();
hoy.setHours(0, 0, 0, 0);   // dejamos solo la fecha, sin la hora
let mesVisible = hoy.getMonth();     // 0 = enero ... 11 = diciembre
let anioVisible = hoy.getFullYear();

// Convierte año, mes y día en texto "2026-12-05" (fácil de guardar y comparar)
function fechaTexto(anio, mes, dia) {
  return anio + '-' + String(mes + 1).padStart(2, '0') + '-' + String(dia).padStart(2, '0');
}

function dibujarCalendario() {
  const contenedor = document.getElementById('dias');
  contenedor.innerHTML = '';

  // Título: "diciembre 2026"
  const primerDia = new Date(anioVisible, mesVisible, 1);
  const nombreMes = primerDia.toLocaleDateString('es-AR', { month: 'long' });
  // primera letra en mayúscula: "diciembre" -> "Diciembre 2026"
  document.getElementById('mesTitulo').textContent =
    nombreMes.charAt(0).toUpperCase() + nombreMes.slice(1) + ' ' + anioVisible;

  // getDay(): 0 = domingo, 1 = lunes... Lo pasamos a semana que empieza en lunes
  const espaciosVacios = (primerDia.getDay() + 6) % 7;
  // Truco: el día 0 del mes siguiente es el último día de este mes
  const diasDelMes = new Date(anioVisible, mesVisible + 1, 0).getDate();

  for (let i = 0; i < espaciosVacios; i++) {
    contenedor.append(document.createElement('span'));
  }

  for (let dia = 1; dia <= diasDelMes; dia++) {
    const fecha = new Date(anioVisible, mesVisible, dia);
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'dia';
    boton.textContent = dia;

    const esPasado = fecha <= hoy;             // hoy tampoco: se reserva con un día de anticipación
    const esLunes = fecha.getDay() === 1;      // los lunes la bodega está cerrada
    boton.disabled = esPasado || esLunes;
    if (esLunes) boton.title = 'Lunes cerrado';

    const texto = fechaTexto(anioVisible, mesVisible, dia);
    if (texto === reserva.fecha) boton.classList.add('elegido');

    boton.addEventListener('click', function () {
      reserva.fecha = texto;
      reserva.hora = null;
      dibujarCalendario();   // redibuja para marcar el día elegido
    });
    contenedor.append(boton);
  }

  // No se puede ir a meses anteriores al actual
  document.getElementById('mesAnterior').disabled =
    anioVisible === hoy.getFullYear() && mesVisible === hoy.getMonth();

  mostrarHorarios();
  actualizarTotal();
}

document.getElementById('mesAnterior').addEventListener('click', function () { cambiarMes(-1); });
document.getElementById('mesSiguiente').addEventListener('click', function () { cambiarMes(1); });

function cambiarMes(cambio) {
  mesVisible += cambio;
  if (mesVisible > 11) { mesVisible = 0; anioVisible++; }   // de diciembre pasa a enero
  if (mesVisible < 0) { mesVisible = 11; anioVisible--; }
  dibujarCalendario();
}

// Reservas ya hechas, guardadas en el navegador
function leerReservas() {
  const guardadas = leerGuardado('reservas');
  return guardadas ? JSON.parse(guardadas) : [];   // JSON.parse: texto -> array
}

// ¿Cuántos lugares libres quedan en una fecha y hora?
function lugaresLibres(fecha, hora) {
  // Reservas "de ejemplo": un número que depende del día y la hora,
  // para simular que otras personas ya reservaron (de 0 a 12 ocupados).
  const dia = Number(fecha.slice(8, 10));
  const indiceHora = HORARIOS.indexOf(hora);
  let ocupados = (dia * 7 + indiceHora * 5) % 13;

  // Sumamos las reservas reales hechas desde esta página
  leerReservas().forEach(function (r) {
    if (r.fecha === fecha && r.hora === hora) ocupados += r.personas;
  });

  return Math.max(CUPO_POR_HORARIO - ocupados, 0);
}

function mostrarHorarios() {
  const contenedor = document.getElementById('horarios');
  const titulo = document.getElementById('horariosTitulo');
  contenedor.innerHTML = '';

  if (!reserva.fecha) {
    titulo.textContent = 'Elegí un día para ver los horarios';
    return;
  }

  const fecha = new Date(reserva.fecha + 'T00:00');
  titulo.textContent = 'Horarios del ' +
    fecha.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });

  HORARIOS.forEach(function (hora) {
    const libres = lugaresLibres(reserva.fecha, hora);
    const alcanza = libres >= reserva.personas;   // ¿entra todo el grupo?

    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'horario';
    boton.disabled = !alcanza;
    if (hora === reserva.hora) boton.classList.add('elegido');

    const b = document.createElement('b');
    b.textContent = hora;
    const small = document.createElement('small');
    if (libres === 0) small.textContent = 'Completo';
    else if (!alcanza) small.textContent = 'Solo ' + libres + ' lugares';
    else small.textContent = '✓ ' + libres + ' lugares';
    boton.append(b, small);

    boton.addEventListener('click', function () {
      reserva.hora = hora;
      mostrarHorarios();
      actualizarTotal();
    });
    contenedor.append(boton);
  });
}


// ---------------------------------------------------------
// 8. RESERVA: DATOS PERSONALES Y TICKET
// ---------------------------------------------------------
const formReserva = document.getElementById('formReserva');
const checkTraslado = document.getElementById('rTraslado');

document.getElementById('irPaso2').addEventListener('click', function () {
  mostrarPaso(2);
  mostrarResumen(document.getElementById('resumen'));
});
document.getElementById('volverPaso1').addEventListener('click', function () { mostrarPaso(1); });
checkTraslado.addEventListener('change', function () {
  mostrarResumen(document.getElementById('resumen'));
});

// Arma la lista con el detalle de precios (se usa en el paso 2 y en el ticket)
function mostrarResumen(lista) {
  const cuenta = calcularTotal(checkTraslado.checked);
  const exp = EXPERIENCIAS[reserva.experiencia];
  const fecha = new Date(reserva.fecha + 'T00:00').toLocaleDateString('es-AR');

  const lineas = [
    [exp.nombre, reserva.personas + ' × ' + pesos(exp.precio)],
    ['Fecha y hora', fecha + ' · ' + reserva.hora + ' h'],
    ['Subtotal', pesos(cuenta.subtotal)]
  ];
  if (cuenta.descuento > 0) lineas.push(['Descuento grupo (10%)', '−' + pesos(cuenta.descuento)]);
  if (cuenta.traslado > 0) lineas.push(['Traslado', pesos(cuenta.traslado)]);
  lineas.push(['Total', pesos(cuenta.total)]);

  lista.innerHTML = '';
  lineas.forEach(function (linea) {
    const li = document.createElement('li');
    const a = document.createElement('span');
    const b = document.createElement('span');
    a.textContent = linea[0];
    b.textContent = linea[1];
    li.append(a, b);
    lista.append(li);
  });
}

// Valida un campo: pinta el borde y muestra (o borra) el mensaje de error
function validarCampo(input, esValido, mensaje) {
  const error = document.getElementById(input.id + 'Error');
  input.classList.toggle('invalido', !esValido);
  input.classList.toggle('valido', esValido);
  error.textContent = esValido ? '' : mensaje;
  return esValido;
}

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // algo@algo.algo
const REGEX_TELEFONO = /^[0-9 +()-]{8,20}$/;        // solo números, espacios y + ( ) -

formReserva.addEventListener('submit', function (evento) {
  evento.preventDefault();   // evita que la página se recargue

  const nombre = document.getElementById('rNombre');
  const email = document.getElementById('rEmail');
  const telefono = document.getElementById('rTelefono');

  const ok1 = validarCampo(nombre, nombre.value.trim().length >= 3, 'Ingresá tu nombre completo.');
  const ok2 = validarCampo(email, REGEX_EMAIL.test(email.value.trim()), 'Ingresá un email válido.');
  const ok3 = validarCampo(telefono, REGEX_TELEFONO.test(telefono.value.trim()), 'Ingresá un teléfono válido.');
  if (!ok1 || !ok2 || !ok3) return;   // si algo está mal, no seguimos

  // Guardamos la reserva para que descuente lugares en la agenda
  const reservas = leerReservas();
  reservas.push({ fecha: reserva.fecha, hora: reserva.hora, personas: reserva.personas });
  guardar('reservas', JSON.stringify(reservas));   // JSON.stringify: array -> texto

  // Ticket
  document.getElementById('ticketCodigo').textContent = generarCodigo();
  mostrarResumen(document.getElementById('ticketDetalle'));
  const titular = document.createElement('li');
  const t1 = document.createElement('span');
  const t2 = document.createElement('span');
  t1.textContent = 'Titular';
  t2.textContent = nombre.value.trim();   // textContent: el nombre nunca se interpreta como código
  titular.append(t1, t2);
  document.getElementById('ticketDetalle').prepend(titular);

  mostrarPaso(3);
});

// Código de reserva: "AA-" + 4 caracteres al azar
function generarCodigo() {
  const caracteres = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // sin 0/O ni 1/I para no confundir
  let codigo = 'AA-';
  for (let i = 0; i < 4; i++) {
    codigo += caracteres[Math.floor(Math.random() * caracteres.length)];
  }
  return codigo;
}

// Al terminar, reiniciamos todo para una próxima reserva
document.getElementById('reservaListo').addEventListener('click', function () {
  modalReserva.close();
  formReserva.reset();
  formReserva.querySelectorAll('input').forEach(function (i) { i.classList.remove('valido'); });
  reserva.fecha = null;
  reserva.hora = null;
});


// ---------------------------------------------------------
// 9. FORMULARIO DE CONTACTO (envío real por mail con Formspree)
// ---------------------------------------------------------
// El navegador no puede mandar mails solo: necesita un servidor.
// Formspree hace de servidor: recibe el mensaje y lo reenvía al correo de la bodega.
// El correo NO está en el código (queda en la cuenta de Formspree), así los bots no lo ven.
const URL_FORMULARIO = 'https://formspree.io/f/xkjbwawd';

document.getElementById('formContacto').addEventListener('submit', function (evento) {
  evento.preventDefault();   // evita que la página se recargue
  const formulario = this;
  const nombre = document.getElementById('cNombre');
  const email = document.getElementById('cEmail');
  const mensaje = document.getElementById('cMensaje');
  const trampa = document.getElementById('cTrampa');
  const exito = document.getElementById('cExito');
  const boton = formulario.querySelector('button[type="submit"]');

  const ok1 = validarCampo(nombre, nombre.value.trim().length >= 2, 'Ingresá tu nombre.');
  const ok2 = validarCampo(email, REGEX_EMAIL.test(email.value.trim()), 'Ingresá un email válido.');
  const ok3 = validarCampo(mensaje, mensaje.value.trim().length >= 10, 'El mensaje debe tener al menos 10 caracteres.');

  if (!ok1 || !ok2 || !ok3) {   // si algo está mal, no enviamos
    exito.textContent = '';
    return;
  }

  // Mientras se envía: desactivamos el botón para que no lo manden dos veces
  boton.disabled = true;
  exito.classList.remove('fallo');
  exito.textContent = 'Enviando…';

  // fetch: le manda los datos a un servidor por internet, sin recargar la página.
  fetch(URL_FORMULARIO, {
    method: 'POST',                                // POST = "te envío datos"
    headers: {
      'Content-Type': 'application/json',          // lo que mando está en formato JSON
      'Accept': 'application/json'                 // y quiero la respuesta en JSON
    },
    body: JSON.stringify({                         // objeto -> texto JSON
      nombre: nombre.value.trim(),
      email: email.value.trim(),                   // "email": Formspree lo usa para que puedas responder directo
      mensaje: mensaje.value.trim(),
      _subject: 'Nueva consulta desde la web de Alma Andina',   // asunto del mail
      _gotcha: trampa.value                        // campo trampa: si viene lleno, es un bot
    })
  })
    // .then se ejecuta cuando el servidor responde (puede tardar: por eso no es inmediato)
    .then(function (respuesta) {
      if (!respuesta.ok) throw new Error('Formspree respondió con un error');   // salta al .catch
      exito.textContent = '¡Gracias, ' + nombre.value.trim() + '! Te respondemos a la brevedad.';
      formulario.reset();
      [nombre, email, mensaje].forEach(function (c) { c.classList.remove('valido'); });
    })
    // .catch se ejecuta si algo falló: sin internet, servidor caído, error de Formspree
    .catch(function () {
      exito.classList.add('fallo');   // el CSS lo pinta de rojo
      exito.textContent = 'No se pudo enviar el mensaje. Probá de nuevo o llamanos al +54 261 555-0100.';
    })
    // .finally se ejecuta siempre al terminar, haya salido bien o mal
    .finally(function () {
      boton.disabled = false;
    });
});
