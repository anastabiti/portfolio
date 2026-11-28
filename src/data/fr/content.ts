// French text for the home page. Anything not listed here falls back to the English data.
import type { App } from '../apps';
import type { Job } from '../experience';

export const profileFr = {
  role: 'Développeur backend & mobile',
  description:
    'Anas Tabiti, développeur backend et mobile, étudiant à 42 Paris. Applis Android et Windows publiées sur Google Play et le Microsoft Store, projets 42 du C à Kubernetes, et un stage full-stack. Disponible pour un poste à temps partiel.',
  location: 'Région parisienne, France',
  availability: {
    badge: 'Disponible à temps partiel · Région parisienne & télétravail',
    text: 'Je cherche un poste à temps partiel, environ 20 heures par semaine, comme développeur backend, full-stack, mobile ou DevOps junior. Disponible dès maintenant, sur site, en hybride ou en télétravail en région parisienne.',
  },
  roles: ['Backend · Node.js, Django', 'Full-stack · Next.js', 'Mobile · Flutter', 'DevOps junior'],
};

type AppText = Pick<App, 'kicker' | 'category' | 'tagline' | 'summary' | 'facts' | 'features' | 'engineering'>;

export const appsFr: Record<string, AppText> = {
  vaulto: {
    kicker: 'Gestionnaire de fichiers et coffre chiffré',
    category: 'Outils',
    tagline: 'Un gestionnaire de fichiers rapide avec un coffre-fort privé chiffré.',
    summary:
      'Parcourir, chercher, nettoyer et protéger tout ce qui est sur le téléphone. Les fichiers placés dans le coffre sont chiffrés sur l’appareil et disparaissent de la galerie et de toutes les autres applis.',
    facts: [
      { value: 'AES-256', label: 'coffre chiffré' },
      { value: '5', label: 'langues, dont l’arabe en RTL' },
      { value: '0', label: 'donnée personnelle collectée' },
    ],
    features: [
      'Coffre privé chiffré en AES-256, déverrouillage par code ou par empreinte, et mot de passe de récupération',
      'Recherche instantanée dans tout le stockage, avec filtres par type, taille et date',
      'Analyse du stockage : plus gros dossiers, doublons et nettoyage des dossiers vides',
      'Outils ZIP, archives protégées comprises, et lecteurs intégrés pour les PDF, images, vidéos, sons et pages HTML',
    ],
    engineering: [
      'Chiffrement par enveloppe : une clé de données AES-256-GCM protégée par une clé dérivée du code avec PBKDF2-HMAC-SHA256, et un déverrouillage biométrique via une clé matérielle de l’Android Keystore',
      'Un seul index de métadonnées chiffré, donc aucun nom ni chemin de fichier en clair sur le disque, et un effacement sécurisé à la suppression',
      'Traduit en anglais, français, italien, allemand et arabe, avec une mise en page de droite à gauche',
      'Monétisé par des publicités récompensées et un achat unique sur Google Play',
    ],
  },
  scanshift: {
    kicker: 'Scanner PDF, OCR et convertisseur',
    category: 'Productivité',
    tagline: 'Scanner, lire et convertir des documents. 100 % sur l’appareil.',
    summary:
      'Un scanner de documents et un convertisseur de fichiers qui n’envoie jamais rien. La version publiée ne demande même pas l’accès à Internet.',
    facts: [
      { value: '13', label: 'convertisseurs de fichiers' },
      { value: '20', label: 'langues' },
      { value: '100 %', label: 'sur l’appareil, sans Internet' },
    ],
    features: [
      'Détection automatique des bords, correction de la perspective et filtres intelligents (Magic Color, amélioration, noir et blanc)',
      'Reconnaissance de texte : copier le texte, créer des PDF consultables, exporter en Word ou en texte brut',
      '13 convertisseurs : images ↔ PDF, PDF vers Word, fusion, découpage, compression, protection et déverrouillage',
      'Version gratuite, abonnements Pro et achat à vie via Google Play Billing',
    ],
    engineering: [
      'Un moteur natif en Kotlin derrière un canal de plateforme typé, avec des filtres d’image écrits en C++ et appelés via JNI',
      'Les pixels ne traversent jamais le canal, seulement des chemins de fichiers : les images sont décodées à la taille utile, bornées et recyclées',
      'Les générateurs PDF et DOCX tournent dans des isolates Dart et écrivent page par page, donc la mémoire reste stable quelle que soit la taille du document',
      'Écritures atomiques, retouches non destructives et vérification des signatures d’achat sur l’appareil',
    ],
  },
  'volte-player': {
    kicker: 'Lecteur vidéo et musique pour Windows',
    category: 'Divertissement',
    tagline: 'Un seul endroit, rapide et hors ligne, pour les vidéos et la musique de votre PC.',
    summary:
      'Une médiathèque de bureau payante. Ajoutez vos dossiers une fois et obtenez des onglets Vidéo et Musique séparés, un lecteur qui reprend là où vous vous êtes arrêté, et même des vidéos 360° et VR dans lesquelles regarder autour de soi.',
    facts: [
      { value: '5,29 €', label: 'appli payante, achat unique' },
      { value: '360°', label: 'et vidéos VR à 180°' },
      { value: 'GPU', label: 'décodage Direct3D 11 ou CUDA' },
    ],
    features: [
      'Dossiers analysés une fois dans des onglets Vidéo et Musique, avec miniatures et aperçus au survol',
      'Reprise de lecture, favoris, pistes audio et sous-titres, captures d’écran et raccourcis clavier personnalisables',
      'Dossiers vidéo en rangées ou en grille, et un lecteur musical avec titres aimés, répétition et nombre d’écoutes',
      'Vidéos 360° et 180°, mono ou stéréo, dans lesquelles on peut regarder autour de soi',
    ],
    engineering: [
      'Lecture sur libmpv via media_kit, avec un décodage logiciel, Direct3D 11 ou NVIDIA CUDA',
      'La vue VR est un fragment shader GLSL qui projette la vidéo équirectangulaire selon le lacet, le tangage et le champ de vision',
      'Miniatures et aperçus générés avec FFmpeg dans un cache disque, avec une limite de processus FFmpeg en parallèle',
      'Une bibliothèque et un historique en SQLite, une instance unique qui réutilise la fenêtre ouverte pour les fichiers ouverts depuis l’Explorateur, et un menu dans la zone de notification',
    ],
  },
  'floaty-fish': {
    kicker: 'Jeu d’action sous-marin en 3D',
    category: 'Jeu',
    tagline: 'Un shooter océanique en 3D avec huit boss géants.',
    summary:
      'Glissez pour nager pendant que votre poisson tire tout seul. Chaque niveau propose trois cartes d’amélioration, donc chaque partie construit un combo différent jusqu’aux abysses.',
    facts: [
      { value: '8', label: 'zones océaniques et boss' },
      { value: '6', label: 'poissons jouables, 18 skins' },
      { value: '3D', label: 'moteur écrit de zéro' },
    ],
    features: [
      'Huit zones océaniques, chacune gardée par son boss ; après le dernier, la marée monte pour une boucle plus difficile',
      'Six poissons jouables avec leurs propres capacités, 18 skins et 14 cartes d’amélioration',
      'Classements, succès et sauvegarde dans le cloud avec Google Play Jeux',
      'Une musique pour chaque zone et chaque boss, des missions quotidiennes et des améliorations permanentes',
    ],
    engineering: [
      'Un petit moteur 3D construit sur Canvas.drawVertices de Flutter : maillages procéduraux, éclairage par sommet, élimination des faces arrière et tri en profondeur',
      'Un fragment shader GLSL pour l’eau : rayons de lumière, reflets de surface et neige marine',
      'La simulation du jeu en pur Dart, entièrement séparée du rendu et couverte par des tests unitaires',
      'Achats crédités avant d’être validés, dédoublonnés par jeton et vérifiés sur l’appareil',
    ],
  },
};

