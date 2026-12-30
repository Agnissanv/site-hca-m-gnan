// Animations du site (GSAP + ScrollTrigger + SplitText, défilement doux Lenis sur ordinateur).
//
// Principes :
// - Le contenu est toujours lisible sans JavaScript : rien n'est masqué tant que <html> n'a pas
//   la classe « anim » (posée dans Base.astro, seulement si le visiteur accepte les animations).
// - Les éléments animés sont masqués par global.css (bloc « Animations ») jusqu'à ce que ce
//   script ait préparé leur état de départ, puis <html> reçoit « anim-pret ».
//   ⚠ Les sélecteurs de REVELES ci-dessous et ceux de global.css doivent rester identiques.
// - « Réduire les animations » (réglage du système) : aucune animation, tout est visible.
// - Téléphone : pas d'épinglage ni de défilement doux, des effets plus courts.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

const racine = document.documentElement;
const SORTIE = "power4.out";

// Éléments qui montent en fondu à leur entrée à l'écran
const MONTER = [
  '[data-anim="monter"]',
  ".page-tete .chapeau", ".page-tete .actions",
  ".service-grille > div", ".deux-colonnes > p",
  ".suite .actions", ".appel .actions", ".formulaire",
].join(", ");
// Listes dont les éléments arrivent l'un après l'autre
const GROUPES = ['[data-anim="groupe"]', ".pointage", ".equipe", ".sommaire", ".moyens"].join(", ");

const declencheur = (trigger: Element, start = "top 88%") =>
  ({ trigger, start, toggleActions: "play none none none" }) as ScrollTrigger.Vars;

/* ---------- Titres : chaque ligne sort d'un masque, comme un rideau ---------- */
const titresAnimes = () => // le titre du héros a sa propre entrée
  Array.from(document.querySelectorAll<HTMLElement>("main h1, main h2")).filter((titre) => !titre.closest(".hero"));
function titres(liste = titresAnimes()) {
  liste.forEach((titre) => {
    SplitText.create(titre, {
      type: "lines", mask: "lines", autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 105, duration: 1.1, ease: SORTIE, stagger: 0.09,
        scrollTrigger: declencheur(titre),
      }),
    });
  });
}

/* ---------- Paragraphes, blocs et listes ---------- */
function blocs() {
  gsap.utils.toArray<HTMLElement>(MONTER).forEach((el) => {
    gsap.from(el, { y: 36, autoAlpha: 0, duration: 1, ease: "power3.out", delay: 0.1, scrollTrigger: declencheur(el, "top 92%") });
  });
  gsap.utils.toArray<HTMLElement>(GROUPES).forEach((groupe) => {
    gsap.from(groupe.children, {
      y: 28, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.08,
      scrollTrigger: declencheur(groupe, "top 90%"),
    });
  });
}

/* ---------- Héros de l'accueil : ouverture en rideau, puis parallaxe ---------- */
function heros(petit: boolean) {
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!hero) return;
  const fond = hero.querySelector(".hero-fond");
  const image = hero.querySelector(".hero-media");
  const titre = hero.querySelector<HTMLElement>("h1");
  const chapeau = hero.querySelector(".hero-chapeau");
  const defiler = hero.querySelector(".defiler");
  if (!fond || !image || !titre) return;

  const lignes = SplitText.create(titre, { type: "lines", mask: "lines" });
  const entree = gsap.timeline({ defaults: { ease: "expo.out" } });
  entree
    // La photo s'ouvre depuis un cadre arrondi jusqu'au plein écran, en reculant légèrement
    .from(fond, { clipPath: petit ? "inset(10% 5% 10% 5% round 18px)" : "inset(16% 12% 16% 12% round 28px)", duration: 1.25, ease: "expo.inOut" })
    .from(image, { scale: 1.25, duration: 2.1 }, 0)
    .from(lignes.lines, {
      yPercent: 110, duration: 1, stagger: 0.09, ease: SORTIE,
      onComplete: () => lignes.revert(), // le titre redevient un texte normal (redimensionnement, traduction…)
    }, 0.5)
    .from(chapeau, { y: 26, autoAlpha: 0, duration: 0.9 }, 0.85)
    .from(hero.querySelector(".hero-actions"), { y: 22, autoAlpha: 0, duration: 0.8 }, 1)
    .from(".entete .barre", { y: -18, autoAlpha: 0, duration: 1, clearProps: "transform,opacity,visibility" }, 0.7)
    .from(".flottants", { y: 24, autoAlpha: 0, duration: 0.9, clearProps: "transform,opacity,visibility" }, 1.1)
    .from(defiler, { autoAlpha: 0, duration: 0.8 }, 1.3);

  // Au défilement : la photo descend moins vite que la page (profondeur), le texte s'efface vers le haut
  gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } })
    .to(fond, { yPercent: 22, ease: "none" }, 0)
    .to(".hero-texte", { yPercent: -35, autoAlpha: 0.1, ease: "none" }, 0)
    .to(defiler, { autoAlpha: 0, duration: 0.2, ease: "none" }, 0);
}

