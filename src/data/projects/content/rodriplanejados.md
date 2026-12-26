## Contexto

A RodriPlanejados fabrica móveis para diferentes ambientes e atende sob demanda. Quem chega ao site pode estar procurando uma cozinha planejada, um armário para o quarto ou uma solução para o home office. Organizei a página em torno desse percurso. Primeiro, o visitante encontra exemplos do que a empresa faz. Depois, pode entender as etapas do atendimento e entrar em contato para conversar sobre o próprio projeto.

## Desenvolvimento

### Do alinhamento com o cliente à primeira tela

Uma das decisões do projeto foi como distribuir o texto, a imagem e o botão de orçamento na abertura do site. Preparei um documento com três alternativas para que o cliente pudesse comparar a composição de cada uma antes de escolher. Depois da escolha, apliquei a disposição aprovada. Esse processo me ajudou a tornar a revisão mais concreta. Em vez de discutir a página em abstrato, conseguimos conversar sobre o que o visitante deveria ver primeiro ao entrar no site.

### O desafio da galeria

Organizei 30 fotografias em cinco categorias: cozinhas, dormitórios, salas, home offices e espaços gourmet. Na página, o visitante escolhe um ambiente e abre uma galeria com as fotos daquela categoria. Isso permite ver os detalhes de cada trabalho e seguir explorando sem precisar voltar à lista a cada imagem.

O desafio técnico foi oferecer formas de avançar e voltar com mouse, teclado e toque. Para o celular, defini a abordagem do gesto de deslizar usando Pointer Events, que permitem acompanhar o movimento desde o início do toque até o momento em que a pessoa solta o dedo. Usei o Codex como apoio na implementação e nos ajustes das transições entre as fotos. Também preparei as imagens em WebP para reduzir o peso de uma página cujo conteúdo principal são as fotografias.

<!-- tecnologias -->

## Resultado

Entreguei e publiquei o site. O visitante pode explorar os ambientes, conhecer as etapas do atendimento e iniciar uma conversa no WhatsApp para pedir orçamento. Foi meu primeiro projeto entregue a um cliente e a primeira vez que acompanhei todo esse percurso, das opções apresentadas para a abertura aos ajustes finais da página publicada.
