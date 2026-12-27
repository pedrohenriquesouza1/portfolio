# Pedro Henrique · Portfólio

[English Version](README.en.md)

Sou Pedro Henrique, desenvolvedor de sites e ferramentas web. Neste portfólio, reúno projetos que mostram como aplico desenvolvimento web e automação a problemas reais.

## Projeto em destaque · RodriPlanejados

Desenvolvi o [site da RodriPlanejados](https://rodriplanejados.vercel.app/) para apresentar os projetos de móveis planejados da empresa. Organizei a galeria por ambiente para que os visitantes possam explorar as fotos e pedir um orçamento pelo WhatsApp.

## Outros projetos

### Gerenciador de pedidos e recibos

Criei uma ferramenta para registrar pedidos e dividir o pagamento em parcelas. A partir do número de parcelas e da data da primeira cobrança, ela gera um recibo em PDF com os vencimentos.

### Organizador de documentos via CLI

Desenvolvi uma ferramenta de linha de comando para organizar certidões e outros documentos de família. Quem usa a ferramenta escolhe o ramo materno ou paterno no terminal, e o programa separa os arquivos em pastas.

## Como construí o portfólio

Usei React com TypeScript para criar os componentes e Tailwind CSS para adaptar o layout a diferentes telas. Configurei o React Router para gerar o HTML da página inicial durante o build. Assim, é possível ler o conteúdo mesmo com o JavaScript desativado.

### Como rodar localmente

Com Node.js 24.14.1 e npm instalados, execute estes comandos na raiz do repositório e abra o endereço exibido no terminal.

```sh
npm ci
npm run dev
```

Consulte a [documentação técnica](docs/implementacao.md) para conhecer a estrutura do código e os testes.
