# Handoff: Hometown Dedetizadora — Landing Page

## Visão Geral
Landing page completa para a Hometown Dedetizadora, empresa de controle integrado de pragas com atuação em Brasília/DF e Anápolis/GO. O objetivo é transmitir confiança, segurança e facilitar o contato via WhatsApp.

## Sobre os Arquivos de Design
Os arquivos neste pacote são **referências de design criadas em HTML** — protótipos de alta fidelidade que mostram a aparência e o comportamento intencionados. A tarefa é **recriar esses designs em Next.js** usando Tailwind CSS, seguindo os tokens de design documentados abaixo. Não copie o HTML diretamente — use-o como guia visual e de conteúdo.

## Fidelidade
**Alta fidelidade (hi-fi)**: O design é pixel-perfect com cores, tipografia, espaçamentos e interações finais. Recriar fielmente usando Next.js + Tailwind CSS.

---

## Stack Recomendada

```
Framework:   Next.js 14+ (App Router)
Styling:     Tailwind CSS v3
Fonts:       next/font/google — Space Grotesk + Inter
Icons:       lucide-react (ou SVGs inline como no design)
Animações:   Framer Motion (scroll reveal) ou CSS transitions
WhatsApp:    Links diretos wa.me (sem lib externa)
```

---

## Estrutura de Páginas / Rotas

| Rota | Componente | Descrição |
|------|-----------|-----------|
| `/` | `app/page.tsx` | Landing page principal (única página) |

---

## Seções da Página (ordem de cima para baixo)

### 1. Header (`components/Header.tsx`)
- **Comportamento**: Fixed, transparente. Ao scrollar >10px → fundo `rgba(247,245,240,0.94)` + blur(16px) + borda inferior sutil
- **Altura**: 62px
- **Max-width container**: 1100px, padding horizontal 24px
- **Logo**: SVG inline (casa + escudo) + texto "HOMETOWN" / "Dedetizadora"
- **Nav links**: Serviços, Atendemos, Contato — `font-size: 13px, font-weight: 500, color: #5A5A52`, hover `#1D5C3A`
- **CTA button**: "Orçamento grátis" — pill laranja `#D95F1A`, texto branco, `padding: 9px 20px`, `font-size: 13px`
- **Mobile**: nav e CTA do header ocultados em `<640px`

### 2. Hero (`components/Hero.tsx`)
- **Min-height**: 100vh, flex center
- **Padding**: top 100px, bottom 80px, horizontal 24px
- **Background**: `linear-gradient(160deg, #FFFFFF 0%, #F7F5F0 55%, #EBF2ED 100%)`
- **Decorativos**: dot grid (radial-gradient 1.5px, espaçamento 32px, opacidade 6%) + blob verde radial direita superior
- **Layout**: grid 2 colunas `1fr 1fr`, gap 72px. Em `<1024px`: 1 coluna
- **Coluna esquerda**:
  - Badge pill verde: "Brasília & Anápolis · Desde 2016" com ponto pulsante animado
  - H1: `clamp(40px, 5.2vw, 68px)`, Space Grotesk 700, letra-spacing -0.035em, line-height 1.02. Palavra "protegido." em `#1D5C3A`
  - Subtítulo: 17px, line-height 1.65, cor `#5A5A52`, max-width 44ch
  - Botões: primário laranja "Solicitar orçamento" + secundário verde "Ver serviços"
  - Stats bar: ANVISA / +9 anos / Garantia — separados por divisórias, valores em verde `#1D5C3A` 22px bold
- **Coluna direita**: Grid 2x2 de pest-cards (ver componente PestCard abaixo)

### 3. Trust Bar (`components/TrustBar.tsx`)
- **Background**: `#1D5C3A` (verde floresta)
- **Padding**: 18px vertical
- **Itens** (flex row, gap 28px, centralizados):
  - Certificado ANVISA
  - Vigilância Sanitária
  - Garantia em todos os serviços
  - Equipe NR-33 · NR-35
  - Seguro para pets & crianças
- Cada item: ícone SVG 13px + texto 12px branco 88% opacidade
- Separadores: 1px `rgba(255,255,255,0.2)` 18px altura
- **Mobile**: separadores ocultos, itens em wrap

