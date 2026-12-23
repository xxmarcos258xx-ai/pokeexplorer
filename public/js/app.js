const catalogo = document.getElementById('catalogo');
const estado = document.getElementById('estado');
const textoPagina = document.getElementById('pagina');
const anterior = document.getElementById('anterior');
const siguiente = document.getElementById('siguiente');
let pagina = 1;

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
  estado.textContent = 'Cargando...';
  anterior.disabled = true;
  siguiente.disabled = true;

  try {
    const res = await fetch(`/api/pokemon?page=${pagina}`);
    if (!res.ok) throw new Error();

    const datos = await res.json();
    const totalPaginas = Math.ceil(datos.total / 20);

    catalogo.replaceChildren(...datos.resultados.map(crearTarjeta));
    textoPagina.textContent = `Página ${pagina} de ${totalPaginas}`;
    estado.textContent = '';
    siguiente.disabled = pagina >= totalPaginas;
  } catch {
    estado.textContent = 'No se pudieron cargar los Pokémon.';
  }

  anterior.disabled = pagina === 1;
}

anterior.addEventListener('click', () => {
  pagina--;
  cargar();
});

siguiente.addEventListener('click', () => {
  pagina++;
  cargar();
});

cargar();