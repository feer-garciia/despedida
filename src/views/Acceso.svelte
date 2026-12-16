<script>
  import { onMount } from 'svelte';
  import { router, navigate } from '../lib/router.svelte.js';
  import { signInWithUsername, getRol } from '../lib/auth.js';
  import { session, applySession, logout } from '../lib/session.svelte.js';

  let username = $state('');
  let password = $state('');
  let errorMsg = $state('');
  let cargando = $state(false);

  onMount(() => {
    if (router.params?.u) {
      username = router.params.u;
    }

    if (session.ready && session.user) {
      if (session.rol === 'admin') navigate('/admin');
      else if (session.rol === 'reader') navigate('/carta');
    }
  });

  async function handleSubmit(e) {
    e.preventDefault();
    errorMsg = '';
    cargando = true;

    try {
      const authSession = await signInWithUsername(username.trim(), password);
      const rol = await getRol();

      if (rol === 'admin') {
        await applySession(authSession);
        navigate('/admin');
        return;
      }

      await applySession(authSession);
      sessionStorage.setItem('welcome_pending', '1');
      navigate('/bienvenida');
    } catch (err) {
      errorMsg = err.message || 'Usuario o contraseña incorrectos.';
    } finally {
      cargando = false;
    }
  }
</script>

<section class="portada">
  <div class="marco">
    <div class="masthead" aria-hidden="true">
      <span class="filete"></span>
      <span class="marca"><span class="holly">✳</span> Edición especial <span class="holly">✳</span></span>
      <span class="filete"></span>
    </div>

    <h1>¿Sabes qué te está <br />esperando aquí dentro?</h1>
    <p class="bajada">La contraseña esta en tu tarjeta</p>

    <form onsubmit={handleSubmit}>
      <label>
        <span>Usuario</span>
        <input
          type="text"
          bind:value={username}
          autocomplete="username"
          required
          disabled={cargando}
        />
      </label>

      <label>
        <span>Contraseña</span>
        <input
          type="password"
          bind:value={password}
          autocomplete="current-password"
          required
          disabled={cargando}
        />
      </label>

      {#if errorMsg}
        <p class="error" role="alert">{errorMsg}</p>
      {/if}

      <button type="submit" class="btn-primario" disabled={cargando}>
        {cargando ? 'Ingresando…' : 'Ingresar'}
      </button>
    </form>
  </div>
</section>

<style>
  .portada {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 2rem 1.25rem;
  }

  .marco {
    width: 100%;
    max-width: 440px;
    background: var(--blanco-calido);
    border-top: 3px solid var(--tinta);
    border-bottom: 1px solid var(--tinta);
    padding: 2rem 1.75rem 2.25rem;
    box-shadow: 4px 4px 0 rgba(26, 26, 26, 0.06);
  }

  .masthead {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 1.5rem;
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--sepia);
  }

  .filete {
    flex: 1;
    height: 1px;
    background: var(--linea);
  }

  .marca {
    white-space: nowrap;
  }

  .holly {
    color: var(--rojo);
  }

  h1 {
    font-family: 'Playfair Display Variable', Georgia, serif;
    font-size: clamp(1.75rem, 6vw, 2.2rem);
    line-height: 1.15;
    margin: 0 0 0.5rem;
    text-align: center;
  }

  .bajada {
    text-align: center;
    font-family: 'Lora Variable', Georgia, serif;
    font-style: italic;
    font-size: 0.95rem;
    color: var(--sepia);
    margin: 0 0 1.75rem;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--sepia);
  }

  input {
    padding: 0.65rem 0.75rem;
    font-size: 1rem;
    border: 1px solid var(--tinta);
    background: #fff;
    color: var(--tinta);
    text-transform: none;
    letter-spacing: normal;
  }

  input:focus {
    outline: 2px solid var(--rojo);
    outline-offset: 1px;
  }

  button {
    margin-top: 0.4rem;
    padding: 0.75rem;
    font-size: 0.95rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .error {
    color: var(--rojo);
    font-size: 0.86rem;
    margin: 0;
    text-align: center;
  }
</style>