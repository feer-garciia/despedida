<script>
  import { onMount } from 'svelte';
  import { navigate } from '../lib/router.svelte.js';
  import { session, logout } from '../lib/session.svelte.js';
  import { obtenerCartaActual } from '../lib/cartas.js';
  import CartaRender from '../components/CartaRender.svelte';
  import NoDisponible from './NoDisponible.svelte';

  let cargando = $state(true);
  let carta = $state(null);

  onMount(async () => {
    if (!session.user || session.rol !== 'reader') {
      navigate('/acceso');
      return;
    }
    carta = await obtenerCartaActual();
    cargando = false;
  });

  async function cerrarSesion() {
    sessionStorage.removeItem('welcome_pending');
    await logout();
    navigate('/acceso');
  }
</script>

{#if cargando}
  <p class="estado">Cargando…</p>
{:else if !carta}
  <NoDisponible />
{:else}
  <CartaRender carta={carta} nombreReal={session.destinatario?.nombre_real ?? ''} />

  <div class="pie">
    <button class="logout" onclick={cerrarSesion}>Cerrar sesión</button>
  </div>
{/if}

<style>
  .estado {
    text-align: center;
    padding: 3rem 1rem;
  }

  .pie {
    max-width: 680px;
    margin: 0 auto;
    padding: 0 1.5rem 3rem;
    text-align: right;
  }

  .logout {
    background: transparent;
    border: 1px solid var(--sepia);
    color: var(--sepia);
    padding: 0.4rem 0.9rem;
    font-size: 0.85rem;
    cursor: pointer;
  }
</style>