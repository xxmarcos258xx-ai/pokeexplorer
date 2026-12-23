const BASE_URL = 'https://pokeapi.co/api/v2';
const cache = new Map();

async function consultar(ruta) {
  if (cache.has(ruta)) return cache.get(ruta);

  const respuesta = await fetch(`${BASE_URL}${ruta}`, {
    signal: AbortSignal.timeout(10000),
  });

  if (!respuesta.ok) {
    const error = new Error('Error al consultar PokéAPI');
    error.status = respuesta.status === 404 ? 404 : 502;
    throw error;
  }

  const datos = await respuesta.json();
  cache.set(ruta, datos);
  return datos;
}

export async function obtenerPokemon(id) {
  const p = await consultar(`/pokemon/${id}`);

  return {
    id: p.id,
    nombre: p.name,
    imagen: p.sprites.other['official-artwork'].front_default,
    tipos: p.types.map((t) => t.type.name),
  };
}

// Nombres y números de todos, o de un solo tipo
async function obtenerIndice(tipo) {
  const datos = await consultar(tipo ? `/type/${tipo}` : '/pokemon?limit=100000');
  const lista = tipo ? datos.pokemon.map((e) => e.pokemon) : datos.results;

  return lista
    .map((p) => ({ nombre: p.name, id: Number(p.url.split('/').at(-2)) }))
    .filter((p) => p.id < 10000); // excluye formas alternativas
}

export async function listarPokemon(pagina = 1, limite = 20, busqueda = '', tipo = '') {
  const texto = busqueda.trim().toLowerCase();
  let indice = await obtenerIndice(tipo);

  if (texto) {
    indice = indice.filter((p) =>
      /^\d+$/.test(texto) ? p.id === Number(texto) : p.nombre.includes(texto)
    );
  }

  const inicio = (pagina - 1) * limite;
  const resultados = await Promise.all(
    indice.slice(inicio, inicio + limite).map((p) => obtenerPokemon(p.id))
  );

  return { pagina, total: indice.length, resultados };
}

export async function listarTipos() {
  const datos = await consultar('/type');

  return datos.results
    .map((t) => t.name)
    .filter((n) => !['unknown', 'shadow', 'stellar'].includes(n));
}

// Recorre la cadena evolutiva y la agrupa por etapas
function obtenerEtapas(nodo, nivel = 0, etapas = []) {
  etapas[nivel] ??= [];
  etapas[nivel].push({
    id: Number(nodo.species.url.split('/').at(-2)),
    nombre: nodo.species.name,
  });
  nodo.evolves_to.forEach((hijo) => obtenerEtapas(hijo, nivel + 1, etapas));
  return etapas;
}

export async function obtenerDetalle(id) {
  const p = await consultar(`/pokemon/${id}`);
  const especie = await consultar(p.species.url.replace(BASE_URL, ''));
  const cadena = await consultar(especie.evolution_chain.url.replace(BASE_URL, ''));

  return {
    ...(await obtenerPokemon(id)),
    altura: p.height / 10, // metros
    peso: p.weight / 10, // kilogramos
    habilidades: p.abilities.map((a) => a.ability.name),
    estadisticas: p.stats.map((s) => ({ nombre: s.stat.name, valor: s.base_stat })),
    evoluciones: obtenerEtapas(cadena.chain),
  };
}