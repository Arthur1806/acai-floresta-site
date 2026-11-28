/**
 * Dados da Açaí Floresta — fonte única de verdade do site.
 *
 * Tudo aqui foi conferido em canais oficiais em 10/11/2026:
 *  - Instagram oficial: https://www.instagram.com/acaiflorestabsb
 *  - Linktree oficial (link na bio): https://linktr.ee/acaiflorestabrasilia
 *  - Perfil da empresa no Google (link "Localização" do Linktree)
 *
 * Campos com valor `null` ainda NÃO foram confirmados. O site trata cada um
 * deles de forma honesta (sem inventar conteúdo). Preencha-os quando a
 * informação oficial for fornecida.
 */

export const site = {
  name: 'Açaí Floresta',
  shortName: 'Floresta',
  since: 2011, // bio do Instagram: "Desde 2011"

  /** Frases públicas da marca (bio do Instagram e Linktree). */
  taglines: {
    authenticity: 'Açaí com autenticidade',
    origin: 'Origem e qualidade comprovadas',
    promise:
      'Alta concentração de fruto e controle rigoroso de qualidade: um açaí cremoso, nutritivo e verdadeiro, preservando o sabor original.',
  },

  address: {
    /** Bloco E da CLN 303 — confirmado no post oficial (jan/2023) e no Google. */
    street: 'CLN 303, Bloco E',
    /**
     * PENDENTE: número da loja. O post oficial de jan/2023 mostra "Lj 40" e o
     * perfil do Google mostra "Lj 32". Confirme com a loja e preencha aqui.
     */
    unit: null as string | null,
    district: 'Asa Norte',
    city: 'Brasília',
    state: 'DF',
    postalCode: '70735-550', // perfil do Google
    country: 'BR',
  },

  contact: {
    /** Linktree → WhatsApp (wa.me/556130248047). Mesmo número do perfil do Google. */
    phoneDisplay: '(61) 3024-8047',
    phoneE164: '+556130248047',
    whatsappUrl: 'https://wa.me/556130248047',
    instagramHandle: '@acaiflorestabsb',
    instagramUrl: 'https://www.instagram.com/acaiflorestabsb',
    /** E-mail: PENDENTE (não encontrado em canais oficiais). */
    email: null as string | null,
  },

  links: {
    /** Linktree → "Peça no iFood". */
    ifood:
      'https://www.ifood.com.br/delivery/brasilia-df/acai-floresta-asa-norte/1189e49b-45f3-4caf-a0a0-8579fed7414d',
    /** Linktree → "Avalie-nos no Google". */
    googleReview: 'https://g.page/r/CScu1fY17NW7EAI/review',
    /** Busca no Google Maps pelo nome + endereço confirmado. */
    maps:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Açaí Floresta, CLN 303 Bloco E, Asa Norte, Brasília - DF'),
    /**
     * PENDENTE: cardápio online. O link "Cardápio" do Linktree
     * (app.cardapioweb.com/acai_floresta) exibia "SITE DESATIVADO" em 10/11/2026,
     * por isso não é usado no site.
     */
    menu: null as string | null,
  },

  /**
   * PENDENTE: horário de funcionamento oficial.
   * Formato sugerido: [{ days: 'Segunda a sexta', hours: '10h às 22h' }, ...]
   * Enquanto estiver `null`, o site orienta a consultar o Google Maps/WhatsApp.
   */
  hours: null as { days: string; hours: string }[] | null,

  /** Post oficial (jan/2023): "Somos Pet Friendly". */
  petFriendly: true,
} as const;

export const fullAddress = [
  site.address.street + (site.address.unit ? `, ${site.address.unit}` : ''),
  site.address.district,
  `${site.address.city} – ${site.address.state}`,
].join(' · ');

export const nav = [
  { href: '#sobre', label: 'A Floresta' },
  { href: '#acai', label: 'Nosso açaí' },
  { href: '#sabores', label: 'Sabores' },
  { href: '#pedir', label: 'Como pedir' },
  { href: '#instagram', label: 'Instagram' },
];
