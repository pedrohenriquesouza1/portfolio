# Pedro Henrique · Portfolio

[Versão em português](README.md)

I’m Pedro Henrique. I build websites and web tools. The projects in this portfolio show how I use web development and automation to solve real-world problems.

## Featured project · RodriPlanejados

I built the [RodriPlanejados website](https://rodriplanejados.vercel.app/) to showcase the company’s custom furniture. I organized the photo gallery by room so visitors can browse past projects and request a quote through WhatsApp.

## Other projects

### Order and Receipt Manager

I built a tool for recording orders and setting up installment payments. Given the number of installments and the first payment date, it generates a PDF receipt with the full payment schedule.

### Document Organizer CLI

I wrote a command-line tool to organize certificates and other family records. Users choose the maternal or paternal side of the family in the terminal, and the tool sorts the files into folders.

## How I built this portfolio

I built the components with React and TypeScript and used Tailwind CSS to adapt the layout to different screen sizes. I configured React Router to generate the home page HTML at build time so visitors can read the content even with JavaScript disabled.

### Run locally

With Node.js 24.14.1 and npm installed, run these commands from the repository root and open the URL printed in the terminal.

```sh
npm ci
npm run dev
```

See the [technical documentation](docs/implementacao.md) (in Portuguese) for details on the code structure and tests.
