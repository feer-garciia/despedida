<script>
  import { onMount } from 'svelte';
  import { navigate } from '../../lib/router.svelte.js';
  import { session } from '../../lib/session.svelte.js';
  import { listarDestinatarios } from '../../lib/destinatarios.js';
  import { obtenerCartaAdmin, crearCarta, actualizarCarta, eliminarCarta } from '../../lib/cartas.js';

  let { id } = $props(); // 'nueva' o uuid

  let titulo = $state('');
  let cuerpo = $state('');
  let cierre = $state('');
  let firma = $state('');
  let destinatarioId = $state('');
  let estado = $state('borrador');

  let destinatarios = $state([]);
  let cargando = $state(true);
  let guardando = $state(false);
  let mensaje = $state('');
  let errorMsg = $state('');

  const esNueva = $derived(id === 'nueva');

  onMount(async () => {
    if (!session.user || session.rol !== 'admin') {
      navigate('/acceso');
      return;
    }

    destinatarios = await listarDestinatarios();

    if (!esNueva) {
      const carta = await obtenerCartaAdmin(id);
      if (!carta) {
        navigate('/admin');
        return;
      }
      titulo = carta.titulo;
      cuerpo = carta.cuerpo;
      cierre = carta.cierre;
      firma = carta.firma;
      destinatarioId = carta.destinatario_id ?? '';
      estado = carta.estado;
    }
    cargando = false;
  });

  async function guardar() {
    errorMsg = '';
    mensaje = '';
    guardando = true;

    try {
      const datos = {
        titulo: titulo.trim(),
        cuerpo,
        cierre: cierre.trim(),
        firma: firma.trim(),
        destinatario_id: destinatarioId || null,
        estado,
      };

      if (esNueva) {
        const nueva = await crearCarta(datos);
        navigate(`/admin/cartas/${nueva.id}`);
      } else {
        await actualizarCarta(id, datos);
        mensaje = 'Cambios guardados.';
      }
    } catch (err) {
      errorMsg = err.message || 'No se pudo guardar.';
    } finally {
      guardando = false;
    }
  }

  async function borrar() {
    if (!confirm('¿Eliminar esta carta definitivamente?')) return;
    try {
      await eliminarCarta(id);
      navigate('/admin');
    } catch (err) {
      errorMsg = err.message || 'No se pudo eliminar.';
    }
  }

  async function cerrarSesion() {
    const { logout } = await import('../../lib/session.svelte.js');
    await logout();
    navigate('/acceso');
  }
</script>

<div class="admin-shell">
  <header class="admin-bar">
    <nav>
      <strong>Panel</strong>
      <a href="#/admin">Cartas</a>
      <a href="#/admin/destinatarios">Destinatarios</a>
    </nav>
    <button onclick={cerrarSesion}>Cerrar sesión</button>
  </header>

  <main class="admin-main">
    <h1>{esNueva ? 'Nueva carta' : 'Editar carta'}</h1>

    {#if cargando}
      <p>Cargando…</p>
    {:else}
      <form class="form" onsubmit={(e) => { e.preventDefault(); guardar(); }}>
        <label>
          Título
          <input type="text" bind:value={titulo} required />
        </label>

        <label>
          Cuerpo (puedes usar saltos de línea y párrafos; el render B-word se aplica automáticamente)
          <textarea rows="12" bind:value={cuerpo} required></textarea>
        </label>

        <div class="fila">
          <label>
            Cierre
            <input type="text" bind:value={cierre} />
          </label>
          <label>
            Firma
            <input type="text" bind:value={firma} />
          </label>
        </div>

        <div class="fila">
          <label>
            Destinatario
            <select bind:value={destinatarioId}>
              <option value="">Sin asignar</option>
              {#each destinatarios as d}
                <option value={d.id}>
                  {d.username} — {d.nombre_real}
                </option>
              {/each}
            </select>
          </label>

          <label>
            Estado
            <select bind:value={estado}>
              <option value="borrador">Borrador</option>
              <option value="publicada">Publicada</option>
              <option value="oculta">Oculta</option>
            </select>
          </label>
        </div>

        {#if mensaje}<p class="ok">{mensaje}</p>{/if}
        {#if errorMsg}<p class="error">{errorMsg}</p>{/if}

        <div class="acciones">
          <button type="submit" class="primario" disabled={guardando}>
            {guardando ? 'Guardando…' : 'Guardar'}
          </button>

          {#if !esNueva}
            <button type="button" onclick={() => navigate(`/admin/cartas/${id}/preview`)}>
              Previsualizar
            </button>
            <button type="button" class="peligro" onclick={borrar}>
              Eliminar
            </button>
          {/if}

          <button type="button" onclick={() => navigate('/admin')}>Volver</button>
        </div>
      </form>
    {/if}
  </main>
</div>

<style>
  .admin-shell { min-height: 100vh; background: var(--crema); }
  .admin-bar {
    display: flex; justify-content: space-between; align-items: center;
    padding: 0.75rem 1.5rem; background: var(--blanco-calido);
    border-bottom: 1px solid rgba(26,26,26,0.1);
  }
  .admin-bar nav { display: flex; gap: 1rem; align-items: center; }
  .admin-bar a { text-decoration: none; color: var(--tinta); font-size: 0.95rem; }
  .admin-main { max-width: 900px; margin: 0 auto; padding: 2rem 1.5rem; }
  h1 { margin: 0 0 1.5rem; font-size: 1.5rem; }
  .form { display: flex; flex-direction: column; gap: 1rem; }
  .fila { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  @media (max-width: 640px) { .fila { grid-template-columns: 1fr; } }
  label { display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.9rem; }
  input, textarea, select {
    padding: 0.55rem; font-size: 0.95rem; border: 1px solid #bbb;
    background: #fff; color: var(--tinta); font-family: inherit;
  }
  textarea { resize: vertical; line-height: 1.5; }
  .acciones { display: flex; gap: 0.75rem; margin-top: 0.5rem; flex-wrap: wrap; }
  button { padding: 0.55rem 1rem; cursor: pointer; border: 1px solid var(--sepia); background: transparent; color: var(--tinta); font-size: 0.9rem; }
  button.primario { background: var(--rojo); color: #fff; border-color: var(--rojo); }
  button.peligro { border-color: var(--rojo); color: var(--rojo); }
  .ok { color: #2E4A3A; margin: 0; }
  .error { color: var(--rojo); margin: 0; }
</style>