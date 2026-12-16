<script>
  import { onMount } from 'svelte';
  import { navigate } from '../../lib/router.svelte.js';
  import { session, logout } from '../../lib/session.svelte.js';
  import { listarCartasAdmin, actualizarCarta } from '../../lib/cartas.js';

  let cartas = $state([]);
  let cargando = $state(true);

  async function cargar() {
    cargando = true;
    cartas = await listarCartasAdmin();
    cargando = false;
  }

  onMount(() => {
    if (!session.user || session.rol !== 'admin') {
      navigate('/acceso');
      return;
    }
    cargar();
  });

  async function cambiarEstado(carta, nuevoEstado) {
    try {
      await actualizarCarta(carta.id, { estado: nuevoEstado });
      await cargar();
    } catch (err) {
      alert('Error al cambiar estado: ' + err.message);
    }
  }

  async function cerrarSesion() {
    await logout();
    navigate('/acceso');
  }
</script>

<div class="admin-shell">
  <header class="admin-bar">
    <nav>
      <strong>Panel</strong>
      <a href="#/admin" class="activo">Cartas</a>
      <a href="#/admin/destinatarios">Destinatarios</a>
    </nav>
    <button onclick={cerrarSesion}>Cerrar sesión</button>
  </header>

  <main class="admin-main">
    <div class="acciones-top">
      <h1>Cartas</h1>
      <button class="primario" onclick={() => navigate('/admin/cartas/nueva')}>
        Nueva carta
      </button>
    </div>

    {#if cargando}
      <p>Cargando…</p>
    {:else if cartas.length === 0}
      <p>No hay cartas todavía. Crea la primera.</p>
    {:else}
      <table class="tabla">
        <thead>
          <tr>
            <th>Título</th>
            <th>Destinatario</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {#each cartas as carta}
            <tr>
              <td>{carta.titulo}</td>
              <td>
                {#if carta.destinatarios}
                  {carta.destinatarios.username} ({carta.destinatarios.nombre_real})
                {:else}
                  <em>Sin asignar</em>
                {/if}
              </td>
              <td>
                <select
                  value={carta.estado}
                  onchange={(e) => cambiarEstado(carta, e.currentTarget.value)}
                >
                  <option value="borrador">Borrador</option>
                  <option value="publicada">Publicada</option>
                  <option value="oculta">Oculta</option>
                </select>
              </td>
              <td class="acciones">
                <button onclick={() => navigate(`/admin/cartas/${carta.id}`)}>Editar</button>
                <button onclick={() => navigate(`/admin/cartas/${carta.id}/preview`)}>Previsualizar</button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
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
  .admin-bar a.activo { font-weight: 700; }
  .admin-main { max-width: 900px; margin: 0 auto; padding: 2rem 1.5rem; }
  .acciones-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
  h1 { margin: 0; font-size: 1.5rem; }
  .tabla { width: 100%; border-collapse: collapse; background: var(--blanco-calido); font-size: 0.92rem; }
  .tabla th, .tabla td { padding: 0.65rem 0.75rem; border-bottom: 1px solid rgba(26,26,26,0.08); text-align: left; }
  .acciones { display: flex; gap: 0.5rem; }
  button { padding: 0.4rem 0.75rem; cursor: pointer; border: 1px solid var(--sepia); background: transparent; color: var(--tinta); font-size: 0.85rem; }
  button.primario { background: var(--rojo); color: #fff; border-color: var(--rojo); }
  select { padding: 0.3rem; font-size: 0.85rem; }
</style>