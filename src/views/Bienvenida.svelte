<script>
  import { onMount } from 'svelte';
  import { navigate } from '../lib/router.svelte.js';
  import { session, logout } from '../lib/session.svelte.js';

  let abriendo = $state(false);

  onMount(() => {
    if (!session.user || session.rol !== 'reader') {
      navigate('/acceso');
      return;
    }
    if (sessionStorage.getItem('welcome_pending') !== '1') {
      navigate('/carta');
    }
  });

  function abrirCarta() {
    if (abriendo) return;
    abriendo = true;

    setTimeout(() => {
      sessionStorage.removeItem('welcome_pending');
      navigate('/carta');
    }, 650);
  }

  async function cerrarSesion() {
    if (abriendo) return;
    sessionStorage.removeItem('welcome_pending');
    await logout();
    navigate('/acceso');
  }
</script>

<section class="bienvenida" class:abriendo>
  <div class="hoja">
    <div class="masthead" aria-hidden="true">
      <span class="filete"></span>
      <span class="holly">✳</span>
      <span class="filete"></span>
    </div>

    {#if session.destinatario}
      <p class="saludo">Mensaje para</p>
      <h1>{session.destinatario.nombre_real}</h1>
      <p class="texto">¿Estás list@ para leer lo que escribí para ti?</p>

      <div class="acciones">
        <button class="btn-primario" onclick={abrirCarta} disabled={abriendo}>
          {abriendo ? 'Abriendo…' : 'Abrir carta'}
        </button>
        <button class="btn btn-fantasma" onclick={cerrarSesion} disabled={abriendo}>
          Cerrar sesión
        </button>
      </div>
    {:else}
      <p class="texto">No se pudo cargar tu información.</p>
      <button class="btn btn-fantasma" onclick={cerrarSesion}>Cerrar sesión</button>
    {/if}

    <span class="barrido" aria-hidden="true"></span>
  </div>
</section>

<style>
  .bienvenida {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 2rem 1.25rem;
  }

  .hoja {
    position: relative;
    width: 100%;
    max-width: 480px;
    background: var(--blanco-calido);
    border-top: 3px solid var(--tinta);
    border-bottom: 1px solid var(--tinta);
    padding: 2.5rem 2rem;
    text-align: center;
    box-shadow: 4px 4px 0 rgba(26, 26, 26, 0.06);
    overflow: hidden;
    transition:
      transform 0.65s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.55s ease;
  }

  .abriendo .hoja {
    transform: translateY(-14px) scale(0.97);
    opacity: 0;
  }

  .barrido {
    position: absolute;
    left: 0;
    right: 0;
    top: 50%;
    height: 2px;
    background: var(--rojo);
    transform: scaleX(0);
    transform-origin: center;
    opacity: 0;
    pointer-events: none;
    transition:
      transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.2s ease;
  }

  .abriendo .barrido {
    transform: scaleX(1.1);
    opacity: 1;
  }

  .masthead {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 2rem;
  }

  .filete {
    flex: 1;
    height: 1px;
    background: var(--linea);
  }

  .holly {
    color: var(--rojo);
    font-size: 0.9rem;
  }

  .saludo {
    margin: 0;
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--sepia);
  }

  h1 {
    font-family: 'Playfair Display Variable', Georgia, serif;
    font-size: clamp(1.9rem, 6vw, 2.5rem);
    margin: 0.35rem 0 1rem;
    line-height: 1.15;
  }

  .texto {
    font-family: 'Lora Variable', Georgia, serif;
    font-style: italic;
    color: var(--sepia);
    margin: 0 0 2rem;
  }

  .acciones {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    align-items: center;
  }

  .acciones button {
    min-width: 210px;
    padding: 0.7rem 1.4rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    font-size: 0.88rem;
  }

  @media (prefers-reduced-motion: reduce) {
    .hoja,
    .barrido {
      transition: none;
    }
  }
</style>