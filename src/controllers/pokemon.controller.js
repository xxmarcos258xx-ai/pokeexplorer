import * as servicio from '../services/pokeapi.service.js';

const esEnteroPositivo = (valor) => /^[1-9]\d*$/.test(valor);
const esTipoValido = (valor) => /^[a-z]+$/.test(valor);

// Función común para el listado y el filtro por tipo
async function responderLista(req, res, tipo) {
  const { page = '1', search = '' } = req.query;

  if (!esEnteroPositivo(page)) {
    return res.status(400).json({ error: 'Página inválida' });
  }
  if (typeof search !== 'string' || search.length > 30) {
    return res.status(400).json({ error: 'Búsqueda inválida' });
  }
  if (tipo && !esTipoValido(tipo)) {
    return res.status(400).json({ error: 'Tipo inválido' });
  }

  res.json(await servicio.listarPokemon(Number(page), 20, search, tipo));
}

export async function listar(req, res) {
  await responderLista(req, res, req.query.type ?? '');
}

export async function filtrarPorTipo(req, res) {
  await responderLista(req, res, req.params.name);
}

export async function tipos(req, res) {
  res.json(await servicio.listarTipos());
}

export async function consultarUno(req, res) {
  const { id } = req.params;

  if (!esEnteroPositivo(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  res.json(await servicio.obtenerPokemon(Number(id)));
}