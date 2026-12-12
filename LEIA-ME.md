# Site do Gustavo: segurança, IA e aviso de visitas

## Estrutura
- `public/index.html`: o site (só esta pasta fica pública)
- `netlify/functions/`: `chat.mjs` (IA), `visit.mjs` (avisos), `_lib.mjs`, `kb.mjs` (fatos do site para a IA)
- `netlify.toml`: cabeçalhos de segurança (CSP, HSTS etc.)

## Publicar (importante)
Arrastar só o `index.html` na Netlify **não roda as funções**. Suba esta pasta inteira num repositório do GitHub e conecte na Netlify (ou use `netlify deploy --prod` com a Netlify CLI).

## Variáveis de ambiente (Netlify > Site configuration > Environment variables)
| Variável | Para quê |
|---|---|
| `ANTHROPIC_API_KEY` | IA do chat (crie em console.anthropic.com e **defina um limite de gasto mensal**) |
| `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` | aviso no seu Telegram (crie o bot com @BotFather; mande uma mensagem a ele e abra `api.telegram.org/bot<TOKEN>/getUpdates` para ver o chat id) |
| `DISCORD_WEBHOOK_URL` | alternativa ao Telegram (use um ou os dois) |
| `ALLOWED_ORIGINS` | opcional, ex.: `https://seudominio.com` se usar domínio próprio |
| `CHAT_DAILY_CAP` | opcional, limite diário de respostas da IA (padrão 400) |
| `CHAT_MODEL` | opcional (padrão `claude-haiku-5-5`) |

## Depois de editar o JavaScript do `index.html`
Rode `python3 tools/update_csp.py`. O site não usa mais `unsafe-inline` em scripts: ele só executa o script com o hash conferido, então um script injetado não roda.

## LGPD
O texto da política (botão "Política de privacidade") é um modelo: revise e, se quiser, peça validação jurídica. Ele diz que os avisos são apagados periodicamente: apague as mensagens do bot de vez em quando, ou ajuste o texto.
