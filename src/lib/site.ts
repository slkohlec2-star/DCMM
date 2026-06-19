export const siteConfig = {
  name: "Malaysia Data Centre Observatory",
  shortName: "MDCO",
  description:
    "Independent research and monitoring of the environmental, social, planning and economic impacts of data-centre development in Malaysia.",
  contactEmail: "contact@mdco.org.my",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/articles", label: "Articles" },
] as const;

export const articles = [
  {
    slug: "what-is-a-data-centre",
    title: "What Is a Data Centre?",
    excerpt:
      "A comprehensive introduction to data-centre infrastructure, scale, impacts, and Malaysia's role in the global digital economy.",
    date: "June 2026",
  },
] as const;