### 4. Serviços (`components/Services.tsx`)
- **Padding**: 96px vertical, 24px horizontal
- **Background**: `#F7F5F0`
- **Header**: eyebrow "Especialidades" + H2 "O que eliminamos" + subtítulo
- **Grid**: 3 colunas, gap 16px. Em `<1024px`: 2 cols. Em `<640px`: 1 col
- **6 cards**: 5 serviços + 1 card "Outro tipo de praga?" (borda tracejada)
- Primeiro card ("Desinsetização") tem badge "Mais solicitado" em laranja + borda/background verde-claro
- Cada card: ícone 50x50px, título 17px bold, descrição 13px, chips de pragas

### 5. Para Quem Atendemos (`components/Segments.tsx`)
- **Background**: `#FFFFFF`
- **Grid**: 4 colunas. Em `<1024px`: 2 cols
- **4 segmentos**: Residências / Condomínios / Comércio & Empresas / Escolas & Hospitais
- Cards com ícone 44x44px, título 15px bold, descrição 12px

### 6. Stats Bar (`components/StatsBar.tsx`)
- **Background**: `#1D5C3A`
- **Padding**: 60px vertical
- **Grid**: 4 colunas. Em `<1024px`: 2 cols
- **4 métricas**: 2016 / ANVISA / 2 cidades / 100% — valores 40px bold branco, labels 13px branco 70%

### 7. Nossa História (`components/History.tsx`)
- **Padding**: 96px vertical, 24px horizontal
- **Layout**: grid 2 colunas, gap 80px. Em `<900px`: 1 coluna
- **Coluna esquerda**: eyebrow + H2 "Nascemos nos EUA, crescemos no Brasil." + subtítulo + timeline vertical (3 itens)
  - Timeline: círculo verde (36px) + linha conectora (`rgba(29,92,58,0.16)`) + texto
- **Coluna direita**: grid 2 cols
  - Card verde full-width: "Flórida → Brasil" (32px bold branco) + descrição
  - 2 cards brancos menores: "Biólogo responsável" e "NR-33 / NR-35"

### 8. CTA Banner (`components/CTABanner.tsx`)
- **Padding**: 80px vertical (container com max-width 1100px)
- **Box**: `background: linear-gradient(145deg, #1D5C3A 0%, #2a7a4e 100%)`, border-radius 24px, padding 56px 52px
- **Decorativo**: círculo radial branco 7% opacidade no canto superior direito
- **Layout**: flex space-between, wrap
- **Esquerda**: H2 "Solicite seu orçamento agora mesmo" + parágrafo
- **Direita**: botão branco "Falar no WhatsApp" + 2 links de telefone (pill borda branca 28% opacidade)

### 9. Footer (`components/Footer.tsx`)
- **Background**: `#181810`
- **Padding**: 52px top, 28px bottom
- **Layout**: flex space-between, 3 colunas (logo+desc, Serviços, Contato)
- Logo repete SVG + texto branco
- Links de serviços: 13px, branco 55%
- Contato: ícone verde + texto
- Redes sociais: Instagram + WhatsApp (círculos 34px, borda branca 15%)
- Bottom bar: copyright + "Crédito, Débito e Pix"

### 10. WhatsApp Float (`components/WAFloat.tsx`)
- **Position**: fixed, bottom 24px, right 24px, z-index 200
- **Shape**: pill (border-radius 100px), background `#25D366`
- **Conteúdo**: ícone SVG WhatsApp + "Solicitar orçamento"
- **Animação**: pulse ring `box-shadow` 2.5s infinite
- **Mobile**: ocultar label, mostrar só ícone (padding 14px)

---

## Componentes Reutilizáveis

### PestCard
```tsx
interface PestCardProps {
  icon: React.ReactNode
  name: string
  description: string
  highlighted?: boolean
}
```
- Border-radius: 18px, padding 22px
- Ícone: 46x46px, border-radius 13px, bg `#E6F3EC`, borda `rgba(29,92,58,0.16)`
- Hover: translateY(-3px) + shadow maior

### ServiceCard
```tsx
interface ServiceCardProps {
  icon: React.ReactNode
  name: string
  description: string
  pests: string[]
  featured?: boolean
  badge?: string
}
```

### Chip (pest tag)
```tsx
interface ChipProps { label: string }
```
- padding 3px 9px, bg `#EFF0EB`, border-radius 100px, font-size 10px

---

## Tokens de Design

