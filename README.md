# 👓 Óticas Vida

Landing page institucional desenvolvida com **React e Next.js**, criada
como projeto de estudo para colocar em prática conceitos fundamentais do
desenvolvimento Front-end.

O projeto simula a página de uma ótica, reunindo apresentação da
empresa, produtos, informações institucionais e formas de contato em uma
interface organizada por componentes reutilizáveis.

> 🎯 **Objetivo:** praticar os fundamentos de React e Next.js através da
> construção de uma interface completa, aplicando componentização,
> reutilização de componentes, props e organização de estilos.

## 🚀 Tecnologias

-   **Next.js** --- estrutura e desenvolvimento da aplicação
-   **React** --- construção da interface através de componentes
-   **JavaScript** --- lógica da aplicação
-   **JSX** --- estrutura dos componentes
-   **CSS Modules** --- estilização isolada dos componentes
-   **Flexbox** --- organização dos elementos da interface
-   **next/image** --- utilização de imagens com o Next.js
-   **next/link** --- navegação entre seções
-   **Git e GitHub** --- versionamento do projeto

## 🧠 Conceitos praticados

### Componentização

A interface foi dividida em componentes menores, como `Header`, `Capa`,
`Produtos`, `Contato`, `Sobre` e `Rodape`.

Essa divisão permitiu organizar a aplicação por responsabilidades,
evitando concentrar toda a interface em um único componente.

### Props

O projeto pratica a passagem de informações através de **props**,
principalmente no componente de cards de produtos.

O componente recebe informações como título, imagem, texto alternativo e
preço, permitindo que a mesma estrutura seja reutilizada para diferentes
produtos.

### Reutilização de componentes

A criação de um componente de card reutilizável foi um dos principais
exercícios do projeto.

Em vez de criar uma estrutura diferente para cada produto, o mesmo
componente pode receber dados diferentes através de props.

### CSS Modules

A estilização foi organizada utilizando CSS Modules, mantendo os estilos
relacionados a cada componente separados e reduzindo a possibilidade de
conflitos entre classes.

### Flexbox

O layout utiliza propriedades do Flexbox para organizar elementos,
controlar espaçamentos e estruturar os componentes da interface.

### Recursos do Next.js

Durante o desenvolvimento também foram praticados recursos específicos
do Next.js, como:

-   App Router
-   `next/image`
-   `next/link`
-   organização de páginas e componentes


## 📚 O que este projeto representa no aprendizado

Este projeto foi desenvolvido como uma etapa prática do aprendizado de
**React e Next.js**.

O principal objetivo não foi apenas construir uma página visualmente
funcional, mas entender como uma interface pode ser dividida em partes
menores e reutilizáveis.

Entre os principais aprendizados estão:

-   compreender a ideia de componentes em React;
-   identificar quando uma parte da interface pode ser transformada em
    um componente reutilizável;
-   passar informações entre componentes através de props;
-   organizar arquivos e componentes de forma mais clara;
-   utilizar CSS Modules para estilização;
-   trabalhar com recursos do Next.js;
-   transformar conceitos estudados em uma aplicação prática.

## 💻 Como executar

Clone o repositório:

``` bash
git clone https://github.com/omariogabriel/otica.git
```

Entre na pasta:

``` bash
cd otica
```

Instale as dependências:

``` bash
npm install
```

Execute o projeto:

``` bash
npm run dev
```

Depois, acesse:

``` text
http://localhost:3000
```

## 👨‍💻 Autor

**Mário Gabriel**

Projeto desenvolvido para fins de estudo e prática de desenvolvimento
Front-end com React e Next.js.

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/omariogabriel)
