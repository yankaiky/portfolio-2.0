<div align="center">

<a href="https://yankaiky.com.br">
  <img src="./.github/assets/readme-banner.svg" alt="Yan Kaiky — Portfolio 2.0 Banner" width="100%" />
</a>

<br />

[![Website](https://img.shields.io/badge/🌐_yankaiky.com.br-2AC089?style=for-the-badge&labelColor=151517)](https://yankaiky.com.br)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/yankaiky)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/yankaiky)
[![Status](https://img.shields.io/badge/Edge_Deploy-Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://opennext.js.org/cloudflare)

<br />

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![next-intl](https://img.shields.io/badge/next--intl-PT--BR_%2F_EN-2AC089?style=for-the-badge&logoColor=white)](https://next-intl.dev/)

</div>

---

## ✨ Visão Geral

Portfólio pessoal bilíngue (`pt-br` e `en`) projetado com estética **Obsidian & Emerald** — superfícies escuras de alto contraste, acentos verde-esmeralda, tipografia técnica (`Plus Jakarta Sans` + `JetBrains Mono`) e foco em performance, acessibilidade e segurança em produção na edge da **Cloudflare**.

- 🌍 **Internacionalização nativa (`pt-br` / `en`)** via `next-intl`, com geração estática por locale (`generateStaticParams`) e roteamento em `src/proxy.ts`
- ⌨️ **Command Palette (`⌘K` / `Ctrl K`)** para navegar por seções, alternar idioma, trocar tema e acionar links rápidos pelo teclado
- 🧩 **Diagrama interativo de stack** destacando camadas (`Client → API → Data → Cloud`) com realce dinâmico das tecnologias
- 🛡️ **Contato protegido (`POST /api/contact`)** com validação server-side, honeypot, rate limiting por IP, **Cloudflare Turnstile** (fail-closed em produção) e **Resend**
- 🔒 **Hardening & SEO**: CSP rigorosa, HSTS, `X-Frame-Options: DENY`, JSON-LD (`Person`), OpenGraph, `sitemap.ts`, `robots.ts` e `manifest.ts`
- 🌗 **Modo Escuro & Claro** com `next-themes`, micro-interações em **Framer Motion** e suporte a `prefers-reduced-motion`

---

## 🎨 Identidade Visual & Design System

A interface combina **Obsidian escuro** com **Emerald vibrante** no tema padrão (dark) e **Papel quente** com **Emerald profundo** no tema claro, definidos via tokens HSL em [`src/app/globals.css`](./src/app/globals.css).

<table>
  <tr>
    <td align="center" width="38%">
      <img src="./public/og-image.png" alt="OpenGraph & Brand Identity" width="100%" />
      <br />
      <sub><strong>OpenGraph & Identidade Visual</strong> (<code>public/og-image.png</code>)</sub>
    </td>
    <td width="62%">
      <strong>Paleta de Cores (Design Tokens)</strong>
      <br /><br />
      <img src="https://img.shields.io/badge/Background_Dark-%230D0D0F-0D0D0F?style=for-the-badge&labelColor=18181B" alt="Background Dark" />
      <img src="https://img.shields.io/badge/Surface_Dark-%23151517-151517?style=for-the-badge&labelColor=18181B" alt="Surface Dark" />
      <img src="https://img.shields.io/badge/Primary_Emerald-%232AC089-2AC089?style=for-the-badge&labelColor=18181B" alt="Primary Emerald" />
      <img src="https://img.shields.io/badge/Emerald_Light_Mode-%231D8660-1D8660?style=for-the-badge&labelColor=18181B" alt="Emerald Light" />
      <img src="https://img.shields.io/badge/Foreground_Warm-%23F2F0EC-F2F0EC?style=for-the-badge&labelColor=18181B" alt="Foreground Warm" />
      <img src="https://img.shields.io/badge/Paper_Light-%23FBFAF8-FBFAF8?style=for-the-badge&labelColor=18181B" alt="Paper Light" />
      <br /><br />
      <strong>Tipografia</strong>
      <ul>
        <li><code>Plus Jakarta Sans</code> — headings, corpo e leitura editorial (pesos 400–800)</li>
        <li><code>JetBrains Mono</code> — índices, badges técnicos, atalhos (<code>⌘K</code>) e diagrama de stack</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🖼️ Projetos em Destaque na Vitrine

Os projetos exibidos na seção [`Projects`](./src/components/global/projects.tsx) contam com filtro animado por plataforma (`Todos`, `Web`, `Mobile`) e previews em WebP otimizado:

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://widewebs.com.br">
        <img src="./public/projects/widewebs.webp" alt="Wide Webs" width="100%" />
      </a>
      <br />
      <strong>01 · Wide Webs</strong> &nbsp;
      <img src="https://img.shields.io/badge/Web-2AC089?style=flat-square&labelColor=151517" alt="Web" />
      <br />
      <sub><code>React</code> · <code>TypeScript</code> · <code>TailwindCSS</code> · <code>Vite</code> · <code>CyberSecurity</code></sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://corretei.net/">
        <img src="./public/projects/corretei.webp" alt="Corretei" width="100%" />
      </a>
      <br />
      <strong>02 · Corretei</strong> &nbsp;
      <img src="https://img.shields.io/badge/Mobile-38BDF8?style=flat-square&labelColor=151517" alt="Mobile" />
      <br />
      <sub><code>React Native</code> · <code>Supabase</code> · <code>Docker</code> · <code>IA Nativa</code></sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://boranegocios.com.br">
        <img src="./public/projects/boranegocios.webp" alt="Bora Negócios" width="100%" />
      </a>
      <br />
      <strong>03 · Bora Negócios</strong> &nbsp;
      <img src="https://img.shields.io/badge/Mobile-38BDF8?style=flat-square&labelColor=151517" alt="Mobile" />
      <br />
      <sub><code>Flutter</code> · <code>NestJS</code> · <code>Prisma ORM</code> · <code>PostgreSQL</code> · <code>Bun</code></sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://menuplacerestaurant.netlify.app">
        <img src="./public/projects/bistro-cafe.webp" alt="Bistro Café" width="100%" />
      </a>
      <br />
      <strong>04 · Bistro Café</strong> &nbsp;
      <img src="https://img.shields.io/badge/Web-2AC089?style=flat-square&labelColor=151517" alt="Web" />
      <br />
      <sub><code>React</code> · <code>Framer Motion</code> · <code>TailwindCSS</code></sub>
    </td>
  </tr>
</table>

---

## 🧰 Stack Tecnológica

| Camada                       | Tecnologias                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| ⚡ **Core**                  | Next.js 16 (App Router) · React 19 · TypeScript (strict) · Bun                       |
| 🎨 **UI & Animações**        | Tailwind CSS 3.4 · Shadcn/UI (Radix UI) · Framer Motion 12 · `next-themes`           |
| 🔤 **Tipografia & Ícones**   | Plus Jakarta Sans & JetBrains Mono (`next/font/google`) · Lucide Icons · React Icons |
| 🌍 **Internacionalização**   | `next-intl` (`messages/pt-br.json` e `messages/en.json`)                             |
| 🔌 **Contato & Anti-bot**    | Resend API (template HTML/texto em `src/lib/email/`) · Cloudflare Turnstile          |
| 🕒 **Datas & Timezone**      | `date-fns` · `date-fns-tz`                                                           |
| 🛡️ **Segurança & Qualidade** | CSP & Security Headers (`next.config.mjs` + `public/_headers`) · ESLint 9            |
| ☁️ **Hospedagem & Edge**     | Cloudflare Workers · `@opennextjs/cloudflare` · Wrangler 4                           |

---

## 🗂️ Arquitetura & Fluxo

```mermaid
flowchart LR
    U["🌐 Usuário"] --> CF["☁️ Cloudflare Edge<br/>(Workers + Security Headers)"]
    CF --> PX["🔀 src/proxy.ts<br/>(next-intl Locale Routing)"]
    PX --> APP["⚡ Next.js 16 App Router<br/>(/[locale] · SSR/Static)"]
    APP --> API["📩 POST /api/contact<br/>(Rate Limit + Honeypot)"]
    API --> TS["🛡️ Cloudflare Turnstile<br/>(Siteverify Fail-Closed)"]
    API --> RS["✉️ Resend API<br/>(HTML + Text Template)"]

    style CF fill:#151517,stroke:#F38020,color:#F2F0EC
    style PX fill:#151517,stroke:#2AC089,color:#F2F0EC
    style APP fill:#151517,stroke:#2AC089,color:#F2F0EC
    style API fill:#151517,stroke:#38BDF8,color:#F2F0EC
    style TS fill:#151517,stroke:#F38020,color:#F2F0EC
    style RS fill:#151517,stroke:#2AC089,color:#F2F0EC
```

```text
.
├── 🌍 messages/                     # Dicionários de tradução (next-intl)
│   ├── pt-br.json                   # Conteúdo em Português (Brasil)
│   └── en.json                      # Conteúdo em Inglês
├── 📦 public/                       # Assets estáticos, currículo PDF, WebP de projetos e _headers
└── src/
    ├── 🧭 app/                      # Next.js App Router
    │   ├── [locale]/                # Rotas internacionalizadas (/pt-br e /en)
    │   │   ├── layout.tsx           # Fontes, SEO/OpenGraph, ThemeProvider e NextIntlClientProvider
    │   │   ├── page.tsx             # Landing page (JSON-LD + seções principais)
    │   │   └── [...rest]/           # Catch-all para rotas inexistentes
    │   ├── api/
    │   │   └── contact/             # 📩 Endpoint POST /api/contact (Turnstile + Resend)
    │   ├── globals.css              # Tokens HSL (Obsidian & Emerald) e utilitários globais
    │   ├── manifest.ts              # Web App Manifest
    │   ├── robots.ts                # Regras de indexação
    │   └── sitemap.ts               # Sitemap dinâmico multilíngue
    ├── 🧩 components/
    │   ├── global/                  # Seções (Hero, Projects, Stack, Process, Contact, ⌘K, Navbar, Footer)
    │   └── ui/                      # Primitivos reutilizáveis (Shadcn/Radix UI)
    ├── 🌐 i18n/                     # Configuração de locales e request do next-intl
    ├── 🎨 icons/                    # Ícones SVG customizados (bandeiras, categorias e sociais)
    ├── ⚙️ lib/                      # Utilitários e template de e-mail transacional
    ├── 🌗 providers/                # ThemeProvider (next-themes)
    └── 🔀 proxy.ts                  # Proxy de roteamento/locale do Next.js 16
```

---

## 🛡️ Formulário de Contato & Segurança (`/api/contact`)

O endpoint `POST /api/contact` ([`src/app/api/contact/route.ts`](./src/app/api/contact/route.ts)) aplica defesa em profundidade:

- **Validação estrita:** exige `Content-Type: application/json`, limita o tamanho do corpo e valida `name`, `email` e `message` no servidor.
- **Anti-spam & rate limit:** campo honeypot oculto (`website`) com resposta silenciosa `200` para bots e rate limiting por IP (`cf-connecting-ip` / `x-forwarded-for`).
- **Cloudflare Turnstile:** valida o token em `challenges.cloudflare.com/turnstile/v0/siteverify`, checando `action` e whitelist de hostnames (`TURNSTILE_HOSTNAMES`) com comportamento **fail-closed** em produção.
- **E-mail transacional:** envia versão HTML + texto simples via **Resend API** usando [`src/lib/email/contact-email-template.ts`](./src/lib/email/contact-email-template.ts).
- **Runtime híbrido:** lê variáveis via `getCloudflareContext()` na edge, com fallback automático para `process.env` no desenvolvimento local.

---

## 🚀 Como Rodar Localmente

### 📋 Pré-requisitos

- **Bun** (recomendado) ou **Node.js 20+**
- **Wrangler** (opcional, para preview/deploy no Cloudflare Workers)

### 1️⃣ Instale as dependências

```bash
bun install
```

### 2️⃣ Configure as variáveis de ambiente

```bash
cp .env.example .env.local
```

> [!TIP]
> Em desenvolvimento local (`next dev`), o envio real de e-mail exige `RESEND_API_KEY`. Caso `TURNSTILE_SECRET` fique vazio fora de produção, a verificação Turnstile é ignorada automaticamente para facilitar testes locais.

### 3️⃣ Inicie o servidor de desenvolvimento

```bash
bun run dev
```

Acesse **[http://localhost:3000](http://localhost:3000)** (redirecionado automaticamente para `/pt-br` ou `/en`).

---

## 🔑 Variáveis de Ambiente

| Variável                         | Obrigatória | Descrição                                                                                       |
| -------------------------------- | ----------- | ----------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`                 | ✅ Sim      | Chave da API do Resend para envio de mensagens (armazenar como secret no Cloudflare)            |
| `RESEND_FROM_EMAIL`              | ➖ Não      | Remetente padrão (`Yan Kaiky Portfolio <contato@yankaiky.com.br>`)                              |
| `RESEND_TO_EMAIL`                | ➖ Não      | Destinatário das mensagens recebidas (`yankaiky@icloud.com`)                                    |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | ✅ Sim\*    | Site Key pública do Cloudflare Turnstile renderizada no formulário                              |
| `TURNSTILE_SECRET`               | ✅ Sim\*    | Secret Key do Cloudflare Turnstile validada no servidor (fail-closed em produção)               |
| `TURNSTILE_HOSTNAMES`            | ✅ Sim\*    | Lista separada por vírgula de hostnames permitidos (ex.: `yankaiky.com.br,www.yankaiky.com.br`) |

> \* Obrigatórias em produção. Em `development`, o Turnstile pode ser omitido para testes locais.

---

## 📜 Scripts Disponíveis

| Comando            | Descrição                                                               |
| ------------------ | ----------------------------------------------------------------------- |
| `bun run dev`      | 🔥 Inicia o Next.js em desenvolvimento (`next dev --webpack`)           |
| `bun run build`    | 📦 Compila a aplicação Next.js para produção (`next build --webpack`)   |
| `bun run start`    | 🚀 Inicia o servidor Node.js de produção                                |
| `bun run lint`     | 🧹 Executa o ESLint em todo o projeto                                   |
| `bun run build:cf` | ⚙️ Gera o bundle compatível com Cloudflare Workers via OpenNext         |
| `bun run preview`  | 👀 Faz build e pré-visualiza a aplicação no runtime local do Cloudflare |
| `bun run deploy`   | ☁️ Compila e publica a aplicação no Cloudflare Workers                  |

---

## ☁️ Deploy (Cloudflare Workers + OpenNext)

Configurado em [`wrangler.jsonc`](./wrangler.jsonc) e [`open-next.config.ts`](./open-next.config.ts) usando `@opennextjs/cloudflare`.

### 1️⃣ Configure os secrets no Cloudflare (uma vez)

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put TURNSTILE_SECRET
```

### 2️⃣ Pré-visualize localmente e publique na edge

```bash
# 👀 Preview local (OpenNext + Wrangler)
bun run preview

# 🚀 Deploy para produção
bun run deploy
```

---

<div align="center">
  <sub>Construído por <a href="https://yankaiky.com.br"><strong>Yan Kaiky</strong></a> · Obsidian &amp; Emerald Design System</sub>
</div>
