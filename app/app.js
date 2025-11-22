// Modelo de indicadores (ajusta textos y rutas de imagen/video)
const indicadores = [
  {
    id: 1,
    nombre: "Conectividad entre el paisaje y el agrosistema",
    clave: "conectividad",
    imagen: "assets/img/conectividad.jpg",      // puedes exportar desde tu PDF
    video: "assets/media/conectividad.mp4",
    descripcion: "Mide si la finca tiene árboles, monte, cercas vivas o bosques que se conectan con el paisaje alrededor.",
    niveles: [
      "No hay arbolitos ni monte, todo es pelado.",
      "Hay unos pocos árboles o monte, pero lejos de los cultivos.",
      "Hay arbolitos o monte cerca de los cultivos.",
      "Hay buena cantidad de árboles o cercas vivas alrededor de los cultivos.",
      "La finca está bien arbolada y conectada con el paisaje natural."
    ]
  },
  {
    id: 2,
    nombre: "Manejo de residuos sólidos",
    clave: "residuos",
    imagen: "assets/img/residuos.png",
    video: "assets/media/residuos.mp4",
    descripcion: "Evalúa si se separan los residuos y se aprovechan los orgánicos para abonos.",
    niveles: [
      "Se quema la basura o se tira al lote o al agua.",
      "No se tira al agua, pero igual no se separa ni se aprovecha.",
      "Se separa un poco la basura; algunos residuos se entierran.",
      "Se separan residuos y se hace manejo más ordenado.",
      "Se separa todo y lo orgánico se usa para compost, humus u otros abonos."
    ]
  },
  {
    id: 3,
    nombre: "Autosuficiencia alimentaria familiar",
    clave: "autosuficiencia",
    imagen: "assets/img/autosuficiencia.png",
    video: "assets/media/autosuficiencia.mp4",
    descripcion: "Mide qué tanto alimento para la familia se produce en la misma finca.",
    niveles: [
      "Todo lo que se come se compra.",
      "Solo una parte muy pequeña de la comida viene de la finca.",
      "Una parte importante de la comida sale de la finca.",
      "La mitad de la comida viene de la finca, variada y nutritiva.",
      "Casi toda la comida se produce en la finca, sana y de acuerdo a la cultura local."
    ]
  },
  {
    id: 4,
    nombre: "Gestión del conocimiento agroecológico",
    clave: "conocimiento",
    imagen: "assets/img/conocimiento.png",
    video: "assets/media/conocimiento.mp4",
    descripcion: "Mide si la familia aprende, investiga y comparte sobre agroecología.",
    niveles: [
      "Nadie se mete con el tema, no hay interés.",
      "Alguien ayuda en la finca, pero sin aprender ni enseñar.",
      "Alguien participa en giras o talleres, pero sin aplicar mucho.",
      "Alguien aprende, investiga, ajusta prácticas y comparte con vecinos.",
      "La familia es faro agroecológico: aprende, investiga y enseña a la comunidad."
    ]
  },
  {
    id: 5,
    nombre: "Diversidad de cultivos",
    clave: "cultivos",
    imagen: "assets/img/cultivos.png",
    video: "assets/media/cultivos.mp4",
    descripcion: "Observa cuántos cultivos distintos tiene la finca y cómo se combinan.",
    niveles: [
      "Solo hay un cultivo (o ninguno) en la finca.",
      "Hay dos cultivos, pero separados.",
      "Hay tres cultivos, con rotación o asocio.",
      "Hay varios cultivos en asocio, policultivos o intercalados.",
      "Hay cuatro o más cultivos distintos, asociados y bien manejados."
    ]
  },
  {
    id: 6,
    nombre: "Diversidad de animales",
    clave: "animales",
    imagen: "assets/img/animales.png",
    video: "assets/media/animales.mp4",
    descripcion: "Mide cuántas especies animales se crían y con qué usos.",
    niveles: [
      "No se crían animales.",
      "Solo una especie de animal, con pocos usos.",
      "Dos especies, pero con poco número o un solo uso.",
      "Tres especies con buen número de animales y varios usos.",
      "Más de tres especies, con diferentes razas y varios usos (alimento, abono, venta, etc.)."
    ]
  },
  {
    id: 7,
    nombre: "Integración entre animales y cultivos",
    clave: "integracion",
    imagen: "assets/img/integracion.png",
    video: "assets/media/integracion.mp4",
    descripcion: "Revisa si los animales comen lo que se produce en la finca y si su estiércol se aprovecha.",
    niveles: [
      "La comida de los animales se compra y el estiércol se desperdicia.",
      "Una parte pequeña de la comida la produce la finca; a veces se usa el estiércol.",
      "Más o menos la mitad de la comida la produce la finca; a veces se usa el estiércol.",
      "Casi toda la comida la produce la finca y se usa el estiércol como abono.",
      "Toda la comida de los animales es de la finca y todo el estiércol se vuelve abono."
    ]
  },
  {
    id: 8,
    nombre: "Manejo de suelo",
    clave: "suelo",
    imagen: "assets/img/suelo.png",
    video: "assets/media/suelo.mp4",
    descripcion: "Valora si se cuida el suelo con prácticas de conservación y materia orgánica.",
    niveles: [
      "No se hacen prácticas de cuidado del suelo ni se aplica materia orgánica.",
      "Se hace una práctica de conservación, pero sin materia orgánica.",
      "Se hacen dos prácticas y se aplica materia orgánica de vez en cuando.",
      "Se hacen dos prácticas y se aplica materia orgánica de forma permanente.",
      "Se hacen varias prácticas y se aplica materia orgánica de forma constante."
    ]
  },
  {
    id: 9,
    nombre: "Producción de insumos en la finca",
    clave: "insumos",
    imagen: "assets/img/insumos.png",
    video: "assets/media/insumos.mp4",
    descripcion: "Evalúa qué tanto se producen abonos y biopreparados dentro de la finca.",
    niveles: [
      "Todo se compra: fertilizantes, venenos, etc.",
      "Se compra casi todo, se hacen pocos preparados en la finca.",
      "La mitad se compra y la otra mitad se prepara en la finca.",
      "Se compra solo una parte pequeña; la mayoría se produce en la finca.",
      "Todos los insumos se preparan en la finca (abonos, bioles, caldos, etc.)."
    ]
  },
  {
    id: 10,
    nombre: "Producción y custodia de semillas criollas y nativas",
    clave: "semillas",
    imagen: "assets/img/semillas.png",
    video: "assets/media/semillas.mp4",
    descripcion: "Revisa si se guardan, producen e intercambian semillas propias.",
    niveles: [
      "Toda la semilla se compra, no se guardan semillas propias.",
      "Se guardan algunas pocas semillas criollas, pero casi todo se compra.",
      "Se guardan varias semillas criollas, aunque todavía se compra parte.",
      "Se guardan y se intercambian semillas criollas, se compra muy poco.",
      "La familia es guardiana de semillas: produce, guarda e intercambia sin depender de empresas."
    ]
  }
];

