# PetNova — Landing Page

## Identificação do Projeto

| Campo           | Informação                                   |
|-----------------|----------------------------------------------|
| **Projeto**     | Landing Page PetNova — Pet Shop Fictício      |
| **Autor**       | [Seu Nome Completo]                          |
| **Curso**       | Carreira Tech — Ciclo 2 — LAB365 / SENAI-SC  |
| **Data**        | Maio de 2026                                 |

---

## Descrição do Projeto

A **PetNova** é um pet shop fictício sediado em Florianópolis, SC, criado para esta atividade com o propósito de demonstrar habilidades em desenvolvimento web front-end. A landing page foi construída com foco em apresentação comercial moderna, experiência do usuário e aplicação de boas práticas de HTML, CSS e JavaScript.

A proposta visual baseia-se em uma paleta de tons de azul marinho e ciano, transmitindo confiança, profissionalismo e modernidade — valores alinhados à imagem de um pet shop de alta qualidade. Toda a identidade visual foi desenvolvida do zero sem o uso de templates ou frameworks de CSS.

---

## Estrutura de Arquivos

```
petnova/
├── index.html    → Estrutura HTML semântica da página
├── styles.css    → Estilização completa (CSS puro)
├── script.js     → Interatividade e validação (JavaScript puro)
└── README.md     → Documentação do projeto
```

Não há dependências externas além da fonte do Google Fonts (Poppins), carregada via CDN. O projeto funciona completamente sem servidor, bastando abrir o arquivo `index.html` no navegador.

---

## Seções Desenvolvidas

### 1. Barra de Navegação (Navbar)
- Logo SVG com pata de animal + nome da marca
- Links de navegação com sublinhado animado no hover (`::after` + `transform`)
- Botão de ação "Agendar" destacado como CTA
- Efeito de **glassmorphism** ao rolar a página (`backdrop-filter`, `transition`)
- **Menu hamburger** responsivo para dispositivos móveis, com animação de abertura/fechamento via JavaScript
- Atributos ARIA (`aria-expanded`, `aria-controls`) para acessibilidade

### 2. Seção Hero (Destaque)
- Fundo com gradiente linear e dois círculos de brilho decorativos usando **`position: absolute`** sobre o container `position: relative`
- Grid CSS com sobreposição (`z-index`) para separar texto do visual
- **SVG de pata animado** com `@keyframes float` (translação vertical suave)
- Três **cartões flutuantes sobrepostos** usando `position: absolute` dentro do wrapper visual
- Dois CTAs: "Agendar consulta" (primário) e "Ver serviços" (outline)
- Indicadores rápidos abaixo dos CTAs: pets atendidos, anos de experiência e avaliação

### 3. Seção Sobre (`#sobre`)
- Layout de duas colunas com **CSS Grid** (`grid-template-columns: 1fr 1fr`)
- Texto à esquerda: história e proposta da PetNova, com botão CTA
- Grid interno de quatro `<article>` com **indicadores animados** (contadores JavaScript)
- Hover nos cards de estatística com elevação e brilho de borda

### 4. Seção de Serviços (`#servicos`)
- Grid de quatro colunas com **`aspect-ratio: 3 / 4`** em cada card
- Ícones em **SVG inline** customizados para cada serviço
- Barra colorida no topo do card revelada por `transform: scaleX` no hover
- Quatro serviços: Banho & Tosa, Consultas Veterinárias, Hotel para Pets, Loja de Produtos

