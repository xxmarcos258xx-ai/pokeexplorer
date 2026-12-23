import { leer, guardar } from '../services/almacenamiento.service.js';
import { obtenerPokemon } from '../services/pokeapi.service.js';

// Sirve para favoritos y, después, para el equipo
export function crearColeccion(nombre, limite = Infinity) {
  let cola = Promise.resolve();

  // Hace los cambios de uno en uno para no perder datos
  const enTurno = (tarea) => {
    const resultado = cola.then(tarea);
    cola = resultado.catch(() => {});
    return resultado;
  };

  return {
    async listar(req, res) {
      const ids = await leer(nombre);
      res.json(await Promise.all(ids.map((id) => obtenerPokemon(id))));
    },

    async agregar(req, res) {
      const id = req.body?.id;

      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ error: 'ID inválido' });
      }

      const pokemon = await obtenerPokemon(id); // comprueba que exista

      await enTurno(async () => {
        const ids = await leer(nombre);

        if (ids.includes(id)) {
          return res.status(409).json({ error: 'Ese Pokémon ya está en la lista' });
        }
        if (ids.length >= limite) {
          return res.status(409).json({ error: `Máximo ${limite} Pokémon` });
        }

        await guardar(nombre, [...ids, id]);
        res.status(201).json(pokemon);
      });
    },

    async eliminar(req, res) {
      const id = Number(req.params.id);

      await enTurno(async () => {
        const ids = await leer(nombre);

        if (!ids.includes(id)) {
          return res.status(404).json({ error: 'No está en la lista' });
        }

        await guardar(nombre, ids.filter((guardado) => guardado !== id));
        res.status(204).end();
      });
    },
  };
}