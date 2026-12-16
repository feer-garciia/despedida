<script>
  import { onMount } from 'svelte';
  import { navigate } from '../lib/router.svelte.js';
  import { session, logout } from '../lib/session.svelte.js';

  onMount(() => {
    if (!session.user || session.rol !== 'reader') {
      navigate('/acceso');
      return;
    }

    // Si no viene de un login fresco, no tiene sentido la bienvenida
    if (sessionStorage.getItem('welcome_pending') !== '1') {
      navigate('/carta');
    }
  });

  function abrirCarta() {
    sessionStorage.removeItem('welcome_pending');
    navigate('/carta');
  }

  async function cerrarSesion() {
    sessionStorage.removeItem('welcome_pending');
    await logout();
    navigate('/acceso');
  }
</script>

<section class="bienvenida">
  {#if session.destinatario}
    <p class="saludo">Hola,</p>
    <h1>{session.destinatario.nombre_real}</h1>
    <p class="texto">Tienes una carta esperándote.</p>

    <div class="acciones">
      <button onclick={abrirCarta}>Abrir carta</button>
      <button class="secundario" onclick={cerrarSesion}>Cerrar sesión</button>
    </div>
  {:else}
    <p class="texto">No se pudo cargar tu información.</p>
    <button class="secundario" onclick={cerrarSesion}>Cerrar sesión</button>
  {/if}
</section>

<style>
  .bienvenida {
    max-width: 480px;
    margin: 0 auto;
    padding: 4rem 1.5rem;
    text-align: center;
  }

  .saludo {
    font-size: 1rem;
    color: var(--sepia);
    margin: 0;
  }

  h1 {
    font-size: 2rem;
    margin: 0.25rem 0 1rem;
  }

  .texto {
    margin: 0 0 2rem;
  }

  .acciones {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    align-items: center;
  }

  button {
    padding: 0.7rem 1.5rem;
    font-size: 1rem;
    cursor: pointer;
    background: var(--rojo);
    color: #fff;
    border: none;
  }

  button.secundario {
    background: transparent;
    color: var(--sepia);
    border: 1px solid var(--sepia);
  }
</style>