// Gerado por wasdcraft-ui/sync.mjs. Edite studio-support.ts.template.
(() => {
if (window.WASDcraftPoppy) return;
const photoBase = document.currentScript?.src || document.baseURI;
// Shared Poppy fundraising campaign modal (PT-BR for Brazil, EN for the rest of the world).












const BUY_ME_A_COFFEE_URL = 'https://buymeacoffee.com/raillen';
const STORAGE_HIDE = 'wasdcraft-poppy-hide';
const STORAGE_LANG = 'wasdcraft-poppy-lang';
const AUTO_OPEN_DELAY_MS = 250;

const PIX_PAYLOAD = "00020126330014br.gov.bcb.pix0111113734546285204000053039865802BR5914RAILLEN SANTOS6006BRASIL62090505POPPY6304B2F4";
const PIX_QR_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\" shape-rendering=\"crispEdges\"><path fill=\"#ffffff\" d=\"M0 0h45v45H0z\"/><path stroke=\"#000000\" d=\"M4 4.5h7m1 0h5m1 0h5m1 0h1m1 0h3m3 0h1m1 0h7M4 5.5h1m5 0h1m1 0h1m1 0h1m1 0h2m1 0h3m1 0h2m2 0h1m1 0h4m1 0h1m5 0h1M4 6.5h1m1 0h3m1 0h1m2 0h4m1 0h2m2 0h1m1 0h7m3 0h1m1 0h3m1 0h1M4 7.5h1m1 0h3m1 0h1m1 0h1m3 0h1m2 0h3m1 0h1m1 0h2m5 0h1m1 0h1m1 0h3m1 0h1M4 8.5h1m1 0h3m1 0h1m3 0h1m1 0h1m1 0h2m1 0h8m5 0h1m1 0h3m1 0h1M4 9.5h1m5 0h1m2 0h1m1 0h1m3 0h1m5 0h1m4 0h1m3 0h1m5 0h1M4 10.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M12 11.5h2m4 0h5m1 0h1m1 0h2m2 0h2M4 12.5h1m1 0h2m1 0h3m1 0h1m1 0h1m3 0h2m2 0h1m1 0h1m2 0h1m1 0h1m3 0h1m2 0h1m1 0h2M4 13.5h1m4 0h1m1 0h4m2 0h5m5 0h1m1 0h3m2 0h2M4 14.5h5m1 0h1m4 0h1m1 0h3m2 0h1m1 0h3m1 0h3m1 0h2m1 0h3m1 0h1M6 15.5h1m2 0h1m1 0h3m2 0h1m2 0h1m1 0h3m1 0h2m2 0h2m2 0h3m3 0h2M6 16.5h1m1 0h1m1 0h5m6 0h2m5 0h1m2 0h2m2 0h1m4 0h1M5 17.5h1m1 0h1m4 0h1m6 0h2m1 0h1m1 0h1m1 0h4m1 0h2m3 0h2m1 0h2M5 18.5h1m3 0h2m8 0h5m2 0h1m3 0h1m2 0h1m2 0h3M5 19.5h2m1 0h1m4 0h1m1 0h2m2 0h1m1 0h2m2 0h1m5 0h1m2 0h1m2 0h1m1 0h1M4 20.5h1m3 0h4m2 0h1m1 0h2m2 0h5m2 0h2m10 0h1M4 21.5h1m2 0h1m1 0h1m1 0h1m2 0h3m1 0h1m1 0h1m2 0h1m1 0h3m1 0h1m2 0h2m1 0h3M4 22.5h4m1 0h2m3 0h1m3 0h3m2 0h1m3 0h2m2 0h2m1 0h2m2 0h1m1 0h1M5 23.5h2m1 0h2m3 0h2m2 0h2m2 0h2m1 0h2m1 0h1m7 0h1m2 0h2M5 24.5h3m2 0h1m2 0h2m1 0h1m1 0h1m2 0h1m3 0h2m3 0h2m1 0h1m2 0h2M4 25.5h1m1 0h1m1 0h2m2 0h1m3 0h5m1 0h1m1 0h3m1 0h1m1 0h1m2 0h1m1 0h1m3 0h1M7 26.5h1m2 0h1m1 0h2m2 0h1m1 0h1m2 0h1m1 0h2m6 0h2m3 0h4M4 27.5h2m2 0h1m2 0h1m1 0h3m4 0h1m1 0h2m5 0h1m1 0h2m2 0h1m1 0h2m1 0h1M4 28.5h1m3 0h1m1 0h1m1 0h1m1 0h1m1 0h2m1 0h1m2 0h1m2 0h1m2 0h1m3 0h1m1 0h4m1 0h2M5 29.5h1m1 0h3m1 0h1m2 0h4m2 0h3m2 0h1m1 0h1m2 0h1m2 0h2m1 0h1m1 0h2M5 30.5h1m3 0h2m1 0h6m1 0h3m1 0h2m1 0h1m1 0h1m3 0h1m3 0h2m2 0h1M4 31.5h1m1 0h4m1 0h1m3 0h4m1 0h1m1 0h2m5 0h3m1 0h1m1 0h2m1 0h2M6 32.5h3m1 0h3m1 0h1m3 0h4m4 0h2m2 0h1m1 0h8M12 33.5h1m1 0h4m3 0h3m1 0h1m2 0h2m1 0h2m3 0h1M4 34.5h7m1 0h2m3 0h1m3 0h1m4 0h2m4 0h1m1 0h1m1 0h1m1 0h1m1 0h1M4 35.5h1m5 0h1m1 0h1m3 0h2m2 0h1m9 0h3m3 0h1m2 0h2M4 36.5h1m1 0h3m1 0h1m2 0h1m1 0h2m2 0h1m2 0h2m1 0h3m1 0h2m1 0h5m1 0h1m1 0h1M4 37.5h1m1 0h3m1 0h1m1 0h1m1 0h3m2 0h1m2 0h1m1 0h2m2 0h1m3 0h1m1 0h1m1 0h3m1 0h1M4 38.5h1m1 0h3m1 0h1m1 0h1m1 0h1m3 0h1m1 0h2m1 0h1m1 0h1m1 0h1m1 0h2m1 0h1m1 0h1m1 0h1m2 0h1M4 39.5h1m5 0h1m2 0h1m1 0h2m1 0h1m1 0h1m1 0h1m1 0h2m3 0h2m1 0h1m3 0h4M4 40.5h7m1 0h2m2 0h1m2 0h1m2 0h2m3 0h2m1 0h1m1 0h4m4 0h1\"/></svg>";
const POPPY_PHOTOS                        = [
  {
    id: 'portrait',
    src: new URL("./poppy/poppy-portrait.webp", photoBase).href,
    altPt: 'Poppy olhando para a câmera',
    altEn: 'Poppy looking at the camera',
    labelPt: 'Poppy',
    labelEn: 'Poppy',
  },
  {
    id: 'cone',
    src: new URL("./poppy/poppy-cone.webp", photoBase).href,
    altPt: 'Poppy usando cone de recuperação',
    altEn: 'Poppy wearing a recovery cone',
    labelPt: 'Recuperação',
    labelEn: 'Recovery',
  },
  {
    id: 'sisters',
    src: new URL("./poppy/poppy-sisters.webp", photoBase).href,
    altPt: 'Poppy com suas irmãzinhas resgatadas',
    altEn: 'Poppy with her rescued little sisters',
    labelPt: 'Irmãs',
    labelEn: 'Sisters',
  },
  {
    id: 'cat',
    src: new URL("./poppy/poppy-cat.webp", photoBase).href,
    altPt: 'Poppy descansando perto do gatinho resgatado',
    altEn: 'Poppy resting next to a rescued ginger cat',
    labelPt: 'Com gatinho',
    labelEn: 'With kitty',
  },
  {
    id: 'sensitive',
    src: new URL("./poppy/poppy-sensitive.webp", photoBase).href,
    altPt: 'Marcas de sangue no chão causadas pelo sangramento da Poppy',
    altEn: "Blood spots on the floor from Poppy's bleeding",
    labelPt: 'Sangramento (imagem forte)',
    labelEn: 'Bleeding (sensitive image)',
    sensitive: true,
  },
];

const COPY = {
  pt: {
    trigger: 'Contribua com a Poppy',
    triggerAria: 'Abrir campanha de arrecadação para o tratamento da Poppy',
    eyebrow: 'Campanha solidária · Leishmaniose',
    title: 'Contribua para a continuidade do tratamento da Poppy',
    story: [
      'Resgatada ainda filhote, a Poppy passou por complicações graves e várias internações. Quase morreu, mas sempre lutou para se recuperar. Hoje ela trata a leishmaniose, tem sangramentos e precisa de uma transfusão. A bolsa de sangue é a prioridade agora.',
      'Sou o Raillen, tutor dela. Estou desempregado há alguns meses, apenas com pequenos freelances. Sem renda fixa, ficou difícil manter o meu tratamento contra depressão e TDAH e o dela contra leishmaniose.',
      'A Poppy, as irmãs dela e meus gatos são minha família e estiveram comigo nos momentos mais difíceis. Cada contribuição ajuda na transfusão e na continuidade dos cuidados. Obrigado de coração a quem contribuir ou compartilhar.',
    ],
    costsHeading: 'Custos aproximados',
    costs: [
      { value: 'R$ 900', label: 'Bolsa de sangue', detail: 'Prioridade' },
      { value: 'R$ 700', label: 'Consultas e exames', detail: 'Rotina' },
      { value: 'R$ 28', label: 'Alopurinol 300 mg', detail: '30 comprimidos, preço de referência' },
      { value: 'R$ 50', label: 'Ácido tranexâmico 300 mg', detail: '' },
    ],
    hire: 'Quer me contratar? Faço design, marketing e suporte de TI.',
    pixHeading: 'Contribua via PIX',
    pixQrAlt: 'QR Code PIX para contribuir com o tratamento da Poppy',
    copyCode: 'Copiar PIX Copia e Cola',
    copied: 'Copiado!',
    coffeeCta: 'Buy Me a Coffee',
    intlNote: 'Fora do Brasil ou prefere cartão?',
    hideLabel: 'Não mostrar automaticamente',
    sensitiveWarn: 'Imagem forte (sangue)',
    sensitiveShow: 'Mostrar imagem',
    enlargePhoto: 'Ampliar foto',
    closePhoto: 'Fechar foto ampliada',
    close: 'Fechar',
    closeAria: 'Fechar campanha da Poppy',
  },
  en: {
    trigger: 'Support Poppy',
    triggerAria: "Open fundraising campaign for Poppy's treatment",
    eyebrow: 'Fundraiser · Leishmaniasis',
    title: 'Support Poppy’s ongoing treatment',
    story: [
      'Rescued as a puppy, Poppy has been through serious complications and several hospital stays. She nearly died, but always fought to recover. She is now being treated for leishmaniasis, has been bleeding, and needs a transfusion. A bag of blood is the priority right now.',
      'I’m Raillen, her guardian. I’ve been out of work for several months, with only small freelance jobs. Without a steady income, it’s been hard to keep up my treatment for depression and ADHD and hers for leishmaniasis.',
      'Poppy, her sisters, and my cats are my family, and they were there for me through the hardest times. Every contribution helps with the transfusion and her ongoing care. Heartfelt thanks to everyone who contributes or shares.',
    ],
    costsHeading: 'Approximate costs',
    costs: [
      { value: 'R$ 900', label: 'Bag of blood', detail: 'Priority' },
      { value: 'R$ 700', label: 'Vet visits and tests', detail: 'Routine' },
      { value: 'R$ 28', label: 'Allopurinol 300 mg', detail: '30 tablets, reference price' },
      { value: 'R$ 50', label: 'Tranexamic acid 300 mg', detail: '' },
    ],
    hire: 'Want to hire me? I do design, marketing, and IT support.',
    pixHeading: 'In Brazil? Contribute via PIX',
    pixQrAlt: 'PIX QR code to contribute to Poppy’s treatment',
    copyCode: 'Copy PIX code',
    copied: 'Copied!',
    coffeeCta: 'Buy Me a Coffee',
    intlNote: 'Fastest option worldwide (card / PayPal)',
    hideLabel: "Don't show automatically",
    sensitiveWarn: 'Sensitive image (blood)',
    sensitiveShow: 'Show image',
    enlargePhoto: 'Enlarge photo',
    closePhoto: 'Close enlarged photo',
    close: 'Close',
    closeAria: "Close Poppy's campaign",
  },
}         ;

const HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" width="14" height="14" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
const CLOSE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const COFFEE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8ZM6 2v3m4-3v3m4-3v3"/></svg>';

function readStorage(storage         , key        )                {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(storage         , key        , value        )       {
  try {
    storage.setItem(key, value);
  } catch {
    // Ignore storage failures in restricted browsing contexts.
  }
}

function detectLanguage()                {
  const saved = readStorage(window.localStorage, STORAGE_LANG);
  if (saved === 'pt' || saved === 'en') return saved;
  const langs = navigator.languages && navigator.languages.length > 0 ? navigator.languages : [navigator.language || ''];
  if (langs.some((lang) => /^pt(-br)?$/i.test(lang))) return 'pt';
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (/sao_paulo|fortaleza|recife|bahia|belem|manaus|cuiaba|campo_grande|porto_velho|boa_vista|rio_branco|maceio|araguaina|noronha|santarem|eirunepe/i.test(tz)) {
      return 'pt';
    }
  } catch {
    // Ignore Intl errors.
  }
  return 'en';
}

async function copyText(text        )                   {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    field.remove();
    return ok;
  }
}

const DIALOG_STYLES = `
  :host {
    --poppy-signal: #d6fb5a;
    --poppy-charcoal: #171b18;
    --poppy-paper: #f1f1e7;
    --poppy-surface: var(--wasdcraft-surface, #f5f4ee);
    --poppy-panel: var(--wasdcraft-panel, #eeeee5);
    --poppy-line: var(--wasdcraft-line, #c7cbbe);
    --poppy-frame: var(--wasdcraft-frame, #171b18);
    --poppy-ink: var(--wasdcraft-ink, #171b18);
    --poppy-muted: var(--wasdcraft-muted, #4f5549);
    --poppy-font: var(--wasdcraft-font, 'Manrope Variable', Manrope, system-ui, sans-serif);
    --poppy-display: var(--wasdcraft-display, 'Barlow Condensed', 'Arial Narrow', sans-serif);
    color-scheme: light;
    font-family: var(--poppy-font);
  }
  :host-context(.dark),
  :host-context([data-theme="dark"]),
  :host-context([data-theme="escuro"]) {
    color-scheme: dark;
  }
  *, *::before, *::after { box-sizing: border-box; }
  dialog {
    padding: 0;
    border: 1px solid var(--poppy-frame);
    border-radius: 0;
    background: var(--poppy-surface);
    color: var(--poppy-ink);
    inline-size: min(980px, calc(100vw - 24px));
    max-block-size: calc(100dvh - 24px);
    overflow: hidden;
    font: 400 14px/1.5 var(--poppy-font);
  }
  @keyframes poppy-fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes poppy-enter {
    from { opacity: 0; clip-path: inset(0 0 100% 0); }
    to { opacity: 1; clip-path: inset(0); }
  }
  dialog[open] {
    display: flex;
    flex-direction: column;
    animation: poppy-enter 280ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  dialog::backdrop { background: var(--wasdcraft-backdrop, rgb(23 27 24 / 62%)); }
  dialog[open]::backdrop { animation: poppy-fade-in 240ms ease-out both; }
  @media (prefers-reduced-motion: reduce) {
    dialog[open],
    dialog[open]::backdrop { animation: none; }
  }
  .top {
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    min-block-size: 44px;
    background: var(--poppy-charcoal);
    color: var(--poppy-paper);
    flex-shrink: 0;
  }
  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-inline-size: 0;
    padding-inline: 16px;
    font-size: 12px;
    font-weight: 700;
  }
  .eyebrow svg { flex: none; color: #ffa3ad; }
  .top-actions, .lang-switch { display: flex; flex-shrink: 0; }
  .top button {
    min-inline-size: 44px;
    padding: 0 12px;
    border: 0;
    border-inline-start: 1px solid #394038;
    background: transparent;
    color: inherit;
    font: 700 12px/1 var(--poppy-font);
    white-space: nowrap;
    cursor: pointer;
  }
  .top button:hover { background: #2c332d; }
  .lang-switch button[aria-pressed="true"] { background: var(--poppy-signal); color: var(--poppy-charcoal); }
  .icon-close { display: grid; place-items: center; }
  .body {
    display: grid;
    grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
    min-block-size: 0;
    flex: 1;
    overflow: auto;
  }
  .media-col {
    display: flex;
    flex-direction: column;
    border-inline-end: 1px solid var(--poppy-frame);
    background: var(--poppy-charcoal);
  }
  .photo-frame {
    position: relative;
    margin: 0;
    overflow: hidden;
    background: var(--poppy-charcoal);
    aspect-ratio: 4 / 3;
  }
  .photo-open {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    padding: 0;
    border: 0;
    background: none;
    cursor: zoom-in;
  }
  .photo-frame img, .thumbs img {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
  }
  .photo-frame.is-blurred img,
  .thumbs button.is-sensitive img {
    filter: blur(14px);
    transform: scale(1.12);
  }
  dialog.photo-zoom {
    inline-size: fit-content;
    max-inline-size: calc(100vw - 24px);
    padding: 10px;
  }
  dialog.photo-zoom img {
    display: block;
    inline-size: min(720px, calc(100vw - 48px));
    max-block-size: 75dvh;
    object-fit: contain;
  }
  .photo-zoom button { margin-block-end: 8px; }
  .sensitive-cover {
    position: absolute;
    inset: 0;
    display: grid;
    align-content: center;
    justify-items: center;
    gap: 10px;
    padding: 12px;
    background: rgb(23 27 24 / 72%);
    color: var(--poppy-paper);
    text-align: center;
    font-size: 13px;
    font-weight: 700;
  }
  .sensitive-cover[hidden] { display: none; }
  .sensitive-cover button {
    min-block-size: 36px;
    padding: 6px 14px;
    border: 1px solid var(--poppy-paper);
    background: var(--poppy-charcoal);
    color: var(--poppy-paper);
    font: 700 12px/1.2 var(--poppy-font);
    cursor: pointer;
  }
  .sensitive-cover button:hover { background: #2c332d; }
  .thumbs {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    border-block: 1px solid #394038;
  }
  .thumbs button {
    position: relative;
    padding: 0;
    overflow: hidden;
    border: 0;
    background: var(--poppy-charcoal);
    aspect-ratio: 4 / 3;
    cursor: pointer;
  }
  .thumbs button + button { border-inline-start: 1px solid #394038; }
  .thumbs button img { opacity: 0.62; }
  .thumbs button:hover img, .thumbs button[aria-pressed="true"] img { opacity: 1; }
  .thumbs button[aria-pressed="true"]::after {
    content: "";
    position: absolute;
    inset: auto 0 0;
    block-size: 5px;
    background: var(--poppy-signal);
  }
  .media-col > :last-child { flex: 1; background: var(--poppy-signal); color: var(--poppy-charcoal); }
  .donate-box { display: grid; gap: 10px; padding: 16px; }
  .donate-box h3 {
    margin: 0;
    font: 800 26px/1 var(--poppy-display);
    text-transform: uppercase;
  }
  .pix { display: grid; grid-template-columns: 116px minmax(0, 1fr); gap: 12px; align-items: end; }
  .qr-wrap { padding: 6px; background: #ffffff; }
  .qr-wrap svg { display: block; inline-size: 104px; block-size: 104px; }
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    inline-size: 100%;
    min-block-size: 40px;
    padding: 8px 12px;
    border: 1px solid currentColor;
    border-radius: 0;
    background: transparent;
    color: inherit;
    font: 800 13px/1.2 var(--poppy-font);
    text-decoration: none;
    cursor: pointer;
  }
  .btn:hover { background: rgb(23 27 24 / 10%); }
  .btn-primary { border-color: var(--poppy-charcoal); background: var(--poppy-charcoal); color: var(--poppy-paper); }
  .btn-primary:hover { background: #2c332d; }
  .note { margin: 0; font-size: 12px; font-weight: 600; }
  details.pix-fold summary { cursor: pointer; font-size: 13px; font-weight: 700; padding-block: 4px; }
  details.pix-fold[open] summary { margin-block-end: 8px; }
  .story-col { padding: 24px 28px; overflow: auto; }
  .story-col h2 {
    margin: 0 0 14px;
    max-inline-size: 17ch;
    font: 800 clamp(32px, 4.4vw, 46px)/0.94 var(--poppy-display);
    text-transform: uppercase;
    text-wrap: balance;
  }
  .story-col p { margin: 0 0 10px; }
  .story-col h3 { margin: 18px 0 8px; font-size: 14px; font-weight: 800; }
  .costs {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin: 0 0 16px;
    padding: 0;
    border: 1px solid var(--poppy-frame);
    list-style: none;
  }
  .costs li { display: grid; align-content: start; gap: 3px; padding: 10px; }
  .costs li + li { border-inline-start: 1px solid var(--poppy-frame); }
  .costs li:first-child { background: var(--poppy-signal); color: var(--poppy-charcoal); }
  .costs strong { font: 800 28px/1 var(--poppy-display); white-space: nowrap; }
  .costs span { font-size: 12px; font-weight: 700; line-height: 1.3; }
  .costs small { font-size: 11px; line-height: 1.3; }
  .story-col .hire { margin-block-end: 6px; font-weight: 700; }
  .story-col .contact { display: flex; flex-wrap: wrap; gap: 4px 16px; margin: 0; }
  .contact a { color: inherit; font-weight: 700; text-underline-offset: 3px; }
  .foot {
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    min-block-size: 44px;
    border-block-start: 1px solid var(--poppy-frame);
    background: var(--poppy-panel);
    flex-shrink: 0;
  }
  .hide-check {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding-inline: 16px;
    color: var(--poppy-muted);
    font-size: 13px;
    cursor: pointer;
  }
  .hide-check input { inline-size: 16px; block-size: 16px; accent-color: var(--poppy-ink); }
  .foot .btn-close {
    inline-size: auto;
    min-inline-size: 120px;
    border: 0;
    border-inline-start: 1px solid var(--poppy-frame);
  }
  .foot .btn-close:hover { background: var(--wasdcraft-hover, #e2e5d6); }
  :focus-visible { outline: 3px solid var(--poppy-ink); outline-offset: -3px; }
  .top :focus-visible, .photo-open:focus-visible, .thumbs :focus-visible, .sensitive-cover :focus-visible { outline-color: var(--poppy-signal); }
  .top [aria-pressed="true"]:focus-visible, .donate-box :focus-visible { outline-color: var(--poppy-charcoal); }
  .donate-box :focus-visible { outline-offset: 2px; }
  @media (max-width: 760px) {
    .body { display: block; }
    .media-col { border-inline-end: 0; border-block-end: 1px solid var(--poppy-frame); }
    .photo-frame { aspect-ratio: 16 / 10; }
    .story-col { padding: 20px 16px; overflow: visible; }
    .costs { grid-template-columns: 1fr 1fr; }
    .costs li:nth-child(3) { border-inline-start: 0; }
    .costs li:nth-child(n + 3) { border-block-start: 1px solid var(--poppy-frame); }
  }
`;








let singleton                         = null;

function ensurePoppyDialog()                  {
  if (singleton) {
    singleton.restoreHost();
    return singleton;
  }
  let lang                = detectLanguage();
  let photoIndex = 0;
  let sensitiveRevealed = false;
  let lastOpener                     = null;
  let openedThisPage = false;
  const listeners = new Set                               ();

  const host = document.createElement('div');
  host.id = 'wasdcraft-poppy-host';
  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = DIALOG_STYLES;

  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'poppy-title');

  const top = document.createElement('div');
  top.className = 'top';
  const eyebrow = document.createElement('span');
  eyebrow.className = 'eyebrow';
  const topActions = document.createElement('div');
  topActions.className = 'top-actions';
  const langSwitch = document.createElement('div');
  langSwitch.className = 'lang-switch';
  langSwitch.setAttribute('role', 'group');
  langSwitch.setAttribute('aria-label', 'Idioma / Language');
  const ptBtn = document.createElement('button');
  ptBtn.type = 'button';
  ptBtn.textContent = 'PT-BR';
  const enBtn = document.createElement('button');
  enBtn.type = 'button';
  enBtn.textContent = 'EN';
  langSwitch.append(ptBtn, enBtn);

  const closeIconBtn = document.createElement('button');
  closeIconBtn.type = 'button';
  closeIconBtn.className = 'icon-close';
  closeIconBtn.innerHTML = CLOSE_SVG;
  topActions.append(langSwitch, closeIconBtn);
  top.append(eyebrow, topActions);

  const body = document.createElement('div');
  body.className = 'body';
  const mediaCol = document.createElement('div');
  mediaCol.className = 'media-col';

  const photoFrame = document.createElement('figure');
  photoFrame.className = 'photo-frame';
  const photoButton = document.createElement('button');
  photoButton.type = 'button';
  photoButton.className = 'photo-open';
  photoButton.setAttribute('aria-haspopup', 'dialog');
  const zoomDialog = document.createElement('dialog');
  zoomDialog.className = 'photo-zoom';
  const zoomClose = document.createElement('button');
  zoomClose.type = 'button';
  zoomClose.className = 'btn';
  const zoomPhoto = document.createElement('img');
  zoomDialog.append(zoomClose, zoomPhoto);
  photoButton.addEventListener('click', () => {
    if (photoButton.disabled || zoomDialog.open) return;
    zoomPhoto.src = mainPhoto.src;
    zoomPhoto.alt = mainPhoto.alt;
    zoomDialog.showModal();
    zoomClose.focus();
  });
  zoomClose.addEventListener('click', () => zoomDialog.close());
  zoomDialog.addEventListener('click', (event) => {
    if (event.target === zoomDialog) zoomDialog.close();
  });
  zoomDialog.addEventListener('keydown', (event) => {
    event.stopPropagation();
    if (event.key !== 'Escape') return;
    event.preventDefault();
    zoomDialog.close();
  });
  zoomDialog.addEventListener('close', () => {
    zoomPhoto.removeAttribute('src');
    if (dialog.open) photoButton.focus({ preventScroll: true });
  });
  const mainPhoto = document.createElement('img');
  mainPhoto.width = 440;
  mainPhoto.height = 330;
  const sensitiveCover = document.createElement('div');
  sensitiveCover.className = 'sensitive-cover';
  sensitiveCover.hidden = true;
  const sensitiveLabel = document.createElement('span');
  const sensitiveBtn = document.createElement('button');
  sensitiveBtn.type = 'button';
  sensitiveBtn.addEventListener('click', () => {
    sensitiveRevealed = true;
    renderPhoto();
    photoButton.focus();
  });
  sensitiveCover.append(sensitiveLabel, sensitiveBtn);
  photoButton.append(mainPhoto);
  photoFrame.append(photoButton, sensitiveCover);

  const thumbs = document.createElement('div');
  thumbs.className = 'thumbs';
  const thumbButtons = POPPY_PHOTOS.map((photo, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    if (photo.sensitive) button.className = 'is-sensitive';
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = '';
    img.width = 88;
    img.height = 66;
    button.append(img);
    button.addEventListener('click', () => {
      photoIndex = index;
      renderPhoto();
    });
    thumbs.append(button);
    return button;
  });

  const donateContainer = document.createElement('div');
  mediaCol.append(photoFrame, thumbs, donateContainer);

  const storyCol = document.createElement('div');
  storyCol.className = 'story-col';
  const titleEl = document.createElement('h2');
  titleEl.id = 'poppy-title';
  const story = document.createElement('div');
  story.className = 'story';
  const costsHeading = document.createElement('h3');
  const costs = document.createElement('ul');
  costs.className = 'costs';
  const hire = document.createElement('p');
  hire.className = 'hire';
  const contactLinks = document.createElement('p');
  contactLinks.className = 'contact';
  const profiles = [
    ['LinkedIn', 'https://www.linkedin.com/in/raillen/'],
    ['Instagram @raillen.me', 'https://www.instagram.com/raillen.me/'],
    ['raillen.com', 'https://raillen.com/'],
  ]         ;
  for (const [label, url] of profiles) {
    const link = document.createElement('a');
    link.href = url;
    link.textContent = label;
    contactLinks.append(link);
  }
  storyCol.append(titleEl, story, costsHeading, costs, hire, contactLinks);

  body.append(mediaCol, storyCol);

  const foot = document.createElement('div');
  foot.className = 'foot';
  const hideLabel = document.createElement('label');
  hideLabel.className = 'hide-check';
  const hideCheckbox = document.createElement('input');
  hideCheckbox.type = 'checkbox';
  hideCheckbox.checked = readStorage(window.localStorage, STORAGE_HIDE) === '1';
  const hideText = document.createElement('span');
  hideLabel.append(hideCheckbox, hideText);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btn btn-close';
  foot.append(hideLabel, closeBtn);

  dialog.append(top, body, foot);
  shadow.append(style, dialog, zoomDialog);
  document.body.append(host);

  function renderPhoto()       {
    const active = POPPY_PHOTOS[photoIndex] ?? POPPY_PHOTOS[0];
    if (!active) return;
    const copy = COPY[lang];
    const shouldBlur = Boolean(active.sensitive) && !sensitiveRevealed;
    mainPhoto.src = active.src;
    mainPhoto.alt = lang === 'pt' ? active.altPt : active.altEn;
    photoButton.disabled = shouldBlur;
    photoButton.setAttribute('aria-label', `${copy.enlargePhoto} · ${mainPhoto.alt}`);
    photoButton.title = copy.enlargePhoto;
    zoomDialog.setAttribute('aria-label', copy.enlargePhoto);
    zoomDialog.lang = dialog.lang;
    zoomClose.textContent = copy.closePhoto;
    photoFrame.classList.toggle('is-blurred', shouldBlur);
    sensitiveCover.hidden = !shouldBlur;
    sensitiveLabel.textContent = copy.sensitiveWarn;
    sensitiveBtn.textContent = copy.sensitiveShow;
    thumbButtons.forEach((button, idx) => {
      const item = POPPY_PHOTOS[idx];
      button.setAttribute('aria-pressed', String(idx === photoIndex));
      if (item) button.setAttribute('aria-label', lang === 'pt' ? item.labelPt : item.labelEn);
      button.classList.toggle('is-sensitive', Boolean(item?.sensitive) && !sensitiveRevealed);
    });
  }

  function bindCopy(button                   , text        , defaultLabel        , copiedLabel        )       {
    button.addEventListener('click', () => {
      void copyText(text).then((ok) => {
        if (!ok) return;
        button.textContent = copiedLabel;
        window.setTimeout(() => {
          button.textContent = defaultLabel;
        }, 2000);
      });
    });
  }

  function buildPixBlock(copy                              )              {
    const wrap = document.createElement('div');
    wrap.className = 'pix';

    const qrWrap = document.createElement('div');
    qrWrap.className = 'qr-wrap';
    qrWrap.setAttribute('role', 'img');
    qrWrap.setAttribute('aria-label', copy.pixQrAlt);
    qrWrap.innerHTML = PIX_QR_SVG;

    const copyCodeBtn = document.createElement('button');
    copyCodeBtn.type = 'button';
    copyCodeBtn.className = 'btn btn-primary';
    copyCodeBtn.textContent = copy.copyCode;
    bindCopy(copyCodeBtn, PIX_PAYLOAD, copy.copyCode, copy.copied);

    wrap.append(qrWrap, copyCodeBtn);
    return wrap;
  }

  function buildCoffeeLink(copy                              , primary         )                    {
    const link = document.createElement('a');
    link.href = BUY_ME_A_COFFEE_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = primary ? 'btn btn-primary' : 'btn';
    link.innerHTML = `${COFFEE_SVG}<span>${copy.coffeeCta}</span>`;
    return link;
  }

  function render()       {
    const copy = COPY[lang];
    dialog.lang = lang === 'pt' ? 'pt-BR' : 'en';
    eyebrow.innerHTML = `${HEART_SVG}<span>${copy.eyebrow}</span>`;
    ptBtn.setAttribute('aria-pressed', String(lang === 'pt'));
    enBtn.setAttribute('aria-pressed', String(lang === 'en'));
    closeIconBtn.setAttribute('aria-label', copy.closeAria);
    titleEl.textContent = copy.title;
    story.replaceChildren(...copy.story.map((text) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      return paragraph;
    }));
    costsHeading.textContent = copy.costsHeading;
    costs.replaceChildren(...copy.costs.map(({ value, label, detail }) => {
      const item = document.createElement('li');
      for (const [tag, text] of [['strong', value], ['span', label], ['small', detail]]         ) {
        if (!text) continue;
        const line = document.createElement(tag);
        line.textContent = text;
        item.append(line);
      }
      return item;
    }));
    hire.textContent = copy.hire;
    hideText.textContent = copy.hideLabel;
    closeBtn.textContent = copy.close;

    const box = document.createElement('div');
    box.className = 'donate-box';
    if (lang === 'pt') {
      const heading = document.createElement('h3');
      heading.textContent = copy.pixHeading;
      const note = document.createElement('p');
      note.className = 'note';
      note.textContent = copy.intlNote;
      box.append(heading, buildPixBlock(copy), note, buildCoffeeLink(copy, false));
    } else {
      const note = document.createElement('p');
      note.className = 'note';
      note.textContent = copy.intlNote;
      const fold = document.createElement('details');
      fold.className = 'pix-fold';
      const summary = document.createElement('summary');
      summary.textContent = copy.pixHeading;
      fold.append(summary, buildPixBlock(copy));
      box.append(buildCoffeeLink(copy, true), note, fold);
    }
    donateContainer.replaceChildren(box);
    renderPhoto();
    for (const listener of listeners) listener(lang);
  }

  function setLanguage(next               )       {
    lang = next;
    writeStorage(window.localStorage, STORAGE_LANG, next);
    render();
  }

  ptBtn.addEventListener('click', () => setLanguage('pt'));
  enBtn.addEventListener('click', () => setLanguage('en'));
  hideCheckbox.addEventListener('change', () => {
    writeStorage(window.localStorage, STORAGE_HIDE, hideCheckbox.checked ? '1' : '0');
  });

  const closeDialog = ()       => {
    if (dialog.open) dialog.close();
  };
  closeIconBtn.addEventListener('click', closeDialog);
  closeBtn.addEventListener('click', closeDialog);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog.addEventListener('keydown', (event) => {
    event.stopPropagation();
  });
  dialog.addEventListener('close', () => {
    lastOpener?.focus();
    lastOpener = null;
  });

  render();

  const controller                  = {
    restoreHost: () => {
      if (host.isConnected) return;
      const wasOpen = dialog.open;
      if (wasOpen) dialog.close();
      document.body.append(host);
      if (wasOpen) dialog.showModal();
      else window.setTimeout(openAutomatically, AUTO_OPEN_DELAY_MS);
    },
    open: (opener              ) => {
      lastOpener = opener ?? null;
      openedThisPage = true;
      if (!dialog.open) {
        dialog.showModal();
        closeBtn.focus({ preventScroll: true });
      }
    },
    getLanguage: () => lang,
    subscribe: (listener) => {
      listeners.add(listener);
    },
  };
  singleton = controller;

  function openAutomatically()       {
    if (!host.isConnected || openedThisPage || readStorage(window.localStorage, STORAGE_HIDE) === '1') return;
    if (document.querySelector('dialog[open]')) {
      document.addEventListener('close', openAutomatically, { capture: true, once: true });
      return;
    }
    controller.open();
  }

  window.setTimeout(openAutomatically, AUTO_OPEN_DELAY_MS);

  return controller;
}

