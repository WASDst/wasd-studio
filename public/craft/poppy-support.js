// Gerado por wasdcraft-ui/sync.mjs. Edite studio-support.ts.template.
(() => {
// Shared Poppy fundraising campaign modal (PT-BR for Brazil, EN for the rest of the world).
                                        

                      
                                                                     
                       
                         
                         
                           
                           
                               
 

const PIX_KEY = '11373454628';
const BUY_ME_A_COFFEE_URL = 'https://buymeacoffee.com/raillen';
const STORAGE_HIDE = 'wasdcraft-poppy-hide';
const STORAGE_LANG = 'wasdcraft-poppy-lang';
const AUTO_OPEN_DELAY_MS = 4000;

function seenStorageKey()         {
  const normalizedPath = window.location.pathname.replace(/\/index\.html$/i, '/').replace(/\/+$/, '') || '/';
  return `wasdcraft-poppy-seen:${normalizedPath}`;
}

const PIX_PAYLOAD = "00020126330014br.gov.bcb.pix0111113734546285204000053039865802BR5914RAILLEN SANTOS6006BRASIL62090505POPPY6304B2F4";
const PIX_QR_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\" shape-rendering=\"crispEdges\"><path fill=\"#ffffff\" d=\"M0 0h45v45H0z\"/><path stroke=\"#000000\" d=\"M4 4.5h7m1 0h5m1 0h5m1 0h1m1 0h3m3 0h1m1 0h7M4 5.5h1m5 0h1m1 0h1m1 0h1m1 0h2m1 0h3m1 0h2m2 0h1m1 0h4m1 0h1m5 0h1M4 6.5h1m1 0h3m1 0h1m2 0h4m1 0h2m2 0h1m1 0h7m3 0h1m1 0h3m1 0h1M4 7.5h1m1 0h3m1 0h1m1 0h1m3 0h1m2 0h3m1 0h1m1 0h2m5 0h1m1 0h1m1 0h3m1 0h1M4 8.5h1m1 0h3m1 0h1m3 0h1m1 0h1m1 0h2m1 0h8m5 0h1m1 0h3m1 0h1M4 9.5h1m5 0h1m2 0h1m1 0h1m3 0h1m5 0h1m4 0h1m3 0h1m5 0h1M4 10.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M12 11.5h2m4 0h5m1 0h1m1 0h2m2 0h2M4 12.5h1m1 0h2m1 0h3m1 0h1m1 0h1m3 0h2m2 0h1m1 0h1m2 0h1m1 0h1m3 0h1m2 0h1m1 0h2M4 13.5h1m4 0h1m1 0h4m2 0h5m5 0h1m1 0h3m2 0h2M4 14.5h5m1 0h1m4 0h1m1 0h3m2 0h1m1 0h3m1 0h3m1 0h2m1 0h3m1 0h1M6 15.5h1m2 0h1m1 0h3m2 0h1m2 0h1m1 0h3m1 0h2m2 0h2m2 0h3m3 0h2M6 16.5h1m1 0h1m1 0h5m6 0h2m5 0h1m2 0h2m2 0h1m4 0h1M5 17.5h1m1 0h1m4 0h1m6 0h2m1 0h1m1 0h1m1 0h4m1 0h2m3 0h2m1 0h2M5 18.5h1m3 0h2m8 0h5m2 0h1m3 0h1m2 0h1m2 0h3M5 19.5h2m1 0h1m4 0h1m1 0h2m2 0h1m1 0h2m2 0h1m5 0h1m2 0h1m2 0h1m1 0h1M4 20.5h1m3 0h4m2 0h1m1 0h2m2 0h5m2 0h2m10 0h1M4 21.5h1m2 0h1m1 0h1m1 0h1m2 0h3m1 0h1m1 0h1m2 0h1m1 0h3m1 0h1m2 0h2m1 0h3M4 22.5h4m1 0h2m3 0h1m3 0h3m2 0h1m3 0h2m2 0h2m1 0h2m2 0h1m1 0h1M5 23.5h2m1 0h2m3 0h2m2 0h2m2 0h2m1 0h2m1 0h1m7 0h1m2 0h2M5 24.5h3m2 0h1m2 0h2m1 0h1m1 0h1m2 0h1m3 0h2m3 0h2m1 0h1m2 0h2M4 25.5h1m1 0h1m1 0h2m2 0h1m3 0h5m1 0h1m1 0h3m1 0h1m1 0h1m2 0h1m1 0h1m3 0h1M7 26.5h1m2 0h1m1 0h2m2 0h1m1 0h1m2 0h1m1 0h2m6 0h2m3 0h4M4 27.5h2m2 0h1m2 0h1m1 0h3m4 0h1m1 0h2m5 0h1m1 0h2m2 0h1m1 0h2m1 0h1M4 28.5h1m3 0h1m1 0h1m1 0h1m1 0h1m1 0h2m1 0h1m2 0h1m2 0h1m2 0h1m3 0h1m1 0h4m1 0h2M5 29.5h1m1 0h3m1 0h1m2 0h4m2 0h3m2 0h1m1 0h1m2 0h1m2 0h2m1 0h1m1 0h2M5 30.5h1m3 0h2m1 0h6m1 0h3m1 0h2m1 0h1m1 0h1m3 0h1m3 0h2m2 0h1M4 31.5h1m1 0h4m1 0h1m3 0h4m1 0h1m1 0h2m5 0h3m1 0h1m1 0h2m1 0h2M6 32.5h3m1 0h3m1 0h1m3 0h4m4 0h2m2 0h1m1 0h8M12 33.5h1m1 0h4m3 0h3m1 0h1m2 0h2m1 0h2m3 0h1M4 34.5h7m1 0h2m3 0h1m3 0h1m4 0h2m4 0h1m1 0h1m1 0h1m1 0h1m1 0h1M4 35.5h1m5 0h1m1 0h1m3 0h2m2 0h1m9 0h3m3 0h1m2 0h2M4 36.5h1m1 0h3m1 0h1m2 0h1m1 0h2m2 0h1m2 0h2m1 0h3m1 0h2m1 0h5m1 0h1m1 0h1M4 37.5h1m1 0h3m1 0h1m1 0h1m1 0h3m2 0h1m2 0h1m1 0h2m2 0h1m3 0h1m1 0h1m1 0h3m1 0h1M4 38.5h1m1 0h3m1 0h1m1 0h1m1 0h1m3 0h1m1 0h2m1 0h1m1 0h1m1 0h1m1 0h2m1 0h1m1 0h1m1 0h1m2 0h1M4 39.5h1m5 0h1m2 0h1m1 0h2m1 0h1m1 0h1m1 0h1m1 0h2m3 0h2m1 0h1m3 0h4M4 40.5h7m1 0h2m2 0h1m2 0h1m2 0h2m3 0h2m1 0h1m1 0h4m4 0h1\"/></svg>";
const POPPY_PHOTOS                        = [
  {
    id: 'portrait',
    src: "./poppy/poppy-portrait.webp",
    altPt: 'Poppy olhando para a câmera',
    altEn: 'Poppy looking at the camera',
    labelPt: 'Poppy',
    labelEn: 'Poppy',
  },
  {
    id: 'cone',
    src: "./poppy/poppy-cone.webp",
    altPt: 'Poppy usando cone de recuperação',
    altEn: 'Poppy wearing a recovery cone',
    labelPt: 'Recuperação',
    labelEn: 'Recovery',
  },
  {
    id: 'sisters',
    src: "./poppy/poppy-sisters.webp",
    altPt: 'Poppy com suas irmãzinhas resgatadas',
    altEn: 'Poppy with her rescued little sisters',
    labelPt: 'Irmãs',
    labelEn: 'Sisters',
  },
  {
    id: 'cat',
    src: "./poppy/poppy-cat.webp",
    altPt: 'Poppy descansando perto do gatinho resgatado',
    altEn: 'Poppy resting next to a rescued ginger cat',
    labelPt: 'Com gatinho',
    labelEn: 'With kitty',
  },
  {
    id: 'sensitive',
    src: "./poppy/poppy-sensitive.webp",
    altPt: 'Marcas de sangue no chão causadas pelo sangramento da Poppy',
    altEn: "Blood spots on the floor from Poppy's bleeding",
    labelPt: 'Sangramento (imagem forte)',
    labelEn: 'Bleeding (sensitive image)',
    sensitive: true,
  },
];

const COPY = {
  pt: {
    trigger: 'Ajude a Poppy',
    triggerAria: 'Abrir campanha de arrecadação para o tratamento da Poppy',
    eyebrow: 'Campanha solidária · Leishmaniose',
    title: 'AJUDE-ME A CUSTEAR O TRATAMENTO DE LEISHMANIOSE DA POPPY!',
    paragraphs: [
      'Oi, pessoal. Tudo bem? Meu nome é Raillen Santos. Costumava trabalhar com design, marketing e suporte de TI. Estou desempregado há mais de 4 meses; durante esse período, minha depressão voltou devido a não manter o tratamento e o TDAH está me matando! Estou procurando serviço, mas não consegui nada ainda (pego freelancer para fazer). Diante dessa piora, o médico me recomendou me afastar por dois meses também.',
      'Infelizmente, o mercado de design não anda muito bem por aqui e eu não estou tendo muitos serviços para fazer, nem pagar o aluguel do mês eu consegui ainda.',
      'Mas, enfim... não se trata de mim hoje; acima de tudo, o que eu quero pedir a vocês é que, se alguma dessas minhas ferramentas te ajudar e você quiser e puder doar, eu ficaria muito grato. A Poppy, junto com as irmanzinhas dela e meus gatinhos, são tudo para mim! Todos foram resgatados e tento fazer de tudo para poder ser um bom tutor, assim como tento no restante da minha vida.',
      'A Poppy, acima de tudo, é uma gigante guerreirinha; desde criancinha, sofreu muito na vida, quase morreu! Teve diversas complicações, ficou internada diversas vezes, mas Deus sempre deu uma força além do comum para ela! Ela e as irmãs dela são um dos motivos de eu ainda me manter firme; estiveram comigo em momentos em que, se eu estivesse sozinho, já teria desistido de tudo, inclusive da vida! E eu daria minha vida por elas!',
      'Infelizmente, como falei acima, as coisas não andam bem, o dinheiro sumiu, mas tenho fé que uma hora vai melhorar!',
      'Todas as ferramentas que eu crio são gratuitas... essa sempre foi minha filosofia de vida; não gosto de cobrar pelas coisas e tudo pelo que eu sempre luto é para ter o suficiente para viver, nada mais que isso! Espero que elas sejam, de alguma forma, úteis para vocês!',
      'A maior parte delas foi feita com IA/LLMs gratuitas e/ou baratas e algumas poucas partes quando eu consegui meses grátis na OpenAI e assinei 1 mês de Claude. Eu sei que por aí deve haver ferramentas muito melhores e mais avançadas, mas fico feliz em conquistar essa qualidade com poucos recursos. rs',
      'Agradeço de coração a quem puder ajudar e que Deus abençoe todo mundo!',
    ],
    pixHeading: 'Doar via PIX (Brasil)',
    pixQrAlt: 'QR Code PIX para doação para o tratamento da Poppy (chave CPF 11373454628)',
    pixKeyLabel: 'Chave PIX (CPF)',
    copyKey: 'Copiar chave',
    copyCode: 'Copiar PIX Copia e Cola',
    copied: 'Copiado!',
    coffeeCta: 'Apoiar no Buy Me a Coffee',
    intlNote: 'Fora do Brasil ou prefere cartão?',
    hideLabel: 'Não mostrar automaticamente',
    sensitiveWarn: 'Imagem forte (sangue)',
    sensitiveShow: 'Mostrar imagem',
    close: 'Fechar',
    closeAria: 'Fechar campanha da Poppy',
  },
  en: {
    trigger: 'Help Poppy',
    triggerAria: "Open fundraising campaign for Poppy's treatment",
    eyebrow: 'Fundraiser · Leishmaniasis',
    title: "HELP ME PAY FOR POPPY'S LEISHMANIASIS TREATMENT!",
    paragraphs: [
      "Hi, everyone. How are you? My name is Raillen Santos. I used to work with design, marketing and IT support. I've been unemployed for over 4 months; during this period, my depression came back because I didn't keep up with the treatment and ADHD is killing me! I'm looking for work, but I haven't gotten anything yet (I take on freelance jobs). With things getting worse, my doctor also recommended that I take two months off.",
      "Unfortunately, the design market isn't doing very well around here and I'm not getting many jobs to do, I haven't even managed to pay this month's rent yet.",
      "But, anyway... it's not about me today; above all, what I want to ask you is that, if any of these tools of mine help you and you want to and can donate, I would be very grateful. Poppy, together with her little sisters and my kitties, are everything to me! They were all rescued and I try to do everything I can to be a good guardian, just like I try in the rest of my life.",
      "Poppy, above all, is a giant little warrior; since she was a tiny baby, she has suffered a lot in life, she almost died! She had several complications, was hospitalized several times, but God always gave her a strength beyond the ordinary! She and her sisters are one of the reasons I still stay strong; they were with me in moments when, if I had been alone, I would have already given up on everything, including life! And I would give my life for them!",
      "Unfortunately, as I said above, things aren't going well, the money is gone, but I have faith that someday it will get better!",
      "All the tools I create are free... that has always been my philosophy of life; I don't like charging for things and everything I always fight for is to have enough to live, nothing more than that! I hope they are, in some way, useful to you!",
      "Most of them were made with free and/or cheap AI/LLMs and a few small parts when I got free months on OpenAI and subscribed to Claude for 1 month. I know there must be much better and more advanced tools out there, but I'm happy to achieve this quality with few resources. lol",
      'I thank from the bottom of my heart anyone who can help and may God bless everyone!',
    ],
    pixHeading: 'In Brazil? Donate via PIX',
    pixQrAlt: "PIX QR Code to donate to Poppy's treatment (CPF key 11373454628)",
    pixKeyLabel: 'PIX key (CPF)',
    copyKey: 'Copy key',
    copyCode: 'Copy PIX code',
    copied: 'Copied!',
    coffeeCta: 'Donate on Buy Me a Coffee',
    intlNote: 'Fastest option worldwide (card / PayPal)',
    hideLabel: "Don't show automatically",
    sensitiveWarn: 'Sensitive image (blood)',
    sensitiveShow: 'Show image',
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
    --poppy-accent: #be123c;
    --poppy-accent-hover: #9f1239;
    --poppy-tint: color-mix(in srgb, #be123c 10%, var(--wasdcraft-surface, #ffffff));
    --poppy-surface: var(--wasdcraft-surface, #ffffff);
    --poppy-panel: var(--wasdcraft-panel, #f6f8fb);
    --poppy-field: var(--wasdcraft-field, #f8fafc);
    --poppy-line: var(--wasdcraft-line, #dce4ec);
    --poppy-ink: var(--wasdcraft-ink, #17212b);
    --poppy-muted: var(--wasdcraft-muted, #53667a);
    --poppy-font: var(--wasdcraft-font, "Plus Jakarta Sans", system-ui, sans-serif);
    color-scheme: light;
    font-family: var(--poppy-font);
  }
  :host-context(.dark),
  :host-context([data-theme="dark"]),
  :host-context([data-theme="escuro"]) {
    --poppy-accent: #fb7185;
    --poppy-accent-hover: #fda4af;
    --poppy-tint: color-mix(in srgb, #fb7185 16%, var(--wasdcraft-surface, #151b26));
    color-scheme: dark;
  }
  *, *::before, *::after { box-sizing: border-box; }
  dialog {
    padding: 0;
    border: 1px solid var(--poppy-line);
    border-radius: 16px;
    background: var(--poppy-surface);
    color: var(--poppy-ink);
    inline-size: min(920px, calc(100vw - 24px));
    max-block-size: calc(100dvh - 24px);
    overflow: hidden;
    box-shadow: 0 24px 64px -20px rgb(15 23 42 / 42%);
    font: 400 13px/1.5 var(--poppy-font);
  }
  @keyframes poppy-fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes poppy-enter {
    from { opacity: 0; transform: translateY(14px) scale(0.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  dialog[open] {
    display: flex;
    flex-direction: column;
    animation: poppy-enter 280ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  dialog::backdrop {
    background: var(--wasdcraft-backdrop, rgb(15 23 42 / 58%));
    backdrop-filter: blur(3px);
  }
  dialog[open]::backdrop {
    animation: poppy-fade-in 240ms ease-out both;
  }
  @media (prefers-reduced-motion: reduce) {
    dialog[open],
    dialog[open]::backdrop {
      animation: none;
    }
  }
  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 14px;
    border-block-end: 1px solid var(--poppy-line);
    background: var(--poppy-panel);
    flex-shrink: 0;
  }
  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-inline-size: 0;
    color: var(--poppy-accent);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.02em;
  }
  .top-actions {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }
  .lang-switch {
    display: inline-flex;
    flex-shrink: 0;
    padding: 2px;
    border: 1px solid var(--poppy-line);
    border-radius: 8px;
    background: var(--poppy-surface);
  }
  .lang-switch button {
    min-block-size: 26px;
    padding-inline: 8px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--poppy-muted);
    font: 700 11px/1 var(--poppy-font);
    white-space: nowrap;
    cursor: pointer;
  }
  .lang-switch button[aria-pressed="true"] {
    background: var(--poppy-tint);
    color: var(--poppy-accent);
  }
  .icon-close {
    display: inline-grid;
    place-items: center;
    inline-size: 30px;
    block-size: 30px;
    padding: 0;
    border: 1px solid var(--poppy-line);
    border-radius: 8px;
    background: var(--poppy-surface);
    color: var(--poppy-ink);
    cursor: pointer;
  }
  .icon-close:hover { background: var(--wasdcraft-hover, #edf2f7); }
  .body {
    display: grid;
    grid-template-columns: minmax(0, 268px) minmax(0, 1fr);
    min-block-size: 0;
    flex: 1;
    overflow: auto;
  }
  .media-col {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px;
    border-inline-end: 1px solid var(--poppy-line);
    background: var(--poppy-panel);
  }
  .photo-frame {
    position: relative;
    margin: 0;
    overflow: hidden;
    border: 1px solid var(--poppy-line);
    border-radius: 10px;
    background: #0f172a;
    aspect-ratio: 4 / 3;
  }
  .photo-frame img {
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
  .sensitive-cover {
    position: absolute;
    inset: 0;
    display: grid;
    align-content: center;
    justify-items: center;
    gap: 8px;
    padding: 12px;
    background: rgb(15 23 42 / 58%);
    color: #ffffff;
    text-align: center;
    font-size: 12px;
    font-weight: 700;
  }
  .sensitive-cover[hidden] { display: none; }
  .sensitive-cover button {
    padding: 6px 12px;
    border: 1px solid rgb(255 255 255 / 45%);
    border-radius: 8px;
    background: rgb(15 23 42 / 82%);
    color: #ffffff;
    font: 650 12px/1.2 var(--poppy-font);
    cursor: pointer;
  }
  .sensitive-cover button:hover { background: rgb(15 23 42 / 95%); }
  .thumbs {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 5px;
  }
  .thumbs button {
    padding: 0;
    overflow: hidden;
    border: 2px solid transparent;
    border-radius: 6px;
    background: transparent;
    aspect-ratio: 4 / 3;
    cursor: pointer;
    opacity: 0.72;
  }
  .thumbs button[aria-pressed="true"] {
    border-color: var(--poppy-accent);
    opacity: 1;
  }
  .thumbs img {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
  }
  .donate-box {
    display: grid;
    gap: 6px;
    padding: 10px;
    border: 1px solid var(--poppy-line);
    border-radius: 10px;
    background: var(--poppy-surface);
  }
  .donate-box h3 {
    margin: 0;
    font-size: 12px;
    font-weight: 700;
    color: var(--poppy-ink);
  }
  .qr-wrap {
    display: grid;
    place-items: center;
    padding: 6px;
    border: 1px solid #dce4ec;
    border-radius: 8px;
    background: #ffffff;
  }
  .qr-wrap svg {
    display: block;
    inline-size: 128px;
    block-size: 128px;
  }
  .pix-key {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 5px 8px;
    border: 1px solid var(--poppy-line);
    border-radius: 8px;
    background: var(--poppy-field);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 12px;
  }
  .pix-meta {
    margin: 0;
    color: var(--poppy-muted);
    font-size: 11px;
    font-weight: 600;
  }
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    inline-size: 100%;
    min-block-size: 32px;
    padding: 6px 12px;
    border: 1px solid var(--poppy-line);
    border-radius: 8px;
    background: var(--poppy-field);
    color: var(--poppy-ink);
    font: 650 12px/1.2 var(--poppy-font);
    text-decoration: none;
    cursor: pointer;
  }
  .btn:hover { background: var(--wasdcraft-hover, #edf2f7); }
  .btn-primary {
    border-color: transparent;
    background: #be123c;
    color: #ffffff;
  }
  .btn-primary:hover { background: #9f1239; color: #ffffff; }
  .btn-coffee {
    border-color: transparent;
    background: #ffdd00;
    color: #17212b;
  }
  .btn-coffee:hover { background: #f2cf00; color: #17212b; }
  details.pix-fold summary {
    cursor: pointer;
    color: var(--poppy-muted);
    font-size: 12px;
    font-weight: 600;
    padding-block: 4px;
  }
  details.pix-fold[open] summary { margin-block-end: 8px; }
  .story-col {
    padding: 16px 20px;
    overflow: auto;
  }
  .story-col h2 {
    margin: 0 0 10px;
    color: var(--poppy-ink);
    font-size: clamp(16px, 1.8vw, 19px);
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: -0.02em;
  }
  .story-col p {
    margin: 0 0 9px;
    color: var(--poppy-ink);
    font-size: 13px;
    line-height: 1.5;
  }
  .story-col p:last-child { margin-block-end: 0; }
  .foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 14px;
    border-block-start: 1px solid var(--poppy-line);
    background: var(--poppy-panel);
    flex-shrink: 0;
  }
  .hide-check {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--poppy-muted);
    font-size: 12px;
    cursor: pointer;
  }
  .hide-check input {
    inline-size: 15px;
    block-size: 15px;
    accent-color: var(--poppy-accent);
  }
  .foot .btn-close {
    inline-size: auto;
    min-inline-size: 88px;
  }
  .note {
    margin: 0;
    color: var(--poppy-muted);
    font-size: 11px;
    text-align: center;
  }
  :focus-visible {
    outline: 2px solid var(--poppy-accent);
    outline-offset: 2px;
  }
  @media (max-width: 720px) {
    .body { grid-template-columns: 1fr; }
    .media-col { border-inline-end: 0; border-block-end: 1px solid var(--poppy-line); }
    .qr-wrap svg { inline-size: 132px; block-size: 132px; }
    .story-col { padding: 14px 16px; overflow: visible; }
  }
`;

                           
                                                
                                            
                                                                        
 

let singleton                         = null;
let autoScheduled = false;

function ensurePoppyDialog()                  {
  if (singleton) return singleton;
  let lang                = detectLanguage();
  let photoIndex = 0;
  let sensitiveRevealed = false;
  let lastOpener                     = null;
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
  });
  sensitiveCover.append(sensitiveLabel, sensitiveBtn);
  photoFrame.append(mainPhoto, sensitiveCover);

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
  donateContainer.style.display = 'grid';
  donateContainer.style.gap = '0.625rem';
  mediaCol.append(photoFrame, thumbs, donateContainer);

  const storyCol = document.createElement('div');
  storyCol.className = 'story-col';
  const titleEl = document.createElement('h2');
  titleEl.id = 'poppy-title';
  const paragraphsEl = document.createElement('div');
  storyCol.append(titleEl, paragraphsEl);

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
  shadow.append(style, dialog);
  document.body.append(host);

  function renderPhoto()       {
    const active = POPPY_PHOTOS[photoIndex] ?? POPPY_PHOTOS[0];
    if (!active) return;
    const copy = COPY[lang];
    const shouldBlur = Boolean(active.sensitive) && !sensitiveRevealed;
    mainPhoto.src = active.src;
    mainPhoto.alt = lang === 'pt' ? active.altPt : active.altEn;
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
    wrap.style.display = 'grid';
    wrap.style.gap = '0.5rem';

    const qrWrap = document.createElement('div');
    qrWrap.className = 'qr-wrap';
    qrWrap.setAttribute('role', 'img');
    qrWrap.setAttribute('aria-label', copy.pixQrAlt);
    qrWrap.innerHTML = PIX_QR_SVG;

    const keyLabel = document.createElement('p');
    keyLabel.className = 'pix-meta';
    keyLabel.textContent = copy.pixKeyLabel;

    const keyRow = document.createElement('div');
    keyRow.className = 'pix-key';
    const keyCode = document.createElement('code');
    keyCode.textContent = PIX_KEY;
    keyRow.append(keyCode);

    const copyKeyBtn = document.createElement('button');
    copyKeyBtn.type = 'button';
    copyKeyBtn.className = 'btn';
    copyKeyBtn.textContent = copy.copyKey;
    bindCopy(copyKeyBtn, PIX_KEY, copy.copyKey, copy.copied);

    const copyCodeBtn = document.createElement('button');
    copyCodeBtn.type = 'button';
    copyCodeBtn.className = 'btn btn-primary';
    copyCodeBtn.textContent = copy.copyCode;
    bindCopy(copyCodeBtn, PIX_PAYLOAD, copy.copyCode, copy.copied);

    wrap.append(qrWrap, keyLabel, keyRow, copyKeyBtn, copyCodeBtn);
    return wrap;
  }

  function buildCoffeeLink(copy                              , primary         )                    {
    const link = document.createElement('a');
    link.href = BUY_ME_A_COFFEE_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = primary ? 'btn btn-coffee' : 'btn';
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
    paragraphsEl.replaceChildren(...copy.paragraphs.map((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      return p;
    }));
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
    writeStorage(window.localStorage, seenStorageKey(), '1');
    lastOpener?.focus();
    lastOpener = null;
  });

  render();

  const controller                  = {
    open: (opener              ) => {
      lastOpener = opener ?? null;
      writeStorage(window.localStorage, seenStorageKey(), '1');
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

  const seenKey = seenStorageKey();
  if (
    !autoScheduled
    && readStorage(window.localStorage, STORAGE_HIDE) !== '1'
    && readStorage(window.localStorage, seenKey) !== '1'
  ) {
    autoScheduled = true;
    window.setTimeout(() => {
      if (readStorage(window.localStorage, STORAGE_HIDE) === '1' || readStorage(window.localStorage, seenKey) === '1') {
        return;
      }
      if (!dialog.open && document.querySelector('dialog[open]') === null) {
        controller.open();
      }
    }, AUTO_OPEN_DELAY_MS);
  }

  return controller;
}

function createPoppyTrigger()                    {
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
})();