### Cores
```ts
// tailwind.config.ts
colors: {
  brand: {
    DEFAULT: '#1D5C3A',   // verde floresta principal
    medium:  '#2E7D54',   // verde médio
    light:   '#E6F3EC',   // verde claro (backgrounds)
    border:  'rgba(29,92,58,0.16)',
    dim:     'rgba(29,92,58,0.08)',
  },
  cta: {
    DEFAULT: '#D95F1A',   // laranja CTA
    hover:   '#E8701F',
    light:   '#FEF0E7',
  },
  bg: {
    DEFAULT: '#F7F5F0',   // fundo principal
    white:   '#FFFFFF',
    muted:   '#EFF0EB',
    green:   '#E8F2EC',
  },
  text: {
    DEFAULT: '#181810',   // quase-preto
    secondary: '#5A5A52', // cinza-texto
    muted:   '#9A9A90',
    white:   '#FFFFFF',
  },
  border: {
    DEFAULT: 'rgba(24,24,16,0.10)',
    strong:  'rgba(24,24,16,0.16)',
  }
}
```

### Tipografia
```ts
// next/font/google
Space_Grotesk: weights [400, 500, 600, 700]  // headings, logo, valores
Inter:         weights [400, 500, 600]         // body, UI
```

| Uso | Font | Size | Weight | Letter-spacing |
|-----|------|------|--------|----------------|
| H1 hero | Space Grotesk | clamp(40px, 5.2vw, 68px) | 700 | -0.035em |
| H2 section | Space Grotesk | clamp(28px, 3.8vw, 44px) | 700 | -0.03em |
| Subtítulo body | Inter | 16-17px | 400 | normal |
| Nav links | Inter | 13px | 500 | normal |
| Eyebrow label | Inter | 11px | 600 | 0.15em (uppercase) |
| Card title | Space Grotesk | 15-17px | 600 | -0.02em |
| Card body | Inter | 12-13px | 400 | normal |
| Chip | Inter | 10px | 500 | normal |
| Stat value | Space Grotesk | 40px | 700 | -0.04em |

### Sombras
```ts
shadow: {
  card:  '0 1px 3px rgba(0,0,0,.08), 0 4px 16px rgba(0,0,0,.05)',
  hover: '0 2px 8px rgba(0,0,0,.08), 0 8px 32px rgba(0,0,0,.06)',
}
```

### Border Radius
```
Pill buttons: 9999px
Section cards: 20px
Small cards: 18px
Icon containers: 11-14px
Logo mark: 10px
CTA box: 24px
```

### Breakpoints
```
sm:  640px   (mobile → tablet)
md:  900px   (hist grid 1 col)
lg:  1024px  (main grid changes)
```

---

## Interações & Animações

### Scroll Reveal
Usar `framer-motion` ou `IntersectionObserver`:
```tsx
// Configuração
initial={{ opacity: 0, y: 22 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.55, ease: 'easeOut' }}
viewport={{ once: true, margin: '-28px' }}

// Stagger para grupos de cards (delay 0.07s por filho)
```

### Header scroll
```tsx
useEffect(() => {
  const handler = () => setScrolled(window.scrollY > 10)
  window.addEventListener('scroll', handler, { passive: true })
  return () => window.removeEventListener('scroll', handler)
}, [])
```

### Cards hover
- `translateY(-3px)` a `translateY(-4px)`
- Transição 200ms ease
- Shadow aumenta (card → hover shadow)
- Border-color muda para `rgba(29,92,58,0.16)`

### Badge dot pulsante
```css
@keyframes blink {
  0%, 100% { opacity: 1 }
  50% { opacity: 0.35 }
}
animation: blink 2.2s ease infinite
```

### WhatsApp pulse ring
```css
@keyframes wa-pulse {
  0%   { box-shadow: 0 4px 24px rgba(37,211,102,.45) }
  70%  { box-shadow: 0 4px 24px rgba(37,211,102,.45), 0 0 0 14px rgba(37,211,102,0) }
  100% { box-shadow: 0 4px 24px rgba(37,211,102,.45), 0 0 0 0 rgba(37,211,102,0) }
}
animation: wa-pulse 2.5s cubic-bezier(.4,0,.6,1) infinite
```

---

## Dados / Conteúdo

### Contatos
```ts
export const contacts = {
  whatsapp_df: 'https://wa.me/5561992020606',
  whatsapp_anapolis: 'https://wa.me/5562981832486',
  phone_df: '(61) 9 9202-0606',
  phone_anapolis: '(62) 9 8183-2486',
  email: 'hometowndedetizadora@gmail.com',
  instagram: 'https://www.instagram.com/hometowndedetizadora/',
  wa_orcamento: 'https://wa.me/5561992020606?text=Ol%C3%A1%21+Quero+solicitar+um+or%C3%A7amento.',
}
```

