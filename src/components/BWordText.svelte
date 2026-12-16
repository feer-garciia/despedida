<script>
  import { hashString, mulberry32 } from '../lib/bword.js';

  let { text = '', seed = 'default' } = $props();

  const FONTS = [
    'Archivo Variable',
    'Playfair Display Variable',
    'Lora Variable',
  ];

  const PAPELES = [
    'var(--papel-1)',
    'var(--papel-1)',
    'var(--papel-2)',
    'var(--papel-3)',
    'var(--papel-4)',
    'var(--papel-5)',
  ];

  function wordStyle(wordIndex) {
    const rng = mulberry32(hashString(`${seed}:w:${wordIndex}`));

    const rot = rng() * 13 - 6.5;               // -6.5° a +6.5°
    const size = 0.90 + rng() * 0.22;           // 0.90em a 1.12em
    const y = rng() * 0.12 - 0.06;              // -0.06em a +0.06em
    const peso = Math.round(400 + rng() * 340); // 400 a 740

    const dadoRecorte = rng();
    let bg = 'transparent';
    let fg = 'inherit';
    let recorte = false;

    if (dadoRecorte < 0.33) {
      // 33% de palabras con papel de recorte vintage
      recorte = true;
      const sub = rng();
      if (sub < 0.07) {
        // Acento sólido rojo editorial (muy ocasional)
        bg = 'var(--rojo)';
        fg = 'var(--blanco-calido)';
      } else if (sub < 0.11) {
        // Acento sólido verde botánico (raro)
        bg = 'var(--verde)';
        fg = 'var(--blanco-calido)';
      } else {
        bg = PAPELES[Math.floor(rng() * PAPELES.length)];
      }
    }

    return {
      recorte,
      style: [
        `--bw-rot: ${rot.toFixed(2)}deg`,
        `--bw-size: ${size.toFixed(3)}em`,
        `--bw-y: ${y.toFixed(3)}em`,
        `--bw-weight: ${peso}`,
        `--bw-bg: ${bg}`,
        `--bw-fg: ${fg}`,
      ].join('; '),
    };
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
          const { style, recorte } = wordStyle(wi);
          return { style, recorte, chars };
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
        <span
          class="bw-word"
          class:recorte={word.recorte}
          style={word.style}
        >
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
    color: var(--bw-fg, inherit);
    line-height: 1.28;
  }

  .bw-word.recorte {
    padding: 0.06em 0.18em;
    margin: 0 0.03em;
    border: 1px solid rgba(26, 26, 26, 0.12);
    box-shadow: 2px 2px 0 rgba(26, 26, 26, 0.06);
  }
</style>