type JobText = Pick<Job, 'role' | 'context' | 'period' | 'points'> & { duration?: string };

/** Same order as the English list. */
export const experienceFr: JobText[] = [
  {
    role: 'Développeur d’applications indépendant',
    context: 'Mon propre studio sur Google Play et le Microsoft Store · Télétravail',
    period: '2026 — Aujourd’hui',
    points: [
      'Je conçois, développe et publie des applis et des jeux Android et Windows avec Flutter, du premier prototype à la publication et aux mises à jour régulières.',
      'Je gère tout le produit : UX et identité visuelle, code Android natif en Kotlin et C++, achats intégrés et publicités, fiches store en 20 langues, confidentialité et respect des règles de Google Play.',
      'Je publie via les canaux de test de la Play Console et le Microsoft Store (MSIX), avec des tests unitaires et des tests de la version de production avant chaque envoi.',
    ],
  },
  {
    role: 'Stagiaire développeur full-stack',
    context: 'Plateforme de gestion de flotte',
    period: 'Juin — Déc. 2024',
    duration: '6 mois',
    points: [
      'Conception et développement d’une API backend (Django, MySQL) pour un système de gestion de flotte.',
      'Développement d’une interface web dynamique avec Next.js.',
      'Conteneurisation de l’application avec Docker.',
      'Suivi des performances en temps réel avec Prometheus et Grafana.',
      'Mise en place de l’authentification Django et sécurisation des données saisies.',
      'Travail en équipe en méthode Agile, dans le respect des délais.',
    ],
  },
];

