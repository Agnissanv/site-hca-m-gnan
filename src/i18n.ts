// Version bilingue du site : français à la racine, anglais sous /en/.
// Chaque page existe une seule fois (src/vues) avec ses textes dans les deux langues ;
// ce fichier contient les adresses et les textes des éléments communs.
import { lien } from "./config";

export type Langue = "fr" | "en";
export type Page = "accueil" | "cabinet" | "services" | "formations" | "contact" | "legal" | "temoignages" | "publications";

export const langues: Langue[] = ["fr", "en"];

/** Adresse de chaque page dans chaque langue (sans le préfixe de base). */
export const routes: Record<Page, Record<Langue, string>> = {
  accueil: { fr: "/", en: "/en/" },
  cabinet: { fr: "/a-propos", en: "/en/about" },
  services: { fr: "/services", en: "/en/services" },
  formations: { fr: "/formations", en: "/en/training" },
  contact: { fr: "/contact", en: "/en/contact" },
  legal: { fr: "/mentions-legales", en: "/en/legal" },
  publications: { fr: "/publications", en: "/en/publications" },
  temoignages: { fr: "/temoignages", en: "/en/testimonials" },
};

/** Lien interne vers une page, dans une langue, avec une ancre éventuelle (ex. "#rendez-vous"). */
export const url = (page: Page, langue: Langue, ancre = "") => lien(routes[page][langue]) + ancre;

/** Menu principal, dans l'ordre proposé par M. Gnan (sans les « nos »).
    « Références » viendra ici quand il aura fourni des noms de clients avec leur accord. */
export const menu: { page: Page; ancre?: string; nom: "accueil" | "cabinet" | "services" | "formations" | "publications" | "contact" }[] = [
  { page: "accueil", nom: "accueil" }, // affiché seulement dans le menu du téléphone
  { page: "cabinet", nom: "cabinet" },
  { page: "services", nom: "services" },
  { page: "formations", nom: "formations" },
  { page: "publications", nom: "publications" },
  { page: "contact", nom: "contact" },
];

/** Zone desservie, pour les moteurs de recherche : base à Abidjan, toute l'Afrique, et l'international sur demande. */
export const zoneDesservie = [
  { "@type": "Country", name: "Côte d'Ivoire" },
  { "@type": "Continent", name: "Afrique" },
  "International",
];

const nbsp = " ";

export const ui = {
  fr: {
    nav: { accueil: "Accueil", cabinet: "Qui sommes-nous", services: "Services", formations: "Formations", publications: "Publications", contact: "Contact", legal: "Mentions légales", temoignages: "Témoignages" },
    rdv: "Prendre rendez-vous",
    allerContenu: "Aller au contenu",
    accueilAria: "Horizon Comptable Afrique, accueil",
    ouvrirMenu: "Ouvrir le menu",
    fermerMenu: "Fermer le menu",
    voirSousMenu: "Afficher les six services",
    tousServices: "Voir tous les services",
    navAria: "Navigation principale",
    langueAria: "Langue du site",
    nousJoindre: "Nous joindre",
    nousSuivre: "Nous suivre",
    signature: "La comptabilité au service de votre vision",
    resume: "Comptabilité et fiscalité, paie, conseil financier, audit, création d'entreprise et digitalisation, pour les entreprises en Afrique et à l'international.",
    titreAccueil: "Conseil comptable, financier et gestion à Abidjan",
    titreAccueilCourt: "Conseil comptable à Abidjan",
    messageWhatsApp: "Bonjour, je souhaite échanger avec le cabinet Horizon Comptable Afrique.",
    assistant: {
      pastille: `Une question${nbsp}?`,
      zone: "Aide et contact",
      whatsappAria: "Écrire au cabinet sur WhatsApp",
      haut: "Remonter en haut de la page",
      titre: "Assistant Horizon",
      statut: "Répond en quelques secondes",
      ecrit: "écrit…",
      avis: "Réponses à titre informatif, sans valeur de conseil comptable, fiscal ou juridique. N'indiquez pas d'informations confidentielles.",
      fermer: "Fermer l'assistant",
      sujets: "Sujets fréquents",
      label: "Votre question",
      placeholder: "Écrivez votre question…",
      envoyer: "Envoyer",
      base: "/assistant/kb.json",
    },
  },
  en: {
    nav: { accueil: "Home", cabinet: "About us", services: "Services", formations: "Training", publications: "Publications", contact: "Contact", legal: "Legal notice", temoignages: "Testimonials" },
    rdv: "Book an appointment",
    allerContenu: "Skip to content",
    accueilAria: "Horizon Comptable Afrique, home",
    ouvrirMenu: "Open menu",
    fermerMenu: "Close menu",
    voirSousMenu: "Show the six services",
    tousServices: "See all services",
    navAria: "Main navigation",
    langueAria: "Site language",
    nousJoindre: "Get in touch",
    nousSuivre: "Follow us",
    signature: "Accounting at the service of your vision",
    resume: "Accounting and tax, payroll, financial advice, audit, business set-up and digitalisation for businesses across Africa and internationally.",
    titreAccueil: "Accounting, finance and management advice in Abidjan",
    titreAccueilCourt: "Accounting advice in Abidjan",
    messageWhatsApp: "Hello, I would like to get in touch with Horizon Comptable Afrique.",
    assistant: {
      pastille: "Got a question?",
      zone: "Help and contact",
      whatsappAria: "Message the firm on WhatsApp",
      haut: "Back to top",
      titre: "Horizon Assistant",
      statut: "Replies in seconds",
      ecrit: "typing…",
      avis: "Answers are for information only and are not accounting, tax or legal advice. Please do not share confidential information.",
      fermer: "Close the assistant",
      sujets: "Common topics",
      label: "Your question",
      placeholder: "Type your question…",
      envoyer: "Send",
      base: "/assistant/kb-en.json",
    },
  },
} as const;
