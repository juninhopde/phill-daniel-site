# Phill Daniel — landing page

Landing page de conversão, responsiva e estática, criada com Vite, JavaScript e CSS. Hospedagem preparada para GitHub Pages.

## Rodar localmente

```bash
npm install
npm run optimize:images
npm run dev
```

## Personalizar

Edite textos, WhatsApp, oferta, perguntas, provas, redes e IDs de analytics em `src/content.js`. Troque fotos em `public/img` e vídeos em `public/video`. O conteúdo público usa descrições objetivas, sem alegações de resultados, preços, experiência ou credenciais que não tenham sido confirmados.

Fotos fornecidas via WhatsApp são mantidas em JPEG e convertidas a WebP pelo script. Rode `npm run optimize:images` após trocar imagens. A foto de capa `public/img/coach.jpg` deve ser adicionada para substituir o fallback da galeria.

Para configurar checkout externo, configure `offer.checkout` em `src/content.js` e ajuste a ação principal. Para ligar Meta Pixel e GA4, adicione os IDs ao objeto `tracking`; scripts só são carregados depois do consentimento.

## GitHub Pages

O workflow `.github/workflows/deploy.yml` compila e publica a branch `main` em GitHub Pages. Faça push do projeto, abra **Settings → Pages** e selecione **GitHub Actions** como origem.

A URL prevista para este repositório é `https://juninhopde.github.io/phill-daniel-site/`.

## Antes de publicar

- Revisar formato e condições do acompanhamento antes de divulgar informações comerciais específicas.
- Confirmar autorização para uso das fotos e relatos.
- Adicionar retrato do coach em `public/img/coach.jpg`.
- Revisar o aviso de privacidade e os canais de contato antes da publicação.
- Fazer revisão mobile e Lighthouse depois do deploy.

