/**
 * Textos da interface nas duas línguas. Os nomes e descrições dos produtos
 * estão em src/data/catalogo.json (campos "nome_en" e "descricao_en").
 */
export type Lingua = 'pt' | 'en';

export const linguas: { codigo: Lingua; rotulo: string; nome: string; caminho: string; html: string }[] = [
  { codigo: 'pt', rotulo: 'PT', nome: 'Português', caminho: '/', html: 'pt-PT' },
  { codigo: 'en', rotulo: 'EN', nome: 'English', caminho: '/en/', html: 'en' },
];

const pt = {
  meta: {
    titulo: (nome: string, local: string, concelho: string) =>
      `${nome} — Churrasco e take-away na ${local}, ${concelho}`,
    descricao: (rua: string, local: string, tel: string) =>
      `Frango no churrasco, entrecosto, choco frito e menus familiares para levar. ${rua}, ${local}. Telefone: ${tel}.`,
    saltar: 'Saltar para o conteúdo',
    ogLocale: 'pt_PT',
    cozinha: ['Churrasco', 'Portuguesa'],
  },
  nav: {
    ementa: 'Ementa',
    sobre: 'Sobre nós',
    contactos: 'Contactos',
    principal: 'Navegação principal',
    rapida: 'Navegação rápida',
    inicio: 'início',
    lingua: 'Língua',
  },
  hero: {
    tituloA: 'O sabor do churrasco,',
    tituloB: 'perto de si',
    texto: (nome: string) =>
      `Frango no churrasco, entrecosto, choco frito e menus completos para levar para casa, na ${nome}.`,
    verEmenta: 'Ver ementa',
    encomendar: 'Encomendar',
    takeaway: 'Take-away',
    desde: (ano: number) => `Desde ${ano}`,
  },
  ementa: {
    sobretitulo: 'Ementa',
    titulo: 'Preços de balcão',
    intro:
      'Valores praticados na loja, com IVA incluído. Os preços e a disponibilidade podem mudar sem aviso.',
    categorias: 'Categorias da ementa',
    sobConsulta: 'Preço sob consulta',
    notaSobConsulta: 'indica artigos cujo valor é confirmado ao balcão.',
    sacos: 'Sacos',
  },
  galeria: { sobretitulo: 'Galeria', titulo: 'Da nossa brasa' },
  sobre: {
    sobretitulo: 'Sobre nós',
    titulo: (ano: number) => `Churrasco na Amora desde ${ano}`,
    p1: (nome: string, rua: string, zona: string, ano: number) =>
      `A ${nome} está aberta desde ${ano}. Encontra-nos nas ${zona}, na ${rua}.`,
    p2: 'Fazemos comida portuguesa para levar. Pode escolher o prato e os acompanhamentos à parte, ou levar um menu já completo.',
    p3: 'Quer saber qual é a sopa ou que sobremesas há hoje? Ligue-nos:',
    destaques: [
      {
        titulo: 'Grelhados e choco frito',
        texto: 'Frango inteiro ou meio frango, entrecosto ao peso, salsichas e choco frito à dose.',
      },
      {
        titulo: 'Menus completos',
        texto: 'Já trazem acompanhamento e bebida: 33 cl nos individuais, 1 L nos familiares.',
      },
      {
        titulo: 'Leitão por encomenda',
        texto: 'Só com encomenda antecipada. Informe-se ao balcão ou pelo telefone.',
      },
    ],
  },
  contactos: {
    sobretitulo: 'Contactos e localização',
    titulo: 'Onde estamos',
    telefone: 'Telefone',
    telefoneTexto: 'Para saber os pratos do dia ou tirar dúvidas.',
    telefonar: 'Telefonar agora',
    morada: 'Morada',
    zona: (zona: string) => `Zona das ${zona}`,
    maps: 'Abrir no Google Maps',
    horario: 'Horário',
    horarioProvisorio: 'Consulte-nos pelo telefone',
    encerrado: 'Encerrado',
    pagamento: 'Pagamento na loja',
    entregaForte: 'Encomende para entrega',
    entregaTexto:
      'Peça a nossa comida em casa pela Uber Eats ou pela Glovo. Os preços e a ementa nessas plataformas são diferentes dos de balcão.',
    abreNovaJanela: 'abre numa nova janela',
  },
  rodape: {
    comoChegar: 'Como chegar',
    legal: 'Preços de balcão com IVA incluído, sujeitos a alteração sem aviso prévio.',
  },
};