/* ---------- Le soleil se lève au rythme du défilement ---------- */
function horizon() {
  const bloc = document.querySelector(".horizon");
  if (!bloc) return;
  gsap.timeline({ scrollTrigger: { trigger: bloc, start: "top 90%", end: "bottom 50%", scrub: 0.8 } })
    .from(bloc.querySelector(".ligne"), { scaleX: 0, ease: "none", duration: 0.6 })
    .from(bloc.querySelector(".soleil circle"), { y: 80, ease: "none", duration: 1 }, 0.2)
    .from(bloc.querySelectorAll(".rayons line"), { scale: 0.4, autoAlpha: 0, svgOrigin: "100 118", ease: "none", stagger: 0.05, duration: 0.4 }, 0.75);

  const tableau = document.querySelector(".situations");
  if (tableau) {
    gsap.from(tableau.querySelectorAll("th, td"), {
      y: 24, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.07,
      scrollTrigger: declencheur(tableau, "top 82%"),
    });
  }
}

/* ---------- Services : les traits se tracent, puis le texte arrive ---------- */
function services() {
  const liste = document.querySelector(".services");
  if (!liste) return;
  const elements = Array.from(liste.children) as HTMLElement[];
  gsap.timeline({ scrollTrigger: declencheur(liste, "top 85%") })
    .from(elements, { "--ligne": 0, duration: 1.1, ease: "power3.inOut", stagger: 0.08 })
    .from(elements.map((li) => li.firstElementChild), { y: 22, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, 0.25);
}

/* ---------- Méthode : sur ordinateur, la section reste en place pendant que les étapes se tracent ---------- */
function methode(petit: boolean) {
  const section = document.querySelector<HTMLElement>(".section-methode");
  if (!section) return;
  const etapes = gsap.utils.toArray<HTMLElement>(".etapes li");
  const tl = petit
    ? gsap.timeline({ scrollTrigger: declencheur(section.querySelector(".etapes")!, "top 85%") })
    : gsap.timeline({ scrollTrigger: { trigger: section, start: "top top", end: "+=120%", pin: true, scrub: 0.8 } });
  etapes.forEach((li, i) => {
    const t = petit ? i * 0.18 : i;
    tl.from(li, { "--ligne": 0, duration: 0.9, ease: petit ? "power3.inOut" : "none" }, t)
      .from(li.querySelector(".etape-num"), { scale: 0, duration: 0.5, ease: "back.out(2)" }, t)
      .from(li.querySelectorAll("h3, p"), { y: 24, autoAlpha: 0, duration: 0.7, ease: "power3.out", stagger: 0.08 }, t + 0.2);
  });
}

/* ---------- Le cabinet : la bande sombre s'élargit jusqu'aux bords, les associés entrent ---------- */
function cabinet(petit: boolean) {
  const section = document.querySelector<HTMLElement>(".section-cabinet");
  if (!section) return;
  gsap.fromTo(section,
    { clipPath: petit ? "inset(0% 3% 0% 3% round 22px)" : "inset(0% 5% 0% 5% round 36px)" },
    { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "top 20%", scrub: true } });

  const associes = gsap.utils.toArray<HTMLElement>(".associes li");
  gsap.timeline({ scrollTrigger: declencheur(section.querySelector(".associes")!, "top 85%") })
    .from(associes, { x: petit ? 0 : 60, y: petit ? 30 : 0, autoAlpha: 0, duration: 1, ease: "power3.out", stagger: 0.15 })
    .from(associes.map((li) => li.querySelector(".portrait")), { clipPath: "circle(0% at 50% 50%)", duration: 0.9, ease: "power3.inOut", stagger: 0.15 }, 0.2);
}

