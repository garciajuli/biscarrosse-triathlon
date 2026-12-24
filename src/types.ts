/**
 * Types des deux « singletons » éditoriaux (src/data/*.json).
 * Les collections Markdown sont typées par Zod dans src/content.config.ts.
 */

export interface Lien {
  libelle: string;
  lien: string;
}

/** Disciplines représentées par une icône (cf. DisciplineIcon). */
export type Discipline = 'natation' | 'velo' | 'course' | 'raid';

/**
 * Un parcours (un format) : un GPX par discipline, chacun facultatif.
 * Les GPX sont la source de vérité : les distances affichées sur la carte sont
 * calculées à partir de leurs points, et le champ où le fichier est déposé
 * donne sa discipline (donc sa couleur) au tracé.
 */
export interface Trace {
  nom: string;
  /** Chemins publics des GPX, ex. `/uploads/parcours/triathlon-m-velo.gpx`. */
  natation?: string | null;
  velo?: string | null;
  course?: string | null;
  /** Parcours mixte du raid : un seul GPX. */
  raid?: string | null;
}

/** Encart affiché au-dessus de la carte (ex. « tracés provisoires »). */
export interface AvertissementParcours {
  actif: boolean;
  texte?: string | null;
}

export interface EpreuveFormat {
  nom: string;
  /** Distances par discipline ; absent ou vide = « à venir » (Pages CMS omet les listes vides). */
  distances?: { discipline: Discipline; valeur: string }[];
  detail?: string | null;
  prix?: string | null;
}

/**
 * Une épreuve organisée par le club (le triathlon), éditable
 * depuis src/data/<slug>.json. Les champs `null` s'affichent « À venir ».
 */
export interface Epreuve {
  slug: string;
  discipline: 'triathlon';
  nom: string;
  edition?: string | null;
  /** Logo de l'épreuve, affiché au-dessus du compte à rebours. */
  logo?: string | null;
  accroche: string;
  /** Date ISO (AAAA-MM-JJ) ou null si pas encore connue. */
  date?: string | null;
  heure?: string | null;
  lieu?: string | null;
  /** Absent quand aucun format n'est saisi (Pages CMS omet les listes vides). */
  formats?: EpreuveFormat[];
  /** Photos affichées sous les formats (absent = section masquée). */
  photos?: { src: string; alt?: string }[];
  parcours?: string | null;
  /** Traces GPX des parcours (absent = pas encore de carte). */
  traces?: Trace[];
  /** Encart au-dessus de la carte ; masqué si `actif` est faux ou le texte vide. */
  avertissement_parcours?: AvertissementParcours | null;
  tarifs?: string | null;
  lien_inscription?: string | null;
  /** Lien vers le règlement (PDF). */
  reglement?: string | null;
  retrait_dossards?: string | null;
  ravitaillements?: string | null;
  conditions?: string | null;
  contact?: string | null;
  seo: { titre: string; description: string; image?: string };
}

export interface Site {
  nom: string;
  nom_court: string;
  baseline: string;
  ville: string;
  affiliation: string;
  email: string;
  telephone: string;
  adresse: {
    lignes: string[];
    lien_maps: string;
  };
  reseaux: { nom: string; url: string }[];
  nav: Lien[];
  annonce: {
    actif: boolean;
    texte: string;
    libelle_lien: string;
    lien: string;
  };
  /** Logo du club ; sans image, le site garde le bloc-marque texte. */
  logo?: {
    image?: string | null;
    /** Version pour fonds sombres (pied de page, haut des pages). */
    image_claire?: string | null;
    afficher_nom?: boolean;
  };
}

/** Bandeau « partenaires » affiché au-dessus du pied de page (src/data/partenaires.json). */
export interface Partenaires {
  actif: boolean;
  titre?: string | null;
  intro?: string | null;
  /** Absent quand la liste est vide (Pages CMS omet les listes vides). */
  partenaires?: {
    nom: string;
    logo?: string | null;
    lien?: string | null;
    /** Partenaire principal : logo plus grand, en tête du bandeau. */
    principal?: boolean;
  }[];
}

export interface Home {
  seo: {
    titre: string;
    description: string;
    image: string;
  };
  hero: {
    surtitre: string;
    titre: string;
    accroche: string;
    cta_principal: Lien;
    cta_secondaire: Lien;
    compte_a_rebours: {
      actif: boolean;
      libelle: string;
      date: string;
      lien: string;
    };
  };
  chiffres: { valeur: string; libelle: string; detail: string }[];
  apropos: {
    eyebrow: string;
    titre: string;
    paragraphes: string[];
    points?: { titre: string; texte: string }[];
    /** Ancien champ image unique (rétro-compat). */
    image?: string;
    image_alt?: string;
    /** Photos du club : 1 = image fixe, plusieurs = carrousel. */
    images?: { src: string; alt?: string }[];
    citation?: { texte: string; auteur: string };
  };
}
