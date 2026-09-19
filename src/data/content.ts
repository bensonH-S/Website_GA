export const SITE = {
  name: "Grupo Alvim",
  fullName: "Grupo Alvim Fast Food Holding",
  tagline: "Fast Food Holding · Brasília",
  email: "contato@grupoalvim.com.br",
  instagram: "https://www.instagram.com/grupoalvim/",
  instagramHandle: "@grupoalvim",
  location: "Brasília, DF, Brasil",
};

export const NAV = [
  { to: "/", label: "Início" },
  { to: "/#historia", label: "História" },
  { to: "/sobre", label: "Sobre" },
  { to: "/#marcas", label: "Marcas" },
  { to: "/#presenca", label: "Presença" },
  { to: "/franqueado", label: "Franqueado" },
] as const;

export const ASSETS = {
  logos: {
    ga: "/assets/logo/logo-ga.png",
    full: "/assets/logo/logo-grupo-alvim.png",
    icon: "/assets/logo/logo-icone.png",
    favicon: "/assets/logo/favicon.png",
  },
  brands: {
    burgerKing: "/assets/logo/burger-king.png",
    popeyes: "/assets/logo/popeyes.png",
  },
  photos: {
    hero: "/assets/bk-fachada-entrada.png",
    heroAlt: "/assets/bk-fachada-dia.png",
    night: "/assets/bk-fachada-noite.jpg",
    interior: "/assets/bk-salao.png",
    neon: "/assets/bk-neon-interior.png",
    productBk: "/assets/bk-banner-fogo-grelha.jpg",
    productBkChicken: "/assets/bk-banner-frango.jpg",
    saloonBrand: "/assets/bk-home-whopper-salao.png",
    productPopeyes: "/assets/popeyes-combo.png",
    popeyesBucket: "/assets/popeyes-balde.png",
  },
  maps: {
    dfGo: "/assets/mapa-df-goias.jpg",
    mg: "/assets/mapa-minas-gerais.webp",
  },
} as const;

export const HERO = {
  eyebrow: "Fast Food Holding · Brasília",
  titleLead: "Especialistas em operar",
  titleAccent: "franquias que geram",
  titleEnd: "grandes experiências.",
  subtitle:
    "Transformamos cada refeição em um momento especial para milhares de consumidores em todo o Brasil.",
  primaryCta: { label: "Conheça nossa história", to: "/#historia" },
  secondaryCta: { label: "Seja um investidor", to: "/franqueado" },
  image: ASSETS.photos.hero,
  imageAlt: "Fachada de restaurante Burger King operado pelo Grupo Alvim",
};

export const STATS = [
  { value: 20, suffix: "+", label: "Restaurantes em operação" },
  { value: 15, suffix: "+", label: "Anos de atuação" },
  { value: 2, suffix: "", label: "Marcas globais" },
  { value: 3, suffix: "", label: "Estados de presença" },
] as const;

export const BRANDS = [
  {
    name: "Burger King",
    logo: ASSETS.brands.burgerKing,
    image: ASSETS.photos.productBk,
    description:
      "Operação consolidada de uma das maiores marcas de fast food do mundo.",
  },
  {
    name: "Popeyes",
    logo: ASSETS.brands.popeyes,
    image: ASSETS.photos.popeyesBucket,
    description:
      "Expansão da marca de frango frito mais amada do Brasil no nosso portfólio.",
  },
] as const;

export const ABOUT_BLOCKS = [
  {
    eyebrow: "Quem somos",
    title: "Holding de franquias com alma de operador.",
    body: "O Grupo Alvim nasceu em Brasília com um propósito claro: operar franquias de excelência e transformar cada visita em uma experiência memorável. Crescemos com disciplina, gente e foco no cliente.",
    image: ASSETS.photos.interior,
    imageAlt: "Salão de restaurante operado pelo Grupo Alvim",
    reverse: false,
  },
  {
    eyebrow: "Missão",
    title: "Excelência que se prova no balcão.",
    body: "Oferecer produtos e serviços de excelência, proporcionando experiências únicas e incomparáveis que superem as expectativas dos nossos clientes.",
    image: ASSETS.photos.neon,
    imageAlt: "Ambiente Burger King — Coma como um Rei",
    reverse: true,
  },
  {
    eyebrow: "Visão",
    title: "Referência em gestão de franquias.",
    body: "Impactar positivamente todas as comunidades onde atuamos, sendo referência em gestão de franquias e na geração de valor para a sociedade.",
    image: ASSETS.photos.saloonBrand,
    imageAlt: "Home of the Whopper — unidade operada pelo Grupo Alvim",
    reverse: false,
  },
] as const;

export const TIMELINE = [
  {
    year: "Início",
    text: "Felipe Alvim inicia sua trajetória profissional, combinando espírito empreendedor com experiências na empresa familiar.",
  },
  {
    year: "Expansão",
    text: "Negociação estratégica para expansão no mercado de franquias, definindo os alicerces para o futuro Grupo Alvim.",
  },
  {
    year: "Fundação",
    text: "Fundação oficial do Grupo Alvim com a abertura de uma pizzaria e, em seguida, da primeira franquia Burger King.",
  },
  {
    year: "Hoje",
    text: "O grupo consolida sua operação com restaurantes Burger King e Popeyes, com planos ambiciosos de expansão.",
  },
] as const;

export const REGIONS = [
  {
    id: "df-go",
    title: "Distrito Federal & Goiás",
    subtitle: "Coração da operação, onde nascemos e crescemos.",
    map: ASSETS.maps.dfGo,
    mapAlt: "Mapa de presença no Distrito Federal e Goiás",
  },
  {
    id: "mg",
    title: "Minas Gerais",
    subtitle: "Expansão estratégica consolidando nossa presença no Sudeste.",
    map: ASSETS.maps.mg,
    mapAlt: "Mapa de presença em Minas Gerais",
  },
] as const;

export const WHY_US = [
  {
    title: "Experiência comprovada",
    body: "Mais de 15 anos de experiência na gestão e operação de grandes franquias no Brasil.",
  },
  {
    title: "Suporte completo",
    body: "Acompanhamento integral desde a implantação até a operação diária do seu restaurante.",
  },
  {
    title: "Gestão de excelência",
    body: "Processos otimizados, treinamento de equipes e foco total na experiência do cliente.",
  },
  {
    title: "Impacto local",
    body: "Geração de empregos e desenvolvimento das comunidades onde atuamos.",
  },
] as const;

export const INVESTMENT_OPTIONS = [
  "Até R$ 500.000",
  "R$ 500.000 – R$ 1.000.000",
  "R$ 1.000.000 – R$ 2.000.000",
  "Acima de R$ 2.000.000",
] as const;

export const EXPERIENCE_OPTIONS = [
  "Nenhuma",
  "Até 2 anos",
  "2 a 5 anos",
  "Mais de 5 anos",
] as const;
