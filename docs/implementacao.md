# Implementação e homologação • phsouza.dev

## Contrato técnico

Usar npm, React, TypeScript estrito, Vite, React Router em Framework Mode e Tailwind CSS. Gerar páginas estáticas no build e manter navegação interna pelo cliente após a hidratação. Produção no Cloudflare Pages sem servidor de renderização por requisição. Conteúdo local e versionado. Não introduzir API, banco de dados, CMS ou biblioteca de animações.

Antes da configuração, verificar Node e npm disponíveis, compatibilidade das versões e scripts existentes. Registrar versões e comandos realmente testados no README em inglês. Incluir package-lock.json e excluir dependências instaladas, artefatos gerados, credenciais e relatórios locais do Git.

## Mapa de responsabilidades

Usar src como diretório da aplicação no Framework Mode, configurando appDirectory de forma compatível. Manter os arquivos de configuração do projeto na raiz. Se um esqueleto existente usar outro diretório, evitar duas árvores concorrentes.

| Caminho previsto | Responsabilidade |
| --- | --- |
| react-router.config.ts | Diretório da aplicação, ssr desativado em produção e lista de URLs pré-renderizadas |
| vite.config.ts | Plugins do React Router e Tailwind |
| src/root.tsx | Documento pt-BR, metadados, estilos globais, Header, Outlet, Footer, scripts e restauração de rolagem |
| src/routes.ts | Associar os caminhos públicos aos módulos de rota |
| src/pages/ | HomePage, AboutPage, ProjectPage e NotFoundPage |
| src/components/ | Header, Footer, HeroSection, AboutSection, ProjectsSection, ProjectCard, TechnologiesSection, ContactSection e ContactModal |
| src/data/projects/ | Metadados por projeto, índice ordenado e identificadores usados na geração de caminhos |
| src/data/ | Dados do site, destinos verificados e catálogo de tecnologias |
| src/types/ | Contratos compartilhados de projeto e tecnologia |
| src/data/aboutMe.md e src/data/projects/content/ | Relato pessoal e um Markdown por slug em português |
| src/locales/pt-BR.ts | Textos de interface e rótulos localizados |
| src/index.css | Fontes, tema, estilos globais e movimento reduzido |
| public/ | favicon.svg, imagens em images/projects por slug, vídeos e ícones locais |
| .github/workflows/ | Verificações automáticas para pull requests |

Manter estado local para menu, diálogo e reprodução. Componentizar comportamento reutilizado ou estados próprios. Criar src/styles/shared.ts apenas se classes recorrentes justificarem extração. Não criar pastas vazias para abstrações futuras. Evitar any sem justificativa. Não armazenar o estado da rota em uma segunda variável global.

## Catálogo e conteúdo

1. Definir Project em src/types/project.ts. Exigir slug único, título, resumo, ano confirmado, capa, descrição da mídia, demonstração e identificadores de tecnologias. Permitir links independentes e opcionais para aplicação e repositório. Validar identificadores contra o catálogo e verificar a existência de arquivos locais.
2. Criar um registro TypeScript por projeto em src/data/projects e reuni-los no index.ts, em ordem editorial. O primeiro registro alimenta o destaque. A mesma origem determina os cards, a ordem de navegação e as URLs específicas do build.
3. Associar cada slug ao respectivo Markdown em src/data/projects/content. Usar importação Vite com ?raw e react-markdown. Separar o índice leve dos imports de conteúdo e de APIs do navegador. A configuração do build deve poder ler os slugs sem executar transformação de Markdown ou importar componentes.
4. Manter contexto, desenvolvimento e resultado separados por títulos estruturados. Renderizar a lista de tecnologias entre desenvolvimento e resultado segundo [produto.md](produto.md). Para manter um arquivo por projeto, usar um marcador editorial explícito em linha própria, por exemplo `<!-- tecnologias -->`, e verificar sua posição e unicidade. Essa convenção é uma sugestão de implementação. Não depender da ortografia de títulos traduzidos. Não habilitar HTML bruto.
5. Usar o título inicial de src/data/aboutMe.md como único h1 do Sobre. Nos projetos, obter o h1 do catálogo e iniciar o Markdown em h2. Mapear parágrafos, títulos, listas e links para o sistema visual. Renderizar somente textos aprovados. Manter links comuns e identificadores separados da redação localizável. Não instalar biblioteca de tradução nem exibir seletor na estreia.
6. Ao incluir um projeto, conferir índice, imagem, vídeo, Markdown, metadados e rota gerada. O fluxo deve funcionar sem editar ProjectCard ou ProjectPage. Detectar slugs repetidos e referências ausentes antes da publicação.

