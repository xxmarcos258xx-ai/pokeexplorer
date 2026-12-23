(() => {
  let ids = [];

  const bloque = document.createElement('section');
  bloque.innerHTML = '<h2>Mi equipo</h2><p></p><div id="equipo"></div><h3></h3><p></p>';
  document.body.append(bloque);

  const [mensaje, promedios] = bloque.querySelectorAll('p');
  const contenedor = bloque.querySelector('#equipo');
  const titulo = bloque.querySelector('h3');

  async function pedir(url, opciones) {
    const res = await fetch(url, opciones);
    const datos = res.status === 204 ? null : await res.json();
    if (!res.ok) throw new Error(datos.error);
    return datos;
  }

  async function cargarEquipo() {
    const equipo = await pedir('/api/team');
    ids = equipo.map((p) => p.id);

    contenedor.replaceChildren(...equipo.map((p) => {
      const tarjeta = crearTarjeta(p);
      const quitar = crearElemento('button', 'Quitar');
      quitar.addEventListener('click', async () => {
        try {
          await pedir(`/api/team/${p.id}`, { method: 'DELETE' });
          await cargarEquipo();
        } catch (error) {
          mensaje.textContent = error.message;
        }
      });
      tarjeta.append(quitar);
      return tarjeta;
    }));

    mensaje.textContent = `${equipo.length} de 6 Pokémon`;
    titulo.textContent = equipo.length ? 'Estadísticas promedio' : '';
    promedios.textContent = equipo.length
      ? equipo[0].estadisticas.map((s, i) => {
          const suma = equipo.reduce((total, p) => total + p.estadisticas[i].valor, 0);
          return `${s.nombre}: ${(suma / equipo.length).toFixed(1)}`;
        }).join(' | ')
      : '';
  }

  // Añade el botón del equipo junto al de favoritos
  const botonFavorito = agregarBotonFavorito;
  agregarBotonFavorito = (p) => {
    botonFavorito(p);
    const boton = crearElemento('button', 'Agregar al equipo');
    const respuesta = crearElemento('p', '');

    boton.addEventListener('click', async () => {
      try {
        await pedir('/api/team', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: p.id }),
        });
        await cargarEquipo();
        respuesta.textContent = 'Agregado al equipo';
      } catch (error) {
        respuesta.textContent = error.message;
      }
    });

    ventana.append(boton, respuesta);
  };

  cargarEquipo().catch(() => {
    mensaje.textContent = 'No se pudo cargar el equipo.';
  });
})();