const en: typeof pt = {
  meta: {
    titulo: (nome, local, concelho) =>
      `${nome} — Portuguese barbecue and takeaway in ${local}, ${concelho}`,
    descricao: (rua, local, tel) =>
      `Barbecued chicken, pork ribs, fried cuttlefish and family menus to take away. ${rua}, ${local}, Portugal. Phone: ${tel}.`,
    saltar: 'Skip to content',
    ogLocale: 'en_GB',
    cozinha: ['Barbecue', 'Portuguese'],
  },
  nav: {
    ementa: 'Menu',
    sobre: 'About us',
    contactos: 'Contact',
    principal: 'Main navigation',
    rapida: 'Quick navigation',
    inicio: 'home',
    lingua: 'Language',
  },
  hero: {
    tituloA: 'The taste of the grill,',
    tituloB: 'close to you',
    texto: (nome) =>
      `Barbecued chicken, pork ribs, fried cuttlefish and complete menus to take home, at ${nome}.`,
    verEmenta: 'See the menu',
    encomendar: 'Order',
    takeaway: 'Takeaway',
    desde: (ano) => `Since ${ano}`,
  },
  ementa: {
    sobretitulo: 'Menu',
    titulo: 'Counter prices',
    intro:
      'Prices charged in the shop, VAT included. Prices and availability may change without notice.',
    categorias: 'Menu categories',
    sobConsulta: 'Price on request',
    notaSobConsulta: 'marks items whose price is confirmed at the counter.',
    sacos: 'Bags',
  },
  galeria: { sobretitulo: 'Gallery', titulo: 'From our grill' },
  sobre: {
    sobretitulo: 'About us',
    titulo: (ano) => `Barbecue in Amora since ${ano}`,
    p1: (nome, rua, zona, ano) =>
      `${nome} has been open since ${ano}. You will find us in ${zona}, at ${rua}.`,
    p2: 'We make Portuguese food to take away. Choose a dish and add your own sides, or pick up a complete menu.',
    p3: 'Want to know today’s soup or desserts? Call us:',
    destaques: [
      {
        titulo: 'Grills and fried cuttlefish',
        texto: 'Whole or half chicken, pork ribs by weight, sausages, and fried cuttlefish by the portion.',
      },
      {
        titulo: 'Complete menus',
        texto: 'Sides and a drink included: 33 cl with individual menus, 1 L with family menus.',
      },
      {
        titulo: 'Suckling pig to order',
        texto: 'By advance order only. Ask at the counter or by phone.',
      },
    ],
  },
  contactos: {
    sobretitulo: 'Contact and location',
    titulo: 'Where to find us',
    telefone: 'Phone',
    telefoneTexto: 'For today’s dishes or any questions.',
    telefonar: 'Call now',
    morada: 'Address',
    zona: (zona) => `${zona} area`,
    maps: 'Open in Google Maps',
    horario: 'Opening hours',
    horarioProvisorio: 'Please call us',
    encerrado: 'Closed',
    pagamento: 'Payment in store',
    entregaForte: 'Order for delivery',
    entregaTexto:
      'Get our food delivered through Uber Eats or Glovo. Prices and the menu on those platforms differ from the counter ones.',
    abreNovaJanela: 'opens in a new window',
  },
  rodape: {
    comoChegar: 'Directions',
    legal: 'Counter prices include VAT and may change without notice.',
  },
};

export const textos: Record<Lingua, typeof pt> = { pt, en };

/** Dias da semana e meios de pagamento vêm em português de estabelecimento.json. */
const diasEn: Record<string, string> = {
  segunda: 'Monday',
  terça: 'Tuesday',
  quarta: 'Wednesday',
  quinta: 'Thursday',
  sexta: 'Friday',
  sábado: 'Saturday',
  domingo: 'Sunday',
};

/** Nome do dia em inglês ("Terça-feira" → "Tuesday"); undefined se não for reconhecido. */
export function diaEmIngles(dia: string): string | undefined {
  return diasEn[dia.trim().toLowerCase().split('-')[0] ?? ''];
}

export function nomeDia(dia: string, lingua: Lingua): string {
  return lingua === 'en' ? (diaEmIngles(dia) ?? dia) : dia;
}

const pagamentosEn: Record<string, string> = {
  dinheiro: 'Cash',
  multibanco: 'Multibanco (debit card)',
};

export function nomePagamento(p: string, lingua: Lingua): string {
  return lingua === 'en' ? (pagamentosEn[p.toLowerCase()] ?? p) : p;
}
