# Homologação técnica • phsouza.dev

O registro de 27/12 preserva a avaliação original. Para o estado atualizado, consultar os [ajustes finais da Fase 6](#ajustes-finais-da-fase-6).

## Escopo e rastreabilidade

O portfólio apresenta o serviço de desenvolvimento web, o perfil profissional, três estudos de caso e os canais de contato. O desenvolvimento começou em 21/12/2026, conforme o registro inicial de implementação. A homologação desta rodada começou e terminou em 27/12/2026. As datas e horas deste relatório seguem America/Sao_Paulo.

| Referência                                              | Condição avaliada                                                                                                                                                                                                                      |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Local                                                   | Branch `chore/homologacao`, base `ee0c7ca` após a integração da PR #3 e do favicon. Build de produção no preview estático oficial. A árvore local já tinha uma mudança de URL externa na RodriPlanejados, preservada fora dos commits. |
| [Vercel temporária](https://portfolio-sano.vercel.app/) | Implantação pública existente. O favicon e as funcionalidades são compatíveis com a entrega da Fase 5. O link da RodriPlanejados ainda aponta à Vercel. O SHA implantado não foi confirmado. As correções desta rodada são locais.     |
| Cloudflare Pages                                        | Destino definitivo adiado. AUD-08 parcialmente verificado. Sem publicação, domínio ativo, Analytics ou validação real do host nesta rodada.                                                                                            |

Ambiente de laboratório com Intel Core i5, 8 GB de RAM, macOS Monterey 12.7.6, Chrome 150.0.7871.125, Node.js 24.14.1 e npm 11.21.3. Dependências instaladas confirmadas com `npm ls --depth=0`.

| Área      | Versões                                                                                                                      |
| --------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Aplicação | React e React DOM 19.3.1, React Router 8.5.5 em Framework Mode, react-markdown 10.1.0                                        |
| Build     | Vite 8.3.8, Tailwind CSS e plugin Vite 4.3.5, TypeScript 6.0.3                                                               |
| Qualidade | ESLint 10.15.0, Prettier 3.8.3, Vitest 4.1.12, React Testing Library 16.3.2, Playwright 1.62.1, Lighthouse 13.9.1 temporário |

## Critérios e reprodução

As cinco rotas devem entregar HTML específico em acesso direto e recarga, funcionar com navegação por teclado e conservar o conteúdo com JS desligado. Requerem foco perceptível nos controles, layout sem transbordamento, vídeos operáveis, erro 404 real em caminhos inválidos e metadados coerentes. As referências são [produto](produto.md), [design](design.md), [implementação](implementacao.md) e [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/).

Em ambiente limpo, instalar com `npm ci` e executar os comandos abaixo, em sequência, a partir da raiz. A homologação utilizou as dependências já instaladas e conferiu a compatibilidade com o lockfile. O Playwright usa o Chrome instalado no Monterey e sobe o preview automaticamente. Encerrar qualquer preview próprio na porta 4173 antes da suíte.

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e -- --output=test-results/e2e
git diff --check
npm audit
npm audit --omit=dev
```

| Verificação local                     | Base `ee0c7ca` | Após `cf3aeee` e `7d883c1` |
| ------------------------------------- | -------------- | -------------------------- |
| Formatação, lint, tipos, build e diff | Aprovados      | Aprovados                  |
| Vitest                                | 20/20          | 20/20                      |
| Playwright em 390 × 844 e 1350 × 900  | 68/68          | 68/68                      |

A última execução de CI informada antes desta fase também passou em 20 e 68 testes, respectivamente. A revisão local não foi enviada para CI. As verificações no host temporário foram separadas da suíte oficial local.

## Lighthouse

Os números são de laboratório. Não há distribuição de usuários reais, avaliação de INP em campo ou aprovação de Core Web Vitals em produção. O PageSpeed Insights oficial respondeu HTTP 429 por cota nos dois perfis da Home. Não foram obtidos resultados complementares desse serviço.

A coleta usou a API de navegação do [Lighthouse 13.9.1](https://github.com/GoogleChrome/lighthouse/tree/v13.9.1), Chrome headless, cache de página frio e as quatro categorias padrão avaliadas em série. O perfil mobile usou a configuração padrão e desktop usou `core/config/desktop-config.js`. O [throttling simulado](https://github.com/GoogleChrome/lighthouse/blob/v13.9.1/docs/throttling.md) estima o desempenho a partir da execução observada, sensível a variações do processador. Builds e testes de navegador ficaram parados durante a coleta.

| Perfil  | Tela em CSS px | Escala |    RTT | Vazão em Kbps | Multiplicador de CPU |
| ------- | -------------- | -----: | -----: | ------------: | -------------------: |
| Mobile  | 412 × 823      |   1,75 | 150 ms |       1.638,4 |                    4 |
| Desktop | 1350 × 940     |      1 |  40 ms |        10.240 |                    1 |

Para reproduzir com a CLI, iniciar `npm run preview` depois do build. Repetir com as cinco URLs locais e temporárias. Fazer três passagens por combinação, sem concorrência.

```sh
npm exec --yes --ignore-scripts --package=lighthouse@13.9.1 -- lighthouse http://127.0.0.1:4173/ --chrome-flags="--headless=new" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=stdout
```

Acrescentar `--preset=desktop` para o segundo perfil. O objetivo de desempenho é 96–100 no mobile e 100 no desktop. Acessibilidade, boas práticas e SEO exigem 100 em ambos. Na tabela, D, A, BP e SEO são as medianas das respectivas pontuações. FCP, LCP, Speed Index (SI) e Total Blocking Time (TBT) são medianas em milissegundos. CLS é adimensional. Cada coluna usa a própria mediana. A [pontuação de desempenho](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring) é calculada pelo Lighthouse em cada execução.

| Ambiente | Perfil  | Página  | Desempenho (3 rodadas) |   D |   A |  BP | SEO |  FCP |  LCP |   SI | TBT |    CLS |
| -------- | ------- | ------- | ---------------------- | --: | --: | --: | --: | ---: | ---: | ---: | --: | -----: |
| Local    | mobile  | Home    | 74 / 91 / 97           |  91 | 100 | 100 | 100 | 1002 | 1002 | 1074 | 365 |      0 |
| Local    | mobile  | Sobre   | 89 / 99 / 99           |  99 | 100 | 100 | 100 |  816 |  816 |  859 | 134 | 0.0002 |
| Local    | mobile  | Rodri   | 96 / 93 / 97           |  96 | 100 | 100 | 100 |  902 | 2073 | 1228 | 188 | 0.0006 |
| Local    | mobile  | Pedidos | 76 / 79 / 95           |  79 | 100 | 100 | 100 | 1062 | 1454 | 1417 | 936 |      0 |
| Local    | mobile  | CLI     | 71 / 95 / 93           |  93 | 100 | 100 | 100 | 1105 | 1471 | 1472 | 308 | 0.0006 |
| Local    | desktop | Home    | 99 / 100 / 100         | 100 | 100 | 100 | 100 |  302 |  302 |  445 |  18 | 0.0008 |
| Local    | desktop | Sobre   | 100 / 100 / 100        | 100 | 100 | 100 | 100 |  274 |  274 |  342 |   0 | 0.0328 |
| Local    | desktop | Rodri   | 86 / 100 / 100         | 100 | 100 | 100 | 100 |  326 |  512 |  548 |   9 | 0.0006 |
| Local    | desktop | Pedidos | 99 / 100 / 100         | 100 | 100 | 100 | 100 |  283 |  313 |  531 |   0 |      0 |
| Local    | desktop | CLI     | 100 / 100 / 100        | 100 | 100 | 100 | 100 |  277 |  277 |  524 |   0 |      0 |
| Vercel   | mobile  | Home    | 97 / 98 / 93           |  97 | 100 | 100 |  92 | 1209 | 1209 | 1209 | 187 |   0.04 |
| Vercel   | mobile  | Sobre   | 98 / 96 / 96           |  96 | 100 | 100 |  91 |  931 |  931 |  977 | 212 | 0.0002 |
| Vercel   | mobile  | Rodri   | 95 / 94 / 94           |  94 | 100 | 100 |  92 | 1213 | 1756 | 1330 | 268 | 0.0005 |
| Vercel   | mobile  | Pedidos | 93 / 94 / 79           |  93 | 100 | 100 |  92 | 1306 | 1544 | 1634 | 299 |      0 |
| Vercel   | mobile  | CLI     | 65 / 92 / 88           |  88 | 100 | 100 |  92 | 1266 | 1471 | 1497 | 482 |  0.009 |
| Vercel   | desktop | Home    | 100 / 100 / 100        | 100 | 100 | 100 |  92 |  305 |  305 |  429 |   5 | 0.0008 |
| Vercel   | desktop | Sobre   | 100 / 100 / 100        | 100 | 100 | 100 |  91 |  284 |  284 |  356 |   0 |      0 |
| Vercel   | desktop | Rodri   | 99 / 100 / 72          |  99 | 100 | 100 |  92 |  364 |  432 |  496 | 103 | 0.0006 |
| Vercel   | desktop | Pedidos | 100 / 100 / 81         | 100 | 100 | 100 |  92 |  414 |  416 |  676 |  46 | 0.0008 |
| Vercel   | desktop | CLI     | 100 / 100 / 100        | 100 | 100 | 100 |  92 |  354 |  354 |  537 |   0 | 0.0008 |

As três rodadas por combinação começaram entre 00:52:50 e 01:03:06 de 27/12/2026. As 60 execuções foram consideradas, sem alertas do coletor. **Desempenho atingiu a meta em 13 de 20 combinações** pelas medianas. Acessibilidade e boas práticas atingiram 100 nas 20. SEO atingiu 100 nas dez locais e ficou abaixo nas dez remotas. A auditoria `robots-txt` indicou quatro erros ao interpretar HTML na Vercel.

### Diagnóstico e comparação

- A variação mais importante foi o bloqueio da thread principal. Sem alteração entre as três medições, a Home local mobile teve TBT de 1.605, 365 e 200 ms. Em Pedidos a mediana local mobile chegou a 936 ms. Na segunda passagem houve cerca de 1,43 s de estilos e layout e 1,39 s de avaliação de scripts. A carga inicial e a hidratação são pontos de investigação. A variação no mesmo equipamento impede atribuir todo o custo a um módulo.
- O maior elemento foi o título na Home, o parágrafo inicial no Sobre e, em geral, o poster nas páginas de projeto. Na CLI também apareceu o título. O maior CLS mediano foi 0,04. A folha de estilo principal bloqueia a renderização, com cerca de 24,5 kB antes de compressão e 5,9 kB gzip. A Manrope local usa WOFF2 de cerca de 24 KiB e `font-display: swap`. Não se observou perda de conteúdo com a troca da fonte.
- O carregamento divide o código por rota. A entrada do cliente tem cerca de 223 kB e o módulo de runtime 126 kB (aproximadamente 69 e 41 kB gzip). A economia potencial de JS não executado na carga inicial ficou em torno de 58–65 KiB. Parte do código atende a interações posteriores. Não se confirmou transferência redundante de scripts que justificasse alterar o empacotamento.
- `ArticleText`, com react-markdown, mede 119.165 bytes, cerca de 36 kB gzip. Apareceu nas quatro internas e ficou fora da Home. Os três textos de projetos entram juntos no módulo de projeto de cerca de 13,3 kB (5,7 kB gzip). O Sobre carrega seu próprio texto. Separar documentos tão pequenos acrescentaria requisições sem ganho comprovado.
- Na Home há uma capa WebP de 1600 × 866 px com cerca de 96 KiB e duas prévias vetoriais. O Lighthouse estimou potencial de cerca de 81 KiB na entrega de imagem mobile. A capa em destaque já é antecipada e as demais são carregadas sob demanda. A Home não pediu os MP4. Nas páginas internas, investigar a prioridade do poster somente se a descoberta tardia se repetir. O maior MP4 tem cerca de 1,1 MiB.
- Nenhuma otimização de runtime foi aplicada. Os 51 arquivos não ocultos preexistentes incluídos na comparação tiveram a mesma assinatura conjunta nos builds anterior e posterior, inclusive HTML, CSS, JS e mídia. As mudanças mensuráveis na saída foram de quatro arquivos do Finder para zero e de HTTP 404 para 200 em `/robots.txt` local. A variação de desempenho do reteste não representa ganho ou perda atribuível a essas mudanças.

### Reteste local após os ajustes de saída

Uma execução adicional por combinação verificou o arquivo de rastreamento. As dez notas de SEO permaneceram em 100. Essas observações isoladas estão separadas das medianas da linha de base. Os horários seguem o fuso do relatório, em 27/12/2026. As unidades são as mesmas da primeira tabela.

| Hora     | Perfil  | Página  | D/A/BP/SEO      |  FCP |  LCP |   SI |  TBT |    CLS |
| -------- | ------- | ------- | --------------- | ---: | ---: | ---: | ---: | -----: |
| 01:11:01 | mobile  | Home    | 76/100/100/100  | 1248 | 1248 | 1771 | 1270 |      0 |
| 01:11:13 | mobile  | Sobre   | 97/100/100/100  |  835 |  835 |  907 |  206 | 0.0002 |
| 01:11:22 | mobile  | Rodri   | 87/100/100/100  | 1025 | 2156 | 1567 |  452 | 0.0006 |
| 01:11:33 | mobile  | Pedidos | 77/100/100/100  | 1054 | 1488 | 1758 | 1144 |      0 |
| 01:11:43 | mobile  | CLI     | 97/100/100/100  | 1060 | 1493 | 1352 |  191 |      0 |
| 01:11:53 | desktop | Home    | 99/100/100/100  |  432 |  432 |  658 |  111 | 0.0008 |
| 01:12:04 | desktop | Sobre   | 100/100/100/100 |  274 |  274 |  336 |    0 | 0.0328 |
| 01:12:14 | desktop | Rodri   | 100/100/100/100 |  311 |  498 |  623 |   12 | 0.0006 |
| 01:12:24 | desktop | Pedidos | 99/100/100/100  |  294 |  308 |  573 |  100 |      0 |
| 01:12:35 | desktop | CLI     | 100/100/100/100 |  275 |  275 |  521 |    0 |      0 |

## Entrega de HTML e navegação

Os valores abaixo são de navegações com `Accept: text/html`. Para cada ambiente e URL da matriz foram executadas entrada e recarga, com e sem JavaScript, totalizando 96 observações. Não houve redirecionamento nem `Location` na matriz. A query permaneceu na URL. Cada rota válida entregou um `main`, um `h1`, idioma pt-BR e título e descrição próprios antes e depois da hidratação.

| URL                          | Preview HTTP | Vercel HTTP | Título ou estado inicial                             |
| ---------------------------- | -----------: | ----------: | ---------------------------------------------------- |
| `/`                          |          200 |         200 | Desenvolvedor de sites e ferramentas web.            |
| `/sobre`                     |          200 |         200 | Sobre mim · Pedro Henrique                           |
| `/sobre/`                    |          200 |         200 | Mesmo HTML de Sobre                                  |
| `/sobre?teste=1`             |          200 |         200 | Mesmo conteúdo de Sobre                              |
| `/projetos/rodriplanejados`  |          200 |         200 | RodriPlanejados · Pedro Henrique                     |
| `/projetos/rodriplanejados/` |          200 |         200 | Mesmo HTML de Rodri                                  |
| `/projetos/gerenciador`      |          200 |         200 | Gerenciador de pedidos e recibos · Pedro Henrique    |
| `/projetos/organizador-cli`  |          200 |         200 | Organizador de documentos via CLI · Pedro Henrique   |
| `/projetos/ausente`          |          404 |         200 | Erro local. Na Vercel, fallback vazio sem JS         |
| `/ausente`                   |          404 |         200 | Erro local. Na Vercel, fallback vazio sem JS         |
| `/404`                       |          404 |         200 | Página não encontrada                                |
| `/404.html`                  |          200 |         200 | Página não encontrada, arquivo explícito com noindex |

**Reprovado na Vercel para caminhos inexistentes.** A resposta inicial dos dois caminhos inválidos equivale a `/__spa-fallback.html` (1.700 bytes, sem título nem `main`). Com JS, o cliente apresenta um único conteúdo de erro e o HTTP permanece 200, caracterizando soft 404. Sem JS, a mensagem não aparece. No preview, as duas variantes recebem o documento estático de erro com um único `main`. O acesso direto ao próprio arquivo de erro com 200 não mede o status de uma URL inexistente. O fallback técnico responde 200 nos dois ambientes quando solicitado diretamente.

**Aprovado nos fluxos exercitados.** Nos dois ambientes foram verificados menu mobile, cards, links contextuais do Sobre, sequência editorial sem próximo item na CLI, retorno às seções, histórico para trás e para frente, modal e destinos de GitHub, LinkedIn e e-mail. Os destinos foram conferidos sem envio de mensagens. Título, descrição, ícone e foco acompanharam a navegação interna. Sem exceções da aplicação, avisos de hidratação, duplicação de conteúdo ou erros inesperados de console nos fluxos. Os erros de rede dos 404 locais eram esperados. Sem JS, os links do HTML e os controles nativos asseguram o acesso ao conteúdo. Interações dependentes de script, como abrir o diálogo, ficam fora desse modo.

## Acessibilidade, mídias e responsividade

**Parcialmente verificado frente à WCAG 2.2 AA.** O Lighthouse não substitui avaliação com tecnologia assistiva. As verificações com Playwright usaram Chrome. A inspeção visual incluiu a Home a 390 e 1350 px comparada à prancha, o Sobre a 768 px, Pedidos a 1350 px e a CLI a 320 px. Não houve mudança de design.

| Aspecto               | Evidência e limite                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Estrutura e leitura   | Um h1 por página, níveis de títulos coerentes, regiões semânticas, controles nomeados e textos alternativos. Sem IDs duplicados nem referências ARIA quebradas na amostra. A sequência falada permanece pendente.                                                                                                                                                                                                                                 |
| Teclado e foco        | Tab e Shift+Tab percorrem os controles. Enter abre os destinos, Espaço opera o vídeo e Escape fecha menu e modal. O acionador recupera o foco após o modal. O foco vai para o principal ou fragmento sem a borda de seção. O controle seguinte conserva o indicador visível. Não se detectou aprisionamento indevido.                                                                                                                             |
| Contraste e toque     | Sobre `#18191b`, texto `#b8b9bc` 8,97∶1, ações `#dbdcdf` 12,83∶1 e títulos e foco `#f1f1f0` 15,57∶1. Divisórias decorativas de contraste baixo não carregam informação. Links em prosa são sublinhados. Alvos abaixo de 24 CSS px no Sobre são links dentro do texto, exceção do critério 2.5.8.                                                                                                                                                  |
| Reflow e legibilidade | Cinco rotas em ambos os ambientes a 320, 375, 390, 430, 768, 1024, 1350, 1440 e 1920 px, mais 667 × 320 na horizontal. Nas 100 combinações, não se detectou rolagem horizontal, colisões de controles ou cortes relevantes. Verificados margens, header, menu, modal, títulos, artigos e proporções. A ampliação da raiz para 200% em 640 × 400 manteve o reflow. O zoom nativo de 200% ainda exige validação.                                    |
| Reprodução            | Nos dois ambientes, três vídeos operáveis com controles nativos sem JS. Após hidratação, um botão personalizado, poster, loop, `preload="none"`, reprodução visível, pausa fora da área e preservação da pausa manual. Movimento reduzido exige início manual. A falha simulada de Rodri conservou capa, mensagem e texto. A troca de aba ficou inconclusiva, pois o Chrome automatizado manteve `document.hidden` falso mesmo em janela visível. |

A inspeção de quatro quadros por MP4 foi comparada com a descrição associada. A Rodri (1152 × 792) mostra os ambientes e a abertura da galeria. Pedidos (800 × 704) mostra a venda, o parcelamento e o recibo com vencimentos. A CLI (800 × 458) mostra o comando, a escolha do ramo e a confirmação. Os textos comunicam as ações essenciais observadas. Não foi identificada necessidade de reescrita. A amostra não cobre todos os quadros nem substitui a revisão de privacidade.

## SEO, recursos públicos e integridade

**Parcialmente verificado.** Há títulos e descrições distintos nas cinco rotas, disponíveis sem executar scripts. As variantes com barra final e parâmetros entregam conteúdo equivalente. Faltam canonical, Open Graph, arte de compartilhamento aprovada e sitemap. A prévia social completa não pôde ser validada. `/sitemap.xml` resulta em 404 local e em HTML de fallback 200 na Vercel. A nota local de SEO não cobre essas lacunas.

- O monograma PH é referenciado uma vez por documento em `/favicon.ico?v=2`. Os 34.494 bytes de `public/favicon.ico` coincidem com o build e o recurso remoto. Não há referência ao ícone anterior. A Vercel revalida o arquivo e o parâmetro permite invalidar a URL em futura troca do binário.
- Nas cinco páginas, 39 recursos distintos referenciados diretamente no HTML por ambiente responderam 200 sem fallback HTML. Na amostra da Vercel, HTML com Brotli e revalidação, JS e CSS com Brotli, `immutable` e `max-age=31536000`. Fonte e MP4 com revalidação e sem compressão HTTP adicional. Não se extrapola esse cache para outro host.
- `public/robots.txt` exclui apenas o fallback técnico do rastreamento. **O endereço temporário ainda pode ser indexado.** Faltam `noindex` e `X-Robots-Tag` nas páginas válidas observadas. A [documentação de cabeçalhos da Vercel](https://vercel.com/docs/headers/response-headers) distingue os ambientes de implantação. O nome do host não garante proteção.
- **Proposta sem implementação.** Enquanto a Vercel for exclusivamente temporária, verificar a disponibilidade da [variável de sistema VERCEL](https://vercel.com/docs/environment-variables/system-environment-variables) durante o build. Se aprovada, condicionar a `VERCEL=1` o `noindex` do HTML temporário, preservar o noindex próprio do 404 e testar a ausência da diretiva nas cinco rotas do build definitivo. Não bloquear o acesso do robô aos documentos que precisa ler para [respeitar noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing). A proteção pode reduzir o SEO de laboratório da homologação.
- Após ativar o domínio e confirmar a URL final de cada rota, usar `https://phsouza.dev` como origem de canonical e de `og:url`, definir `og:image` absoluto com arte aprovada e conferir título, descrição e compartilhamento sem JS. Listar apenas as cinco URLs públicas finais no sitemap. Não incluir erros, aliases, fallback ou endereço temporário.

### Dependências, segurança e privacidade

O manifesto, as versões diretas no lockfile e a instalação foram compatíveis. A auditoria do npm reportou zero vulnerabilidades conhecidas tanto na árvore completa quanto com `--omit=dev`. Não se identificou dependência direta claramente dispensável. React, React DOM, React Router e react-markdown compõem as dependências de aplicação. Ferramentas de build, tipos, lint e testes ficam em desenvolvimento. Nenhum pacote do projeto foi instalado, atualizado ou substituído nesta rodada.

`ArticleText.tsx` ignora HTML bruto, resolve links internos pelo catálogo e admite o link de mídia declarado ou HTTPS. O conteúdo editorial é local. O filtro de HTTPS não equivale a uma lista fechada de domínios. Não foram encontrados segredos evidentes, arquivos de ambiente ou mapas de código na saída inspecionada. A revisão é defensiva e amostral. Configurações do editor já rastreadas ficam fora do build. Resultados e planejamento permanecem ignorados pelo Git.

A demonstração de Pedidos usa dados de exemplo nos quadros vistos. A gravação da CLI exibe parte de um caminho de diretório e o GIF preexistente permanece acessível na pasta pública, embora o player use MP4. Revisar essa exposição antes da distribuição definitiva. Nenhum original foi alterado.

## Publicação e recuperação

1. Fixar a revisão aprovada e Node.js 24.14.1. Instalar com `npm ci`, executar a matriz e publicar somente `build/client` gerado por `npm run build` quando houver autorização. O [React Router](https://reactrouter.com/how-to/pre-rendering) opera em Framework Mode com `ssr: false`. O catálogo enumera os slugs concretos. Há cinco arquivos `index.html`, um `404.html` na raiz, o fallback técnico, robots e recursos estáticos. Não há servidor de aplicação em produção.
2. No preview local, o [gancho de preview do Vite](https://vite.dev/guide/api-plugin.html#configurepreviewserver) resolve arquivos existentes sem barra e entrega 404 para navegações inválidas. Esse middleware não é publicado. A Vercel serve hoje os documentos válidos, mas a resolução de caminhos ausentes requer revisão das regras efetivas do host. A configuração remota não foi inspecionada ou alterada.
3. No [Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/), um `404.html` no topo desativa o fallback automático de SPA. A plataforma pode redirecionar arquivos HTML para URLs normalizadas. Manter os índices por pasta, sem reescrita global para a Home. Validar a matriz completa em Pages, incluindo barras, `Location`, query, MIME, 404 e recargas com e sem JS. **AUD-08 continua parcial** até essa execução.
4. Na futura [integração Git](https://developers.cloudflare.com/pages/configuration/git-integration/), reservar `main` para produção autorizada e revisar a exposição dos previews de branches antes de enviar mudanças. Após a aquisição do domínio, confirmar associação, DNS, certificado, HTTPS, host preferido e destinos de redirecionamento. Só então fechar os metadados definitivos. Conferir revalidação de HTML e ativos sem hash, cache duradouro dos arquivos com hash e atualização de favicon e mídia após nova publicação.
5. Habilitar futuramente [Cloudflare Web Analytics](https://developers.cloudflare.com/pages/how-to/web-analytics/) pela integração de Pages apenas após autorização. Conferir a injeção uma única vez e a coleta de visualizações em acesso direto e navegação interna, sem enviar dados de contato. Configuração e dados reais não fazem parte desta medição.
6. Após cada publicação, registrar SHA e URL, repetir a matriz HTTP, navegação, mídias, foco, SEO e Lighthouse. Em falha crítica, interromper a promoção, restaurar o último deployment aprovado com o [rollback do Pages](https://developers.cloudflare.com/pages/configuration/rollbacks/) ou reimplantar a revisão conhecida no host temporário, mediante autorização. Revalidar URLs, recursos e cache antes de liberar tráfego.

Para reproduzir as inspeções HTTP, consultar cada URL da tabela com `curl -sS --compressed -i -H 'Accept: text/html' URL` sem seguir redirecionamentos na primeira leitura. Comparar status, Location, corpo inicial e cabeçalhos com o DOM após navegação e recarga em contextos de navegador com JS ligado e desligado. Incluir `/robots.txt`, `/sitemap.xml`, `/__spa-fallback.html` e o ícone versionado.

## Achados e backlog

Nenhum P0 identificado nos fluxos testados. As prioridades referem-se ao risco para a publicação. O estado remoto registrado precede os ajustes locais.

| ID e prioridade | Ambiente, rota e evidência                                                                 | Impacto e causa                                                                                | Referência, ação e reteste                                                                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| H06-01 · P1     | Vercel, duas URLs inexistentes com 200 e HTML vazio sem JS                                 | Visitante pode ver tela em branco. O host entrega o fallback de SPA, regra exata desconhecida. | `build/client/404.html`, `__spa-fallback.html`. Rever resolução no host e exigir 404 com mensagem sem JS. Local aprovado, remoto reprovado.                     |
| H06-02 · P1     | Vercel, cinco rotas sem proteção de indexação                                              | Versão temporária pode aparecer em buscas. Falta diretiva específica do ambiente.              | `src/root.tsx` e build. Proposta condicional apenas documentada por decisão do responsável. Sem reteste.                                                        |
| H06-03 · P1     | Ambos, cinco rotas sem canonical, Open Graph e sitemap funcional                           | Variantes equivalentes e compartilhamento incompleto. Domínio e arte pendentes.                | `src/pages/`, `public/`. Resolver com origem definitiva e imagem aprovada, validar HTML e prévia social.                                                        |
| H06-04 · P2     | Vercel, `/robots.txt` com HTML e dez medianas de SEO abaixo da meta                        | Fallback no lugar de regras de rastreamento.                                                   | `public/robots.txt` adicionado. Local 200 text/plain e dez retestes de SEO 100. Remoto depende de nova revisão.                                                 |
| H06-05 · P2     | Build local, quatro arquivos ocultos copiados de `public/`                                 | Metadados de diretórios indevidos na saída de publicação.                                      | `react-router.config.ts` filtra somente as cópias geradas de `.DS_Store`. Zero no build repetido, originais preservados.                                        |
| H06-06 · P2     | Mobile local em Home, Pedidos e CLI. Vercel em Rodri, Pedidos e CLI mobile e Rodri desktop | Bloqueio variável da thread principal pode atrasar interação. Causa exclusiva não isolada.     | `src/root.tsx`, módulos de rota e runtime. Repetir em hardware independente e perfilar tarefas longas antes de alterar hidratação. Sem otimização especulativa. |
| H06-07 · P2     | Ambos, mídia da CLI em `public/images/projects/organizador-cli/`                           | O terminal pode expor nomes de diretórios. GIF permanece público por decisão anterior.         | Revisar quadros e aprovar a exposição antes da publicação definitiva. Sem alteração de mídia.                                                                   |
| H06-08 · P3     | Home mobile, estimativa de economia na capa WebP                                           | Possível transferência acima do necessário em telas estreitas.                                 | `public/images/projects/rodriplanejados/capa.webp`. Avaliar versão responsiva apenas com autorização e teste de qualidade visual.                               |

### Checklist manual e retestes pendentes

- [ ] VoiceOver com Safari e leitor de tela em celular. Confirmar regiões, leitura dos títulos, anúncio de destino e erros, foco em fragmentos, diálogo e descrição dos vídeos.
- [ ] Zoom nativo a 200% e 320 CSS px em navegador real. Conferir menu, foco sem obstrução, modal, quebra dos títulos e ausência de rolagem horizontal.
- [ ] iOS e Android físicos. Verificar toque, orientação, vídeo inline e controles nativos sem JS. Testar também Firefox e Safari desktop.
- [ ] Alternar abas com vídeo em reprodução e depois pausado manualmente. Confirmar pausa em segundo plano, retomada automática apenas no primeiro caso e preferência por movimento reduzido.
- [ ] Revisar diretórios visíveis nas mídias, prévias ilustrativas e arte de compartilhamento. Confirmar a revisão do destino externo de Rodri antes de comparar os ambientes.
- [ ] Na próxima revisão da Vercel, verificar SHA, robots em texto simples, exclusão dos metadados no artefato, SEO dos dez perfis, favicon e recarga nas cinco rotas. Repetir os dois caminhos inválidos sem JS e com JS. A publicação destes commits, isoladamente, não corrige a política de indexação nem o soft 404.
- [ ] Em Pages, concluir AUD-08 e conferir indexação, compartilhamento, sitemap, HTTPS, cache, métricas e recuperação.

## Parecer técnico

**Aprovação parcial.** Os fluxos principais funcionaram para visitantes nos cenários testados. A base local pode seguir para revisão técnica. A divulgação ampla do endereço temporário e a liberação definitiva ainda não são recomendadas. A Vercel falhou nas URLs inválidas e continua indexável. As metas de desempenho não foram atingidas de forma consistente. A validação com tecnologias assistivas e a preparação final de SEO estão incompletas. A compatibilidade com Pages é documental.

A inspeção de tráfego real e o rollback em produção não se aplicam a esta rodada sem lançamento definitivo. O PageSpeed Insights ficou bloqueado por cota. A homologação de laboratório não abrange outros navegadores ou dispositivos físicos.

## Ajustes finais da Fase 6

**28/12/2026 · `fix/final-ajustments` · base `767e3b1`.** Esta seção atualiza os achados de 27/12. Os resultados anteriores permanecem como histórico. A revisão local está pronta para uma nova homologação na Vercel. A confirmação de entrega pública depende de publicação pelo responsável.

### Correções e evidências

- **AJ-01 · H06-01 · Configurado, pendente de validação remota.** Na revisão pública consultada, `/ausente` e `/projetos/ausente` ainda devolviam HTTP 200 com o fallback de 1.700 bytes, sem título nem conteúdo principal. O arquivo `/404.html` existia e continha a mensagem. A origem exata da reescrita no host não foi confirmada. O [vercel.json](../vercel.json) seleciona o [preset estático Other](https://vercel.com/docs/project-configuration/vercel-json) com `framework: null` e saída `build/client`. Sem reescrita geral, a [resolução estática da Vercel](https://vercel.com/docs/routing/custom-404-pages) pode usar o `404.html` da raiz para páginas ausentes. O React Router continua pré-renderizando os cinco índices e o erro. Oito testes locais de 404 passaram com e sem JS em dois tamanhos. O preview do Vite não executa as regras da Vercel.
- **AJ-02 · H06-02 · Configurado, pendente de validação remota.** O mesmo arquivo aplica `X-Robots-Tag: noindex` a todos os caminhos somente quando o host é `portfolio-sano.vercel.app`. A resposta pública anterior não tinha a diretiva. A regra HTTP mantém o acesso por link e permite que [rastreadores leiam a diretiva](https://developers.google.com/search/docs/crawling-indexing/block-indexing). Outros aliases não são cobertos por essa condição. O HTML das cinco rotas não recebeu noindex. A página de erro conserva sua própria diretiva.
- **AJ-03 · H06-03 · Verificado localmente.** Faltavam canonical, compartilhamento e sitemap. [PageMetadata](../src/components/PageMetadata.tsx) reúne os metadados usados por HomePage, AboutPage e ProjectPage, com os títulos e descrições existentes. Canonical e `og:url` usam sempre a origem de [site.ts](../src/data/site.ts). [react-router.config.ts](../react-router.config.ts) gera o XML a partir das mesmas cinco rotas públicas da pré-renderização. [robots.txt](../public/robots.txt) referencia o sitemap definitivo e preserva a exclusão do fallback. A consulta pública já encontrou o robots anterior em texto simples, mas o sitemap ainda devolvia HTML.
- **AJ-04 · H06-03 · Verificado localmente.** A [imagem institucional](../public/images/og-portfolio.jpg) fornecida em JPEG, 1200 × 630 e 68.053 bytes, chegou intacta à saída. O [comando de build da Vercel](../vercel.json) define [VITE_SOCIAL_IMAGE_ORIGIN](https://vite.dev/guide/env-and-mode) apenas para a imagem de Open Graph e X. O endereço temporário é `https://portfolio-sano.vercel.app/images/og-portfolio.jpg`. No build padrão, a URL é `https://phsouza.dev/images/og-portfolio.jpg`. O recurso público anterior ainda respondia com HTML. A prévia real de compartilhamento depende da disponibilidade da imagem no host.
- **AJ-06 · H06-06 · Investigação concluída sem alteração.** Em uma passagem por rota no Chrome local a 390 × 844, a Home solicitou nove scripts, o Sobre nove e cada projeto onze. Nenhuma URL de script foi requisitada duas vezes na mesma entrada. Houve uma requisição de fonte por página. A imagem social não foi baixada pelo navegador durante a visita e ArticleText só apareceu nas internas. O observador de tarefas longas registrou até 194 ms no início da Home. Não se isolou trabalho dispensável com correção pequena e benefício demonstrável dentro do limite de dez minutos. As medições originais continuam como referência. Não houve nova rodada de Lighthouse nem alteração da hidratação.
- **AJ-07 · Verificado localmente.** Faltavam os destinos de Pedidos e da CLI. Os respectivos registros de [projetos](../src/data/projects/), os rótulos em [pt-BR.ts](../src/locales/pt-BR.ts) e a seção de acesso de [ProjectPage](../src/pages/ProjectPage.tsx) priorizam o site quando existe e o repositório quando é o único destino. Em Pedidos, o segundo link fica centralizado abaixo do CTA com sublinhado no hover e foco visível. Rodri conserva o botão e `https://rodriplanejados.com.br`. Os quatro destinos externos responderam HTTP 200 com títulos compatíveis. Foram verificados links, centralização, contraste visual, hover, foco e ausência de overflow nas três páginas a 320, 390, 768, 1350 e 1920 px.
- **AJ-05 e AJ-08 · Fora do escopo por decisão do responsável.** A revisão de privacidade já havia sido realizada pelo responsável. Não houve nova inspeção de conteúdo das mídias nem alteração dos GIFs, vídeos, capas ou cards.

### Validação integrada e histórico

As propriedades usadas no `vercel.json` passaram na validação local contra o [schema oficial](https://openapi.vercel.sh/vercel.json). A validação foi restrita a esses campos porque o schema completo contém definições de funções incompatíveis com o draft declarado. Os dois builds foram conferidos sem execução de JS, incluindo títulos e descrições individuais, canonical, Open Graph, Twitter/X, imagem e XML com cinco URLs únicas. No preview, robots, sitemap e imagem retornaram 200 com tipos `text/plain`, `text/xml` e `image/jpeg`. O teste de navegação também conferiu a atualização da canônica entre projetos.

Passaram `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm test` (20/20), `npm run build`, `npm run test:e2e -- --output=test-results/e2e` (68/68) e `git diff --check`. As mudanças em [ProjectPages.test.tsx](../tests/ProjectPages.test.tsx) verificam a ação principal e os rótulos. Os [testes de páginas internas](../tests/e2e/internal-pages.spec.ts) cobrem também os metadados na entrada direta, na recarga e na navegação.

| Commit local | Ajustes                                                                                   |
| ------------ | ----------------------------------------------------------------------------------------- |
| `25d2b5e`    | AJ-01 e AJ-02 · fix(vercel): usa a saída estática e limita noindex ao host de homologação |
| `0facc96`    | AJ-03 e AJ-04 · feat(seo): gera sitemap e metadados de compartilhamento das cinco páginas |
| `b64f8a8`    | AJ-07 · feat(projetos): destaca o acesso principal e inclui os repositórios               |

### Verificações após publicação pelo responsável

1. Na Vercel, confirmar a revisão e testar as cinco rotas diretamente, por recarga e por navegação interna. Consultar os dois caminhos ausentes com `Accept: text/html`. Exigir HTTP 404, título, mensagem e retorno à Home mesmo sem JS. Se persistir HTTP 200, rever regras externas de roteamento e o diretório publicado antes de mudar a aplicação.
2. No host temporário, verificar o cabeçalho noindex e os tipos de conteúdo de robots, sitemap e JPEG. Conferir no HTML inicial as canônicas definitivas, a imagem temporária e as prévias sociais. Testar os novos acessos aos projetos.
3. No Cloudflare Pages, gerar um novo build com `npm run build` sem `VITE_SOCIAL_IMAGE_ORIGIN`. Evitar reutilizar os arquivos gerados para a Vercel. Confirmar a ausência de noindex HTTP e HTML nas cinco páginas válidas, a origem `https://phsouza.dev` inclusive para a imagem e o sitemap, e concluir a validação real de rotas do AUD-08. Nenhuma configuração externa ou publicação foi realizada.
