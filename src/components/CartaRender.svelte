<script>
  import BWordText from './BWordText.svelte';

  let { carta, nombreReal = '' } = $props();
</script>

<article class="carta">
  <header class="destinatario">
    <span>{nombreReal}</span>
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

<style>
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
</style>