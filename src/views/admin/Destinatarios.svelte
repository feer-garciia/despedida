<script>
  import { onMount } from 'svelte';
  import { navigate } from '../../lib/router.svelte.js';
  import { session, logout } from '../../lib/session.svelte.js';
  import { listarDestinatarios } from '../../lib/destinatarios.js';
  import AdminBar from '../../components/AdminBar.svelte';

  let destinatarios = $state([]);
  let cargando = $state(true);

  onMount(async () => {
    if (!session.user || session.rol !== 'admin') {
      navigate('/acceso');
      return;
    }
    destinatarios = await listarDestinatarios();
    cargando = false;
  });

  async function cerrarSesion() {
    await logout();
    navigate('/acceso');
  }
</script>

<div class="admin-shell">
  <AdminBar active="destinatarios" />

  <main class="admin-main">
    <h1>Destinatarios</h1>

    {#if cargando}
      <p>Cargando…</p>
    {:else}
      <table class="editorial-table">
        <thead>
          <tr>
            <th>Usuario</th>
            <th>Nombre real</th>
            <th>Carta asignada</th>
            <th>Estado carta</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {#each destinatarios as d}
            <tr>
              <td><code>{d.username}</code></td>
              <td>{d.nombre_real}</td>
              <td>{d.carta ? d.carta.titulo : '—'}</td>
              <td>{d.carta ? d.carta.estado : '—'}</td>
              <td>
                <button class="btn" onclick={() => navigate(`/admin/destinatarios/${d.id}`)}>
                  Ver detalle
                </button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    {/if}
  </main>
</div>

<style>
  
  .admin-bar nav { display: flex; gap: 1rem; align-items: center; }
  .admin-bar a { text-decoration: none; color: var(--tinta); font-size: 0.95rem; }
  .admin-bar a.activo { font-weight: 700; }
  .admin-main { max-width: 900px; margin: 0 auto; padding: 2rem 1.5rem; }
  h1 { margin: 0 0 1.5rem; font-size: 1.5rem; }
  .editorial-table { width: 100%; border-collapse: collapse; background: var(--blanco-calido); font-size: 0.92rem; }
  .editorial-table th, .editorial-table td { padding: 0.65rem 0.75rem; border-bottom: 1px solid rgba(26,26,26,0.08); text-align: left; }
  button { padding: 0.4rem 0.75rem; cursor: pointer; border: 1px solid var(--sepia); background: transparent; color: var(--tinta); font-size: 0.85rem; }
</style>