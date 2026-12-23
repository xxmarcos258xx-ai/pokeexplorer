const BASE_URL = 'https://pokeapi.co/api/v2';
const cache = new Map();

// Consulta PokéAPI y recuerda la respuesta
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

// Devuelve solo los datos que necesita el catálogo
export async function obtenerPokemon(id) {
  const p = await consultar(`/pokemon/${id}`);

  return {
    id: p.id,
    nombre: p.name,
    imagen: p.sprites.other['official-artwork'].front_default,
    tipos: p.types.map((t) => t.type.name),
  };
}

export async function listarPokemon(pagina = 1, limite = 20) {
  const offset = (pagina - 1) * limite;
  const lista = await consultar(`/pokemon?limit=${limite}&offset=${offset}`);

  const resultados = await Promise.all(
    lista.results.map((p) => obtenerPokemon(p.name))
  );

  return { pagina, total: lista.count, resultados };
}