# Privacy check page: the full test (BLU-242)

> **Internal notes. Not for the page.** Everything above the first `---` and the final "Notes for the PM" section are working notes.

- **Status:** DRAFT with results from BLU-241 (`.local/privacy-check/results.md`, 2026-11-28, Chromium only). Tests 1 to 6 were confirmed; test 7 and Firefox/Safari were not run. Ícaro or the PM decides whether Chromium-only is enough to publish.
- **Persona:** A1 (press-freedom advocate) and P1 (work screenshot redactor). Both want a check they can run in five minutes and a statement of what it cannot prove.
- **Page:** `/privacy-check/` (slug proposed; the PM confirms with the SEO brief).
- **Target query:** `does blur image online upload my image` (also: check that an image tool does not upload). Secondary, in plain sentences: verify no upload, network tab.
- **Limits:** title 59 characters at most, meta description 154 at most (counts below, by script).
- **Home section links here** from "Check it yourself". The home keeps `#check-it-yourself`; the use-pixelate-screenshot page links to `/privacy-check/`.
- **Sources:** `claims-check.md` #17 to #27, #53 to #55. New claims on this page are listed in "Notes for the PM".

---

## Head tags

**Title:** `Check That Your Image Is Not Uploaded | Blur My Image`

**Meta description:** `Open your browser's Network tab and see for yourself what Blur My Image sends. Steps for files, paste, drop and links, with what to expect.`

**H1:** `Check for yourself what Blur My Image sends`

Alternative H1: `Does Blur My Image upload your image? Test it in five minutes` (reason: matches the query, but the number "five" is a promise nobody has timed; use it only if the run confirms it).

---

## Copy

Image files you open, drop or paste never leave your device. Links are the one exception. You don't have to take our word for either: your browser lists every request a page makes, and this page shows how to read that list.

You need a desktop browser. The steps use the names from Chrome, Edge and Firefox. Safari calls the same tool Web Inspector, with a Network tab.

## Set up once

1. Open a private window and leave extensions off there. Extensions can add requests of their own.
2. Open this site's editor. Press F12, or right-click the page and choose Inspect, then select the Network tab.
3. If the list has no Method and Domain columns, right-click the column header and add them.
4. Clear the list before every test below, so you read only what that test did.

## Test 1: open a file

1. Clear the Network list.
2. Choose a picture in the drop zone.
3. Paint on it with the Brush.
4. Choose a format and download.

**You should see:** no request that carries your picture. Entries from this site's own address can appear, because the editor loads some of its code after the page first shows. When you download, an entry starting with `blob:` may appear in some browsers: that is your browser handing the finished file to your downloads folder. It is fine either way.

**Red flags:** a request with a method other than GET, or a request to another website, around the moment you opened the picture or pressed download.

## Test 2: paste a screenshot

1. Clear the list.
2. Take a screenshot to the clipboard and press Ctrl+V (Cmd+V on a Mac) on the page.
3. Paint over part of it.

**You should see:** the same as Test 1. A paste is read by your browser from the clipboard. It doesn't ask any server for anything.

## Test 3: drop a file

1. Clear the list.
2. Drag a picture from your desktop anywhere on the page.

**You should see:** the same as Test 1.

## Test 4: a link the image's own server allows

Use an https link to an image from a site that lets other pages read its images. We tested `https://placehold.co/200x100.png`. Third-party images can change, so if a test link stops behaving as described, the problem may be the link and not the editor.

1. Clear the list.
2. Paste the link in the link field, or press Ctrl+V with the link copied.

**You should see:** one GET request to the image's own address (the domain in the link), answered with the image. You should not see a request to `/api/image` on this site. This is the case where the image goes from its server to your browser without touching ours.

## Test 5: a link the image's server refuses

Some servers refuse to let another page read their images. For those, the editor falls back to our server. We tested `https://www.gstatic.com/webp/gallery/1.webp`.