function createPoppyTrigger()                    {
  const shared = 'WASDcraftPoppy' in window ? window.WASDcraftPoppy : null;
  if (shared && typeof shared === 'object' && 'createPoppyTrigger' in shared
    && typeof shared.createPoppyTrigger === 'function' && shared.createPoppyTrigger !== createPoppyTrigger) {
    const trigger          = shared.createPoppyTrigger();
    if (trigger instanceof HTMLButtonElement) return trigger;
  }
  if (!shared) Object.assign(window, { WASDcraftPoppy: { createPoppyTrigger } });
  const controller = ensurePoppyDialog();
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'poppy-trigger';
  const applyCopy = (lang               )       => {
    const copy = COPY[lang];
    button.innerHTML = `${HEART_SVG}<span class="poppy-label">${copy.trigger}</span>`;
    button.setAttribute('aria-label', copy.triggerAria);
    button.title = copy.triggerAria;
  };
  applyCopy(controller.getLanguage());
  controller.subscribe(applyCopy);
  button.addEventListener('click', () => controller.open(button));
  return button;
}

window.WASDcraftPoppy = { createPoppyTrigger };
const initializePoppy = () => {
  ensurePoppyDialog();
  document.querySelector("[data-poppy-trigger]")?.append(createPoppyTrigger());
};
if (document.body) {
  initializePoppy();
} else {
  const waitForBody = new MutationObserver(() => {
    if (!document.body) return;
    waitForBody.disconnect();
    initializePoppy();
  });
  waitForBody.observe(document.documentElement, { childList: true });
}
})();
