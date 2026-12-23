# Design e interação • phsouza.dev

## Prancha da Home

![Home completa em desktop de 1350 px e celular de 390 px, com abertura, Sobre, três projetos, tecnologias, contato e rodapé](assets/prancha-home-final.png)

[Abrir a prancha em resolução integral](assets/prancha-home-final.png). A coluna esquerda mostra o desktop e a direita, o celular. A moldura, os títulos de coluna e as medidas são anotações externas. O terminal é ilustrativo. Usar uma captura real da CLI na entrega. A prancha é referência de composição e fica fora dos ativos publicados no site. Renderizar texto e controles como HTML acessível.

A redação oficial está em [produto.md](produto.md). As dimensões de composição abaixo são referências medidas no mockup. Adaptar larguras e quebras em telas intermediárias preservando a hierarquia.

## Sistema visual

Manter a interface escura, sóbria e monocromática. Construir a hierarquia com espaço, tamanho e peso. O contraste de cor vem principalmente das capturas e das marcas das tecnologias. Evitar ornamentos, cartões aninhados, efeitos luminosos e movimentos que disputem atenção com os projetos.

| Uso | Cor |
| --- | --- |
| Fundo da página | #18191B |
| Títulos e fundo do CTA claro | #F1F1F0 |
| Corpo e descrições | #B8B9BC |
| Links e destaques discretos | #DBDCDF |
| Divisórias de 1 px | #363739 |
| Texto do botão claro | #18191B |

Centralizar os valores no tema do Tailwind. Usar Manrope local com acentuação pt-BR. Em repouso, manter o corpo com entrelinha próxima a 1,6 e títulos próximos a 1,13. Aplicar a escala em unidades que respeitem o zoom do usuário.

| Elemento | Desktop em px | Celular em px | Peso |
| --- | ---: | ---: | ---: |
| Nome no cabeçalho | 18 | 16 | 500 |
| Título da abertura | 64 | 38 | 600 |
| Descrição da abertura | 20 | 17 | 400 |
| Títulos de seção | 36 | 28 | 600 |
| Projeto principal | 30 | 24 | 600 |
| Outros projetos | 24 | 21 | 500 |
| Corpo | 17 | 16 | 400 |
| Links e botões | 16 | 15 | 500 |
| Legendas | 14 | 13 | 400 |

Favicon em SVG com monograma PH leve, claro sobre fundo escuro. Conferir em 16 e 32 px. Manter o nome por extenso no cabeçalho. Validar o desenho final com Pedro.

## Composição responsiva

| Área | Desktop de referência | Celular de referência |
| --- | --- | --- |
| Grade | Conteúdo de 1080 px centralizado em 1350 px | 20 px de margem por lado em 390 px. Evitar rolagem horizontal em 320 px. |
| Cabeçalho | Altura de 96 px, nome à esquerda, links à direita e divisor inferior | Altura de 72 px, botão de menu à direita e dropdown abaixo da barra |
| Abertura | Alinhar à esquerda. Reservar cerca de 100 px acima e abaixo. Descrição de até 640 px e ações lado a lado | Manter alinhamento à esquerda, equilibrar linhas do título e empilhar ações. Primeira ação quase na largura do conteúdo |
| Sobre | Frase e link nas extremidades entre dois divisores | Frase acima do link, ambos alinhados à esquerda |
| Projetos | Título, 40 px até a capa principal e dois projetos secundários separados por 32 px | Uma coluna na ordem editorial. Centralizar o destaque entre margens iguais. Imagem acima do título e do resumo |
| Tecnologias | Nove ícones em uma linha. Separar o grupo em aprofundamento com divisor | Três colunas, rótulos visíveis e grupo secundário abaixo da descrição |
| Contato | Título, texto de até 490 px e botão claro centralizados | CTA centralizado com as mesmas margens laterais do destaque |
| Rodapé | Divisor, nome e canais em lados opostos | Nome sobre a linha de links, com quebra permitida |

Usar a largura disponível para decidir quando empilhar as colunas. Em 768 px, verificar a quebra do título mais longo e a distância até as setas. Em 200% de zoom, preservar conteúdo e ações. Não reservar um espaço vazio de retrato na estreia.

## Componentes e estados

- **Navegação** — usar links para destinos e botões para ações. O botão do menu informa o estado expandido. Fechar com Escape e devolver o foco ao acionador. Ao escolher uma âncora, posicionar a seção sem ocultar seu título. Sinalizar foco por teclado em todos os controles.
- **Projetos** — área clicável contínua com título e imagem. Uma parada de teclado por destino. Mostrar seta à direita, sem sobrepor textos longos. Aplicar recorte apenas à mídia, preservando contorno de foco e legibilidade. Usar fundos neutros com leve contraste e cantos arredondados. Não aninhar outros links no card.
- **Tecnologias** — usar os SVGs locais nas cores das marcas. GitHub e Express em monocromia clara, CSS com escudo azul. Ícones de aproximadamente 42 px no desktop e 34 px no celular. Rótulos centralizados. O ícone estático não deve parecer um botão acionável.
- **Modal** — painel escuro compacto, título, botão de fechar e três linhas conforme produto.md. Só o LinkedIn recebe botão branco pequeno. GitHub e e-mail são links discretos. Ao abrir, posicionar o foco no diálogo, conter a navegação por Tab e impedir interação com o fundo. Fechar por botão, Escape ou clique no fundo. Restaurar foco e rolagem. Em tela baixa, permitir rolagem interna.
- **Páginas internas** — coluna central de leitura, parágrafos curtos, títulos hierárquicos e mídias amplas com proporção reservada. Usar a escala da Home. A captura de capa deve representar o fluxo antes do play. Se a mídia falhar, manter o relato e a imagem disponíveis.

## Movimento

| Elemento | Comportamento | Duração |
| --- | --- | --- |
| Abertura e troca de página | Exibir imediatamente na posição final | Sem atraso |
| Projetos | Entrada simultânea ao entrar na área visível, apenas opacidade, uma vez por montagem | Ajustar na revisão visual |
| Links do cabeçalho | Transição de cor | 180 ms |
| Dropdown | Opacidade e leve deslocamento | 250 ms |
| Capa de projeto | Ampliar até 103% no hover | 350 ms |
| Seta de link externo | Deslocar 3 px na diagonal | 180 ms |
| Ícone de tecnologia | Elevar 3 px | 200 ms |
| CTA de contato | Ajustar tom e mover seta | 200 ms |
| Modal | Opacidade e escala de 96% a 100%, reversão ao fechar | 220 ms |

Usar CSS e Tailwind. Aplicar hover apenas quando disponível. Usar Intersection Observer para o conjunto de projetos. Entregar o conteúdo visível no HTML inicial e mantê-lo acessível sem JavaScript, sem observador ou ao receber foco. Rolagem suave restrita às âncoras. Com movimento reduzido, retirar animações, rolagem suave e reprodução automática. Preservar controles manuais e foco.

## Validação visual

Comparar capturas da Home com as duas colunas da prancha na mesma largura. Conferir hierarquia, alinhamento, quebras de texto, destaque e margens antes dos detalhes decorativos. Registrar diferenças intencionais. Submeter a revisão os recortes finais, ajustes visuais relevantes, a 404 e a imagem de compartilhamento. A prancha não define a aparência final dessas peças.
