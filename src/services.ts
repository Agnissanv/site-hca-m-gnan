// Contenu des six pages de services (français et anglais).
// Accroches, présentations, prestations, avantages et phrases de fin : document de M. Gnan (« service hca sarl »).
// Les « problèmes / solutions », demandés par lui mais absents de son document, ont été rédigés à partir
// de ses prestations : à valider par le cabinet.
import type { Langue } from "./i18n";
import { lien } from "./config";

export type IdService = "comptabilite" | "paie" | "conseil" | "audit" | "creation" | "digitalisation";

export interface ContenuService {
  titre: string;
  accroche: string;       // phrase d'ouverture du client
  intro: string;
  description: string;    // résumé pour les moteurs de recherche
  vecuTitre: string;      // la situation du dirigeant, avant toute description
  vecuTexte: string;
  situations: { probleme: string; solution: string }[];
  prestations: string[];
  avantages: string[];
  fin: string;            // phrase de fin du client
}

export const adresses: Record<IdService, Record<Langue, string>> = {
  comptabilite: { fr: "/services/comptabilite-fiscalite", en: "/en/services/accounting-tax" },
  paie: { fr: "/services/paie-gestion-sociale", en: "/en/services/payroll-hr" },
  conseil: { fr: "/services/conseil-gestion-financiere", en: "/en/services/financial-advisory" },
  audit: { fr: "/services/audit-controle", en: "/en/services/audit-control" },
  creation: { fr: "/services/creation-entreprise", en: "/en/services/business-setup" },
  digitalisation: { fr: "/services/digitalisation-fne", en: "/en/services/digitalisation-fne" },
};

export const idsServices = Object.keys(adresses) as IdService[];
export const urlService = (id: IdService, langue: Langue) => lien(adresses[id][langue]);
/** Dernière partie de l'adresse, pour les routes src/pages/services/[service].astro */
export const cheminsStatiques = (langue: Langue) =>
  idsServices.map((id) => ({ params: { service: adresses[id][langue].split("/").pop()! }, props: { id } }));