### 5. Seção de Contato (`#contato`)
- Layout de duas colunas: informações de contato (`<address>` semântico) + formulário
- **Formulário funcional** com cinco campos: nome, e-mail, telefone, serviço (select) e mensagem
- **Validação JavaScript** com as seguintes regras:
  - Nome: obrigatório, mínimo de 2 caracteres
  - E-mail: obrigatório, validação de formato via Regex (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`)
  - Serviço: obrigatório (seleção)
- Feedback visual de erro nos campos inválidos (borda vermelha + mensagem)
- Validação em **tempo real** ao digitar (limpa o erro assim que o campo é corrigido)
- Simulação de envio com estado de carregamento ("Enviando…") e mensagem de sucesso

### 6. Rodapé (Footer)
- Grid com quatro colunas: marca, links rápidos, serviços e contato
- Barra inferior com copyright e crédito

---

## Tecnologias e Técnicas Utilizadas

| Tecnologia / Técnica          | Onde foi aplicada                                             |
|-------------------------------|---------------------------------------------------------------|
| **HTML5 semântico**           | `<nav>`, `<main>`, `<section>`, `<article>`, `<address>`, `<footer>`, `<form>` |
| **CSS Grid**                  | Hero, About, Services, Contact, Footer                        |
| **Flexbox**                   | Navbar, CTAs, cards de estatística, rodapé                    |
| **CSS Custom Properties**     | Paleta de cores e tokens de espaçamento reutilizáveis         |
| **`position: relative/absolute`** | Decorações do hero e cartões flutuantes sobrepostos       |
| **`aspect-ratio`**            | Cards de serviços (proporção 3:4)                             |
| **`@keyframes`**              | Animação `float` da pata e `float2` dos cartões               |
| **`clamp()`**                 | Tipografia fluida responsiva                                  |
| **`backdrop-filter`**         | Glassmorphism na navbar e nos cartões flutuantes              |
| **Media queries**             | Breakpoints em 1024 px, 768 px e 480 px                      |
| **JavaScript ES6+**           | Classes, arrow functions, `const`/`let`, template literals   |
| **Intersection Observer API** | Animações de entrada (fade-in) e disparo dos contadores       |
| **Validação de formulário**   | Regex, `aria-invalid`, `role="alert"`, `novalidate`           |
| **Google Fonts**              | Fonte Poppins (300 a 800)                                     |
| **SVG inline**                | Logo, ícones de serviços e elemento visual do hero            |
| **ARIA / acessibilidade**     | `aria-label`, `aria-expanded`, `role="list"`, `aria-live`    |

---

## Guia Rápido — Como Executar Localmente

### Opção 1 — Diretamente no navegador
1. Descompacte o arquivo `.zip` em qualquer pasta
2. Abra a pasta e dê dois cliques em **`index.html`**
3. A página abrirá no navegador padrão (recomendado: Chrome, Firefox ou Edge)

### Opção 2 — VS Code com Live Server (recomendado para desenvolvimento)
1. Instale a extensão **Live Server** no VS Code
2. Abra a pasta do projeto no VS Code (`Arquivo > Abrir pasta`)
3. Clique com o botão direito em `index.html` → **"Open with Live Server"**
4. A página abrirá em `http://127.0.0.1:5500`

> **Requisito de internet:** O projeto precisa de conexão ativa apenas para carregar a fonte Poppins via Google Fonts. Sem internet, o navegador usará a fonte `sans-serif` padrão do sistema, sem afetar a funcionalidade.

---

## Identidade Visual

| Elemento           | Cor                  | Hex       |
|--------------------|----------------------|-----------|
| Cor principal      | Azul marinho profundo| `#112240` |
| Cor secundária     | Ciano / Sky Blue     | `#38BDF8` |
| Fundo alternado    | Azul escuro          | `#1C252F` |
| Texto principal    | Branco               | `#FFFFFF` |
| Texto secundário   | Cinza azulado        | `#94A3B8` |

---

## Funcionalidades JavaScript Detalhadas

1. **Navbar dinâmica** — adiciona/remove classe `.scrolled` ao detectar scroll > 60 px
2. **Menu hamburger** — abre/fecha via toggle de classe `.open` com animação das barras
3. **Smooth scroll** — captura cliques em `<a href="#...">` e usa `scrollTo({ behavior: 'smooth' })`
4. **Animações de entrada** — `IntersectionObserver` com `threshold: 0.12` dispara `.visible` nos elementos `.fade-in`
5. **Contadores animados** — `setInterval` com easing ease-out quadrático, `toLocaleString('pt-BR')` para formatação
6. **Validação de formulário** — valida ao submeter + feedback em tempo real + estado de loading + mensagem de sucesso com `hidden` attribute

---

## Autor

**Nome:** [Seu Nome Completo]  
**Turma / Ciclo:** Carreira Tech — Ciclo 2  
**Instituição:** LAB365 / SENAI-SC  
**E-mail:** [seu@email.com]
