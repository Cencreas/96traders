import { scrollToTarget } from "./lib/motion";

// Dados de contacto e navegação partilhados por todo o site.
// Alterar aqui actualiza o Header, os Contactos e o Footer ao mesmo tempo.

export const CONTACT = {
  phoneDisplay: "+258 85 540 9716",
  phoneHref: "tel:+258855409716",
  email: "contacto@96traders.co.mz",
  whatsapp: "https://wa.me/258855409716",
  address: "Av. Amílcar Cabral, n.º 873, Maputo, Moçambique",
  facebook: "https://www.facebook.com/profile.php?id=61585495555680",
  instagram: "https://www.instagram.com/the96traders?igsh=MXNibDFhYmVjM2oxdQ==",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1143.9624991098933!2d32.58326707759943!3d-25.965806082003624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ee69ba98c7a6133%3A0x6cdc297686dfb303!2s873%20Av.%20Amilcar%20Cabral%2C%20Maputo!5e0!3m2!1spt-PT!2smz!4v1765549434908!5m2!1spt-PT!2smz",
};

export const NAV_ITEMS = [
  { id: "home", label: "Início" },
  { id: "services", label: "Serviços" },
  { id: "about", label: "Sobre" },
  { id: "process", label: "Como Funciona" },
  { id: "contact", label: "Contactos" },
];

export const scrollToSection = (sectionId: string) => {
  const el = document.getElementById(sectionId);
  if (el) scrollToTarget(el);
};
