<div align="center">

# 🚀 Yan Kaiky — Portfolio

**Portfólio pessoal bilíngue (PT-BR / EN) de Engenharia Full Stack & Mobile**

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![next-intl](https://img.shields.io/badge/next--intl-PT--BR_%2F_EN-10B981?style=for-the-badge)](https://next-intl.dev/)
[![Cloudflare](<https://img.shields.io/badge/Cloudflare-Workers_(OpenNext)-F38020?style=for-the-badge&logo=cloudflare&logoColor=white>)](https://opennext.js.org/cloudflare)

🌐 **Website:** [yankaiky.com.br](https://yankaiky.com.br) · 💼 **LinkedIn:** [linkedin.com/in/yankaiky](https://linkedin.com/in/yankaiky) · 🐙 **GitHub:** [github.com/yankaiky](https://github.com/yankaiky)

</div>

---

## ✨ Visão Geral

Aplicação web moderna e bilíngue construída com **Next.js 16 (App Router)** e publicada na edge com **Cloudflare Workers** via **OpenNext**, oferecendo:

- 🌍 **Internacionalização nativa (`pt-br` / `en`)** com `next-intl`, rotas localizadas em `src/app/[locale]/` e resolução automática via `src/proxy.ts`
- ⌨️ **Command Palette (`⌘K` / `Ctrl K`)** para navegação rápida entre seções, troca de idioma, alternância de tema e atalhos externos
- 🧩 **Arquitetura interativa de stack** com diagrama de camadas (`Client → API → Data → Cloud`), vitrine de projetos em produção e processo de engenharia
- 🛡️ **Contato seguro (`POST /api/contact`)** com validação server-side, honeypot anti-spam, rate limiting por IP, **Cloudflare Turnstile** e envio transacional via **Resend**
- 🔒 **Hardening & SEO**: CSP rigorosa, HSTS, `X-Frame-Options: DENY`, dados estruturados JSON-LD (`Person`), OpenGraph, `sitemap.ts`, `robots.ts` e `manifest.ts`
- 🌗 **Tema claro/escuro** com `next-themes`, micro-interações com **Framer Motion** e foco em acessibilidade (skip link, semântica e navegação por teclado)

---

## 🧰 Stack Tecnológica

| Camada                       | Tecnologias                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| ⚡ **Core**                  | Next.js 16 (App Router) · React 19 · TypeScript (strict) · Bun                       |
| 🎨 **UI & Animações**        | Tailwind CSS 3.4 · Shadcn/UI (Radix UI) · Framer Motion 12 · `next-themes`           |
| 🔤 **Tipografia & Ícones**   | Plus Jakarta Sans & JetBrains Mono (`next/font/google`) · Lucide Icons · React Icons |
| 🌍 **Internacionalização**   | `next-intl` (dicionários em `messages/pt-br.json` e `messages/en.json`)              |
| 🔌 **Contato & Anti-bot**    | Resend API (template HTML/texto em `src/lib/email/`) · Cloudflare Turnstile          |
| 🕒 **Datas & Timezone**      | `date-fns` · `date-fns-tz`                                                           |
| 🛡️ **Segurança & Qualidade** | CSP & Security Headers (`next.config.mjs` + `public/_headers`) · ESLint 9            |
| ☁️ **Hospedagem & Edge**     | Cloudflare Workers · `@opennextjs/cloudflare` · Wrangler 4                           |

---

## 🗂️ Arquitetura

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
    │   │   └── [...rest]/           # Catch-all para páginas não encontradas
    │   ├── api/
    │   │   └── contact/             # 📩 Endpoint POST /api/contact (Turnstile + Resend)
    │   ├── globals.css              # Tokens de tema e utilitários globais
    │   ├── manifest.ts              # Web App Manifest
    │   ├── robots.ts                # Regras de indexação
    │   └── sitemap.ts               # Sitemap dinâmico multilíngue
    ├── 🧩 components/
    │   ├── global/                  # Seções e componentes da página
    │   │   ├── hero.tsx             # Apresentação principal
    │   │   ├── projects.tsx         # Vitrine de projetos e ProjectCard
    │   │   ├── stack.tsx            # Seção de stack e diagrama interativo (hard.skills.tsx)
    │   │   ├── process.tsx          # Processo de engenharia e entrega
    │   │   ├── contact.tsx          # Seção de contato e formulário (contact.form.tsx)
    │   │   ├── command-palette.tsx  # Paleta de comandos (⌘K / Ctrl K)
    │   │   ├── navbar.tsx           # Navegação, seletor de idioma e tema
    │   │   └── footer.tsx           # Rodapé e links sociais
    │   └── ui/                      # Primitivos reutilizáveis (Shadcn/Radix UI)
    ├── 🌐 i18n/                     # Configuração de locales e request do next-intl
    ├── 🎨 icons/                    # Ícones SVG customizados (bandeiras, categorias e sociais)
    ├── ⚙️ lib/                      # Utilitários e template de e-mail transacional
    ├── 🌗 providers/                # ThemeProvider (next-themes)
    └── 🔀 proxy.ts                  # Proxy de roteamento/locale do Next.js 16
```

---

## 🚀 Como Rodar Localmente

### 📋 Pré-requisitos

- **Bun** (recomendado) ou **Node.js 20+**
- **Wrangler** (opcional, apenas para preview/deploy no Cloudflare Workers)

### 1️⃣ Instale as dependências

```bash
bun install
```

### 2️⃣ Configure as variáveis de ambiente

```bash
cp .env.example .env.local
```

> 💡 Em desenvolvimento local (`next dev`), o envio real de e-mail requer `RESEND_API_KEY`. Se `TURNSTILE_SECRET` estiver vazio em ambiente não-produtivo, a verificação Turnstile é ignorada automaticamente para facilitar testes locais.

### 3️⃣ Inicie o servidor de desenvolvimento

```bash
bun run dev
```

Acesse **[http://localhost:3000](http://localhost:3000)** (redirecionado automaticamente para `/pt-br` ou `/en`).

---

## 🛡️ Formulário de Contato & Segurança (`/api/contact`)

O endpoint `POST /api/contact` (`src/app/api/contact/route.ts`) implementa múltiplas camadas de proteção:

- **Validação de requisição:** exige `Content-Type: application/json`, limita o tamanho do payload e valida `name`, `email` e `message` no servidor.
- **Anti-spam & abuso:** campo honeypot oculto (`website`) e rate limiting em memória por IP (`cf-connecting-ip` / `x-forwarded-for`).
- **Cloudflare Turnstile:** validação server-side contra `challenges.cloudflare.com/turnstile/v0/siteverify`, conferindo `action` esperada e whitelist de hostnames (`TURNSTILE_HOSTNAMES`) — com comportamento **fail-closed** em produção.
- **Envio transacional:** dispara e-mail HTML + texto simples via **Resend API** usando o template em `src/lib/email/contact-email-template.ts`.
- **Runtime híbrido:** lê secrets via `getCloudflareContext()` quando executado no Cloudflare Workers, com fallback automático para `process.env` em desenvolvimento local.

---

## 🔑 Variáveis de Ambiente

| Variável                         | Obrigatória | Descrição                                                                                          |
| -------------------------------- | ----------- | -------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`                 | ✅ Sim      | Chave da API do Resend para envio de mensagens do formulário (armazenar como secret no Cloudflare) |
| `RESEND_FROM_EMAIL`              | ➖ Não      | Remetente padrão (`Yan Kaiky Portfolio <contato@yankaiky.com.br>`)                                 |
| `RESEND_TO_EMAIL`                | ➖ Não      | Destinatário das mensagens recebidas (`yankaiky@icloud.com`)                                       |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | ✅ Sim\*    | Site Key pública do Cloudflare Turnstile renderizada no formulário                                 |
| `TURNSTILE_SECRET`               | ✅ Sim\*    | Secret Key do Cloudflare Turnstile validada no servidor (fail-closed em produção)                  |
| `TURNSTILE_HOSTNAMES`            | ✅ Sim\*    | Lista separada por vírgula de hostnames permitidos (ex.: `yankaiky.com.br,www.yankaiky.com.br`)    |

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

O deploy é configurado em [`wrangler.jsonc`](./wrangler.jsonc) e [`open-next.config.ts`](./open-next.config.ts) usando `@opennextjs/cloudflare`.

### 1️⃣ Configure os secrets no Cloudflare (uma vez)

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put TURNSTILE_SECRET
```

### 2️⃣ Teste localmente no runtime do Workers e publique

```bash
# 👀 Preview local (OpenNext + Wrangler)
bun run preview

# 🚀 Deploy para produção
bun run deploy
```
