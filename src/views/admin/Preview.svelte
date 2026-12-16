<script>
  import { onMount } from 'svelte';
  import { navigate } from '../../lib/router.svelte.js';
  import { session } from '../../lib/session.svelte.js';
  import { obtenerCartaAdmin } from '../../lib/cartas.js';
  import CartaRender from '../../components/CartaRender.svelte';

  let { id } = $props();

  let carta = $state(null);
  let cargando = $state(true);

  onMount(async () => {
    if (!session.user || session.rol !== 'admin') {
      navigate('/acceso');
      return;
    }
    carta = await obtenerCartaAdmin(id);
    cargando = false;
  });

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
    <div class="bar-actions">
      <button onclick={() => navigate(`/admin/cartas/${id}`)}>Volver al editor</button>
      <button onclick={cerrarSesion}>Cerrar sesión</button>
    </div>
  </header>

  <main class="preview-wrap">
    {#if cargando}
      <p>Cargando…</p>
    {:else if !carta}
      <p>Carta no encontrada.</p>
    {:else}
      <p class="aviso">
        Previsualización · Estado actual: <strong>{carta.estado}</strong>
      </p>
      <CartaRender carta={carta} nombreReal={carta.destinatarios?.nombre_real ?? 'Destinatario'} />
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
  .bar-actions { display: flex; gap: 0.5rem; }
  .preview-wrap { padding: 1rem 0 3rem; }
  .aviso { max-width: 680px; margin: 0 auto 0.5rem; padding: 0 1.5rem; font-size: 0.85rem; color: var(--sepia); }
  button { padding: 0.4rem 0.75rem; cursor: pointer; border: 1px solid var(--sepia); background: transparent; color: var(--tinta); font-size: 0.85rem; }
</style>