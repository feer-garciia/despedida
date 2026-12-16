<script>
  import { router } from './lib/router.svelte.js';
  import { session } from './lib/session.svelte.js';
  import Acceso from './views/Acceso.svelte';
  import Bienvenida from './views/Bienvenida.svelte';
  import Carta from './views/Carta.svelte';
  import NoDisponible from './views/NoDisponible.svelte';
</script>

<main>
  {#if !session.ready}
    <p class="estado">Cargando…</p>
  {:else if router.path === '/' || router.path === '/acceso'}
    <Acceso />
  {:else if router.path === '/bienvenida'}
    <Bienvenida />
  {:else if router.path === '/carta'}
    <Carta />
  {:else if router.path === '/admin' || router.path.startsWith('/admin/')}
    <p class="estado">Panel de administración (pendiente Fase 3)</p>
  {:else}
    <NoDisponible />
  {/if}
</main>

<style>
  main {
    min-height: 100vh;
  }

  .estado {
    text-align: center;
    padding: 3rem 1rem;
  }
</style>