export const contenus: Record<Langue, Record<IdService, ContenuService>> = {
  fr: {
    comptabilite: {
      titre: "Comptabilité et fiscalité",
      accroche: "Une comptabilité fiable pour une entreprise en conformité.",
      intro: "Nous accompagnons les entreprises dans l'organisation, la tenue et le suivi de leur comptabilité, ainsi que dans la gestion de leurs obligations fiscales, conformément à la réglementation ivoirienne et aux normes comptables applicables.",
      description: "Tenue de comptabilité, états financiers et DSF, déclarations fiscales, régularisation et assistance en cas de contrôle fiscal à Abidjan, en Côte d'Ivoire et en Afrique.",
      vecuTitre: "L'échéance approche, et vous n'êtes pas prêt",
      vecuTexte: "Les factures s'accumulent, les dates limites reviennent, et chaque courrier de l'administration vous noue l'estomac. Ce poids, vous n'avez pas à le porter seul.",
      situations: [
        { probleme: "Vous signez des déclarations sans être sûr des chiffres.", solution: "Nous révisons et justifions vos comptes avant chaque dépôt. Vous savez ce que vous signez." },
        { probleme: "Une échéance oubliée, et la pénalité tombe.", solution: "Nous suivons votre calendrier fiscal et préparons vos déclarations à temps." },
        { probleme: "Votre comptabilité a pris des mois de retard.", solution: "Nous faisons le diagnostic, puis nous régularisons votre situation étape par étape." },
        { probleme: "Un contrôle fiscal est annoncé et vous redoutez la suite.", solution: "Nous préparons le dossier avec vous et vous assistons pendant le contrôle." },
      ],
      prestations: ["Mise en place et organisation du système comptable", "Tenue de la comptabilité générale et analytique", "Saisie et traitement des pièces comptables", "Révision et justification des comptes", "Élaboration des états financiers annuels et de la DSF", "Établissement des déclarations fiscales périodiques", "Suivi des obligations fiscales et des échéances déclaratives", "Assistance en cas de contrôle fiscal", "Diagnostic et régularisation des situations comptables et fiscales", "Conseil en optimisation fiscale dans le respect de la législation"],
      avantages: ["Une meilleure maîtrise de vos obligations fiscales", "Une comptabilité organisée et régulièrement suivie", "Une réduction des risques d'erreurs et de pénalités", "Une meilleure visibilité sur votre situation financière"],
      fin: "Votre comptabilité sous contrôle",
    },
    paie: {
      titre: "Paie et gestion sociale",
      accroche: "Une gestion du personnel maîtrisée et conforme.",
      intro: "Nous accompagnons les employeurs dans la gestion administrative de leurs salariés, le traitement de la paie et le respect de leurs obligations sociales.",
      description: "Bulletins de paie, déclarations CNPS et CMU, contrats de travail, congés et gestion administrative du personnel pour les entreprises en Côte d'Ivoire et en Afrique.",
      vecuTitre: "Vos salariés comptent sur vous à la fin du mois",
      vecuTexte: "Une erreur sur un bulletin, et c'est la confiance de toute une équipe qui se fragilise. La paie touche à ce que vos collaborateurs ont de plus concret : leur salaire, leur famille, leurs droits.",
      situations: [
        { probleme: "Vous passez vos soirées à calculer salaires, primes et retenues.", solution: "Nous établissons les bulletins. Vous récupérez ce temps pour votre activité et vos proches." },
        { probleme: "Un salarié conteste sa paie et vous ne savez pas quoi répondre.", solution: "Chaque montant est calculé et expliqué. Vous pouvez répondre avec assurance." },
        { probleme: "CNPS, CMU, retenues à la source : vous craignez d'oublier quelque chose.", solution: "Nous préparons vos déclarations sociales et fiscales et suivons les échéances." },
        { probleme: "Une embauche ou un départ, et les documents ne sont pas prêts.", solution: "Nous rédigeons les contrats et préparons les documents de fin de contrat." },
      ],
      prestations: ["Élaboration des bulletins de paie", "Calcul des salaires, primes, indemnités et retenues", "Gestion des congés et absences", "Élaboration des contrats de travail et documents administratifs", "Déclarations et paiements des cotisations sociales CNPS", "Suivi des obligations liées à la CMU", "Déclarations fiscales liées aux salaires et retenues à la source", "Préparation des documents de fin de contrat", "Gestion administrative du personnel", "Assistance et conseil en droit social"],
      avantages: ["Une paie exacte et transparente", "Une meilleure maîtrise des charges de personnel", "Le respect des obligations sociales", "Une administration du personnel mieux organisée"],
      fin: "Votre personnel, notre expertise",
    },
    conseil: {
      titre: "Conseil et gestion financière",
      accroche: "Transformez vos chiffres en décisions stratégiques.",
      intro: "Nous accompagnons les dirigeants dans le pilotage de leur activité, l'analyse de leurs performances et la maîtrise de leurs ressources financières.",
      description: "Business plan, budget prévisionnel, trésorerie, rentabilité, tableaux de bord et recherche de financement pour les dirigeants en Côte d'Ivoire et en Afrique.",
      vecuTitre: "Vous travaillez dur. Mais où va l'argent ?",
      vecuTexte: "Les ventes sont là, et pourtant le compte est vide avant la fin du mois. Décider sans chiffres clairs, c'est avancer de nuit sans phares, avec le sort de toute une entreprise entre les mains.",
      situations: [
        { probleme: "Vous vendez bien, mais la trésorerie reste tendue.", solution: "Nous suivons et prévoyons votre trésorerie, pour voir venir les mois difficiles." },
        { probleme: "Vous ne savez pas quelle activité vous fait vraiment gagner de l'argent.", solution: "Nous analysons vos coûts, vos marges et votre rentabilité, activité par activité." },
        { probleme: "La banque demande un business plan et vous repoussez le rendez-vous.", solution: "Nous montons le dossier avec vous. Vous défendez votre projet avec des chiffres que vous maîtrisez." },
        { probleme: "Vous avez une grande idée et peur de vous tromper.", solution: "Nous étudions sa faisabilité économique et financière avant que vous n'engagiez votre argent." },
      ],
      prestations: ["Élaboration de budgets prévisionnels", "Élaboration de plans d'affaires et business plans", "Analyse de la rentabilité des activités", "Élaboration de tableaux de bord de gestion", "Suivi et prévision de la trésorerie", "Analyse des coûts et des marges", "Études de faisabilité économique et financière", "Accompagnement à la recherche de financement", "Analyse des performances financières", "Conseil en organisation et gestion d'entreprise", "Mise en place d'outils de contrôle de gestion"],
      avantages: ["Prendre des décisions sur la base de données fiables", "Anticiper les difficultés de trésorerie", "Améliorer la rentabilité", "Identifier les opportunités de croissance", "Renforcer la capacité de financement"],
      fin: "Décidez avec des chiffres fiables",
    },
    audit: {
      titre: "Audit et contrôle",
      accroche: "Sécurisez vos opérations et renforcez votre contrôle interne.",
      intro: "Nous proposons des prestations de diagnostic, de contrôle et d'analyse destinées à améliorer la fiabilité de l'information financière et la maîtrise des risques de gestion.",
      description: "Contrôle interne, contrôle de caisse et de stocks, revue des comptes, analyse des procédures et des risques de gestion pour les entreprises en Côte d'Ivoire et en Afrique.",
      vecuTitre: "Quelque chose ne colle pas, et vous le sentez",
      vecuTexte: "Un écart de caisse, un stock qui fond, des réponses floues. Le doute s'installe, et il use autant que la perte elle-même. Vous avez bâti cette entreprise, vous avez le droit de savoir.",
      situations: [
        { probleme: "La caisse ne tombe jamais juste.", solution: "Nous contrôlons les opérations de caisse et de trésorerie et remontons à l'origine des écarts." },
        { probleme: "Le stock réel ne correspond pas à ce qui est noté.", solution: "Nous vérifions les stocks et les immobilisations, puis proposons un suivi qui tient." },
        { probleme: "Tout repose sur la confiance, sans procédure écrite.", solution: "Nous analysons vos procédures et recommandons des contrôles simples, qui protègent aussi vos équipes." },
        { probleme: "Vous doutez des chiffres que l'on vous présente.", solution: "Nous vérifions la cohérence des comptes et vous disons clairement ce qu'il en est." },
      ],
      prestations: ["Diagnostic de l'organisation comptable et financière", "Revue et contrôle des opérations comptables", "Vérification de la cohérence des comptes", "Analyse des procédures administratives et financières", "Évaluation du dispositif de contrôle interne", "Contrôle des opérations de caisse et de trésorerie", "Contrôle des stocks et immobilisations", "Identification des risques de gestion", "Recommandations pour améliorer les procédures", "Suivi de la mise en œuvre des recommandations"],
      avantages: ["Détecter les anomalies de gestion", "Réduire les risques opérationnels", "Améliorer la transparence financière", "Renforcer les procédures internes", "Fiabiliser les informations de gestion"],
      fin: "Maîtrisez vos risques",
    },
    creation: {
      titre: "Création et formalités d'entreprise",
      accroche: "De votre idée à une entreprise structurée.",
      intro: "Nous accompagnons les entrepreneurs, investisseurs et porteurs de projets dans leurs démarches de création, d'immatriculation et de structuration administrative, comptable et fiscale.",
      description: "Création de SARL, SARLU et entreprise individuelle en Côte d'Ivoire : forme juridique, formalités CEPICI, RCCM, compte contribuable et modifications.",
      vecuTitre: "Cette idée vous tient éveillé la nuit",
      vecuTexte: "Vous en parlez à vos proches, vous l'imaginez déjà ouverte. Puis viennent les formulaires, les sigles et la peur de mal faire. Un beau projet ne devrait pas s'arrêter devant un guichet.",
      situations: [
        { probleme: "SARL, SARLU, entreprise individuelle : vous ne savez pas quoi choisir.", solution: "Nous vous expliquons les différences simplement et choisissons avec vous la forme adaptée." },
        { probleme: "Les démarches vous paraissent un labyrinthe.", solution: "Nous constituons le dossier et vous assistons auprès du CEPICI, jusqu'au RCCM et au compte contribuable." },
        { probleme: "Vous craignez une erreur de départ qui coûterait cher plus tard.", solution: "Nous mettons en place votre organisation administrative et comptable dès le premier jour." },
        { probleme: "Votre entreprise existe déjà, mais sa situation a changé.", solution: "Nous vous accompagnons dans les formalités de modification ou de cessation d'activité." },
      ],
      prestations: ["Conseil sur le choix de la forme juridique", "Assistance à la création de SARL, SARLU et entreprises individuelles", "Constitution des dossiers de création d'entreprise", "Assistance aux formalités auprès du CEPICI", "Accompagnement pour l'obtention du RCCM et du numéro de compte contribuable", "Assistance pour l'immatriculation fiscale", "Accompagnement dans les démarches d'ouverture de compte bancaire professionnel", "Mise en place du système comptable initial", "Assistance à la rédaction de documents administratifs et commerciaux", "Accompagnement dans les formalités de modification et de cessation d'activité"],
      avantages: ["Démarrer sur des bases administratives solides", "Choisir une structure adaptée à votre projet", "Éviter les erreurs lors des formalités", "Préparer une organisation comptable dès le démarrage"],
      fin: "Donnez vie à votre projet",
    },
    digitalisation: {
      titre: "Digitalisation et solutions de gestion",
      accroche: "Modernisez votre gestion grâce aux outils numériques.",
      intro: "Nous accompagnons les entreprises dans la transformation numérique de leurs processus administratifs, comptables et financiers, afin de gagner en efficacité, en rapidité et en fiabilité.",
      description: "Facture normalisée électronique (FNE), logiciels de comptabilité et de gestion, suivi de caisse et de stocks, formation des équipes en Côte d'Ivoire.",
      vecuTitre: "Le numérique avance, et vous craignez de rester derrière",
      vecuTexte: "Cahiers, fichiers éparpillés, factures refaites deux fois : la journée passe à courir après l'information. Et la facture électronique ajoute une inquiétude de plus. On peut y aller calmement, un outil à la fois.",
      situations: [
        { probleme: "La FNE vous concerne et vous ne savez pas par où commencer.", solution: "Nous vous aidons à la mettre en place et à utiliser la plateforme de facturation." },
        { probleme: "Vous avez payé un logiciel que personne n'utilise.", solution: "Nous le paramétrons pour votre activité et formons ceux qui s'en servent, jusqu'à ce qu'ils soient à l'aise." },
        { probleme: "Ventes, caisse et stocks sont notés dans des cahiers différents.", solution: "Nous digitalisons le suivi, pour que tout soit au même endroit." },
        { probleme: "Pour connaître la situation, il faut attendre que quelqu'un fasse le point.", solution: "Nous mettons en place des tableaux de bord que vous consultez quand vous en avez besoin." },
      ],
      prestations: ["Assistance à la mise en place de la Facture Normalisée Électronique (FNE)", "Accompagnement à l'utilisation des plateformes de facturation", "Paramétrage de logiciels de comptabilité et de gestion", "Mise en place de solutions de facturation électronique", "Digitalisation des processus comptables et administratifs", "Informatisation de la gestion commerciale", "Mise en place de tableaux de bord numériques", "Digitalisation du suivi de caisse et des stocks", "Formation des utilisateurs aux outils de gestion", "Assistance technique et accompagnement à la prise en main"],
      avantages: ["Réduire les tâches manuelles", "Améliorer la traçabilité des opérations", "Faciliter le suivi des activités", "Accélérer le traitement des informations", "Moderniser votre organisation"],
      fin: "Votre gestion entre dans une nouvelle dimension",
    },
  },
  en: {
    comptabilite: {
      titre: "Accounting and tax",
      accroche: "Reliable accounts for a compliant business.",
      intro: "We help businesses organise, keep and monitor their accounts and manage their tax obligations, in line with Ivorian regulations and the applicable accounting standards.",
      description: "Bookkeeping, financial statements and DSF, tax returns, regularisation and support during tax audits in Abidjan, Côte d'Ivoire and across Africa.",
      vecuTitre: "The deadline is coming, and you are not ready",
      vecuTexte: "Invoices pile up, due dates keep coming back, and every letter from the tax office ties your stomach in knots. You don't have to carry that weight alone.",
      situations: [
        { probleme: "You sign returns without being sure of the figures.", solution: "We review and support your accounts before each filing. You know what you are signing." },
        { probleme: "One missed deadline, and the penalty lands.", solution: "We follow your tax calendar and prepare your returns on time." },
        { probleme: "Your books are months behind.", solution: "We make a diagnosis, then regularise your situation step by step." },
        { probleme: "A tax audit has been announced and you dread what comes next.", solution: "We prepare the file with you and assist you throughout the audit." },
      ],
      prestations: ["Setting up and organising the accounting system", "General and cost accounting", "Recording and processing accounting documents", "Review and substantiation of accounts", "Annual financial statements and DSF", "Periodic tax returns", "Monitoring of tax obligations and filing deadlines", "Assistance during tax audits", "Diagnosis and regularisation of accounting and tax situations", "Tax optimisation advice within the law"],
      avantages: ["Better control of your tax obligations", "Organised, regularly monitored accounts", "Lower risk of errors and penalties", "A clearer view of your financial position"],
      fin: "Your accounts under control",
    },
    paie: {
      titre: "Payroll and HR administration",
      accroche: "Staff management that is controlled and compliant.",
      intro: "We support employers with the administration of their staff, payroll processing and compliance with their social security obligations.",
      description: "Payslips, CNPS and CMU returns, employment contracts, leave and staff administration for businesses in Côte d'Ivoire and across Africa.",
      vecuTitre: "Your employees count on you at the end of the month",
      vecuTexte: "One mistake on a payslip can shake the trust of a whole team. Payroll touches what matters most to your people: their salary, their family, their rights.",
      situations: [
        { probleme: "You spend your evenings working out salaries, bonuses and deductions.", solution: "We prepare the payslips. You get that time back for your business and your family." },
        { probleme: "An employee disputes their pay and you don't know what to say.", solution: "Every amount is calculated and explained. You can answer with confidence." },
        { probleme: "CNPS, CMU, withholding tax: you are afraid of forgetting something.", solution: "We prepare your social security and tax returns and keep track of the deadlines." },
        { probleme: "Someone joins or leaves, and the paperwork is not ready.", solution: "We draft the contracts and prepare the end-of-contract documents." },
      ],
      prestations: ["Preparation of payslips", "Calculation of salaries, bonuses, allowances and deductions", "Leave and absence management", "Employment contracts and administrative documents", "CNPS social security returns and payments", "Monitoring of CMU obligations", "Payroll tax returns and withholding tax", "Preparation of end-of-contract documents", "Staff administration", "Assistance and advice on employment law"],
      avantages: ["Accurate, transparent payroll", "Better control of staff costs", "Compliance with social security obligations", "Better organised staff administration"],
      fin: "Your people, our expertise",
    },
    conseil: {
      titre: "Advisory and financial management",
      accroche: "Turn your figures into strategic decisions.",
      intro: "We support business leaders in steering their activity, analysing their performance and controlling their financial resources.",
      description: "Business plans, budgets, cash flow, profitability, dashboards and funding applications for business leaders in Côte d'Ivoire and across Africa.",
      vecuTitre: "You work hard. But where does the money go?",
      vecuTexte: "Sales are coming in, yet the account is empty before the month is over. Deciding without clear figures is like driving at night without headlights, with a whole business in your hands.",
      situations: [
        { probleme: "You sell well, but cash is always tight.", solution: "We monitor and forecast your cash flow, so you can see difficult months coming." },
        { probleme: "You don't know which activity really makes you money.", solution: "We analyse your costs, margins and profitability, activity by activity." },
        { probleme: "The bank wants a business plan and you keep putting off the meeting.", solution: "We build the file with you. You defend your project with figures you have mastered." },
        { probleme: "You have a big idea and are afraid of getting it wrong.", solution: "We study its economic and financial feasibility before you commit your money." },
      ],
      prestations: ["Budget forecasts", "Business plans", "Profitability analysis", "Management dashboards", "Cash-flow monitoring and forecasting", "Cost and margin analysis", "Economic and financial feasibility studies", "Support in finding funding", "Financial performance analysis", "Advice on business organisation and management", "Setting up management control tools"],
      avantages: ["Make decisions based on reliable data", "Anticipate cash-flow difficulties", "Improve profitability", "Identify growth opportunities", "Strengthen your ability to raise funding"],
      fin: "Decide with reliable figures",
    },
    audit: {
      titre: "Audit and control",
      accroche: "Secure your operations and strengthen your internal control.",
      intro: "We provide diagnosis, control and analysis services designed to improve the reliability of financial information and the management of business risks.",
      description: "Internal control, cash and stock checks, account reviews, analysis of procedures and business risks for companies in Côte d'Ivoire and across Africa.",
      vecuTitre: "Something doesn't add up, and you can feel it",
      vecuTexte: "A gap in the till, stock that melts away, vague answers. Doubt sets in, and it wears you down as much as the loss itself. You built this business, and you have a right to know.",
      situations: [
        { probleme: "The till never balances.", solution: "We check cash and treasury operations and trace the gaps back to their source." },
        { probleme: "Actual stock doesn't match the records.", solution: "We verify stock and fixed assets, then propose tracking that holds up." },
        { probleme: "Everything rests on trust, with no written procedure.", solution: "We analyse your procedures and recommend simple checks that protect your team too." },
        { probleme: "You doubt the figures you are shown.", solution: "We verify the consistency of the accounts and tell you clearly where things stand." },
      ],
      prestations: ["Diagnosis of accounting and financial organisation", "Review and control of accounting operations", "Verification of account consistency", "Analysis of administrative and financial procedures", "Assessment of the internal control system", "Control of cash and treasury operations", "Control of stock and fixed assets", "Identification of management risks", "Recommendations to improve procedures", "Follow-up of the recommendations"],
      avantages: ["Detect management anomalies", "Reduce operational risks", "Improve financial transparency", "Strengthen internal procedures", "Make management information reliable"],
      fin: "Control your risks",
    },
    creation: {
      titre: "Business set-up and formalities",
      accroche: "From your idea to a structured business.",
      intro: "We support entrepreneurs, investors and project owners with company formation, registration and administrative, accounting and tax structuring.",
      description: "Setting up a SARL, SARLU or sole proprietorship in Côte d'Ivoire: legal structure, CEPICI formalities, RCCM, taxpayer number and changes.",
      vecuTitre: "This idea keeps you awake at night",
      vecuTexte: "You talk about it with your family, you can already picture it open. Then come the forms, the acronyms and the fear of doing it wrong. A good project should not stop at a counter.",
      situations: [
        { probleme: "SARL, SARLU, sole proprietorship: you don't know which to choose.", solution: "We explain the differences simply and choose the right structure with you." },
        { probleme: "The formalities feel like a maze.", solution: "We put the file together and assist you with the CEPICI, up to the RCCM and taxpayer number." },
        { probleme: "You fear an early mistake that would cost you dearly later.", solution: "We set up your administrative and accounting organisation from day one." },
        { probleme: "Your company already exists, but its situation has changed.", solution: "We support you through the formalities for changes or cessation of business." },
      ],
      prestations: ["Advice on the choice of legal structure", "Assistance in setting up SARL, SARLU and sole proprietorships", "Preparation of company formation files", "Assistance with CEPICI formalities", "Support in obtaining the RCCM and taxpayer number", "Assistance with tax registration", "Support in opening a business bank account", "Setting up the initial accounting system", "Assistance in drafting administrative and commercial documents", "Support with changes and cessation of business"],
      avantages: ["Start on solid administrative foundations", "Choose a structure suited to your project", "Avoid mistakes in the formalities", "Have your accounting organised from the start"],
      fin: "Bring your project to life",
    },
    digitalisation: {
      titre: "Digitalisation and management solutions",
      accroche: "Modernise your management with digital tools.",
      intro: "We support businesses in the digital transformation of their administrative, accounting and financial processes, for greater efficiency, speed and reliability.",
      description: "Standardised electronic invoice (FNE), accounting and management software, cash and stock tracking, staff training in Côte d'Ivoire.",
      vecuTitre: "Digital is moving on, and you fear being left behind",
      vecuTexte: "Notebooks, scattered files, invoices done twice: the day goes by chasing information. And electronic invoicing adds one more worry. It can be done calmly, one tool at a time.",
      situations: [
        { probleme: "The FNE applies to you and you don't know where to start.", solution: "We help you set it up and use the invoicing platform." },
        { probleme: "You paid for software that nobody uses.", solution: "We configure it for your business and train its users until they are comfortable." },
        { probleme: "Sales, cash and stock are kept in different notebooks.", solution: "We digitalise the tracking, so that everything is in one place." },
        { probleme: "To know where you stand, you have to wait for someone to report.", solution: "We set up dashboards you can check whenever you need them." },
      ],
      prestations: ["Assistance in setting up the Standardised Electronic Invoice (FNE)", "Support in using invoicing platforms", "Configuration of accounting and management software", "Setting up electronic invoicing solutions", "Digitalisation of accounting and administrative processes", "Computerised sales management", "Digital dashboards", "Digital cash and stock tracking", "User training on management tools", "Technical assistance and onboarding support"],
      avantages: ["Reduce manual tasks", "Improve the traceability of operations", "Make activities easier to monitor", "Speed up information processing", "Modernise your organisation"],
      fin: "Your management enters a new dimension",
    },
  },
};
