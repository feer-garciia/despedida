<script>
  import { navigate } from '../lib/router.svelte.js';
  import { logout } from '../lib/session.svelte.js';

  let { active = 'cartas' } = $props();

  async function cerrarSesion() {
    await logout();
    navigate('/acceso');
  }
</script>

<header class="admin-bar">
  <div class="marca">
    <span class="holly" aria-hidden="true">✳</span>
    <strong>Despedida</strong>
    <span class="separador">/</span>
    <span class="subtitulo">Administración</span>
  </div>

  <nav>
    <a href="#/admin" class:activo={active === 'cartas'}>Cartas</a>
    <a href="#/admin/destinatarios" class:activo={active === 'destinatarios'}>Destinatarios</a>
  </nav>

  <button class="btn btn-fantasma" onclick={cerrarSesion}>Cerrar sesión</button>
</header>