1. Clear the list.
2. Paste an https link to an image from a server that refuses.

**You should see:** a GET request to the image's address that fails with a CORS error (Chromium shows `net::ERR_FAILED`), then a GET request to `/api/image` on this site's address. Its address ends with the link you pasted, so the request carries the link, not the picture. The picture comes back in the response. This is the one case where the link, not the picture, reaches our server first.

## Test 6: an http:// link

1. Clear the list.
2. Paste a link that starts with `http://` (not `https://`).

**You should see:** one GET request to `/api/image` on this site's address, with no direct request to the image's server. The page's security policy blocks a direct http fetch before it leaves, so an http:// link always goes through our server. The Console tab shows one message about that blocked fetch. It is the policy doing its job, not an error in the editor.

## Test 7: the exported file

The exported file has no EXIF metadata: camera model, timestamps and GPS coordinates are dropped. To check it, export a photo that has location data, then open the file's properties (Details on Windows, Get Info on a Mac) or an EXIF viewer, and look for GPS fields. The picture itself can still show a street sign or a house number. Blur removes what you paint over, nothing else.

## Results

We ran the steps on 2026-11-28 in Chromium, in a fresh browser profile with no extensions. The requests come from the same source as the Network tab. Paste and drop were simulated by the test script, not done with a real clipboard or mouse.

| Test | What appeared | Matches |
| --- | --- | --- |
| 1 File | No requests after the editor loaded. Downloads as PNG and WebP worked | Yes |
| 2 Paste | No requests after load | Yes |
| 3 Drop | No requests after load | Yes |
| 4 Link allowed | One GET to `placehold.co`, answered with the image. Nothing to our server | Yes |
| 5 Link refused | A GET to `www.gstatic.com` that failed with a CORS error, then one GET to `/api/image` on our address. The only thing sent to us was the link | Yes |
| 6 http:// link | One GET to `/api/image`. The browser blocked the direct fetch first and logged it | Yes |
| 7 Export | Not run in this pass (see below) | Not checked |

In tests 1 to 3 there were no requests other than GET, none with a body and none to a site other than this one. In tests 4 to 6 every request was a GET with no body.

Loading the editor makes about 19 requests, all GET and all to this site's own address: the page, its scripts and style sheet, and code that loads once the editor starts. About 0.7 MB in total. No fonts, third-party hosts or images.

### What works and what doesn't

- **Works:** files, paste and drop send nothing. All three link cases behave as the steps describe.
- **Not confirmed: `blob:` rows.** The download did not show a `blob:` entry in Chromium. Other browsers may show one. We did not test them.
- **Not run: Firefox and Safari.** Firefox did not open the editor in our test setup, and the Safari run did not finish. The steps use their tool names, but we have not seen their results. Treat this page as verified for Chromium only.
- **Not run: real extensions, real clipboard, real drag.**
- **Not run: the EXIF check in test 7 on a photo with GPS data in this pass.** The automated test suite checks it in CI, but we did not repeat it here.

## What this check cannot show

- **It covers only what you did.** A clean Network tab means that in your session, with those steps, nothing carried your image. It doesn't say what the page could do on another day or with other input.
- **It shows behavior, not a lock.** The page's security policy allows requests to other https sites, so the browser would not block one. The check shows that none was made.
- **Servers keep their own logs.** Any website host records ordinary details of the requests it receives, such as the address asked for. For links, that includes the link you pasted. Your Network tab can't show this.
- **It can't see what a server does after it receives a request.** For files you open, drop or paste there is no request, so there is nothing to see. For links, the image passes through our server, and what the proxy does with it is in the code, not in your Network tab.
- **Extensions can add requests of their own.** That is why the steps start in a private window with extensions left off.
- **The site can change.** Run the check again after an update if the answer matters to you.