// Estado simple
let indicadorActual = null;
let nivelSeleccionado = null;

// Referencias DOM
const pantallaPortada = document.getElementById("pantalla-portada");
const pantallaIndicadores = document.getElementById("pantalla-indicadores");
const pantallaIndicador = document.getElementById("pantalla-indicador");

const btnEntrar = document.getElementById("btn-entrar");
const btnVolverPortada = document.getElementById("btn-volver-portada");
const btnVolverLista = document.getElementById("btn-volver-lista");

const listaIndicadores = document.getElementById("lista-indicadores");

const tituloIndicador = document.getElementById("titulo-indicador");
const imgIndicador = document.getElementById("img-indicador");
const descIndicador = document.getElementById("descripcion-indicador");
const videoIndicador = document.getElementById("video-indicador");
const videoSource = document.getElementById("video-source");
const contNiveles = document.getElementById("opciones-niveles");

const luzRoja = document.getElementById("luz-roja");
const luzAmarilla = document.getElementById("luz-amarilla");
const luzVerde = document.getElementById("luz-verde");
const mensajeRecomendacion = document.getElementById("mensaje-recomendacion");

function mostrarPantalla(pantalla) {
  [pantallaPortada, pantallaIndicadores, pantallaIndicador].forEach(p => {
    p.classList.remove("pantalla-activa");
  });
  pantalla.classList.add("pantalla-activa");
}

