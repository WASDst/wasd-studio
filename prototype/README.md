# Oficina inteiramente modelada em 3D — estudo isolado

Esta é uma reconstrução do experimento de cena inteiramente modelada em malhas 3D. O protótipo original foi descartado durante a comparação visual; este estudo permite rever a abordagem sem alterar a hero publicada. A interface de texto, links e controles continua em HTML acessível.

Para visualizar localmente:

```sh
npm ci
npm run build
node prototype/build.mjs
npm run dev
```

Abra `http://localhost:4173/full3d.html`. O gerador usa a página em português compilada em `dist/pt-BR/index.html`, troca o controlador da cena pelo estudo e produz `dist/full3d.html` e `dist/full3d.js`. Esses arquivos são saídas temporárias e não entram na publicação normal.

O cenário inclui chão, paredes, vigas, portal, montanhas, bancada, livros, telescópio, luminárias e petúnia modelados em Three.js. Arrastar a cena move a câmera; os controles mudam a cor e a rotação da flor, pausam a animação e mostram a malha. Quando WebGL2 não está disponível, a cena usa o renderizador Canvas do projeto.
