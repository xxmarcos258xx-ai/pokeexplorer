# PokéExplorer

Aplicación web para explorar, buscar y gestionar Pokémon usando PokéAPI.

## Funciones
- Catálogo de 20 Pokémon por página
- Búsqueda por nombre o número y filtro por tipo
- Detalle con estadísticas y cadena evolutiva
- Favoritos
- Equipo de hasta 6, sin duplicados, con estadísticas promedio
- Caché en memoria para reducir consultas a PokéAPI

## Instalación
Requiere Node.js 22 o superior y Git.

```bash
git clone https://github.com/xxmarcos258xx-ai/pokeexplorer.git
cd pokeexplorer
npm install
node server.js
```

Abrir http://localhost:3000

## Arquitectura
Navegador → rutas → controladores → servicios → PokéAPI o archivos JSON

- `public/`: frontend (HTML, CSS y JavaScript)
- `src/routes/`: direcciones de la API
- `src/controllers/`: validación y respuestas
- `src/services/`: consultas a PokéAPI y lectura o escritura de JSON
- `data/`: favoritos y equipo (se crea automáticamente)

El frontend usa `fetch` para consultar su propio backend, nunca PokéAPI directamente. Las imágenes se cargan desde las direcciones que entrega PokéAPI.

## API
| Método | Endpoint | Función |
|---|---|---|
| GET | /api/pokemon | Listar (page, search, type) |
| GET | /api/pokemon/:id | Detalle |
| GET | /api/types | Listar tipos |
| GET | /api/types/:name | Filtrar por tipo |
| GET, POST | /api/favorites | Listar y agregar favoritos |
| DELETE | /api/favorites/:id | Eliminar favorito |
| GET, POST | /api/team | Listar y agregar al equipo |
| DELETE | /api/team/:id | Quitar del equipo |

## Herramientas
Desarrollado con ayuda de Claude como asistente de programación.