// Llenar menú de indicadores
function cargarListaIndicadores() {
  listaIndicadores.innerHTML = "";
  indicadores.forEach(ind => {
    const card = document.createElement("article");
    card.className = "card-indicador";

    const title = document.createElement("h2");
    title.textContent = ind.nombre;

    const desc = document.createElement("p");
    desc.textContent = ind.descripcion;

    const btnVer = document.createElement("button");
    btnVer.textContent = "Ver indicador";
    btnVer.onclick = () => abrirIndicador(ind.id);

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(btnVer);
    listaIndicadores.appendChild(card);
  });
}

function abrirIndicador(id) {
  indicadorActual = indicadores.find(i => i.id === id);
  nivelSeleccionado = null;

  if (!indicadorActual) return;

  tituloIndicador.textContent = indicadorActual.nombre;
  imgIndicador.src = indicadorActual.imagen;
  imgIndicador.alt = indicadorActual.nombre;
  descIndicador.textContent = indicadorActual.descripcion;
  videoSource.src = indicadorActual.video;
  videoIndicador.load();

  // construir botones de niveles
  contNiveles.innerHTML = "";
  indicadorActual.niveles.forEach((texto, index) => {
    const btn = document.createElement("button");
    btn.className = "btn-nivel";
    btn.textContent = `${index + 1}. ${texto}`;
    btn.onclick = () => seleccionarNivel(index + 1, btn);
    contNiveles.appendChild(btn);
  });

  // reset semáforo
  actualizarSemaforo(null);
  mensajeRecomendacion.textContent = "";
  mostrarPantalla(pantallaIndicador);
}

function seleccionarNivel(nivel, btn) {
  nivelSeleccionado = nivel;

  // marcar botón
  const todos = document.querySelectorAll(".btn-nivel");
  todos.forEach(b => b.classList.remove("seleccionado"));
  btn.classList.add("seleccionado");

  actualizarSemaforo(nivelSeleccionado);
}

function actualizarSemaforo(nivel) {
  [luzRoja, luzAmarilla, luzVerde].forEach(l => l.classList.add("apagada"));
  if (nivel === null) return;

  if (nivel === 1 || nivel === 2) {
    luzRoja.classList.remove("apagada");
    mensajeRecomendacion.textContent = "Semáforo en rojo: hay que hacer cambios fuertes en este indicador.";
  } else if (nivel === 3) {
    luzAmarilla.classList.remove("apagada");
    mensajeRecomendacion.textContent = "Semáforo en amarillo: va en camino, pero puede mejorar.";
  } else if (nivel === 4 || nivel === 5) {
    luzVerde.classList.remove("apagada");
    mensajeRecomendacion.textContent = "Semáforo en verde: la finca va muy bien en este indicador, puede servir de ejemplo.";
  }
}

// Eventos de navegación
btnEntrar.addEventListener("click", () => {
  cargarListaIndicadores();
  mostrarPantalla(pantallaIndicadores);
});

btnVolverPortada.addEventListener("click", () => {
  mostrarPantalla(pantallaPortada);
});

btnVolverLista.addEventListener("click", () => {
  mostrarPantalla(pantallaIndicadores);
});

// PWA básico (opcional)
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js").catch(console.error);
}