/** Keyed by the project name used in school.ts. */
export const featuredFr: Record<string, { kind: string; description: string }> = {
  ft_transcendence: {
    kind: 'Appli web full-stack · équipe de cinq',
    description:
      'Une plateforme de Pong en ligne avec matchs en direct, salons de discussion, messages privés, amis et profils. J’ai pris en charge le backend NestJS pour la connexion avec 42, l’authentification à deux facteurs, le chat en temps réel et les notifications.',
  },
  matcha: {
    kind: 'Appli de rencontre · projet en binôme',
    description:
      'Une plateforme de rencontre qui propose des profils selon la distance, les centres d’intérêt communs et la popularité, avec un chat en temps réel. J’ai développé les comptes et la connexion OAuth, les profils et la localisation, le chat et les notifications.',
  },
  'Inception-of-Things': {
    kind: 'Kubernetes & GitOps',
    description:
      'Kubernetes de A à Z : un serveur et un worker K3s créés avec Vagrant, trois applis routées par nom d’hôte via un Ingress, puis un cluster K3d où Argo CD déploie les nouvelles versions directement depuis un dépôt Git.',
  },
  'cloud-1': {
    kind: 'Infrastructure as code',
    description:
      'Deux playbooks Ansible déploient un site WordPress conteneurisé sur AWS : l’un crée l’instance EC2, l’autre installe Docker et lance Nginx en HTTPS, WordPress sur PHP-FPM et MariaDB avec des données persistantes.',
  },
  Inception: {
    kind: 'Infrastructure Docker',
    description:
      'Une petite stack façon production, construite de zéro avec Docker Compose : des images écrites à la main pour NGINX (TLS uniquement), WordPress avec PHP-FPM et MariaDB, sur un réseau isolé avec des volumes persistants.',
  },
  ft_irc: {
    kind: 'Serveur réseau en C++98 · équipe de trois',
    description:
      'Un serveur IRC utilisable avec de vrais clients IRC : sockets non bloquants avec poll(), salons protégés par mot de passe, messages privés et commandes d’opérateur. J’ai écrit la couche des commandes et le bot bonus.',
  },
  minishell: {
    kind: 'Shell Unix en C · binôme',
    description:
      'Un shell inspiré de bash, en C, avec un binôme qui a écrit le parseur. J’ai écrit toute l’exécution : processus, pipes, redirections et heredocs, builtins, codes de retour et gestion des signaux.',
  },
  cub3D: {
    kind: 'Moteur de raycasting en C · binôme',
    description:
      'Un labyrinthe 3D à la première personne dans l’esprit de Wolfenstein 3D, dessiné pixel par pixel avec MiniLibX. J’ai écrit le moteur de raycasting : rayons, intersections avec la grille, murs texturés et boucle de rendu.',
  },
  so_long: {
    kind: 'Jeu 2D en C',
    description:
      'Mon premier projet graphique : un jeu vu de dessus où l’on ramasse tous les trésors avant de rejoindre le bateau. Vérification des cartes, sprites et compteur de déplacements, le tout avec MiniLibX.',
  },
  'darkly · snow-crash · UnleashTheBox': {
    kind: 'Sécurité offensive · deux sur trois avec bonus',
    description:
      'S’introduire dans des systèmes volontairement vulnérables : auditer une appli web de simple visiteur jusqu’à administrateur, onze niveaux d’exploitation Linux de l’analyse de binaires à l’injection de code, et la prise de contrôle complète d’une machine.',
  },
  Tokenizer: {
    kind: 'Smart contract',
    description:
      'TOKI42, un token BEP-20 pour un système de récompenses entre pairs : un contrat Solidity basé sur OpenZeppelin, déployé et vérifié sur le testnet de BNB Smart Chain, avec les choix de conception documentés.',
  },
};

/** Same order as the English list. */
export const educationFr = [
  {
    period: '2021 — Aujourd’hui',
    title: 'Développement informatique · Réseau 42',
    school: '1337 Khouribga (UM6P), Maroc → 42 Paris, France',
    text: 'Pédagogie par projets et entre pairs : C et C++, systèmes Unix, réseau, Docker et développement web. Tronc commun terminé à 1337, cursus avancé à 42 Paris.',
  },
  {
    period: '2020 — 2021',
    title: 'Formation en commerce',
    school: 'OFPPT, Maroc',
  },
  {
    period: '2016 — 2019',
    title: 'Licence en études littéraires et culturelles',
    school: 'Université Sultan Moulay Slimane, Maroc',
  },
];

/** Same order as the English list. */
export const languagesFr = [
  { name: 'Arabe', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'Courant' },
  { name: 'Français', level: 'Notions, en progression' },
];

export const skillsFr = {
  titles: {
    'Mobile & desktop': 'Mobile & bureau',
    Databases: 'Bases de données',
    'Systems & more': 'Systèmes & plus',
  } as Record<string, string>,
  items: {
    'REST APIs': 'API REST',
    'Unix processes': 'Processus Unix',
    'Clean Code & SOLID': 'Clean Code et SOLID',
  } as Record<string, string>,
};