The source is public under the MIT license. You can read how files are loaded and exported, and run your own copy. [View on GitHub](https://github.com/icaromol/blur-my-image-online-and-free)

[Back to the editor](/)

---

## Texto em pt-BR (mesma estrutura)

**Título:** `Confira se sua imagem é enviada | Blur My Image`

**Meta description:** `Abra a aba Rede do navegador e veja o que o Blur My Image envia. Passos para arquivo, colar, arrastar e links, com o que esperar.`

**H1:** `Confira você mesmo o que o Blur My Image envia`

Arquivos de imagem que você abre, arrasta ou cola nunca saem do seu dispositivo. Links são a única exceção. Você não precisa acreditar na nossa palavra: o navegador lista todas as requisições que uma página faz, e esta página mostra como ler essa lista.

Você precisa de um navegador no computador. Os passos usam os nomes do Chrome, do Edge e do Firefox. No Safari, a mesma ferramenta se chama Inspetor Web, com uma aba Rede.

## Prepare uma vez

1. Abra uma janela privada e deixe as extensões desligadas nela. Extensões podem fazer requisições próprias.
2. Abra o editor deste site. Aperte F12, ou clique com o botão direito na página e escolha Inspecionar, depois a aba Rede.
3. Se a lista não mostra as colunas Método e Domínio, clique com o botão direito no cabeçalho e adicione.
4. Limpe a lista antes de cada teste abaixo, para ler só o que aquele teste fez.

## Teste 1: abrir um arquivo

1. Limpe a lista.
2. Escolha uma imagem na área de soltar.
3. Pinte sobre ela com o Pincel.
4. Escolha um formato e baixe.

**O que você deve ver:** nenhuma requisição que leve a sua imagem. Podem aparecer entradas do endereço deste próprio site, porque o editor carrega parte do código depois que a página aparece. Ao baixar, pode aparecer uma entrada começando com `blob:` em alguns navegadores: é o navegador entregando o arquivo pronto para a pasta de downloads. Tanto faz se aparece ou não.

**Sinais de alerta:** uma requisição com método diferente de GET, ou uma requisição para outro site, na hora em que você abriu a imagem ou apertou baixar.

## Teste 2: colar uma captura de tela

1. Limpe a lista.
2. Copie uma captura de tela e aperte Ctrl+V (Cmd+V no Mac) na página.
3. Pinte uma parte dela.

**O que você deve ver:** o mesmo do Teste 1. Quem lê a área de transferência é o navegador. Ele não pede nada a nenhum servidor.

## Teste 3: arrastar um arquivo

1. Limpe a lista.
2. Arraste uma imagem da área de trabalho para qualquer lugar da página.

**O que você deve ver:** o mesmo do Teste 1.

## Teste 4: um link que o servidor da imagem permite

Use um link https de uma imagem de um site que deixa outras páginas lerem suas imagens. Testamos `https://placehold.co/200x100.png`. Imagens de terceiros mudam, então, se um link de teste deixar de se comportar como descrito, o problema pode ser o link e não o editor.

1. Limpe a lista.
2. Cole o link no campo de link, ou aperte Ctrl+V com o link copiado.

**O que você deve ver:** uma requisição GET para o endereço da própria imagem (o domínio do link), respondida com a imagem. Você não deve ver requisição para `/api/image` neste site. Neste caso a imagem vai do servidor dela para o seu navegador sem passar pelo nosso.

## Teste 5: um link que o servidor da imagem recusa

Alguns servidores não deixam outra página ler suas imagens. Para esses, o editor recorre ao nosso servidor. Testamos `https://www.gstatic.com/webp/gallery/1.webp`.

1. Limpe a lista.
2. Cole um link https de uma imagem de um servidor que recusa.

**O que você deve ver:** uma requisição GET ao endereço da imagem que falha com erro de CORS (o Chromium mostra `net::ERR_FAILED`), e depois uma requisição GET para `/api/image` no endereço deste site. O endereço dela termina com o link que você colou, então a requisição leva o link, não a imagem. A imagem volta na resposta. É o único caso em que o link, e não a imagem, chega primeiro ao nosso servidor.

## Teste 6: um link http://

1. Limpe a lista.
2. Cole um link que começa com `http://` (não `https://`).

**O que você deve ver:** uma requisição GET para `/api/image` no endereço deste site, sem requisição direta ao servidor da imagem. A política de segurança da página bloqueia a busca direta por http antes de ela sair, então um link http:// sempre passa pelo nosso servidor. A aba Console mostra uma mensagem sobre essa busca bloqueada. É a política fazendo o trabalho dela, não um erro do editor.

## Teste 7: o arquivo exportado

O arquivo exportado não tem metadados EXIF: modelo da câmera, data e hora e coordenadas de GPS são removidos. Para conferir, exporte uma foto que tenha localização, abra as propriedades do arquivo (Detalhes no Windows, Obter Informações no Mac) ou um leitor de EXIF e procure campos de GPS. A imagem em si ainda pode mostrar uma placa de rua ou o número de uma casa. O desfoque tira só o que você pintou.

## Resultados

Rodamos os passos em 28/11/2026 no Chromium, num perfil novo e sem extensões. As requisições vêm da mesma fonte que a aba Rede. Colar e arrastar foram simulados pelo script de teste, não feitos com área de transferência ou mouse reais.

| Teste | O que apareceu | Confere |
| --- | --- | --- |
| 1 Arquivo | Nenhuma requisição depois que o editor carregou. Os downloads em PNG e WebP funcionaram | Sim |
| 2 Colar | Nenhuma requisição depois do carregamento | Sim |
| 3 Arrastar | Nenhuma requisição depois do carregamento | Sim |
| 4 Link permitido | Um GET para `placehold.co`, respondido com a imagem. Nada para o nosso servidor | Sim |
| 5 Link recusado | Um GET para `www.gstatic.com` que falhou com erro de CORS, e depois um GET para `/api/image` no nosso endereço. A única coisa enviada a nós foi o link | Sim |
| 6 Link http:// | Um GET para `/api/image`. O navegador bloqueou antes a busca direta e registrou o bloqueio | Sim |
| 7 Exportação | Não rodamos nesta rodada (veja abaixo) | Não conferido |

Nos testes 1 a 3 não houve requisição que não fosse GET, nenhuma com corpo e nenhuma para outro site que não este. Nos testes 4 a 6 toda requisição foi um GET sem corpo.

Carregar o editor faz cerca de 19 requisições, todas GET e todas para o endereço deste próprio site: a página, seus scripts e a folha de estilo, e o código que carrega quando o editor começa. Cerca de 0,7 MB no total. Sem fontes, sem hosts de terceiros, sem imagens.

### O que funciona e o que não

- **Funciona:** arquivo, colar e arrastar não enviam nada. Os três casos de link se comportam como os passos descrevem.
- **Não confirmado: linhas `blob:`.** O download não mostrou uma entrada `blob:` no Chromium. Outros navegadores podem mostrar. Não testamos.
- **Não rodado: Firefox e Safari.** O Firefox não abriu o editor no nosso ambiente de teste, e a rodada no Safari não terminou. Os passos usam os nomes das ferramentas deles, mas não vimos os resultados. Trate esta página como verificada só para o Chromium.
- **Não rodado: extensões reais, área de transferência real, arrastar real.**
- **Não rodado: a conferência de EXIF do teste 7 numa foto com GPS nesta rodada.** A suíte de testes automáticos confere isso no CI, mas não repetimos aqui.

## O que a conferência não mostra

- **Cobre só o que você fez.** Uma aba Rede limpa quer dizer que, na sua sessão e com esses passos, nada levou a sua imagem. Não diz o que a página poderia fazer em outro dia ou com outra entrada.
- **Mostra o comportamento, não um cadeado.** A política de segurança da página permite requisições a outros sites https, então o navegador não bloquearia uma. A conferência mostra que nenhuma foi feita.
- **Servidores guardam os próprios registros.** Qualquer hospedagem anota detalhes comuns das requisições que recebe, como o endereço pedido. Para links, isso inclui o link que você colou. A sua aba Rede não mostra isso.
- **Não vê o que um servidor faz depois de receber uma requisição.** Para arquivos que você abre, arrasta ou cola não há requisição, então não há o que ver. Para links, a imagem passa pelo nosso servidor, e o que o proxy faz com ela está no código, não na sua aba Rede.
- **Extensões podem fazer requisições próprias.** Por isso os passos começam numa janela privada com as extensões desligadas.
- **O site muda.** Repita a conferência depois de uma atualização se a resposta importa para você.

O código é público, sob a licença MIT. Você pode ler como os arquivos são carregados e exportados, e rodar a sua própria cópia. [Ver no GitHub](https://github.com/icaromol/blur-my-image-online-and-free)

[Voltar ao editor](/)

---

## Notes for the PM (internal, not for the page)

**New claims on this page, now registered in `claims-check.md` as #79 to #86:**

| Claim | Proof | Status |
| --- | --- | --- |
| A paste is read by the browser from the clipboard and asks no server for anything | `src/ui/App.vue`:97-102 (paste handler on `window`); the results confirm it | Confirm with results |
| Test 4: direct GET to the image's host, no `/api/image` | README:103, `src/input/url.ts`:68-91 | Confirm with results (needs a test URL that allows CORS) |
| Test 5: a failed or blocked request to the image host, then GET `/api/image` whose URL holds the link | README:82 (the proxy receives the URL), `src/input/url.ts`:77-109 | Confirm with results. Whether the failed direct request shows in the Network tab, and how, differs by browser |
| Test 6: no direct request for an http:// link; the policy blocks it before it leaves | README:82, claims-check #20 | Confirm with results. A blocked request may still show as a failed entry in some browsers; if so, the line changes |
| A private window usually keeps most extensions out | Dropped (BLU-328): the page now follows the home rule of #55. It says only "leave extensions off there" and that extensions can add requests | Resolved |
| Safari: Web Inspector with a Network tab | General browser knowledge, no repo source | Verify or remove |
| Right-click header adds Method and Domain columns | Chrome and Firefox behavior | Verify against the results run |
| EXIF check in Test 7 via file properties or a viewer | Claims-check #23 (`e2e/exif.spec.ts`) for the claim; the viewer steps are general | Fine, but Windows "Details" shows GPS only for formats that carry it; PNG has none to show. Say so if the results run used PNG |
| "Public image host usually allows CORS" in Test 4 | Not sourced | Replace with a named, tested link from the results, or delete |

**Dropped on purpose:** the one-hour Vercel log (D-032 keeps it out of the landing), "our code logs nothing" (same), "five minutes" in the main H1 (nobody timed it; it is only in the alternative H1).

**Link notice (BLU-328):** the app no longer shows "Links are fetched through our server..." under the link field. Commit d45e7d3 removed `input.linkNotice` from en.json and pt-BR.json, so there is no real warning text to quote and the page no longer quotes it in either language. README:82 still says the app shows it; the PM should fix the README or bring the notice back. claims-check #19 is marked accordingly.

**After BLU-241:** results folded in. Test links named (placehold.co allows CORS, gstatic.com refuses; check with curl before relying on them). "Public image host usually allows CORS" is gone. Safari name, header-column tip and "private window keeps most extensions out" still unverified. **Analytics (D-049, PR #35):** when Vercel Web Analytics lands, the Network tab will show a request to `/_vercel/insights/` carrying the page address, not the image. Then the page's "no requests" lines and the home's step 3 must change, and this check re-run on the hosted build.

**Counts (script):** title 53 (limit 59), meta description 139 (limit 154); pt-BR title 47, pt-BR meta 129. Home section "What stays on your device": 155 words, was 298.
