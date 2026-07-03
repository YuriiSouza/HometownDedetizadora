export const contacts = {
  whatsapp_df: "https://wa.me/5561992020606",
  whatsapp_anapolis: "https://wa.me/5562981832486",
  phone_df: "(61) 9 9202-0606",
  phone_anapolis: "(62) 9 8183-2486",
  email: "hometowndedetizadora@gmail.com",
  instagram: "https://www.instagram.com/hometowndedetizadora/",
  wa_orcamento:
    "https://wa.me/5561992020606?text=Ol%C3%A1%21+Quero+solicitar+um+or%C3%A7amento.",
  wa_outro: "https://wa.me/5561992020606?text=Oi%21+Preciso+de+ajuda+com...",
};

export type Service = {
  id: string;
  name: string;
  description: string;
  pests: string[];
  featured?: boolean;
  badge?: string;
};

export const services: Service[] = [
  {
    id: "desinsetizacao",
    name: "Desinsetização",
    description:
      "Elimina insetos rasteiros e voadores por pulverização, gel e atomização.",
    pests: ["Baratas", "Formigas", "Pulgas", "Carrapatos", "Aranhas"],
    featured: true,
    badge: "Mais solicitado",
  },
  {
    id: "descupinizacao",
    name: "Descupinização",
    description:
      "Efeito de transferência — operárias contaminam a rainha, eliminando a colônia por completo.",
    pests: ["Cupim de madeira", "Cupim subterrâneo"],
  },
  {
    id: "desratizacao",
    name: "Desratização",
    description:
      "Iscas estratégicas em caixas próprias e polvilhamento para controle completo de roedores.",
    pests: ["Ratazanas", "Camundongos", "Ratos de telhado"],
  },
  {
    id: "sanitizacao",
    name: "Sanitização",
    description:
      "Combate bactérias, vírus, ácaros e fungos — combate alergias e doenças respiratórias.",
    pests: ["Covid-19", "Ácaros", "Fungos", "Bactérias"],
  },
  {
    id: "dedetizacao",
    name: "Dedetização",
    description:
      "Tratamento preventivo e corretivo com laudo técnico e certificado de aplicação.",
    pests: ["Escorpiões", "Lacraias", "Barbeiros", "Traças"],
  },
];

export const segments = [
  {
    name: "Residências",
    description:
      "Tratamento seguro para a família toda, incluindo pets. Reentrada após secagem do produto.",
  },
  {
    name: "Condomínios",
    description:
      "Programa periódico com cronograma e aplicações automáticas em áreas comuns.",
  },
  {
    name: "Comércio & Empresas",
    description:
      "Sem evacuação de funcionários. Serviço discreto e sem interrupção das atividades.",
  },
  {
    name: "Escolas & Hospitais",
    description:
      "Produtos aprovados pela ANVISA. Reentrada em ~1h após o produto secar.",
  },
];

export const trustItems = [
  "Certificado ANVISA",
  "Vigilância Sanitária",
  "Garantia em todos os serviços",
  "Equipe NR-33 · NR-35",
  "Seguro para pets & crianças",
];
