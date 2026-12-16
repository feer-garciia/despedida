<script>
  import { onMount } from 'svelte';
  import { navigate } from '../lib/router.svelte.js';
  import { session, logout } from '../lib/session.svelte.js';
  import { obtenerCartaActual } from '../lib/cartas.js';
  import BWordText from '../components/BWordText.svelte';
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
  <article class="carta">
    <header class="destinatario">
      <span>{session.destinatario?.nombre_real ?? ''}</span>
    </header>

    <h1><BWordText text={carta.titulo} seed={`${carta.seed || 'default'}:t`} /></h1>

    <div class="cuerpo">
      <BWordText text={carta.cuerpo} seed={`${carta.seed || 'default'}:b`} />
    </div>

    {#if carta.cierre}
      <p class="cierre">
        <BWordText text={carta.cierre} seed={`${carta.seed || 'default'}:c`} />
      </p>
    {/if}

    {#if carta.firma}
      <p class="firma">
        <BWordText text={carta.firma} seed={`${carta.seed || 'default'}:f`} />
      </p>
    {/if}
  </article>

  <div class="pie">
    <button class="logout" onclick={cerrarSesion}>Cerrar sesión</button>
  </div>
{/if}

<style>
  .estado {
    text-align: center;
    padding: 3rem 1rem;
  }

  .carta {
    max-width: 680px;
    margin: 0 auto;
    padding: 2rem 1.5rem 1rem;
  }

  .destinatario {
    font-size: 0.9rem;
    color: var(--sepia);
    margin-bottom: 2rem;
  }

  h1 {
    font-size: 1.8rem;
    margin: 0 0 1.5rem;
    line-height: 1.3;
  }

  .cuerpo {
    line-height: 1.8;
    margin-bottom: 2rem;
  }

  .cierre {
    margin: 0 0 1rem;
    font-style: italic;
    line-height: 1.7;
  }

  .firma {
    margin: 0;
    color: var(--sepia);
    line-height: 1.7;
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