## Navegação, pré-renderização e busca

- Configurar `ssr: false` e passar ao pré-renderizador a Home, Sobre e cada caminho concreto obtido do catálogo. Uma rota dinâmica isolada não enumera os projetos. A lista atual de cinco URLs está em [produto.md](produto.md).
- Cada acesso direto, inclusive ao atualizar a página, deve entregar o HTML daquela rota com título, descrição, conteúdo principal, idioma, canonical e Open Graph específicos. Usar URLs absolutas de produção para canonical, og:url e og:image, com imagem aprovada. Não usar o hostname temporário de preview como origem canônica.
- Gerar o mesmo conteúdo na renderização inicial e na hidratação. Acessar window, document, preferências de movimento e observadores apenas no cliente. Limpar listeners e observadores ao desmontar. Não depender de um efeito para definir os metadados iniciais.
- Usar links internos do roteador. Preservar histórico, navegação por teclado e retorno à seção de origem. Em mudança de página, atualizar o título e posicionar o foco no conteúdo principal. Para fragmentos, priorizar a seção solicitada.
- Validar projeto inexistente e URL desconhecida. Preparar resposta 404 estática para acesso direto e estado equivalente no cliente. Conferir o status HTTP no preview. Evitar regra global que substitua o HTML dos projetos pelo da Home.
- Conferir robots.txt e sitemap das URLs públicas antes do lançamento. Excluir previews, páginas de erro e conteúdo incompleto. Verificar a prévia social de um projeto usando o HTML entregue, sem depender da execução do JavaScript.

## Mídia e desempenho

Manrope local, SVGs de marcas, capturas WebP e vídeos MP4 sem áudio. Preferir H.264 para compatibilidade. Redimensionar derivados mantendo originais. Declarar dimensões ou proporção antes do download. Carregar mídia abaixo da dobra sob demanda. A Home deve exibir as capas sem baixar os três vídeos. Separar JavaScript por rota.

Na página individual, mostrar poster e disponibilizar reprodução manual. Reproduzir em loop quando o vídeo estiver visível e o navegador permitir. Pausar ao sair da área visível. Conservar a pausa solicitada pelo usuário ao retornar. Em bloqueio de autoplay ou movimento reduzido, aguardar ação explícita. Oferecer texto equivalente ao fluxo. Validar os controles no teclado e em tela sensível ao toque.

A demonstração do Organizador de documentos via CLI usa o MP4 local indicado pelo catálogo e a descrição do Markdown. O componente de vídeo controla a reprodução. Usar a capa estática no card da Home.

## Mapas da arquitetura

### Composição

```mermaid
flowchart TD
 R[Módulo raiz] --> H[Header]
 R --> O[Outlet]
 R --> F[Footer]
 O --> P[Página ativa]
 P --> C[Seções e componentes]
```

### Conteúdo

```mermaid
flowchart LR
 T[Metadados TypeScript] --> I[Catálogo ordenado]
 I --> C[Card na Home]
 I --> P[ProjectPage]
 M[Markdown do projeto] --> A[react-markdown]
 A --> P
 S[Markdown de Sobre] --> B[AboutPage]
```

### Rotas

