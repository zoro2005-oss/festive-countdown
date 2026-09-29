const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;
const p = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

export const images = {
  hero: u("photo-1467810563316-b5476525c0f9"),
  og: u("photo-1467810563316-b5476525c0f9"),
  moments: {
    accueil: u("photo-1482575832494-771f74bf6857"),
    ambiance: u("photo-1519671482749-fd09be7ccebf"),
    table: p("5638732"),
    minuit: u("photo-1498931299472-f7a63a5a1cfa"),
  },
  produits: {
    guirlande: u("photo-1482575832494-771f74bf6857"),
    decor: p("1708601"),
    tenue: p("1043902"),
    enceinte: u("photo-1519671482749-fd09be7ccebf"),
    coupes: u("photo-1546171753-97d7676e4602"),
    table: p("5638732"),
    cadeaux: u("photo-1512909006721-3d6018887383"),
    artifices: u("photo-1498931299472-f7a63a5a1cfa"),
  },
  phare: p("264771"),
};