### Serviços
```ts
export const services = [
  {
    id: 'desinsetizacao',
    name: 'Desinsetização',
    description: 'Elimina insetos rasteiros e voadores por pulverização, gel e atomização.',
    pests: ['Baratas', 'Formigas', 'Pulgas', 'Carrapatos', 'Aranhas'],
    featured: true,
    badge: 'Mais solicitado',
  },
  {
    id: 'descupinizacao',
    name: 'Descupinização',
    description: 'Efeito de transferência — operárias contaminam a rainha, eliminando a colônia por completo.',
    pests: ['Cupim de madeira', 'Cupim subterrâneo'],
  },
  {
    id: 'desratizacao',
    name: 'Desratização',
    description: 'Iscas estratégicas em caixas próprias e polvilhamento para controle completo de roedores.',
    pests: ['Ratazanas', 'Camundongos', 'Ratos de telhado'],
  },
  {
    id: 'sanitizacao',
    name: 'Sanitização',
    description: 'Combate bactérias, vírus, ácaros e fungos — combate alergias e doenças respiratórias.',
    pests: ['Covid-19', 'Ácaros', 'Fungos', 'Bactérias'],
  },
  {
    id: 'dedetizacao',
    name: 'Dedetização',
    description: 'Tratamento preventivo e corretivo com laudo técnico e certificado de aplicação.',
    pests: ['Escorpiões', 'Lacraias', 'Barbeiros', 'Traças'],
  },
]
```

### Segmentos
```ts
export const segments = [
  { name: 'Residências', description: 'Tratamento seguro para a família toda, incluindo pets. Reentrada após secagem do produto.' },
  { name: 'Condomínios', description: 'Programa periódico com cronograma e aplicações automáticas em áreas comuns.' },
  { name: 'Comércio & Empresas', description: 'Sem evacuação de funcionários. Serviço discreto e sem interrupção das atividades.' },
  { name: 'Escolas & Hospitais', description: 'Produtos aprovados pela ANVISA. Reentrada em ~1h após o produto secar.' },
]
```

### Trust Bar Items
```ts
export const trustItems = [
  'Certificado ANVISA',
  'Vigilância Sanitária',
  'Garantia em todos os serviços',
  'Equipe NR-33 · NR-35',
  'Seguro para pets & crianças',
]
```

---

## Logo SVG
O logo é um SVG inline de uma casa com escudo integrado. Usar o SVG extraído do arquivo de design HTML como componente React:

```tsx
// components/Logo.tsx
export function LogoMark({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 38 38" fill="none">
      <rect width="38" height="38" rx="10" fill="#E6F3EC"/>
      <path d="M19 8L7 15.5V30h8v-7h8v7h8V15.5L19 8Z" fill="#1D5C3A" opacity=".18"/>
      <path d="M19 9L8 16v13h7v-6h8v6h7V16L19 9Z" stroke="#1D5C3A" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M19 9L8 16" stroke="#1D5C3A" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M19 9L30 16" stroke="#1D5C3A" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="25" cy="23" r="6" fill="#1D5C3A"/>
      <path d="M22.5 23l1.5 1.5 2.5-2.5" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
```

---

## Estrutura de Arquivos Sugerida

```
app/
  layout.tsx          # fonts, metadata, WAFloat
  page.tsx            # composição das seções
  globals.css         # keyframes, scroll-behavior, reset

components/
  Header.tsx
  Hero.tsx
  TrustBar.tsx
  Services.tsx
  Segments.tsx
  StatsBar.tsx
  History.tsx
  CTABanner.tsx
  Footer.tsx
  WAFloat.tsx
  Logo.tsx
  ui/
    PestCard.tsx
    ServiceCard.tsx
    SegmentCard.tsx
    Chip.tsx
    Button.tsx

lib/
  data.ts             # contacts, services, segments, trustItems
  constants.ts        # whatsapp URLs, phone numbers

```

---

## SEO / Metadata
```tsx
// app/layout.tsx
export const metadata = {
  title: 'Hometown Dedetizadora – Controle de Pragas em Brasília e Anápolis',
  description: 'Controle integrado de pragas com produtos certificados pela ANVISA. Seguro para sua família, pets e meio ambiente. Brasília/DF e Anápolis/GO.',
  keywords: 'dedetizadora brasília, controle de pragas DF, dedetização anápolis, ANVISA',
}
```

---

## Arquivo de Design
O arquivo HTML de referência completo está em `Hometown Dedetizadora.dc.html` — abra em qualquer navegador para ver o design final interativo.
