// Fil de conversation partagé par la FAQ (réponses écrites à l'avance) et l'assistant flottant (IA).
// Bulles, heure, indicateur « en train d'écrire », rythme d'écriture réaliste.
// Les styles sont dans global.css (bloc « Conversation »).

export type ActionConv = { libelle: string; lien: string };
type Role = "cabinet" | "visiteur";

const mouvementReduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pause = (ms: number) => new Promise<void>((r) => setTimeout(r, mouvementReduit() ? 0 : ms));
const heure = () => new Date().toLocaleTimeString(document.documentElement.lang || "fr", { hour: "2-digit", minute: "2-digit" });

export class Conversation {
  private dernier: Role | null = null;
  private frappe: HTMLElement | null = null;

  constructor(
    private fil: HTMLElement,
    private options: { vous?: string; onEcrit?: (ecrit: boolean) => void } = {},
  ) {}

  /** Ajoute une bulle tout de suite (sans délai). */
  bulle(role: Role, texte: string, action?: ActionConv) {
    const ligne = document.createElement("div");
    ligne.className = `conv-ligne conv-ligne-${role}${this.dernier === role ? "" : " conv-nouveau"}`;
    const bulle = document.createElement("div");
    bulle.className = `bulle bulle-${role}`;
    const p = document.createElement("p");
    p.textContent = texte;
    bulle.append(p);
    if (action) {
      const a = document.createElement("a");
      a.className = "bulle-action";
      a.href = action.lien;
      a.textContent = action.libelle;
      bulle.append(a);
    }
    const h = document.createElement("span");
    h.className = "bulle-heure";
    h.textContent = heure();
    bulle.append(h);
    if (role === "visiteur" && this.options.vous) {
      const qui = document.createElement("span");
      qui.className = "visuellement-cache";
      qui.textContent = `${this.options.vous} `;
      p.prepend(qui);
    }
    ligne.append(bulle);
    this.fil.append(ligne);
    this.dernier = role;
    this.defiler();
    return bulle;
  }

  /** Message du visiteur, suivi d'un court temps de « lecture ». */
  async visiteur(texte: string) {
    this.bulle("visiteur", texte);
    await pause(450);
  }

  /** Affiche l'indicateur « en train d'écrire » (trois points). */
  ecrire() {
    if (this.frappe) return;
    const ligne = document.createElement("div");
    ligne.className = `conv-ligne conv-ligne-cabinet${this.dernier === "cabinet" ? "" : " conv-nouveau"}`;
    ligne.setAttribute("aria-hidden", "true");
    ligne.innerHTML = '<div class="bulle bulle-cabinet frappe"><span></span><span></span><span></span></div>';
    this.fil.append(ligne);
    this.frappe = ligne;
    this.options.onEcrit?.(true);
    this.defiler();
  }

  arreterEcrire() {
    this.frappe?.remove();
    this.frappe = null;
    this.options.onEcrit?.(false);
  }

  /** Réponse du cabinet, bulle par bulle, chacune précédée de l'indicateur d'écriture. */
  async cabinet(textes: string[], action?: ActionConv) {
    for (let i = 0; i < textes.length; i++) {
      this.ecrire();
      await pause(Math.min(1700, 550 + textes[i].length * 11));
      this.arreterEcrire();
      this.bulle("cabinet", textes[i], i === textes.length - 1 ? action : undefined);
      if (i < textes.length - 1) await pause(260);
    }
  }

  vider() {
    this.arreterEcrire();
    this.fil.replaceChildren();
    this.dernier = null;
  }

  private defiler() {
    this.fil.scrollTo({ top: this.fil.scrollHeight, behavior: mouvementReduit() ? "auto" : "smooth" });
  }
}

/** Découpe une réponse longue (IA) en bulles courtes, phrase par phrase. */
export function decouper(texte: string, max = 3): string[] {
  const paragraphes = texte.split(/\n+/).map((t) => t.trim()).filter(Boolean);
  const morceaux = paragraphes.length > 1 ? paragraphes : (texte.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) ?? [texte]).map((t) => t.trim()).filter(Boolean);
  if (morceaux.length <= max) return morceaux;
  // Regroupe en « max » bulles de taille comparable
  const taille = Math.ceil(morceaux.length / max);
  const bulles: string[] = [];
  for (let i = 0; i < morceaux.length; i += taille) bulles.push(morceaux.slice(i, i + taille).join(" "));
  return bulles;
}
