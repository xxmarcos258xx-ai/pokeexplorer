import * as servicio from '../services/pokeapi.service.js';

const esEnteroPositivo = (valor) => /^[1-9]\d*$/.test(valor);

export async function listar(req, res) {
  const pagina = req.query.page ?? '1';

  if (!esEnteroPositivo(pagina)) {
    return res.status(400).json({ error: 'Página inválida' });
  }

  res.json(await servicio.listarPokemon(Number(pagina)));
}

export async function consultarUno(req, res) {
  const { id } = req.params;

  if (!esEnteroPositivo(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  res.json(await servicio.obtenerPokemon(Number(id)));
}