/* ---------- Appel final : l'encadré grandit en entrant à l'écran ---------- */
function appel() {
  const boite = document.querySelector(".appel-boite");
  if (!boite) return;
  gsap.from(boite, {
    scale: 0.9, y: 60, borderRadius: 48, ease: "none",
    scrollTrigger: { trigger: boite, start: "top bottom", end: "top 55%", scrub: 0.6 },
  });
}

/* ---------- Boutons « magnétiques » : ils suivent légèrement la souris (ordinateur) ---------- */
function boutonsMagnetiques() {
  const nettoyages: (() => void)[] = [];
  document.querySelectorAll<HTMLElement>(".bouton").forEach((bouton) => {
    const x = gsap.quickTo(bouton, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(bouton, "y", { duration: 0.5, ease: "power3.out" });
    const bouger = (e: PointerEvent) => {
      const r = bouton.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.22);
      y((e.clientY - (r.top + r.height / 2)) * 0.3);
    };
    const quitter = () => { x(0); y(0); };
    bouton.addEventListener("pointermove", bouger);
    bouton.addEventListener("pointerleave", quitter);
    nettoyages.push(() => {
      bouton.removeEventListener("pointermove", bouger);
      bouton.removeEventListener("pointerleave", quitter);
      gsap.set(bouton, { clearProps: "transform" });
    });
  });
  return () => nettoyages.forEach((f) => f());
}

/* ---------- Défilement doux (ordinateur uniquement) ---------- */
function defilementDoux() {
  const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -90 } });
  (window as unknown as { lenis?: Lenis }).lenis = lenis; // utilisé par le bouton « remonter en haut »
  lenis.on("scroll", ScrollTrigger.update);
  const tic = (temps: number) => lenis.raf(temps * 1000);
  gsap.ticker.add(tic);
  gsap.ticker.lagSmoothing(0);
  // Menu ou assistant ouverts : la page ne défile plus
  const observateur = new MutationObserver(() => {
    racine.classList.contains("menu-ouvert") ? lenis.stop() : lenis.start();
  });
  observateur.observe(racine, { attributes: true, attributeFilter: ["class"] });
  return () => { observateur.disconnect(); gsap.ticker.remove(tic); lenis.destroy(); delete (window as unknown as { lenis?: Lenis }).lenis; };
}

function lancer() {
  const mm = gsap.matchMedia();
  mm.add(
    {
      animations: "(prefers-reduced-motion: no-preference)",
      petit: "(max-width: 960px)",
      souris: "(hover: hover) and (pointer: fine)",
    },
    (contexte) => {
      const { animations, petit, souris } = contexte.conditions as Record<string, boolean>;
      if (!animations) { racine.classList.add("anim-pret"); return; }
      const arreter = souris && !petit ? defilementDoux() : undefined;
      const relacher = souris ? boutonsMagnetiques() : undefined;
      heros(petit);
      // Accueil sur téléphone : le haut de page s'anime tout de suite, le reste se prépare par petites
      // étapes (une par image affichée) pour ne jamais figer l'écran. Mêmes animations, même ordre.
      if (petit && document.querySelector(".hero")) {
        racine.classList.add("hero-pret");
        const etapes = [
          ...titresAnimes().map((titre) => () => titres([titre])),
          blocs, horizon, services, () => methode(petit), () => cabinet(petit), appel,
          () => racine.classList.add("anim-pret"),
        ];
        let annule = false;
        const suivante = () => {
          const etape = etapes.shift();
          if (annule || !etape) return;
          contexte.add(() => { etape(); });
          requestAnimationFrame(() => setTimeout(suivante));
        };
        requestAnimationFrame(() => setTimeout(suivante));
        return () => { annule = true; arreter?.(); relacher?.(); };
      }
      titres();
      blocs();
      horizon();
      services();
      methode(petit);
      cabinet(petit);
      appel();
      // Les états de départ sont posés : on peut montrer la page.
      racine.classList.add("anim-pret");
      return () => { arreter?.(); relacher?.(); };
    },
  );
  // Recalcul une fois les images chargées (hauteurs définitives)
  window.addEventListener("load", () => ScrollTrigger.refresh());
}

// SplitText découpe les lignes : on attend que la police soit chargée pour qu'elles soient justes.
if (racine.classList.contains("anim")) {
  document.fonts.ready.then(lancer);
} else {
  racine.classList.add("anim-pret");
}
