# 📱 TechFix - Landing Page Premium

Bem-vindo ao repositório da **TechFix**, uma Landing Page de alta conversão desenvolvida para assistências técnicas de telemóveis (celulares).

Este projeto foi criado com foco em performance, design moderno e facilidade de contacto via WhatsApp.

---

## 🛠️ Tecnologias Utilizadas (e por que as escolhemos)

Este projeto utiliza uma "stack" moderna e robusta. Aqui está a explicação de cada peça do quebra-cabeça:

### 1. [React](https://react.dev/) (A Biblioteca Principal)
* **O que é:** Uma biblioteca JavaScript para construir interfaces de utilizador.
* **Por que usamos:** O React permite-nos criar o site dividindo-o em **Componentes** (como o Cabeçalho, o Rodapé, a secção de Serviços). Isso torna o código organizado e reutilizável. Se precisares de mudar o botão do WhatsApp, mudas num só lugar e ele atualiza em todo o site.

### 2. [TypeScript](https://www.typescriptlang.org/) (A Linguagem)
* **O que é:** É o JavaScript com "superpoderes" (tipagem estática).
* **Por que usamos:** Ele ajuda a evitar erros "bobos" enquanto escrevemos o código. Por exemplo, se tentarmos passar um número onde deveria ser um texto, o TypeScript avisa-nos antes mesmo de rodarmos o site.
    * *Exemplo no código:* Nos arquivos `.tsx` e nas `interfaces` que definimos.

### 3. [Vite](https://vitejs.dev/) (O Motor)
* **O que é:** Uma ferramenta de construção (build tool) extremamente rápida.
* **Por que usamos:** Ele substitui ferramentas antigas e lentas. O Vite faz com que o comando `npm run dev` inicie o servidor quase instantaneamente, permitindo ver as alterações no site em tempo real.

### 4. [Tailwind CSS](https://tailwindcss.com/) (O Estilo)
* **O que é:** Um framework de CSS utilitário.
* **Por que usamos:** Em vez de escrever arquivos `.css` gigantes, usamos classes diretamente no HTML (como `text-center`, `bg-blue-500`). Isso acelera muito o desenvolvimento e garante que o site fique bonito em telemóveis e computadores (responsivo).
    * *Nota:* Neste projeto, estamos a carregá-lo via CDN para simplicidade.

### 5. [Lucide React](https://lucide.dev/) (Os Ícones)
* **O que é:** Uma biblioteca de ícones leves e bonitos.
* **Por que usamos:** Para adicionar os ícones de "Telefone", "Estrela", "Bateria", etc., de forma consistente e leve, sem precisar de baixar imagens pesadas.

---

## 📂 Estrutura do Projeto

Para te ajudar a navegar, aqui está onde cada coisa vive:

* `src/App.tsx`: O "coração" do site. É aqui que juntamos todas as peças principais.
* `src/components/`: Aqui ficam as partes visuais isoladas (Header, Hero, Services, Footer, etc.).
* `src/constants.ts`: Aqui guardamos os **textos e dados**. Se quiseres mudar o preço, o número do WhatsApp ou os depoimentos, é só mexer aqui!
* `src/types.ts`: As definições do TypeScript (regras do que é um "Serviço" ou um "Depoimento").

---

## 🚀 Como Rodar o Projeto

Certifica-te de ter o **Node.js** instalado no teu computador.

1.  **Instalar as dependências** (as ferramentas necessárias):
    ```bash
    npm install
    ```

2.  **Rodar o servidor local** (para ver o site):
    ```bash
    npm run dev
    ```
    Depois, clica no link que aparecerá no terminal (geralmente `http://localhost:5173`).

---

## 📱 Funcionalidades Principais

* **Botão Flutuante do WhatsApp:** Aparece ao rolar a página para facilitar o contacto.
* **Menu Responsivo:** Funciona perfeitamente em telemóveis.
* **Scroll Suave:** A navegação entre as secções é fluida.
* **SEO Otimizado:** Estrutura pronta para ser encontrada pelo Google.

---

Feito com 💙 para estudos de programação.
