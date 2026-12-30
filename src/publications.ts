// Publications du cabinet (français et anglais) : une par service, pour répondre aux questions
// que les dirigeants tapent dans Google. Les règles citées viennent des sources officielles
// indiquées dans chaque article (vérifiées le 26/12/2026) : à relire par le cabinet avant toute mise à jour.
//
// Pour ajouter un article : une adresse dans « articles », puis son contenu en fr et en en.
import type { Langue } from "./i18n";
import type { IdService } from "./services";
import { lien } from "./config";

export interface Partie { titre: string; paragraphes?: string[]; liste?: string[]; suite?: string }
export interface ContenuArticle {
  titre: string;
  /** Titre raccourci pour Google (60 caractères au plus) */
  titreCourt?: string;
  description: string;
  chapeau: string;
  enBref: string[];
  parties: Partie[];
}
interface Article {
  service: IdService;
  date: string; // AAAA-MM-JJ
  adresses: Record<Langue, string>;
  sources: { nom: string; href: string }[];
  fr: ContenuArticle;
  en: ContenuArticle;
}

export const articles = {
  fne: {
    service: "digitalisation",
    date: "2026-12-26",
    adresses: { fr: "/publications/facture-normalisee-electronique-cote-divoire", en: "/en/publications/electronic-invoice-fne-cote-divoire" },
    sources: [
      { nom: "DGI, questions fréquentes sur la FNE", href: "https://www.fne.dgi.gouv.ci/faq.php" },
      { nom: "DGI, communiqué du 14 septembre 2026 (interfaçage API)", href: "https://www.fne.dgi.gouv.ci/uploads/communiques/pdf_6aa92f4c0b766_COMMUNIQUE_MISE_EN_CONFORMITE_FNE.pdf" },
    ],
    fr: {
      titre: "Facture normalisée électronique (FNE) : qui est concerné et comment s'y mettre",
      titreCourt: "Facture normalisée électronique (FNE) : qui est concerné ?",
      description: "FNE ou RNE, entreprises concernées, dispenses, prix du sticker électronique et étapes pour démarrer : le guide clair de la facture normalisée en Côte d'Ivoire.",
      chapeau: "Un client vous réclame une facture normalisée, et vous ne savez pas laquelle, ni comment l'émettre. Beaucoup de dirigeants se posent la même question. Voici ce qu'il faut comprendre, sans jargon.",
      enBref: [
        "Sauf dispense prévue par la loi, toute entreprise en activité délivre une FNE ou un reçu normalisé électronique (RNE).",
        "Trois moyens existent : la plateforme de la DGI, la connexion de votre logiciel (API) ou un terminal (TERNE).",
        "Le sticker n'est plus un autocollant : il coûte 20 FCFA pour une FNE et 15 FCFA pour un RNE.",
      ],
      parties: [
        { titre: "Qui doit émettre une FNE ?", paragraphes: ["La règle est large. D'après la Direction Générale des Impôts, toutes les entreprises en activité doivent délivrer une facture ou un reçu normalisé électronique, quels que soient leur taille et leur régime d'imposition. Ce n'est donc pas réservé aux entreprises qui facturent la TVA.", "La loi prévoit des dispenses, notamment pour :"], liste: ["les pharmacies, les banques et les compagnies d'assurance", "les stations-service, pour les ventes de carburant uniquement", "les entreprises de service public d'eau, d'électricité et de téléphone", "les transporteurs non concessionnaires qui ne sont pas assujettis à la TVA", "les entreprises sans installation professionnelle en Côte d'Ivoire"], suite: "Un cas particulier : les redevables de la taxe communale de l'entrepreneur, gérés par les collectivités, ne pouvaient pas encore s'inscrire sur la plateforme à la date de cet article." },
        { titre: "FNE ou RNE : quelle différence ?", paragraphes: ["La FNE est la facture complète. Elle est produite sur la plateforme de la DGI ou par votre propre logiciel s'il y est connecté.", "Le RNE est un reçu, émis par un terminal appelé TERNE. Il concerne les entreprises au régime forfaitaire (microentreprises et entreprenants), celles qui utilisent une caisse enregistreuse et les magasins à rayons multiples. La DGI indique que ces terminaux sont fournis gratuitement par ses partenaires agréés."] },
        { titre: "Combien coûte le sticker électronique ?", paragraphes: ["Le sticker prend la forme d'un QR code, d'un visuel et d'un numéro. Il s'achète directement sur la plateforme :"], liste: ["20 FCFA TTC pour une FNE", "15 FCFA TTC pour un RNE", "25 FCFA TTC pour un RNE réglé en espèces au-delà de 100 000 FCFA", "gratuit pour un RNE de 1 à 5 000 FCFA"], suite: "Si votre solde est épuisé, vous disposez de 48 heures pour recharger avant que l'émission soit bloquée. Attention aussi : le sticker ne remplace pas le timbre de quittance." },
        { titre: "Comment démarrer sans stress", liste: ["Vérifiez votre régime d'imposition et votre rattachement à un centre des impôts.", "Choisissez votre outil selon votre volume : plateforme, terminal ou logiciel connecté.", "Créez votre compte sur le portail FNE et enregistrez vos produits et services.", "Mettez à jour vos fiches clients : numéro de compte contribuable, téléphone, e-mail.", "Formez la personne qui facture, et faites quelques essais avant le grand jour."] },
        { titre: "Vous utilisez déjà un logiciel connecté ?", paragraphes: ["Un communiqué du 14 septembre 2026 a donné 45 jours aux entreprises connectées par API pour corriger le format de leurs données : numéro de compte contribuable à huit caractères, téléphone à dix chiffres, aucune quantité négative. Le délai est passé, et une solution non conforme s'expose à une suspension de son accès. Si vous avez un doute, posez la question à votre éditeur dès maintenant."] },
      ],
    },
    en: {
      titre: "Electronic invoicing (FNE) in Côte d'Ivoire: who it applies to and how to start",
      titreCourt: "Electronic invoicing (FNE) in Côte d'Ivoire: who must comply",
      description: "FNE or RNE, businesses concerned, exemptions, price of the electronic sticker and steps to get started: a clear guide to invoicing in Côte d'Ivoire.",
      chapeau: "A customer asks for a standardised invoice, and you don't know which one, or how to issue it. Here is what you need to understand, without jargon.",
      enBref: [
        "Unless exempted by law, every active business issues an electronic invoice (FNE) or an electronic receipt (RNE).",
        "There are three ways to do it: the tax authority's platform, a connection from your software (API) or a terminal (TERNE).",
        "The sticker is no longer a physical label: it costs CFAF 20 for an FNE and CFAF 15 for an RNE.",
      ],
      parties: [
        { titre: "Who must issue an FNE?", paragraphes: ["The rule is broad. According to the tax authority (DGI), all active businesses must issue a standardised electronic invoice or receipt, whatever their size or tax regime. It is not limited to businesses that charge VAT.", "The law provides for exemptions, including:"], liste: ["pharmacies, banks and insurance companies", "petrol stations, for fuel sales only", "public water, electricity and telephone companies", "transport operators without a concession that are not subject to VAT", "companies with no business premises in Côte d'Ivoire"], suite: "One special case: businesses paying the municipal entrepreneur tax, managed by local authorities, could not yet register on the platform at the date of this article." },
        { titre: "FNE or RNE: what is the difference?", paragraphes: ["The FNE is the full invoice. It is produced on the DGI platform or by your own software if it is connected to it.", "The RNE is a receipt issued by a terminal called TERNE. It concerns businesses under flat-rate regimes, those using a cash register and department stores. The DGI states that these terminals are supplied free of charge by its approved partners."] },
        { titre: "How much does the electronic sticker cost?", paragraphes: ["The sticker takes the form of a QR code, a visual and a number. It is bought directly on the platform:"], liste: ["CFAF 20 incl. tax for an FNE", "CFAF 15 incl. tax for an RNE", "CFAF 25 incl. tax for an RNE paid in cash above CFAF 100,000", "free for an RNE from CFAF 1 to 5,000"], suite: "If your balance runs out, you have 48 hours to top up before issuing is blocked. Note too that the sticker does not replace the receipt stamp duty." },
        { titre: "How to start calmly", liste: ["Check your tax regime and the tax office you belong to.", "Choose your tool according to volume: platform, terminal or connected software.", "Create your account on the FNE portal and record your products and services.", "Update your customer files: taxpayer number, phone, email.", "Train the person who issues invoices, and run a few tests first."] },
        { titre: "Already using connected software?", paragraphes: ["A notice dated 14 September 2026 gave businesses connected by API 45 days to correct their data format: eight-character taxpayer number, ten-digit phone number, no negative quantities. That period has now passed, and a non-compliant solution may have its access suspended. If in doubt, ask your software provider now."] },
      ],
    },
  },
  cnps: {
    service: "paie",
    date: "2026-12-26",
    adresses: { fr: "/publications/cnps-obligations-employeur-premier-salarie", en: "/en/publications/cnps-employer-obligations-first-employee" },
    sources: [{ nom: "CNPS, espace Employeur", href: "https://www.cnps.ci/employeur/" }],
    fr: {
      titre: "CNPS : ce que doit faire un employeur dès sa première embauche",
      titreCourt: "CNPS : les obligations dès la première embauche",
      description: "Immatriculation, déclaration du salarié, taux de cotisation, échéances mensuelles ou trimestrielles : les obligations CNPS de l'employeur en Côte d'Ivoire.",
      chapeau: "Embaucher quelqu'un, c'est une fierté. C'est aussi une responsabilité : derrière chaque cotisation, il y a une retraite, une maternité, un accident pris en charge. Voici l'essentiel pour bien faire dès le départ.",
      enBref: [
        "Le salarié se déclare dès son premier jour de travail.",
        "La retraite est partagée : 7,7 % pour l'employeur, 6,3 % pour le salarié.",
        "Les cotisations se versent dans les 15 jours, chaque mois à partir de 20 salariés, chaque trimestre en dessous.",
      ],
      parties: [
        { titre: "Première étape : immatriculer l'entreprise", paragraphes: ["L'employeur s'inscrit auprès de l'agence CNPS dont dépend son siège. Le dossier comprend notamment le registre de commerce, la déclaration fiscale d'existence, une facture d'eau et d'électricité et la pièce d'identité du dirigeant.", "La CNPS attribue ensuite un matricule et vous indique votre taux « accidents du travail », qui dépend de votre activité."] },
        { titre: "Déclarer chaque salarié dès le premier jour", paragraphes: ["La déclaration du travailleur se fait le premier jour d'activité, avec une pièce d'état civil et des photos d'identité. Le salarié reçoit un numéro CNPS unique, qu'il garde toute sa carrière. S'il en a déjà un, il suffit de l'indiquer.", "Les journaliers et les salariés en CDD sont concernés eux aussi. Un départ se signale de la même manière."] },
        { titre: "Quels sont les taux de cotisation ?", paragraphes: ["Voici les taux publiés par la CNPS :"], liste: ["Retraite : 14 %, dont 7,7 % pour l'employeur et 6,3 % pour le salarié", "Prestations familiales : 5 %, à la charge de l'employeur", "Assurance maternité : 0,75 %, à la charge de l'employeur", "Accidents du travail et maladies professionnelles : de 2 à 5 % selon le secteur, à la charge de l'employeur"], suite: "Ces taux s'appliquent dans la limite de plafonds qui évoluent. Vérifiez les montants en vigueur avant d'établir vos bulletins." },
        { titre: "Quand faut-il payer ?", paragraphes: ["Avec 20 salariés ou plus, vous versez les cotisations chaque mois. Avec moins de 20 salariés, chaque trimestre. Dans les deux cas, le versement se fait dans les 15 premiers jours qui suivent la période, en ligne sur le portail e-CNPS. Au-delà, l'entreprise s'expose à des pénalités.", "À cela s'ajoute la déclaration individuelle des salaires annuels (DISA), à déposer en début d'année suivante."] },
        { titre: "Les erreurs qui coûtent cher", liste: ["Attendre la fin de la période d'essai pour déclarer le salarié.", "Oublier des primes ou des avantages en nature dans la base de calcul.", "Retenir la part du salarié sans la reverser.", "Ne pas signaler un départ, et continuer d'être appelé à cotiser."], suite: "Un oubli ancien se régularise. Mieux vaut le faire de soi-même qu'à l'occasion d'un contrôle ou, pire, le jour où un salarié a besoin de ses droits." },
      ],
    },
    en: {
      titre: "CNPS: what an employer must do from the first hire",
      description: "Registration, declaring the employee, contribution rates, monthly or quarterly deadlines: an employer's CNPS obligations in Côte d'Ivoire.",
      chapeau: "Hiring someone is a proud moment. It is also a responsibility: behind every contribution there is a pension, a maternity leave or an accident that is covered. Here are the essentials to get it right from the start.",
      enBref: [
        "Employees are declared on their first working day.",
        "Pension contributions are shared: 7.7% for the employer, 6.3% for the employee.",
        "Contributions are paid within 15 days, monthly from 20 employees, quarterly below that.",
      ],
      parties: [
        { titre: "First step: register the business", paragraphes: ["Employers register with the CNPS branch covering their registered office. The file includes the trade register extract, the tax declaration of existence, a water and electricity bill and the manager's ID.", "The CNPS then issues an employer number and tells you your work-accident rate, which depends on your activity."] },
        { titre: "Declare each employee from day one", paragraphes: ["The employee declaration is made on the first day of work, with a civil status document and ID photos. The employee receives a single CNPS number kept for their whole career. If they already have one, simply provide it.", "Day labourers and fixed-term employees are covered too. Departures must be reported in the same way."] },
        { titre: "What are the contribution rates?", paragraphes: ["These are the rates published by the CNPS:"], liste: ["Pension: 14%, of which 7.7% for the employer and 6.3% for the employee", "Family benefits: 5%, paid by the employer", "Maternity insurance: 0.75%, paid by the employer", "Work accidents and occupational diseases: 2 to 5% depending on the sector, paid by the employer"], suite: "These rates apply up to ceilings that change over time. Check the amounts in force before preparing your payslips." },
        { titre: "When do you have to pay?", paragraphes: ["With 20 employees or more, you pay contributions every month. With fewer than 20, every quarter. In both cases payment is due within the first 15 days after the period, online on the e-CNPS portal. After that, the business faces penalties.", "You also file an annual individual salary declaration (DISA) early the following year."] },
        { titre: "Costly mistakes", liste: ["Waiting until the end of the trial period to declare the employee.", "Leaving bonuses or benefits in kind out of the calculation base.", "Deducting the employee's share without paying it over.", "Failing to report a departure, and still being asked for contributions."], suite: "An old omission can be put right. It is better to do so yourself than during an inspection or, worse, on the day an employee needs their rights." },
      ],
    },
  },
  sarl: {
    service: "creation",
    date: "2026-12-26",
    adresses: { fr: "/publications/creer-sarl-cote-divoire-etapes-documents", en: "/en/publications/set-up-sarl-cote-divoire-steps-documents" },
    sources: [
      { nom: "CEPICI, création d'entreprise", href: "https://cepici.ci/creation-entreprise" },
      { nom: "CEPICI, questions fréquentes", href: "https://cepici.ci/faq" },
    ],
    fr: {
      titre: "Créer une SARL en Côte d'Ivoire : les étapes et les documents à préparer",
      titreCourt: "Créer une SARL en Côte d'Ivoire : étapes et documents",
      description: "SARL ou SARLU, capital, statuts, bail, dossier CEPICI, RCCM et compte contribuable : les étapes pour créer votre société en Côte d'Ivoire.",
      chapeau: "Vous avez l'idée, peut-être déjà vos premiers clients. Il reste à donner à votre projet une existence officielle. Avec un dossier bien préparé, les formalités deviennent une étape, pas un obstacle.",
      enBref: [
        "La SARL limite votre risque à vos apports. Seul, vous créez une SARLU.",
        "Le CEPICI est le guichet unique : registre de commerce, impôts et CNPS.",
        "Il n'y a plus de capital minimum ni de notaire obligatoire pour une SARL.",
      ],
      parties: [
        { titre: "Pourquoi choisir la SARL ?", paragraphes: ["Dans une SARL, les associés ne supportent les pertes qu'à hauteur de leurs apports. Votre patrimoine personnel est donc mieux protégé que dans une entreprise individuelle, où l'activité et la personne se confondent.", "Si vous êtes seul, la SARLU fonctionne sur le même principe avec un associé unique. Vous pourrez accueillir d'autres associés plus tard."] },
        { titre: "Fixer le capital avec bon sens", paragraphes: ["Le CEPICI précise que le capital minimum d'un million de FCFA a été supprimé. Vous choisissez donc le montant. Trop faible, il peut inquiéter une banque ou un fournisseur. L'idéal est de partir de vos besoins réels : premier stock, loyer, équipement, quelques mois de trésorerie."] },
        { titre: "Les documents à réunir", paragraphes: ["Le dossier dépend de votre situation. On y trouve en général :"], liste: ["la pièce d'identité des associés et du gérant", "un extrait de casier judiciaire récent du gérant, ou une déclaration sur l'honneur à compléter ensuite", "les statuts signés", "la déclaration de souscription et de versement du capital", "le bail à usage professionnel ou le contrat de domiciliation", "le plan de localisation et le formulaire unique du CEPICI"], suite: "Les listes exactes sont publiées par le CEPICI et varient selon le capital. Consultez-les avant de vous déplacer." },
        { titre: "Le parcours, de l'idée au RCCM", liste: ["Choisir le nom, l'activité et le siège.", "Rédiger les statuts, le document qui règle les relations entre associés.", "Déposer le dossier au guichet unique du CEPICI ou en ligne.", "Recevoir le numéro RCCM, le compte contribuable et l'inscription à la CNPS.", "Ouvrir le compte bancaire de la société et organiser la comptabilité."] },
        { titre: "Trois pièges à éviter", liste: ["Copier des statuts trouvés sur Internet, sans prévoir le départ ou le désaccord d'un associé.", "Choisir une activité trop étroite, qu'il faudra modifier et payer de nouveau.", "Remettre la comptabilité à plus tard : les obligations fiscales commencent avec l'entreprise, même sans chiffre d'affaires."] },
      ],
    },
    en: {
      titre: "Setting up a SARL in Côte d'Ivoire: steps and documents to prepare",
      titreCourt: "Setting up a SARL in Côte d'Ivoire: steps and documents",
      description: "SARL or SARLU, share capital, articles, lease, CEPICI file, RCCM and taxpayer number: the steps to set up your company in Côte d'Ivoire.",
      chapeau: "You have the idea, perhaps even your first customers. What remains is to give your project an official existence. With a well-prepared file, the formalities become a step, not an obstacle.",
      enBref: [
        "A SARL (limited liability company) limits your risk to what you contribute. On your own, you create a SARLU.",
        "The CEPICI is the one-stop shop: trade register, tax and CNPS.",
        "There is no longer a minimum capital or a mandatory notary for a SARL.",
      ],
      parties: [
        { titre: "Why choose a SARL?", paragraphes: ["In a SARL, members bear losses only up to the amount of their contributions. Your personal assets are therefore better protected than in a sole proprietorship, where the business and the person are one.", "If you are on your own, a SARLU works on the same principle with a single member. You can bring in other members later."] },
        { titre: "Setting the capital sensibly", paragraphes: ["The CEPICI states that the CFAF 1 million minimum capital has been abolished, so you choose the amount. Too low, and it may worry a bank or supplier. The best approach is to start from your real needs: first stock, rent, equipment, a few months of cash."] },
        { titre: "Documents to gather", paragraphes: ["The file depends on your situation. It generally includes:"], liste: ["ID for the members and the manager", "a recent criminal record extract for the manager, or a sworn statement to be completed later", "the signed articles of association", "the declaration of subscription and payment of capital", "the business lease or domiciliation contract", "the location plan and the CEPICI single form"], suite: "The exact lists are published by the CEPICI and vary with the capital. Check them before you go." },
        { titre: "From idea to RCCM", liste: ["Choose the name, activity and registered office.", "Draft the articles, which govern relations between members.", "File with the CEPICI one-stop shop or online.", "Receive the RCCM number, taxpayer number and CNPS registration.", "Open the company's bank account and organise the accounts."] },
        { titre: "Three traps to avoid", liste: ["Copying articles found online, without providing for a member leaving or a disagreement.", "Choosing too narrow an activity, which you will have to amend and pay for again.", "Putting off the accounts: tax obligations start with the company, even with no turnover."] },
      ],
    },
  },
  businessplan: {
    service: "conseil",
    date: "2026-12-26",
    adresses: { fr: "/publications/business-plan-convaincre-banque", en: "/en/publications/business-plan-convince-bank" },
    sources: [],
    fr: {
      titre: "Business plan : ce que votre banquier cherche vraiment à savoir",
      titreCourt: "Business plan : ce que votre banquier veut vraiment savoir",
      description: "Trésorerie, garanties, hypothèses, apport : ce qu'une banque regarde dans un business plan et comment préparer un dossier de financement solide en Afrique.",
      chapeau: "Vous croyez à votre projet, et vous avez peur qu'on vous dise non. Le banquier, lui, n'attend pas un document de cent pages. Il cherche des réponses à quelques questions simples.",
      enBref: [
        "La banque regarde d'abord votre capacité à rembourser, donc votre trésorerie.",
        "Des hypothèses prudentes et expliquées valent mieux que de gros chiffres.",
        "Vous devez pouvoir défendre chaque montant sans lire vos notes.",
      ],
      parties: [
        { titre: "« Avec quoi allez-vous me rembourser ? »", paragraphes: ["C'est la vraie question. Une entreprise peut être rentable et manquer d'argent, simplement parce que ses clients paient tard. Le tableau le plus important est donc le plan de trésorerie, mois par mois : ce qui entre, ce qui sort, ce qui reste.", "Montrez que les remboursements passent même dans un mois faible. C'est ce qui rassure."] },
        { titre: "« D'où viennent ces chiffres ? »", paragraphes: ["Un chiffre d'affaires sorti de nulle part se repère vite. Expliquez votre calcul : combien de clients, à quelle fréquence, pour quel panier moyen. Appuyez-vous sur du concret : un devis de fournisseur, des commandes, vos ventes passées.", "Prévoyez aussi un scénario moins favorable. Montrer que vous y avez pensé est un signe de sérieux, pas de faiblesse."] },
        { titre: "« Et vous, que mettez-vous ? »", paragraphes: ["La banque partage un risque, elle ne le prend pas à votre place. Votre apport, même modeste, prouve votre engagement. Présentez-le avec les garanties possibles et l'usage exact de l'argent demandé."] },
        { titre: "Le contenu d'un dossier solide", liste: ["Une page de résumé : le projet, le montant, l'usage, le remboursement.", "L'équipe et son expérience.", "Le marché : vos clients, vos concurrents, votre différence.", "Le plan de financement : besoins et ressources.", "Le compte de résultat et la trésorerie prévisionnels.", "Les états financiers des derniers exercices, si l'entreprise existe déjà."] },
        { titre: "Les erreurs qui font fermer un dossier", liste: ["Des comptes absents ou qui ne correspondent pas aux relevés bancaires.", "Des prévisions qui doublent chaque année sans explication.", "Un dossier préparé par un tiers que le dirigeant ne sait pas expliquer."], suite: "Ce dernier point est le plus fréquent et le plus simple à éviter. Construisez le dossier avec votre conseil, pas à distance : le jour du rendez-vous, ce sera votre voix qui comptera." },
      ],
    },
    en: {
      titre: "Business plan: what your banker really wants to know",
      description: "Cash flow, guarantees, assumptions, personal contribution: what a bank looks at in a business plan and how to prepare a solid funding file in Africa.",
      chapeau: "You believe in your project, and you are afraid of hearing no. Your banker is not expecting a hundred pages. They want answers to a few simple questions.",
      enBref: [
        "The bank first looks at your ability to repay, so at your cash flow.",
        "Cautious, explained assumptions are worth more than big figures.",
        "You should be able to defend every amount without reading your notes.",
      ],
      parties: [
        { titre: "\"How are you going to repay me?\"", paragraphes: ["That is the real question. A business can be profitable and still run out of money, simply because its customers pay late. The most important table is therefore the month-by-month cash-flow plan: what comes in, what goes out, what is left.", "Show that repayments hold even in a weak month. That is what reassures."] },
        { titre: "\"Where do these figures come from?\"", paragraphes: ["Turnover pulled out of thin air is quickly spotted. Explain your calculation: how many customers, how often, for what average amount. Rely on something concrete: a supplier's quote, orders, your past sales.", "Include a less favourable scenario too. Showing that you have thought about it is a sign of seriousness, not weakness."] },
        { titre: "\"And what are you putting in?\"", paragraphes: ["The bank shares a risk, it does not take it for you. Your contribution, even a modest one, proves your commitment. Present it with the possible guarantees and the exact use of the money requested."] },
        { titre: "What a solid file contains", liste: ["A one-page summary: the project, the amount, its use, the repayment.", "The team and its experience.", "The market: your customers, your competitors, your difference.", "The financing plan: needs and resources.", "The projected income statement and cash flow.", "Recent financial statements, if the company already exists."] },
        { titre: "Mistakes that close a file", liste: ["Accounts that are missing or don't match the bank statements.", "Forecasts that double every year with no explanation.", "A file prepared by someone else that the manager cannot explain."], suite: "The last one is the easiest to avoid. Build the file with your adviser, not at a distance: on the day of the meeting, it is your voice that will count." },
      ],
    },
  },
  caisse: {
    service: "audit",
    date: "2026-12-26",
    adresses: { fr: "/publications/ecarts-de-caisse-controle-interne-pme", en: "/en/publications/cash-discrepancies-internal-control-sme" },
    sources: [],
    fr: {
      titre: "Écarts de caisse : 7 contrôles simples pour protéger votre entreprise",
      titreCourt: "Écarts de caisse : 7 contrôles simples pour vous protéger",
      description: "Caisse qui ne tombe jamais juste, stock qui fond : 7 contrôles internes simples à mettre en place dans une PME, sans accuser personne.",
      chapeau: "Le soir, il manque quelques billets. Rien de dramatique, mais cela revient. Vous n'osez pas accuser, et vous n'arrivez plus à faire confiance. La solution n'est pas la surveillance, c'est la méthode.",
      enBref: [
        "Un écart n'est pas toujours un vol : erreur de rendu, dépense non notée, vente oubliée.",
        "Celui qui encaisse ne doit pas être celui qui contrôle.",
        "Un comptage chaque jour vaut mieux qu'une grande vérification par an.",
      ],
      parties: [
        { titre: "D'où viennent les écarts ?", paragraphes: ["Avant de soupçonner, cherchez. Beaucoup d'écarts ont une explication banale : une monnaie mal rendue, un achat urgent payé avec la caisse sans reçu, un crédit accordé à un client et jamais noté, ou un retrait du dirigeant lui-même.", "Sans règle écrite, personne ne peut prouver sa bonne foi. Les contrôles protègent donc aussi vos employés honnêtes."] },
        { titre: "Les 7 contrôles à mettre en place", liste: ["Un fond de caisse fixe, compté à l'ouverture et à la fermeture.", "Un seul responsable par caisse et par période, avec signature à chaque passage.", "Un reçu pour chaque sortie d'argent, même petite.", "Un comptage quotidien, comparé aux ventes enregistrées, avec l'écart noté.", "Un dépôt régulier à la banque ou sur le compte mobile de l'entreprise.", "Un comptage surprise de temps en temps, le même pour tous.", "Un rapprochement chaque mois entre la caisse, la banque, le mobile money et la comptabilité."] },
        { titre: "Séparer les rôles, même à trois", paragraphes: ["La règle d'or du contrôle interne est simple : une même personne ne devrait pas encaisser, enregistrer et vérifier. Dans une petite équipe, ce n'est pas toujours possible. Le dirigeant peut alors garder le dernier contrôle, dix minutes par jour, ou le confier à un regard extérieur."] },
        { titre: "Et le stock ?", paragraphes: ["Le stock, c'est de l'argent posé sur des étagères. Appliquez le même principe : une entrée et une sortie notées pour chaque mouvement, et un comptage tournant. Dix articles comptés chaque semaine suffisent souvent à repérer un problème bien avant l'inventaire annuel."] },
        { titre: "Séparer votre argent de celui de l'entreprise", paragraphes: ["C'est parfois le plus difficile. Quand le dirigeant se sert dans la caisse sans le noter, tous les chiffres deviennent faux. Fixez-vous une rémunération régulière et tenez-vous-y : vous saurez enfin ce que votre entreprise gagne vraiment."] },
      ],
    },
    en: {
      titre: "Cash discrepancies: 7 simple checks to protect your business",
      description: "A till that never balances, stock that melts away: 7 simple internal checks to put in place in a small business, without accusing anyone.",
      chapeau: "In the evening, a few notes are missing. Nothing dramatic, but it keeps happening. You don't dare accuse anyone, and you can no longer trust. The answer is not surveillance, it is method.",
      enBref: [
        "A gap is not always theft: wrong change, an unrecorded expense, a forgotten sale.",
        "The person who takes the money should not be the one who checks it.",
        "Counting every day is better than one big check a year.",
      ],
      parties: [
        { titre: "Where do discrepancies come from?", paragraphes: ["Before you suspect, look. Many gaps have an ordinary explanation: wrong change, an urgent purchase paid from the till without a receipt, credit given to a customer and never written down, or money taken by the owner.", "Without a written rule, nobody can prove their good faith. Checks therefore also protect your honest employees."] },
        { titre: "The 7 checks to put in place", liste: ["A fixed cash float, counted at opening and closing.", "One person in charge per till and per shift, with a signature at each handover.", "A receipt for every cash payment, however small.", "A daily count, compared with recorded sales, with the gap written down.", "Regular deposits to the bank or the company's mobile account.", "An occasional surprise count, the same for everyone.", "A monthly reconciliation of cash, bank, mobile money and accounts."] },
        { titre: "Separate roles, even with three people", paragraphes: ["The golden rule of internal control is simple: the same person should not collect, record and check. In a small team this is not always possible. The owner can then keep the final check, ten minutes a day, or entrust it to someone from outside."] },
        { titre: "What about stock?", paragraphes: ["Stock is money sitting on shelves. Apply the same principle: every movement in and out written down, and rolling counts. Ten items counted each week are often enough to spot a problem well before the annual stocktake."] },
        { titre: "Keep your money separate from the company's", paragraphes: ["This is sometimes the hardest part. When the owner takes money from the till without recording it, every figure becomes wrong. Set yourself a regular salary and stick to it: you will finally know what your business really earns."] },
      ],
    },
  },
  retard: {
    service: "comptabilite",
    date: "2026-12-26",
    adresses: { fr: "/publications/comptabilite-en-retard-comment-regulariser", en: "/en/publications/overdue-accounts-how-to-catch-up" },
    sources: [],
    fr: {
      titre: "Comptabilité en retard : comment remettre vos comptes à jour, étape par étape",
      titreCourt: "Comptabilité en retard : comment remettre vos comptes à jour",
      description: "Plusieurs mois ou années de retard en comptabilité ? La méthode pour rassembler vos pièces, régulariser vos déclarations et repartir sereinement.",
      chapeau: "Vous savez que c'est en retard. Vous y pensez le dimanche soir, puis vous repoussez encore. Bonne nouvelle : une comptabilité se rattrape, même après de longs mois, à condition de s'y prendre dans l'ordre.",
      enBref: [
        "Commencez par les relevés bancaires, pas par les factures.",
        "Ne laissez pas le retard grandir : tenez le mois en cours pendant que vous rattrapez le passé.",
        "Il vaut mieux se manifester avant un contrôle qu'après.",
      ],
      parties: [
        { titre: "Pourquoi agir maintenant", paragraphes: ["Chaque mois qui passe ajoute des pièces perdues, des souvenirs flous et un risque de pénalités. Mais le coût le plus lourd est souvent invisible : un crédit refusé, un appel d'offres manqué, une décision prise à l'aveugle.", "Et puis il y a la tranquillité. On dirige mieux quand on n'a plus rien à redouter dans sa boîte aux lettres."] },
        { titre: "Étape 1 : mesurer le retard", paragraphes: ["Faites la liste des périodes non tenues et des déclarations non déposées, fiscales comme sociales. Ce tableau fait peur pendant cinq minutes, puis il soulage : le problème a enfin une taille."] },
        { titre: "Étape 2 : rassembler les pièces", liste: ["les relevés bancaires et les historiques mobile money", "les factures de vente et d'achat, les reçus et les contrats", "les bulletins de paie et les déclarations sociales", "les déclarations et avis d'imposition déjà reçus", "les derniers états financiers disponibles"], suite: "Une pièce manque ? Demandez un duplicata à la banque ou au fournisseur. Et gardez tout : dans l'espace OHADA, les documents comptables se conservent dix ans." },
        { titre: "Étape 3 : reconstituer, puis vérifier", paragraphes: ["On part de la banque, car c'est la source la plus sûre. Chaque mouvement est rattaché à une pièce, puis on traite la caisse, les stocks, les salaires et les dettes. Les comptes sont ensuite justifiés un par un avant d'établir les états financiers selon le SYSCOHADA."] },
        { titre: "Étape 4 : régulariser les déclarations", paragraphes: ["Les déclarations manquantes se déposent dans un ordre réfléchi, avec une idée claire des sommes dues. Si le montant est élevé, un échange avec l'administration vaut mieux que le silence. Faites-vous accompagner : une déclaration rectifiée trop vite peut créer un nouveau problème."] },
        { titre: "Étape 5 : ne plus jamais revivre ça", liste: ["un jour fixe chaque mois pour transmettre vos pièces", "une photo ou un scan de chaque reçu, le jour même", "un calendrier des échéances fiscales et sociales", "un point régulier sur vos chiffres, même de quinze minutes"] },
      ],
    },
    en: {
      titre: "Overdue accounts: how to catch up, step by step",
      description: "Months or years behind with your accounts? The method for gathering your documents, regularising your returns and starting afresh with peace of mind.",
      chapeau: "You know they are overdue. You think about it on Sunday evening, then put it off again. The good news: accounts can be caught up, even after many months, as long as you do things in the right order.",
      enBref: [
        "Start with the bank statements, not the invoices.",
        "Don't let the backlog grow: keep the current month up to date while you catch up on the past.",
        "It is better to come forward before an audit than after.",
      ],
      parties: [
        { titre: "Why act now", paragraphes: ["Every month that passes adds lost documents, hazy memories and a risk of penalties. But the heaviest cost is often invisible: a loan refused, a tender missed, a decision made blind.", "And then there is peace of mind. You lead better when you no longer dread what is in your letterbox."] },
        { titre: "Step 1: measure the backlog", paragraphes: ["List the periods not covered and the returns not filed, both tax and social security. That table is frightening for five minutes, then it brings relief: the problem finally has a size."] },
        { titre: "Step 2: gather the documents", liste: ["bank statements and mobile money histories", "sales and purchase invoices, receipts and contracts", "payslips and social security returns", "returns and tax notices already received", "the latest available financial statements"], suite: "Something missing? Ask the bank or supplier for a duplicate. And keep everything: in the OHADA area, accounting documents are kept for ten years." },
        { titre: "Step 3: rebuild, then check", paragraphes: ["Start with the bank, as it is the most reliable source. Each movement is matched to a document, then cash, stock, salaries and debts are dealt with. Accounts are then substantiated one by one before the financial statements are prepared under SYSCOHADA."] },
        { titre: "Step 4: regularise the returns", paragraphes: ["Missing returns are filed in a considered order, with a clear idea of the sums due. If the amount is high, talking to the authorities is better than silence. Get support: a return corrected too quickly can create a new problem."] },
        { titre: "Step 5: never go through it again", liste: ["a fixed day each month to send in your documents", "a photo or scan of each receipt on the same day", "a calendar of tax and social security deadlines", "a regular look at your figures, even for fifteen minutes"] },
      ],
    },
  },
} satisfies Record<string, Article>;

export type IdArticle = keyof typeof articles;
export const idsArticles = Object.keys(articles) as IdArticle[];
export const article = (id: IdArticle): Article => articles[id];
export const urlArticle = (id: IdArticle, langue: Langue) => lien(articles[id].adresses[langue]);
export const articleDuService = (service: IdService) => idsArticles.find((id) => articles[id].service === service);
export const cheminsArticles = (langue: Langue) =>
  idsArticles.map((id) => ({ params: { article: articles[id].adresses[langue].split("/").pop()! }, props: { id } }));
/** Temps de lecture en minutes (environ 200 mots par minute) */
export const minutes = (c: ContenuArticle) =>
  Math.max(2, Math.round(JSON.stringify([c.chapeau, c.enBref, c.parties]).split(/\s+/).length / 200));
export const dateLisible = (date: string, langue: Langue) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString(langue === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
