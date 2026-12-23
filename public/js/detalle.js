const ventana = document.createElement('dialog');
document.body.append(ventana);
let peticionDetalle = 0;

function crearElemento(etiqueta, texto) {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  return elemento;
}

function botonCerrar() {
  const boton = crearElemento('button', 'Cerrar');
  boton.addEventListener('click', () => ventana.close());
  return boton;
}

function mostrarDetalle(p) {
  const imagen = document.createElement('img');
  imagen.src = p.imagen;
  imagen.alt = p.nombre;
  imagen.width = 200;

  const estadisticas = document.createElement('ul');
  estadisticas.append(
    ...p.estadisticas.map((s) => crearElemento('li', `${s.nombre}: ${s.valor}`))
  );

  const cadena = p.evoluciones
    .map((etapa) => etapa.map((e) => e.nombre).join(' / '))
    .join(' → ');

  ventana.replaceChildren(
    botonCerrar(),
    crearElemento('h2', `#${p.id} ${p.nombre}`),
    imagen,
    crearElemento('p', `Tipos: ${p.tipos.join(', ')}`),
    crearElemento('p', `Altura: ${p.altura} m | Peso: ${p.peso} kg`),
    crearElemento('p', `Habilidades: ${p.habilidades.join(', ')}`),
    crearElemento('h3', 'Estadísticas'),
    estadisticas,
    crearElemento('h3', 'Cadena evolutiva'),
    crearElemento('p', cadena)
  );
}

async function abrirDetalle(id) {
  const peticion = ++peticionDetalle;
  ventana.replaceChildren(crearElemento('p', 'Cargando...'));
  ventana.showModal();

  try {
    const res = await fetch(`/api/pokemon/${id}`);
    if (!res.ok) throw new Error();
    const datos = await res.json();
    if (peticion === peticionDetalle) mostrarDetalle(datos);
  } catch {
    if (peticion !== peticionDetalle) return;
    ventana.replaceChildren(
      crearElemento('p', 'No se pudo cargar el detalle.'),
      botonCerrar()
    );
  }
}

// catalogo ya existe en app.js
catalogo.addEventListener('click', (evento) => {
  const tarjeta = evento.target.closest('.tarjeta');
  if (!tarjeta) return;
  abrirDetalle(parseInt(tarjeta.querySelector('h3').textContent.slice(1), 10));
});