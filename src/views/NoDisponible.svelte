<script>
  import { navigate } from '../lib/router.svelte.js';
  import { session, logout } from '../lib/session.svelte.js';

  async function cerrarSesion() {
    sessionStorage.removeItem('welcome_pending');
    await logout();
    navigate('/acceso');
  }
</script>

<section class="no-disponible">
  <div class="hoja">
    <p class="codigo" aria-hidden="true">— ✳ —</p>
    <h1>Contenido no disponible</h1>
    <p class="texto">Esta carta no está disponible en este momento.</p>

    {#if session.user}
      <button class="btn btn-fantasma" onclick={cerrarSesion}>Cerrar sesión</button>
    {:else}
      <button class="btn btn-fantasma" onclick={() => navigate('/acceso')}>Volver al acceso</button>
    {/if}
  </div>
</section>

<style>
  .no-disponible {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 2rem 1.25rem;
  }

  .hoja {
    max-width: 440px;
    width: 100%;
    background: var(--blanco-calido);
    border-top: 3px solid var(--tinta);
    border-bottom: 1px solid var(--tinta);
    padding: 2.25rem 1.75rem;
    text-align: center;
  }

  .codigo {
    color: var(--rojo);
    letter-spacing: 0.3em;
    margin: 0 0 1rem;
  }

  h1 {
    font-family: 'Playfair Display Variable', Georgia, serif;
    font-size: 1.55rem;
    margin: 0 0 0.75rem;
  }

  .texto {
    font-family: 'Lora Variable', Georgia, serif;
    font-style: italic;
    color: var(--sepia);
    margin: 0 0 1.75rem;
  }
</style>