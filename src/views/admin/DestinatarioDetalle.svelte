<script>
  import { onMount } from 'svelte';
  import { navigate } from '../../lib/router.svelte.js';
  import { session, logout } from '../../lib/session.svelte.js';
  import { obtenerDestinatario } from '../../lib/destinatarios.js';
  import { buildAccessUrl, generateQrDataUrl, downloadDataUrl } from '../../lib/qr.js';

  let { id } = $props();

  let d = $state(null);
  let cargando = $state(true);
  let qrDataUrl = $state('');
  let generandoQr = $state(false);

  onMount(async () => {
    if (!session.user || session.rol !== 'admin') {
      navigate('/acceso');
      return;
    }

    d = await obtenerDestinatario(id);
    cargando = false;

    if (d) {
      generandoQr = true;
      const url = buildAccessUrl(d.username);
      qrDataUrl = await generateQrDataUrl(url);
      generandoQr = false;
    }
  });

  const urlAcceso = $derived(d ? buildAccessUrl(d.username) : '');

  function descargarQr() {
    if (!qrDataUrl || !d) return;
    downloadDataUrl(qrDataUrl, `qr-${d.username}.png`);
  }

  async function cerrarSesion() {
    await logout();
    navigate('/acceso');
  }
</script>

<div class="admin-shell">
  <header class="admin-bar">
    <nav>
      <strong>Panel</strong>
      <a href="#/admin">Cartas</a>
      <a href="#/admin/destinatarios" class="activo">Destinatarios</a>
    </nav>
    <button onclick={cerrarSesion}>Cerrar sesión</button>
  </header>

  <main class="admin-main">
    {#if cargando}
      <p>Cargando…</p>
    {:else if !d}
      <p>Destinatario no encontrado.</p>
    {:else}
      <h1>{d.nombre_real}</h1>

      <dl class="detalle">
        <dt>Usuario de acceso</dt>
        <dd><code>{d.username}</code></dd>

        <dt>ID interno</dt>
        <dd><code class="uuid">{d.id}</code></dd>

        <dt>Carta asignada</dt>
        <dd>
          {#if d.carta}
            <a href={`#/admin/cartas/${d.carta.id}`}>{d.carta.titulo}</a> ({d.carta.estado})
          {:else}
            Sin carta asignada
          {/if}
        </dd>

        <dt>URL de acceso</dt>
        <dd><code class="url">{urlAcceso}</code></dd>
      </dl>

      <section class="qr-section">
        <h2>Código QR</h2>

        {#if generandoQr}
          <p>Generando QR…</p>
        {:else if qrDataUrl}
          <div class="qr-preview">
            <img src={qrDataUrl} alt={`Código QR de acceso para ${d.username}`} />
          </div>

          <div class="qr-acciones">
            <button class="primario" onclick={descargarQr}>
              Descargar PNG (400×400)
            </button>
          </div>

          <p class="qr-nota">
            Verifica que la URL superior apunte a producción antes de imprimir.
            Tamaño mínimo de impresión recomendado: 2×2 cm.
          </p>
        {:else}
          <p>No se pudo generar el QR.</p>
        {/if}
      </section>

      <div class="nota">
        <strong>Contraseña:</strong> se gestiona manualmente en
        <em>Supabase Dashboard → Authentication → Users</em> (cuenta
        <code>{d.username}@despedida.local</code>). El panel no modifica contraseñas.
      </div>
    {/if}
  </main>
</div>

<style>
  .admin-shell { min-height: 100vh; background: var(--crema); }
  .admin-bar {
    display: flex; justify-content: space-between; align-items: center;
    padding: 0.75rem 1.5rem; background: var(--blanco-calido);
    border-bottom: 1px solid rgba(26,26,26,0.1);
  }
  .admin-bar nav { display: flex; gap: 1rem; align-items: center; }
  .admin-bar a { text-decoration: none; color: var(--tinta); font-size: 0.95rem; }
  .admin-bar a.activo { font-weight: 700; }
  .admin-main { max-width: 700px; margin: 0 auto; padding: 2rem 1.5rem 4rem; }
  h1 { margin: 0 0 1.5rem; font-size: 1.6rem; }
  h2 { margin: 0 0 1rem; font-size: 1.2rem; }
  .detalle { display: grid; grid-template-columns: 180px 1fr; gap: 0.6rem 1rem; background: var(--blanco-calido); padding: 1rem; }
  dt { font-weight: 600; font-size: 0.9rem; color: var(--sepia); }
  dd { margin: 0; word-break: break-all; }
  .url { font-size: 0.85rem; }
  .qr-section { margin-top: 2rem; padding: 1.25rem; background: var(--blanco-calido); border: 1px solid rgba(26,26,26,0.08); }
  .qr-preview { display: flex; justify-content: center; margin: 1rem 0; }
  .qr-preview img { width: 200px; height: 200px; border: 1px solid rgba(26,26,26,0.1); background: #fff; }
  .qr-acciones { display: flex; justify-content: center; margin-bottom: 0.75rem; }
  .qr-nota { font-size: 0.82rem; color: var(--sepia); text-align: center; margin: 0; }
  .nota { margin-top: 1.25rem; padding: 0.75rem 1rem; background: var(--blanco-calido); border-left: 3px solid var(--rojo); font-size: 0.9rem; }
  button { padding: 0.45rem 0.85rem; cursor: pointer; border: 1px solid var(--sepia); background: transparent; color: var(--tinta); font-size: 0.85rem; }
  button.primario { background: var(--rojo); color: #fff; border-color: var(--rojo); }
  @media (max-width: 560px) {
    .detalle { grid-template-columns: 1fr; gap: 0.25rem; }
    dt { margin-top: 0.5rem; }
  }
</style>