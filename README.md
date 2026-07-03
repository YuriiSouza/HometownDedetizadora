# Hometown Dedetizadora — Landing Page

Landing page da **Hometown Dedetizadora**, empresa de controle integrado de pragas
com atuação em Brasília/DF e Anápolis/GO. Construída em Next.js (App Router) +
Tailwind CSS, recriando fielmente o design de alta fidelidade do handoff.

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS v3**
- **next/font/google** — Space Grotesk + Inter
- SVGs inline (sem dependência de biblioteca de ícones)
- Links diretos `wa.me` para WhatsApp

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse http://localhost:3000

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Servir o build de produção |
| `npm run lint` | Lint com ESLint do Next |

## Estrutura

```
app/
  layout.tsx        # fontes, metadata, WhatsApp flutuante
  page.tsx          # composição das seções
  globals.css       # variáveis, keyframes, scroll reveal
components/
  Header, Hero, TrustBar, Services, Segments,
  StatsBar, History, CTABanner, Footer, WAFloat,
  Logo, Reveal, Icons
lib/
  data.ts           # contatos, serviços, segmentos
```

## Seções

Header fixo · Hero · Trust bar · Serviços · Para quem atendemos ·
Métricas · Nossa história · CTA · Footer · Botão flutuante do WhatsApp.

O design de referência original está em [`design_handoff_hometown/`](design_handoff_hometown).
