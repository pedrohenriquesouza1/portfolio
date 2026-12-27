## Contexto

Criei o Gerenciador para minha mãe, que revende produtos de beleza. Ela já fazia os pedidos pelo aplicativo da revendedora. Quando o pedido saía, ainda precisava registrar o que cada cliente havia comprado, organizar as parcelas e preparar o recibo para enviar. Quis reunir essas tarefas em uma única tela, aproveitando os dados da venda para montar o documento.

Eu tinha acabado de terminar o curso de JavaScript. Foi a primeira vez que precisei guardar dados no navegador para recuperá-los mais tarde e gerar um PDF a partir das informações preenchidas por alguém.

## Desenvolvimento

### O que fica no carrinho e o que precisa ser salvo

Organizei as regras em torno de três classes: `Produto`, `Estoque` e `Venda`. Enquanto o pedido está sendo montado, o carrinho soma as unidades do mesmo produto e verifica se há quantidade suficiente. Na confirmação, a aplicação valida a venda, atualiza o estoque e guarda os dados do pedido.

Para manter os registros depois de fechar ou recarregar a página, usei `localStorage`. No estoque, aprendi a converter os dados dos produtos para JSON e, ao abrir a aplicação de novo, reconstruir os objetos da classe `Produto`. Assim, além de recuperar nomes, preços e quantidades, eu conseguia voltar a usar os métodos de cada produto, como o de dar baixa no estoque.

### Da venda confirmada ao recibo

A confirmação da venda esvaziava o carrinho para o próximo pedido. Como o PDF era gerado em um botão separado, eu precisava manter os itens da venda disponíveis mesmo depois dessa limpeza. Resolvi isso guardando uma cópia da lista de itens na venda confirmada, junto com os subtotais que seriam exibidos no recibo.

Usei jsPDF para montar o documento e jsPDF-AutoTable para gerar duas tabelas: uma com os produtos, as quantidades e os subtotais, e outra com o valor e o vencimento de cada parcela. A segunda tabela é posicionada a partir de onde a primeira termina. Isso faz o documento se ajustar quando o pedido tem mais itens.

<!-- tecnologias -->

## Resultado

Minha mãe usa a ferramenta em parte dos pedidos. Ela consegue registrar a venda, baixar o recibo e enviá-lo à cliente. Os registros ficam no navegador em que foram cadastrados. Essa limitação me deu um motivo concreto para começar a estudar back-end: queria entender como guardar os mesmos pedidos em um banco de dados e consultá-los de outro dispositivo.
