let idsFavoritos = [];

const seccion = document.createElement('section');
seccion.innerHTML = '<h2>Mis favoritos</h2><p></p><div id="favoritos"></div>';
document.body.append(seccion);

const aviso = seccion.querySelector('p');
const lista = seccion.querySelector('#favoritos');

async function cargarFavoritos() {
  try {
    const res = await fetch('/api/favorites');
    if (!res.ok) throw new Error();
    const datos = await res.json();

    idsFavoritos = datos.map((p) => p.id);
    lista.replaceChildren(...datos.map(crearTarjeta));
    aviso.textContent = datos.length ? '' : 'Todavía no tienes favoritos.';
  } catch {
    aviso.textContent = 'No se pudieron cargar los favoritos.';
  }
}

function agregarBotonFavorito(p) {
  const boton = document.createElement('button');
  const mensaje = document.createElement('p');

  const actualizar = () => {
    boton.textContent = idsFavoritos.includes(p.id)
      ? 'Quitar de favoritos'
      : 'Agregar a favoritos';
  };

  boton.addEventListener('click', async () => {
    boton.disabled = true;
    try {
      const res = idsFavoritos.includes(p.id)
        ? await fetch(`/api/favorites/${p.id}`, { method: 'DELETE' })
        : await fetch('/api/favorites', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: p.id }),
          });
      if (!res.ok) throw new Error();

      await cargarFavoritos();
      mensaje.textContent = '';
    } catch {
      mensaje.textContent = 'No se pudo actualizar.';
    }
    actualizar();
    boton.disabled = false;
  });

  actualizar();
  ventana.append(boton, mensaje);
}

lista.addEventListener('click', (evento) => {
  const tarjeta = evento.target.closest('.tarjeta');
  if (tarjeta) abrirDetalle(parseInt(tarjeta.querySelector('h3').textContent.slice(1), 10));
});

cargarFavoritos();