```mermaid
flowchart TD
 U[URL] --> R{Rota}
 R -->|/| H[HomePage]
 R -->|/sobre| A[AboutPage]
 R -->|/projetos/:slug| Q{Projeto cadastrado?}
 Q -->|Sim| P[ProjectPage]
 Q -->|Não| N[NotFoundPage]
 R -->|Outros caminhos| N
```

### Build e publicação

```mermaid
flowchart TD
 B[Branch temporária] --> PR[Pull request]
 PR --> CI[GitHub Actions]
 PR --> V[Preview no Pages]
 CI --> R[Revisão de Pedro]
 V --> R
 R -->|Merge autorizado| M[main]
 M --> G[Build com pré-renderização]
 G --> D[Cloudflare Pages]
 D --> H[HTML inicial]
 H --> J[Hidratação e navegação SPA]
```

## Sequência de execução

| Entrega | Condição de saída |
| --- | --- |
| Base | Ambiente reproduzível, roteador, tema, layout compartilhado, testes mínimos e CI configurados |
| Primeiro fluxo | Acesso direto e navegação da Home ao RodriPlanejados com conteúdo inicial, metadados e retorno validados |
| Catálogo e Sobre | Cinco rotas geradas, textos disponíveis, ordem e links conferidos. Assinalar dados editoriais pendentes |
| Interações | Dropdown, diálogo, âncoras, mídia e movimento reduzido validados nas duas larguras |
| Homologação | Testes, revisão visual, acessibilidade, desempenho e pendências relatados a Pedro |
| Publicação autorizada | Domínio, rotas, HTTPS, compartilhamento e monitoramento verificados no ambiente publicado |

### Instrução inicial para o Codex

> Leia AGENTS.md e os três documentos indicados. Confira o estado do repositório e prepare apenas a base local do portfólio. Configure as tecnologias aprovadas, layout compartilhado e uma primeira rota renderizável com o título da Home. Se ainda não houver estrutura, preserve estes documentos na raiz. Prepare uma verificação automatizada do título e o workflow local do pull request. Confirme o conteúdo no HTML do build, ausência de erros de hidratação e funcionamento dos testes disponíveis. Entregue o diff resumido, comandos, resultados e pendências. Não publique, não crie commits e não preencha textos ausentes. A entrega inicial termina antes da expansão para os demais projetos.

## Verificação

### Testes automatizados

Implementar testes junto com as funcionalidades. Usar dados fictícios determinísticos. Priorizar trajetos do visitante, sem porcentagem arbitrária de cobertura. Não disparar e-mails ou mensagens reais. Os cenários abaixo definem o que verificar, sem afirmar que a execução já ocorreu.

| Ferramenta | Cenários | Resultado verificável |
| --- | --- | --- |
| Vitest | Catálogo, slugs duplicados, mídia ausente, ordem, próximo projeto, referências de tecnologias | Cada slug gera um único caminho. Erros identificam o projeto. Último item não cria link quebrado. |
| React Testing Library | Cards, links opcionais, nomes acessíveis, menu, diálogo, Escape e foco | Elementos localizáveis por papel e nome. Ações levam ao destino certo. O fechamento restaura o foco. |
| Playwright | Navegação interna, recarga, voltar, links com fragmentos, rotas inválidas, mobile e desktop | URL e conteúdo coincidem. Não há erro de hidratação, bloqueio do teclado, sobreposição ou rolagem horizontal. |
| Playwright sobre saída estática | Entrar nas cinco URLs com JavaScript desabilitado e repetir com JavaScript habilitado | HTML inicial específico, projetos legíveis, títulos corretos e interações disponíveis após hidratação. |
| Playwright para mídia | Entrar e sair da área visível, pausar manualmente e simular redução de movimento | Preservar pausa explícita, respeitar preferências e manter os controles utilizáveis. |

### Git e integração contínua

