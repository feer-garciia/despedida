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
  <h1>Contenido no disponible</h1>
  <p>Esta carta no está disponible en este momento.</p>

  {#if session.user}
    <button onclick={cerrarSesion}>Cerrar sesión</button>
  {:else}
    <button onclick={() => navigate('/acceso')}>Volver al acceso</button>
  {/if}
</section>

<style>
  .no-disponible {
    max-width: 480px;
    margin: 0 auto;
    padding: 4rem 1.5rem;
    text-align: center;
  }

  h1 {
    font-size: 1.4rem;
    margin-bottom: 1rem;
  }

  button {
    margin-top: 1.5rem;
    padding: 0.6rem 1.2rem;
    background: transparent;
    border: 1px solid var(--sepia);
    color: var(--sepia);
    cursor: pointer;
  }
</style>