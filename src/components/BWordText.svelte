<script>
  import { hashString, mulberry32 } from '../lib/bword.js';

  let { text = '', seed = 'default' } = $props();

  const FONTS = [
    'Archivo Variable',
    'Playfair Display Variable',
    'Lora Variable',
  ];

  function wordStyle(wordIndex) {
    const rng = mulberry32(hashString(`${seed}:w:${wordIndex}`));

    const rot = rng() * 14 - 7;            // -7° a +7°
    const size = 0.88 + rng() * 0.24;      // 0.88em a 1.12em
    const y = (rng() * 0.16 - 0.08);       // -0.08em a +0.08em
    const recorte = rng() < 0.35;          // 35% de palabras con fondo papel
    const pesoPalabra = Math.round(400 + rng() * 350); // 400 a 750

    return [
      `--bw-rot: ${rot.toFixed(2)}deg`,
      `--bw-size: ${size.toFixed(3)}em`,
      `--bw-y: ${y.toFixed(3)}em`,
      `--bw-weight: ${pesoPalabra}`,
      recorte ? `--bw-bg: var(--blanco-calido)` : `--bw-bg: transparent`,
    ].join('; ');
  }

  function charFont(charIndex) {
    const rng = mulberry32(hashString(`${seed}:c:${charIndex}`));
    return FONTS[Math.floor(rng() * FONTS.length)];
  }

  const lines = $derived.by(() => {
    const raw = (text ?? '').split('\n');
    let wIdx = 0;
    let cIdx = 0;

    return raw.map((line) => {
      const words = line.split(/\s+/).filter(Boolean);
      if (words.length === 0) return { empty: true, words: [] };

      return {
        empty: false,
        words: words.map((w) => {
          const wi = wIdx++;
          const chars = [...w].map((ch) => ({
            ch,
            font: charFont(cIdx++),
          }));
          return { style: wordStyle(wi), chars };
        }),
      };
    });
  });
</script>

<span class="bw">
  {#each lines as line, li}
    {#if li > 0}<br />{/if}
    {#if !line.empty}
      {#each line.words as word, wi}
        <span class="bw-word" style={word.style}>
          {#each word.chars as c}
            <span class="bw-char" style:font-family={c.font}>{c.ch}</span>
          {/each}
        </span>{#if wi < line.words.length - 1}{' '}{/if}
      {/each}
    {/if}
  {/each}
</span>

<style>
  .bw-word {
    display: inline-block;
    transform: rotate(var(--bw-rot, 0deg)) translateY(var(--bw-y, 0em));
    font-size: var(--bw-size, 1em);
    font-weight: var(--bw-weight, 500);
    transform-origin: center;
    vertical-align: baseline;
    background: var(--bw-bg, transparent);
    padding: 0.04em 0.14em;
    margin: 0 0.02em;
    line-height: 1.25;
  }

  .bw-word[style*="var(--blanco-calido)"] {
    border: 1px solid rgba(26, 26, 26, 0.08);
    box-shadow: 0 1px 0 rgba(26, 26, 26, 0.06);
  }
</style>