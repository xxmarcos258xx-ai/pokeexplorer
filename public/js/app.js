const catalogo = document.getElementById('catalogo');
const estado = document.getElementById('estado');
const textoPagina = document.getElementById('pagina');
const anterior = document.getElementById('anterior');
const siguiente = document.getElementById('siguiente');
const filtros = document.getElementById('filtros');
const busqueda = document.getElementById('busqueda');
const selectorTipo = document.getElementById('tipo');

let pagina = 1;
let textoBuscado = '';
let tipoElegido = '';
let ultimaPeticion = 0;

function crearTarjeta(p) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'tarjeta';

  const imagen = document.createElement('img');
  imagen.src = p.imagen;
  imagen.alt = p.nombre;

  const nombre = document.createElement('h3');
  nombre.textContent = `#${p.id} ${p.nombre}`;

  const tipos = document.createElement('p');
  tipos.textContent = p.tipos.join(' / ');

  tarjeta.append(imagen, nombre, tipos);
  return tarjeta;
}

async function cargar() {
  const peticion = ++ultimaPeticion;
  estado.textContent = 'Cargando...';
  anterior.disabled = true;
  siguiente.disabled = true;

  try {
    const parametros = new URLSearchParams({
      page: pagina,
      search: textoBuscado,
      type: tipoElegido,
    });
    const res = await fetch(`/api/pokemon?${parametros}`);
    if (!res.ok) throw new Error();

    const datos = await res.json();
    if (peticion !== ultimaPeticion) return; // llegó tarde

    const totalPaginas = Math.max(1, Math.ceil(datos.total / 20));

    catalogo.replaceChildren(...datos.resultados.map(crearTarjeta));
    textoPagina.textContent = `Página ${pagina} de ${totalPaginas}`;
    estado.textContent = datos.total ? '' : 'No se encontraron Pokémon.';
    siguiente.disabled = pagina >= totalPaginas;
  } catch {
    if (peticion !== ultimaPeticion) return;
    catalogo.replaceChildren();
    textoPagina.textContent = '';
    estado.textContent = 'No se pudieron cargar los Pokémon.';
  }

  anterior.disabled = pagina === 1;
}

async function cargarTipos() {
  try {
    const res = await fetch('/api/types');
    if (!res.ok) throw new Error();
    const tipos = await res.json();
    selectorTipo.append(...tipos.map((t) => new Option(t, t)));
  } catch {
    selectorTipo.disabled = true;
  }
}

filtros.addEventListener('submit', (evento) => {
  evento.preventDefault(); // evita que la página se recargue
  textoBuscado = busqueda.value.trim();
  tipoElegido = selectorTipo.value;
  pagina = 1;
  cargar();
});

anterior.addEventListener('click', () => {
  pagina--;
  cargar();
});

siguiente.addEventListener('click', () => {
  pagina++;
  cargar();
});

cargarTipos();
cargar();