Repositório público portfolio. Usar branch local curta para cada mudança relevante, como feat/project-page ou fix/modal-focus. Manter main estável, sem develop permanente. Conventional Commits e README em inglês. Respeitar a autorização de [AGENTS.md](../AGENTS.md) para operações de Git e publicação.

No GitHub Actions, disparar verificações de pull request com permissões mínimas de leitura. Usar a versão de Node fixada pelo projeto e npm ci após criação do lockfile. Conferir formatação com Prettier, ESLint, tipos gerados pelo roteador, TypeScript estrito, Vitest e testes de componentes. Gerar o build, instalar navegadores necessários ao Playwright e servir a saída estática para os testes de ponta a ponta. Aguardar o servidor responder antes de iniciar. Evitar segredos em testes. Guardar evidências de falhas sem dados pessoais. Comandos e versões exatos dependem dos scripts verificados no repositório.

Revisar CI e preview antes do merge. Falhas devem ser reproduzidas, corrigidas e verificadas novamente. Uma execução local não comprova que a CI remota passou. Excluir a branch integrada quando autorizado.

### Checklist manual

- [ ] Comparar a Home a 1350 e 390 px com a [prancha](design.md). Verificar também 320 px, tablet, zoom de 200% e textos longos.
- [ ] Com teclado, navegar por âncoras, menu, cards e modal. Conferir Tab, Shift+Tab, Enter, Escape, foco visível e retorno ao acionador.
- [ ] Usar WCAG 2.2 AA como referência. Conferir contraste, hierarquia, semântica, textos alternativos, nomes acessíveis, leitor de tela e movimento reduzido. Registrar o que não foi possível verificar.
- [ ] Testar os três vídeos, o bloqueio de autoplay, o fallback de mídia e os links de contato. Conferir a legibilidade dos recibos e terminal sem exibir dados pessoais.
- [ ] Revisar a versão de produção local e o preview. Abrir e atualizar cada URL diretamente. Conferir status de erro, canonical, compartilhamento e imagens.
- [ ] Registrar no relatório da tarefa o ambiente, revisão, rota, viewport, verificação, resultado observado, evidência e pendências. Usar passou, falhou ou não executado.

### Metas Lighthouse

Avaliar cada rota no build de produção em mobile e desktop. Repetir medições sob condições comparáveis quando houver oscilação. Registrar valores reais e desvios. Manter verificações manuais de acessibilidade.

| Categoria | Mobile | Desktop |
| --- | ---: | ---: |
| Desempenho | 96–100 | 100 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 100 | 100 |

## Hospedagem e monitoramento

Cloudflare Pages com integração GitHub. Conferir o diretório gerado pelo build, normalmente build/client, e servir os arquivos estáticos. Branches de trabalho geram previews quando a integração estiver ativa. Revisar visibilidade de conteúdo e segredos antes de qualquer envio. Configurar main para produção somente com autorização. Registrar e configurar phsouza.dev dependem de decisão operacional de Pedro. Verificar disponibilidade e titularidade antes de alterar DNS.

Habilitar Cloudflare Web Analytics para o lançamento pela integração do Pages. Evitar instalar o mesmo script duas vezes. Confirmar acesso direto e mudanças internas de rota no painel. Conferir visitas, páginas, origem, dispositivos e desempenho real. Não incluir eventos personalizados de clique na primeira versão. Se o deploy apresentar regressão, registrar o impacto e identificar o último build funcional. Obter autorização antes de reverter produção.

## Referências de implementação

- [React Router • Pré-renderização](https://reactrouter.com/how-to/pre-rendering)
- [Vite • Importação de arquivos](https://vite.dev/guide/assets.html)
- [React Markdown](https://github.com/remarkjs/react-markdown)
- [Cloudflare Pages • Integração Git](https://developers.cloudflare.com/pages/configuration/git-integration/)
- [Cloudflare Pages • Web Analytics](https://developers.cloudflare.com/pages/how-to/web-analytics/)
