<script>
  import BWordText from './BWordText.svelte';

  let { carta, nombreReal = '' } = $props();
</script>

<article class="carta">
  <div class="masthead" aria-hidden="true">
    <span class="filete"></span>
    <span class="marca">
      <span class="holly">✳</span>
      No es un adiós, es un hasta luego
      <span class="holly">✳</span>
    </span>
    <span class="filete"></span>
  </div>

  <header class="destinatario">
    <span class="etiqueta">Para</span>
    <span class="nombre">{nombreReal}</span>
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
    <div class="firma-wrap">
      <span class="filete-corto" aria-hidden="true"></span>
      <p class="firma">
        <BWordText text={carta.firma} seed={`${carta.seed || 'default'}:f`} />
      </p>
    </div>
  {/if}
</article>

<style>
  .carta {
    max-width: 680px;
    margin: 0 auto;
    padding: 2.25rem 1.5rem 1.5rem;
    animation: cartaEntrada 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .masthead {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 2rem;
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: var(--sepia);
    animation: bloqueEntrada 0.6s 0.08s ease both;
  }

  .filete {
    flex: 1;
    height: 1px;
    background: var(--linea);
    transform-origin: center;
    animation: fileteExpandir 0.7s 0.12s ease both;
  }

  .marca {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    white-space: nowrap;
  }

  .holly {
    color: var(--rojo);
    font-size: 0.8rem;
  }

  .destinatario {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    margin-bottom: 1.75rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--linea-suave);
    animation: bloqueEntrada 0.6s 0.16s ease both;
  }

  .etiqueta {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--sepia);
  }

  .nombre {
    font-family: 'Lora Variable', Georgia, serif;
    font-style: italic;
    font-size: 1rem;
    color: var(--tinta);
  }

  h1 {
    font-size: clamp(1.7rem, 5vw, 2.25rem);
    margin: 0 0 1.75rem;
    line-height: 1.25;
    border-bottom: 2px solid var(--tinta);
    padding-bottom: 0.65rem;
    animation: bloqueEntrada 0.65s 0.22s ease both;
  }

  .cuerpo {
    line-height: 1.9;
    margin-bottom: 2.25rem;
    font-size: 1.04rem;
    animation: bloqueEntrada 0.7s 0.32s ease both;
  }

  .cierre {
    margin: 0 0 1.5rem;
    font-style: italic;
    line-height: 1.8;
    color: var(--sepia);
    animation: bloqueEntrada 0.65s 0.44s ease both;
  }

  .firma-wrap {
    margin-top: 1.25rem;
    padding-top: 0.75rem;
    animation: bloqueEntrada 0.65s 0.52s ease both;
  }

  .filete-corto {
    display: block;
    width: 48px;
    height: 2px;
    background: var(--rojo);
    margin-bottom: 0.85rem;
  }

  .firma {
    margin: 0;
    line-height: 1.7;
  }

  @keyframes cartaEntrada {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.992);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes bloqueEntrada {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fileteExpandir {
    from {
      transform: scaleX(0);
      opacity: 0;
    }
    to {
      transform: scaleX(1);
      opacity: 1;
    }
  }

  @media (max-width: 560px) {
    .carta {
      padding: 1.5rem 1.15rem 1rem;
    }
    .masthead {
      letter-spacing: 0.1em;
      font-size: 0.66rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .carta,
    .masthead,
    .filete,
    .destinatario,
    h1,
    .cuerpo,
    .cierre,
    .firma-wrap {
      animation: none;
    }
  }
</style>