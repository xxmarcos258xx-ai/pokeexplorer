import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const CARPETA = path.join(import.meta.dirname, '../../data');
const rutaDe = (nombre) => path.join(CARPETA, `${nombre}.json`);

// Lee una lista; si el archivo aún no existe, devuelve una vacía
export async function leer(nombre) {
  try {
    const datos = JSON.parse(await readFile(rutaDe(nombre), 'utf8'));
    if (!Array.isArray(datos)) throw new Error('El archivo no contiene una lista');
    return datos;
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

export async function guardar(nombre, datos) {
  await mkdir(CARPETA, { recursive: true });
  await writeFile(rutaDe(nombre), JSON.stringify(datos, null, 2));
}