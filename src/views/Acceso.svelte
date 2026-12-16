<script>
    import { onMount } from "svelte";
    import { router, navigate } from "../lib/router.svelte.js";
    import { signInWithUsername, getRol } from "../lib/auth.js";
    import { session, applySession, logout } from "../lib/session.svelte.js";

    let username = $state("");
    let password = $state("");
    let errorMsg = $state("");
    let cargando = $state(false);

    onMount(() => {
        if (router.params?.u) {
            username = router.params.u;
        }

        // Sesión persistente: si ya hay sesión de lector, no pedir login otra vez
        if (session.ready && session.user) {
            if (session.rol === "admin") navigate("/admin");
            else if (session.rol === "reader") navigate("/carta");
        }
    });

    async function handleSubmit(e) {
  e.preventDefault();
  errorMsg = '';
  cargando = true;

  let rol = null; // 👈 declarada aquí, fuera del try

  try {
    const authSession = await signInWithUsername(username.trim(), password);
    rol = await getRol();

    if (rol === 'admin') {
      await applySession(authSession);
      navigate('/admin');
      return;
    }

    // Si no es admin, asumimos reader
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

<section class="acceso">
    <h1>Una despedida, cinco historias</h1>

    <form onsubmit={handleSubmit}>
        <label>
            Usuario
            <input
                type="text"
                bind:value={username}
                autocomplete="username"
                required
                disabled={cargando}
            />
        </label>

        <label>
            Contraseña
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

        <button type="submit" disabled={cargando}>
            {cargando ? "Ingresando…" : "Ingresar"}
        </button>
    </form>
</section>

<style>
    .acceso {
        max-width: 420px;
        margin: 3rem auto;
        padding: 1.5rem;
    }

    h1 {
        font-size: 1.4rem;
        text-align: center;
        margin-bottom: 2rem;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    label {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        font-size: 0.9rem;
    }

    input {
        padding: 0.6rem;
        font-size: 1rem;
        border: 1px solid #bbb;
        background: #fff;
        color: #1a1a1a;
    }

    button {
        padding: 0.7rem;
        font-size: 1rem;
        cursor: pointer;
    }

    .error {
        color: #a6231a;
        font-size: 0.9rem;
    }
</style>
