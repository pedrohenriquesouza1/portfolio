## Demonstração

No terminal, informo o caminho do arquivo e o diretório da pesquisa. A CLI apresenta as opções Materno e Paterno e confirma a movimentação do arquivo após a escolha.

<video controls src="../../../../public/images/projects/organizador-cli/organizador-cli-demo.mp4" title="Title"></video>

## Contexto

Enquanto pesquisava minha árvore genealógica, eu baixava certidões, registros de batismo, documentos de terras e outros arquivos. A cada documento novo, eu precisava sair da pesquisa, localizar o arquivo na pasta Downloads e movê-lo para a pasta do ramo correspondente.

Criei o organizador na segunda semana em que estava aprendendo TypeScript. Enquanto descobria antepassados do século XVIII, encontrei na própria pesquisa um problema que eu podia resolver usando o que estava estudando.

## Desenvolvimento

### Do navegador ao sistema de arquivos

Até então, minha experiência com armazenamento tinha sido no navegador, com o `localStorage` do Gerenciador de Pedidos. Para a CLI, precisei aprender a acessar arquivos e diretórios com Node.js enquanto ainda estava me acostumando com a tipagem do TypeScript.

O programa recebe pelo terminal o caminho do arquivo e o diretório principal da pesquisa. Depois de verificar se o arquivo existe, apresenta um menu para escolher o ramo materno ou paterno. Usei `node:path` para montar o caminho de destino preservando o nome original do documento. Com `node:fs`, criei a pasta do ramo quando necessário e movi o arquivo. O Inquirer ficou responsável pelo menu interativo, e o Chalk, pelas mensagens no terminal.

### Separar a lógica para conseguir testá-la

Ao preparar os testes com Jest, extraí três funções do fluxo principal: uma para montar o caminho da pasta do ramo, outra para acrescentar o nome original do arquivo ao destino e outra para verificar se os argumentos foram informados. Essa separação permitiu testar cada regra com entradas conhecidas, como conferir se `/Documents` e `Materno` viravam `/Documents/Materno` e se a função sinalizava um erro quando faltavam argumentos. Os testes se concentraram nessas funções. A movimentação do arquivo fazia parte da execução da CLI.

<!-- tecnologias -->

## Resultado

A cada documento encontrado, passei a informar os caminhos e escolher o ramo no terminal. O programa cuida da criação da pasta e da movimentação do arquivo. Isso encurtou uma etapa que eu repetia durante a pesquisa e me deu um primeiro projeto em que pratiquei, juntos, TypeScript, acesso ao sistema de arquivos com Node.js e testes automatizados.
