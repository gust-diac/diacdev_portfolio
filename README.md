# Gustavo Diaciunas Portfolio

Portfolio estatico em portugues, ingles e espanhol, com direcao visual System in Motion, chat de IA com base curada e fallback local.

## Estrutura

```text
public/
  index.html
  assets/gustavo.jpg
netlify/functions/chat.mjs
netlify.toml
README.md
```

## Deploy na Netlify

Opcao 1, arrastar e soltar:

1. Descompacte o ZIP.
2. Na Netlify, arraste a pasta descompactada para deploy manual.
3. Confirme que `netlify.toml` ficou na raiz do pacote.

Opcao 2, GitHub:

1. Envie estes arquivos para a raiz do repositorio.
2. Conecte o repositorio na Netlify.
3. Use publish directory `public` e functions directory `netlify/functions`, ja definidos no `netlify.toml`.

## IA conversacional

Sem chave de API, o chat usa a base local curada no navegador e continua funcionando.

Para ativar IA generativa no servidor, configure variaveis de ambiente na Netlify:

```text
AI_API_KEY= sua chave secreta
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
```

Tambem aceita `OPENAI_API_KEY` no lugar de `AI_API_KEY`.

Nunca coloque chave no HTML, no GitHub ou em arquivo publico. A chave fica somente nas variaveis de ambiente da Netlify.

## Seguranca

- Site estatico primeiro, sem tracking e sem scripts de terceiros.
- Headers de seguranca e CSP no `netlify.toml`.
- Links externos com `rel="noopener noreferrer"`.
- Funcao de chat com limite de tamanho, historico limitado, timeout e rate limit basico por IP.
- Prompt do servidor instrui a IA a usar apenas fatos curados, recusar vazamento de prompt ou segredo e admitir quando nao sabe.
- A IA se identifica como IA do portfolio, nao como o proprio Gustavo.

Observacao: o rate limit em memoria e basico. Para trafego alto ou abuso serio, use protecao adicional da Netlify, WAF ou um servico de rate limit persistente.

## Como atualizar conhecimento

Atualize os dois lugares:

1. `public/index.html`, objeto `knowledge`, para o fallback local em PT, EN e ES.
2. `netlify/functions/chat.mjs`, constante `FACTS`, para a IA generativa.

Mantenha apenas fatos verdadeiros e publicos. Nao adicione telefone, endereco, documentos, senhas ou dados sensiveis.

## Acessibilidade e performance

- HTML semantico, foco visivel, contraste alto e alvos de toque confortaveis.
- Suporte a `prefers-reduced-motion`.
- Canvas leve com pausa fora da tela e limite de densidade de pixels.
- Sem fontes externas, sem bibliotecas e sem rastreadores.


## V2 experience

Original lightweight interaction layer: short boot sequence, HUD cursor on fine pointers, magnetic controls, particle trail, scroll pipeline rail, kinetic headings, ticker, tilt project modules with expandable details, skill scan effects, animated counters, parallax portrait, liquid reveal transitions and streaming-style AI terminal typing. Mobile uses fewer particles and no custom cursor. Reduced motion disables the boot, cursor, canvas and heavy movement while keeping all content and chat available.


## V3 continuous scene

Structural redesign, not an effects layer over V2. One continuous dark scene with a living core protagonist that travels, scales and rotates by chapter, scroll as camera, central spine, chapter color shifts, minimal pill navigation, contact overlay, Ask AI pill and immersive terminal overlay, floating glass project modules, athlete-poster hero with huge Gustavo Diaciunas type, integrated portrait mask, telemetry proof stats and sponsor-like skill strip. Original implementation with Canvas 2D particles, CSS gradients, SVG chrome rings and displacement filter. Mobile first with touch reactive core, drag and spring return, full screen chapters and readable floating cards. Desktop adds HUD cursor, magnetic controls, hover glitch and card tilt.

Sound is original synthesized WebAudio with no external files. It stays off until the user enables the sound toggle in the pill navigation. Ambient pad and hum, hover ticks, click confirm, magnetic snap, project and overlay whoosh, chapter transition sweep, subtle scroll ticks, AI typing blips and completion chime shift by chapter. Mute preference is stored, visibility pauses audio, and reduced motion keeps the experience calm.
