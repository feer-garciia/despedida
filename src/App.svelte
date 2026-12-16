<script>
  import { router } from './lib/router.svelte.js';
  import { session } from './lib/session.svelte.js';
  import Acceso from './views/Acceso.svelte';
  import Bienvenida from './views/Bienvenida.svelte';
  import Carta from './views/Carta.svelte';
  import NoDisponible from './views/NoDisponible.svelte';

  import Dashboard from './views/admin/Dashboard.svelte';
  import EditorCarta from './views/admin/EditorCarta.svelte';
  import Preview from './views/admin/Preview.svelte';
  import Destinatarios from './views/admin/Destinatarios.svelte';
  import DestinatarioDetalle from './views/admin/DestinatarioDetalle.svelte';

  const adminRoute = $derived.by(() => {
    const p = router.path;
    if (p === '/admin') return { view: 'dashboard' };
    if (p === '/admin/destinatarios') return { view: 'destinatarios' };

    let m = p.match(/^\/admin\/destinatarios\/([^/]+)$/);
    if (m) return { view: 'destinatario', id: m[1] };

    m = p.match(/^\/admin\/cartas\/([^/]+)\/preview$/);
    if (m) return { view: 'preview', id: m[1] };

    m = p.match(/^\/admin\/cartas\/([^/]+)$/);
    if (m) return { view: 'editor', id: m[1] };

    return null;
  });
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
  {:else if adminRoute}
    {#if session.rol !== 'admin'}
      <section class="no-autorizado">
        <h1>Acceso restringido</h1>
        <p>Esta área es solo para administración.</p>
        <a href="#/acceso">Ir al acceso</a>
      </section>
    {:else if adminRoute.view === 'dashboard'}
      <Dashboard />
    {:else if adminRoute.view === 'editor'}
      <EditorCarta id={adminRoute.id} />
    {:else if adminRoute.view === 'preview'}
      <Preview id={adminRoute.id} />
    {:else if adminRoute.view === 'destinatarios'}
      <Destinatarios />
    {:else if adminRoute.view === 'destinatario'}
      <DestinatarioDetalle id={adminRoute.id} />
    {/if}
  {:else}
    <NoDisponible />
  {/if}
</main>

<style>
  main { min-height: 100vh; }
  .estado { text-align: center; padding: 3rem 1rem; }
  .no-autorizado {
    max-width: 480px; margin: 0 auto; padding: 4rem 1.5rem; text-align: center;
  }
</style>