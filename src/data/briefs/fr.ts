import type { BriefText } from './index';

const codeNote = 'Le code est dans un dépôt privé. Je peux le présenter en entretien avec plaisir.';

export const briefsFr: Record<string, BriefText> = {
  ft_transcendence: {
    lead: 'Une plateforme de Pong en ligne réalisée en équipe de cinq à 1337. J’ai pris en charge le backend de l’authentification, du chat en temps réel et des notifications.',
    meta: [
      { label: 'Mon rôle', value: 'Backend : auth, chat, temps réel' },
      { label: 'Équipe', value: '5 développeurs' },
      { label: 'Période', value: 'Août 2023 — Janv. 2024' },
      { label: 'Charge', value: '245 h' },
    ],
    overview: [
      'ft_transcendence est le dernier projet du tronc commun de 42 : une application web full-stack réalisée en équipe, avec une grande liberté de conception tant que les règles du sujet sont respectées.',
      'Nous avons construit une plateforme de Pong en ligne avec des matchs en direct et des invitations, des salons de discussion publics, privés ou protégés par mot de passe avec administrateurs, bannissements et mises en sourdine, des messages privés, des amis, des profils avec historique des matchs et classement, la connexion avec 42 et l’authentification à deux facteurs.',
    ],
    contribution:
      'J’étais le principal contributeur, avec plus de 500 commits, et j’ai écrit les modules auth, utilisateurs, amis et chat du backend NestJS.',
    parts: [
      {
        title: 'Connexion avec 42',
        text: 'Le flux OAuth 2.0 « authorization code » avec l’API de 42, écrit à la main.',
        points: [
          'Le code est échangé contre un jeton d’accès côté serveur, puis le profil 42 est récupéré et le compte créé à la première connexion',
          'La session est un JWT dans un cookie httpOnly, hors de portée des scripts de la page',
          'La déconnexion efface le cookie, passe l’utilisateur hors ligne et oublie ses sockets',
        ],
      },
      {
        title: 'Authentification à deux facteurs',
        text: 'Des codes à usage unique basés sur le temps, compatibles avec toutes les applis d’authentification.',
        points: [
          'Secrets générés et codes vérifiés avec otplib',
          'Secrets chiffrés au repos avec Cryptr (AES-256-GCM), jamais stockés en clair',
          'Activer ou désactiver la 2FA demande un code valide, et tant que la deuxième étape n’est pas validée, chaque route et chaque socket refuse la session',
        ],
      },
      {
        title: 'Un seul guard pour HTTP et WebSocket',
        text: 'Un guard NestJS unique protège les routes REST et les événements Socket.io avec les mêmes règles.',
        points: [
          'Il lit le JWT dans le cookie, sur les requêtes API comme lors de la connexion du socket',
          'Il charge l’utilisateur, impose l’étape 2FA et attache l’utilisateur à la requête',
          'Les erreurs de socket passent par un filtre d’exceptions dédié au lieu de casser la connexion',
        ],
      },
      {
        title: 'Messages privés en temps réel',
        text: 'Une gateway Socket.io dans NestJS, chaque message étant stocké dans PostgreSQL.',
        points: [
          'Chaque utilisateur rejoint une room personnelle, donc un message arrive dans tous ses onglets ouverts',
          'Les messages sont validés (de 1 à 500 caractères), vérifiés contre les blocages, enregistrés avec TypeORM, puis envoyés aux deux utilisateurs',
          'Des routes REST pour la liste des conversations et l’historique de chacune, dans l’ordre',
        ],
      },
      {
        title: 'Présence et notifications',
        text: 'Le statut en ligne en direct, et des événements envoyés au bon utilisateur.',
        points: [
          'Statut suivi par socket : en ligne tant qu’un onglet est connecté, hors ligne quand le dernier se ferme',
          'Une gateway d’émission partagée que tout module peut utiliser pour notifier un utilisateur ; les salons la réutilisent',
          'Demandes d’ami notifiées en temps réel quand elles sont envoyées, acceptées ou annulées',
        ],
      },
      {
        title: 'Comptes, profils et amis',
        text: 'L’inscription et tout ce qui entoure l’utilisateur.',
        points: [
          'Compte créé à partir du profil 42, puis une étape de configuration pour le pseudo, le nom affiché et l’avatar',
          'Validation côté serveur avec des DTO class-validator ; avatars limités au JPEG ou PNG sous une taille maximale, stockés sur le CDN ImageKit',
          'Amis (envoyer, accepter, refuser, annuler, retirer) et blocage, qui masque aussi les messages privés dans les deux sens',
        ],
      },
    ],
    flow: {
      title: 'Le flux de connexion',
      steps: [
        { title: 'Connexion avec 42', text: 'Le backend redirige vers l’intranet de 42, où l’utilisateur autorise l’accès.' },
        { title: 'Retour', text: 'Le code d’autorisation est échangé contre un jeton d’accès et le profil 42 est récupéré.' },
        { title: 'Compte', text: 'Les nouveaux utilisateurs sont créés et envoyés vers la page de configuration ; les autres sont chargés.' },
        { title: 'Session', text: 'Un JWT signé est posé dans un cookie httpOnly, valable 10 heures.' },
        { title: 'Deuxième facteur', text: 'Si la 2FA est activée, la session reste bloquée jusqu’à la saisie d’un code valide.' },
        { title: 'Connecté', text: 'Ensuite, le même guard vérifie chaque appel API et chaque connexion de socket.' },
      ],
    },
    codeNote: 'Le code est dans un dépôt d’équipe privé. Je peux le présenter en entretien avec plaisir.',
  },

  matcha: {
    lead: 'Une appli de rencontre réalisée en binôme à 42 Paris. Les gens trouvent des profils selon la distance, les centres d’intérêt communs et la popularité, puis discutent en temps réel. J’ai développé les comptes et la connexion, les profils et la localisation, le chat et les notifications.',
    meta: [
      { label: 'Mon rôle', value: 'Full-stack : auth, profils, chat' },
      { label: 'Équipe', value: '2 développeurs' },
      { label: 'Période', value: 'Janv. — Févr. 2025' },
      { label: 'Résultat', value: 'Validé avec bonus · 98 h' },
    ],
    overview: [
      'matcha est le projet web de 42 consacré à un site de rencontre. Le sujet interdit les ORM, les bibliothèques de validation et les gestionnaires de comptes tout faits, donc les requêtes, la validation et la logique des comptes sont écrites à la main.',
      'L’appli couvre l’inscription avec vérification de l’e-mail, des profils avec photos et centres d’intérêt, la géolocalisation, des suggestions triées par distance, intérêts communs et popularité, les likes et les matchs, le blocage et le signalement, le chat en temps réel et les notifications.',
    ],
    contribution:
      'J’ai écrit plus de 200 des 238 commits, en full-stack sur mes fonctionnalités, des requêtes Cypher aux écrans React. Mon binôme a développé la navigation entre les profils et la logique de matching.',
    parts: [
      {
        title: 'Comptes et sécurité',
        text: 'Inscription, connexion et récupération de compte, écrites sans bibliothèque de gestion de comptes.',
        points: [
          'Mots de passe hachés avec Argon2, et comptes vérifiés par un lien unique envoyé par e-mail avant la première connexion',
          'La session est un JWT dans un cookie httpOnly et SameSite=Strict, valable une heure',
          'Réinitialisation du mot de passe par un lien signé valable 10 minutes ; le changement d’e-mail demande le mot de passe et se confirme sur la nouvelle adresse',
        ],
      },
      {
        title: 'Connexion avec Google, Discord ou 42',
        text: 'Une connexion OAuth avec trois fournisseurs, construite avec Passport.',
        points: [
          'Les nouveaux utilisateurs sont créés à leur première connexion',
          'Chaque fournisseur aboutit au même cookie de session qu’une connexion classique',
          'Les utilisateurs passent par l’étape de configuration tant que leur profil est incomplet, puis arrivent sur Discover',
        ],
      },
      {
        title: 'Profils, photos et localisation',
        text: 'Tout ce dont un profil a besoin avant de pouvoir être proposé.',
        points: [
          'Une étape de configuration obligatoire : genre, préférences, biographie, centres d’intérêt et photos',
          'Les centres d’intérêt sont des nœuds partagés dans le graphe, donc les personnes qui partagent un intérêt pointent vers le même nœud',
          'Photos limitées au JPEG ou PNG de moins de 5 Mo, stockées sur Cloudinary',
          'Position GPS convertie en ville avec OpenStreetMap et enregistrée comme point spatial Neo4j, avec une position déduite de l’IP si l’utilisateur refuse le GPS',
        ],
      },
      {
        title: 'Chat en temps réel',
        text: 'Une messagerie Socket.io entre personnes qui ont matché.',
        points: [
          'Les connexions socket sont authentifiées avec le cookie de session, et chaque utilisateur a sa propre room',
          'Seuls les utilisateurs qui ont matché peuvent s’écrire, avec des messages de 300 caractères maximum',
          'Les messages sont stockés dans le graphe sous la forme expéditeur → message → destinataire et envoyés aux deux utilisateurs en même temps',
        ],
      },
      {
        title: 'Notifications',
        text: 'Des alertes en direct, conservées pour plus tard.',
        points: [
          'Les nouveaux messages, likes et unlikes créent une notification pour l’autre utilisateur',
          'Les notifications sont stockées comme nœuds du graphe et envoyées en direct via Socket.io',
          'Des routes pour les lister, en supprimer une ou toutes les effacer',
        ],
      },
      {
        title: 'Base de données graphe et validation',
        text: 'Neo4j avec du Cypher écrit à la main, et ma propre validation des entrées.',
        points: [
          'Toutes les requêtes écrites en Cypher avec le driver officiel, sans ORM, comme l’exige le sujet',
          'Un script de seed qui utilise Faker pour créer 500 profils réalistes avec centres d’intérêt, photos et positions',
          'Mes propres validateurs pour les mots de passe, e-mails, pseudos, noms, âge, biographie et centres d’intérêt, à la place d’express-validator',
        ],
      },
    ],
    flow: {
      title: 'Le trajet d’un message',
      steps: [
        { title: 'Envoi', text: 'Le client émet le message sur son socket, déjà authentifié par le cookie de session.' },
        { title: 'Vérification', text: 'Le serveur refuse les messages vides ou trop longs et vérifie que les deux utilisateurs ont matché.' },
        { title: 'Stockage', text: 'Le message devient un nœud relié à l’expéditeur et au destinataire dans Neo4j.' },
        { title: 'Diffusion', text: 'Il est envoyé dans les rooms des deux utilisateurs, donc chaque onglet ouvert se met à jour immédiatement.' },
        { title: 'Notification', text: 'Une notification est enregistrée pour le destinataire et lui est envoyée en direct.' },
      ],
    },
    codeLabels: ['Voir le code'],
    shotAlts: [
      'Suggestion de profil avec distance, centres d’intérêt et bouton like',
      'Profil d’un utilisateur avec photos, informations, biographie et centres d’intérêt',
      'Filtres par âge, popularité, distance et tags communs',
      'Configuration du profil : genre, biographie, centres d’intérêt, photos et position',
      'Page de connexion avec les boutons Discord, Google et 42',
      'Formulaire de création de compte',
    ],
  },

  'inception-of-things': {
    lead: 'Kubernetes de A à Z, en solo : un cluster K3s de deux nœuds sur des machines virtuelles, des applis routées par un Ingress, puis un pipeline GitOps où Argo CD déploie chaque modification poussée sur GitHub.',
    meta: [
      { label: 'Type', value: 'Projet solo' },
      { label: 'Thème', value: 'Kubernetes & GitOps' },
      { label: 'Validé', value: 'Oct. 2025' },
      { label: 'Charge', value: '200 h' },
    ],
    overview: [
      'Inception-of-Things est l’introduction de 42 à Kubernetes, du point de vue d’un développeur, en trois parties : un cluster K3s sur des machines virtuelles, des applications derrière un Ingress, et le déploiement continu avec Argo CD.',
      'Chaque partie se lance de zéro avec une seule commande, vagrant up ou un script d’installation, sans aucune étape manuelle.',
    ],
    parts: [
      {
        title: 'Partie 1 · K3s sur deux machines virtuelles',
        text: 'Un cluster de deux nœuds créé de zéro avec Vagrant et VirtualBox.',
        points: [
          'Deux VM Alpine Linux sur un réseau privé : l’une fait tourner K3s en serveur, l’autre en agent',
          'Le serveur partage son jeton via le dossier synchronisé de Vagrant, donc le worker rejoint le cluster tout seul',
          'Flannel est fixé sur l’interface du réseau privé pour que le trafic des pods circule entre les deux machines',
        ],
      },
      {
        title: 'Partie 2 · Trois applis derrière un Ingress',
        text: 'Un nœud K3s qui sert trois applis web, routées par nom d’hôte.',
        points: [
          'Trois petites applis web empaquetées en images nginx et publiées sur Docker Hub',
          'Un Deployment et un Service pour chaque appli, avec trois réplicas pour la deuxième',
          'Les règles d’Ingress envoient app1.com et app2.com vers leurs applis, et tout autre hôte vers app3',
        ],
      },
      {
        title: 'Partie 3 · GitOps avec K3d et Argo CD',
        text: 'Un cluster dans Docker qui se déploie lui-même depuis un dépôt Git.',
        points: [
          'Un script installe Docker, kubectl, K3d et la CLI Argo CD, puis crée le cluster avec ses redirections de ports',
          'Argo CD tourne dans son propre namespace et surveille un dépôt public de manifestes avec synchronisation automatique',
          'L’appli vit dans un namespace dev : pousser un nouveau tag d’image, de v1 à v2, la redéploie toute seule',
        ],
      },
      {
        title: 'Un guide écrit',
        text: 'Le dépôt sert aussi de notes sur les concepts derrière chaque partie.',
        points: [
          'Les composants du plan de contrôle et des workers, et ce que K3s change par rapport à Kubernetes standard',
          'Pods, Deployments, Services et Ingress, et comment le trafic atteint un conteneur',
          'K3d, stockage et configuration, Argo CD, et les commandes kubectl que j’ai le plus utilisées',
        ],
      },
    ],
    flow: {
      title: 'Comment se fait un déploiement',
      steps: [
        { title: 'Commit', text: 'Un nouveau tag d’image est poussé dans le dépôt de manifestes sur GitHub.' },
        { title: 'Détection', text: 'Argo CD, qui tourne dans le cluster, voit que le cluster ne correspond plus à Git.' },
        { title: 'Synchronisation', text: 'Avec la synchronisation automatique, il applique les nouveaux manifestes dans le namespace dev.' },
        { title: 'Déploiement', text: 'Kubernetes remplace le pod en cours par un pod sur la nouvelle version.' },
        { title: 'En ligne', text: 'La nouvelle version répond sur le port exposé, sans une seule commande kubectl manuelle.' },
      ],
    },
    codeLabels: ['Mise en place du cluster', 'Dépôt de manifestes'],
  },

  'cloud-1': {
    lead: 'Le déploiement automatisé d’un site WordPress sur AWS : Ansible crée le serveur, installe Docker et lance Nginx en HTTPS, WordPress et MariaDB, prêts à l’emploi sans la moindre étape manuelle.',
    meta: [
      { label: 'Mon rôle', value: 'Ansible, conteneurs, déploiement' },
      { label: 'Équipe', value: '2 développeurs' },
      { label: 'Validé', value: 'Avr. 2025' },
      { label: 'Charge', value: '100 h' },
    ],
    overview: [
      'cloud-1 reprend le projet Inception, une stack WordPress dans Docker, et la déplace sur un vrai serveur cloud avec de l’automatisation. Le déploiement doit se faire sans étape manuelle, et le site doit garder ses données et redémarrer tout seul après un reboot.',
      'Je l’ai automatisé avec Ansible : un playbook crée l’instance EC2, un second la configure et lance les conteneurs.',
    ],
    contribution:
      'J’ai écrit 50 des 56 commits : la configuration du serveur, les conteneurs et le déploiement. Mon binôme a travaillé avec moi sur le playbook de création de l’instance EC2.',
    parts: [
      {
        title: 'Provisionnement sur AWS',
        text: 'Un playbook Ansible qui crée le serveur lui-même, construit avec mon binôme.',
        points: [
          'Il crée une instance EC2 avec sa paire de clés, son groupe de sécurité, son image et sa région, tirés de variables',
          'Il attend que SSH réponde, puis écrit la nouvelle IP publique dans l’inventaire pour le playbook suivant',
        ],
      },
      {
        title: 'Configuration du serveur avec des rôles',
        text: 'Cinq rôles Ansible qui transforment un serveur Ubuntu vierge en site opérationnel.',
        points: [
          'common installe Docker Engine et le plugin Compose depuis le dépôt APT signé de Docker',
          'database et wordpress envoient les fichiers de build de chaque service et créent les dossiers de données sur l’hôte',
          'deploy construit et lance la stack, puis nginx pousse la configuration finale dans le conteneur et le recharge',
        ],
      },
      {
        title: 'Trois conteneurs',
        text: 'Nginx, WordPress et MariaDB avec Docker Compose, chacun dans son conteneur.',
        points: [
          'Nginx est le seul point d’entrée, sur les ports 80 et 443, et transmet les requêtes PHP au PHP-FPM de WordPress via FastCGI',
          'La base de données et les fichiers WordPress sont stockés sur l’hôte, donc les données survivent aux reconstructions et aux redémarrages',
          'Chaque conteneur redémarre automatiquement au démarrage du serveur',
        ],
      },
      {
        title: 'HTTPS et configuration de WordPress',
        text: 'Un site prêt dès que les conteneurs démarrent.',
        points: [
          'Un certificat TLS auto-signé généré avec OpenSSL à la construction de l’image Nginx, et tout le trafic HTTP redirigé vers HTTPS',
          'WordPress installé et configuré par un script WP-CLI : base de données, un compte administrateur et un compte éditeur, HTTPS forcé pour l’administration',
          'Le script lit l’IP publique du serveur depuis le service de métadonnées EC2, donc l’URL du site est juste sur chaque nouvelle instance',
        ],
      },
    ],
    flow: {
      title: 'De zéro à un site en ligne',
      steps: [
        { title: 'Création', text: 'Le premier playbook crée une instance EC2 sur AWS et attend SSH.' },
        { title: 'Inventaire', text: 'Son IP publique est inscrite dans l’inventaire Ansible.' },
        { title: 'Configuration', text: 'Le second playbook installe Docker et copie la stack sur le serveur.' },
        { title: 'Démarrage', text: 'Docker Compose construit et lance Nginx, WordPress et MariaDB.' },
        { title: 'En ligne', text: 'WordPress se configure tout seul et le site répond en HTTPS.' },
      ],
    },
  },

  ft_irc: {
    lead: 'Un serveur IRC en C++98 auquel de vrais clients IRC peuvent se connecter, réalisé en équipe de trois. J’ai écrit la couche des commandes : parsing, commandes de salons et de messages, réponses d’erreur et bot bonus.',
    meta: [
      { label: 'Mon rôle', value: 'Commandes, salons, bot' },
      { label: 'Équipe', value: '3 développeurs' },
      { label: 'Période', value: 'Févr. — Mars 2023' },
      { label: 'Charge', value: '175 h' },
    ],
    overview: [
      'ft_irc est le projet réseau de 42 : écrire un serveur IRC en C++98, sans bibliothèque externe, utilisable avec un vrai client IRC. Un seul processus gère toutes les connexions avec des sockets non bloquants et une seule boucle poll().',
      'Les utilisateurs s’enregistrent avec le mot de passe du serveur, choisissent un pseudo, rejoignent des salons, discutent en public ou en privé, et les opérateurs de salon peuvent changer le sujet, modifier les modes et exclure des membres.',
    ],
    contribution:
      'J’ai fait environ 110 des 232 commits, le plus de l’équipe. Mes deux coéquipiers ont construit le cœur sockets et poll() et la réception des données.',
    parts: [
      {
        title: 'Démarrage et enregistrement',
        text: 'La première chose que voit un client.',
        points: [
          'Vérifie ./ircserv <port> <mot de passe> : le port doit être numérique, et les ports réservés de 0 à 1023 sont refusés',
          'Enregistrement avec PASS et USER, avec l’erreur 464 quand le mot de passe est faux',
        ],
      },
      {
        title: 'Parsing des commandes',
        text: 'Transformer les lignes brutes du socket en commandes.',
        points: [
          'Découpe chaque ligne en commande et paramètres, y compris le texte final après les deux-points, même s’il en contient d’autres',
          'Répond avec les erreurs numériques d’IRC : paramètres manquants, nom de salon invalide, absent du salon, droits d’opérateur nécessaires',
          'Testé avec un vrai client, LimeChat, et des sessions netcat brutes',
        ],
      },
      {
        title: 'Salons et messages',
        text: 'Les commandes qu’on utilise tout le temps.',
        points: [
          'JOIN sur plusieurs salons à la fois avec un mot de passe par salon, comme JOIN #a,#b cle1,cle2',
          'PART, QUIT avec un message d’au revoir, PRIVMSG et NOTICE vers des utilisateurs ou des salons, et LIST de tous les salons',
        ],
      },
      {
        title: 'Opérateurs et bot bonus',
        text: 'La modération, et un petit bot intégré au serveur.',
        points: [
          'TOPIC et KICK, réservés aux opérateurs du salon ; KICK retrouve sa cible dans une map d’utilisateurs indexée par pseudo',
          'YIRC_BoT : un menu d’aide avec des exemples de commandes, le nombre de salons ouverts, et l’accès à un salon au hasard',
          'Segfaults et fuites mémoire traqués avec Valgrind, et fonctionnalités C++11 retirées pour rester en C++98',
        ],
      },
    ],
    flow: {
      title: 'Ce qui se passe sur un JOIN',
      steps: [
        { title: 'Lecture', text: 'La boucle poll() transmet au parseur une ligne comme JOIN #a,#b cle1,cle2.' },
        { title: 'Découpage', text: 'La liste des salons et celle des clés sont découpées sur les virgules et associées.' },
        { title: 'Validation', text: 'Chaque nom doit commencer par #, sinon le client reçoit l’erreur 476, masque de salon invalide.' },
        { title: 'Rejoindre ou créer', text: 'Un salon existant vérifie son mot de passe avant d’ajouter l’utilisateur ; un nouveau est créé avec cette clé.' },
        { title: 'Réponse', text: 'L’utilisateur reçoit la confirmation et la liste des membres.' },
      ],
    },
    codeLabels: ['Voir le code'],
  },

  minishell: {
    lead: 'Un petit bash, écrit en C en binôme. Mon binôme a parsé la ligne de commande ; j’ai construit tout ce qui l’exécute : processus, pipes, redirections, heredocs, builtins et signaux.',
    meta: [
      { label: 'Mon rôle', value: 'Exécution : processus, pipes, builtins' },
      { label: 'Équipe', value: '2 développeurs' },
      { label: 'Validé', value: 'Juil. 2022' },
      { label: 'Charge', value: '210 h' },
    ],
    overview: [
      'minishell est le projet de 42 où l’on écrit son propre shell, sur le modèle de bash : une invite avec historique, des programmes trouvés via le PATH, les guillemets et l’expansion des variables, les pipes, les redirections, les heredocs, des builtins, les codes de retour et les raccourcis clavier habituels.',
      'Seuls readline et une courte liste d’appels système sont autorisés, donc tout est écrit à la main en C, du parsing d’une ligne de commande au branchement des descripteurs de fichiers d’un pipeline.',
    ],
    contribution:
      'Nous avons partagé le travail clairement : mon binôme a écrit le tokenizer, les vérifications de syntaxe et la gestion des guillemets, et j’ai écrit la partie exécution, 27 fichiers et environ 2 100 lignes de C.',
    parts: [
      {
        title: 'Exécuter les commandes',
        text: 'D’une commande parsée à un processus qui tourne.',
        points: [
          'Trouve les programmes via le PATH avec access(), et répond command not found avec le code de retour 127',
          'Fork, rebranche les descripteurs de fichiers avec dup2, lance execve et lit le code de retour, donc $? est toujours juste',
          'Les builtins comme cd, export et exit s’exécutent dans le shell lui-même, pour pouvoir modifier son état',
        ],
      },
      {
        title: 'Pipes',
        text: 'Des pipelines de n’importe quelle longueur, comme ls | grep .c | wc -l.',
        points: [
          'Un pipe par liaison, chaque commande dans son propre processus enfant avec son entrée et sa sortie rebranchées',
          'Les extrémités inutiles des pipes sont fermées dans chaque processus, donc chaque commande voit la fin de son entrée et le pipeline se termine',
          'Le shell attend tout le pipeline avant de réafficher l’invite',
        ],
      },
      {
        title: 'Redirections et heredoc',
        text: 'Des fichiers et du texte comme entrée ou sortie d’une commande.',
        points: [
          '< pour lire un fichier, > pour écraser et >> pour ajouter, ouverts avec les bons flags',
          'Le heredoc (<<) collecte les lignes jusqu’au délimiteur dans un fichier temporaire, avec sa propre gestion de Ctrl-C pour l’annuler',
        ],
      },
      {
        title: 'Builtins',
        text: 'Les commandes qu’un shell doit exécuter lui-même.',
        points: [
          'echo avec -n, cd (vers le dossier personnel sans argument), pwd, export, unset, env et exit',
          'export avec ou sans valeur, et export seul liste les variables sous la forme declare -x',
          'exit vérifie son argument et renvoie 255 si ce n’est pas un nombre, comme bash',
        ],
      },
      {
        title: 'Invite, environnement et signaux',
        text: 'Ce qu’on ne remarque que quand ça ne marche pas.',
        points: [
          'Une invite readline avec historique',
          'Ctrl-C affiche une nouvelle invite, Ctrl-\\ est ignoré et Ctrl-D quitte, comme dans bash',
          'L’environnement est copié au démarrage dans une liste propre au shell, que modifient export et unset',
        ],
      },
    ],
    flow: {
      title: 'Dans un pipeline',
      steps: [
        { title: 'Parsing', text: 'Pour ls | grep .c > out.txt, le parseur de mon binôme renvoie deux commandes, la redirection étant rattachée à la seconde.' },
        { title: 'Plomberie', text: 'Un pipe est créé pour les relier.' },
        { title: 'Fork', text: 'Chaque commande a son propre enfant : ls écrit dans le pipe, grep y lit.' },
        { title: 'Redirection', text: 'out.txt est ouvert, vidé, et devient la sortie standard de grep.' },
        { title: 'Exécution', text: 'Chaque enfant trouve son programme via le PATH et se remplace par lui avec execve.' },
        { title: 'Attente', text: 'Le shell attend les deux, enregistre le code de retour dans $? et affiche une nouvelle invite.' },
      ],
    },
    codeLabels: ['Voir le code'],
  },

  cub3d: {
    lead: 'Un labyrinthe 3D à la première personne en C, dans l’esprit de Wolfenstein 3D, réalisé en binôme. J’ai écrit le moteur de raycasting : un rayon par colonne d’écran, les murs trouvés sur la grille, et des murs texturés dessinés pixel par pixel.',
    meta: [
      { label: 'Mon rôle', value: 'Raycasting et rendu' },
      { label: 'Équipe', value: '2 développeurs' },
      { label: 'Validé', value: 'Oct. 2022' },
      { label: 'Résultat', value: 'Validé avec bonus · 280 h' },
    ],
    demoCaption:
      'La version bonus en action, avec la mini-carte en haut à gauche. Enregistrée sous Linux avec des déplacements réduits pour une capture fluide.',
    overview: [
      'cub3D est le projet graphique de 42 : afficher un labyrinthe à la première personne à partir d’une carte 2D, en C, avec seulement la bibliothèque graphique MiniLibX. Pas de moteur 3D ni de shader GPU : chaque image est calculée par le processeur.',
      'Le programme lit un fichier .cub contenant les quatre textures de murs, les couleurs du sol et du plafond et la carte, vérifie que la carte est fermée, puis permet de s’y déplacer au clavier. Le bonus ajoute une mini-carte.',
    ],
    contribution:
      'Les en-têtes 42 des fichiers montrent la répartition : j’ai écrit le lancer de rayons, le texturage et le rendu des images ; mon binôme a écrit le parseur de carte, les calculs de projection et le dessin de la mini-carte.',
    parts: [
      {
        title: 'Lancer les rayons',
        text: 'Un rayon pour chaque colonne de l’écran.',
        points: [
          '1 080 rayons par image, répartis sur un champ de vision de 60° autour de la direction du joueur',
          'Les angles restent dans un tour complet, et la direction de chaque rayon (haut ou bas, gauche ou droite) décide comment il parcourt la grille',
        ],
      },
      {
        title: 'Intersections avec la grille',
        text: 'Trouver le premier mur touché par un rayon sans tester chaque pixel.',
        points: [
          'Intersections horizontales : la première ligne de la grille croisée par le rayon, puis des sauts d’une case de 64 unités',
          'Combinées aux intersections verticales, l’intersection la plus proche donne la distance du mur et la face touchée',
        ],
      },
      {
        title: 'Murs texturés',
        text: 'Quatre textures, choisies selon la face du mur touchée par le rayon.',
        points: [
          'Une texture XPM de 64×64 par orientation, choisie selon la face touchée et la direction du rayon',
          'Les coordonnées de texture viennent du point d’impact exact et de la position dans la tranche de mur, pour que les textures s’étirent correctement avec la distance',
          'Plafond et sol remplis avec les couleurs du fichier de carte',
        ],
      },
      {
        title: 'Images et entrées',
        text: 'La boucle qui transforme les touches en images.',
        points: [
          'La position du joueur est mise à jour avec vérification des murs avant chaque image',
          'Chaque image est dessinée pixel par pixel dans une image hors écran, puis affichée en un seul appel pour éviter le scintillement',
          'La fenêtre MiniLibX et ses hooks clavier pour avancer, tourner et quitter',
        ],
      },
    ],
    flow: {
      title: 'Comment une image est dessinée',
      steps: [
        { title: 'Entrée', text: 'Une touche déplace ou fait tourner le joueur, sauf si un mur bloque le passage.' },
        { title: 'Lancer', text: '1 080 rayons partent du joueur sur un champ de vision de 60°.' },
        { title: 'Impact', text: 'Chaque rayon avance de ligne en ligne de la grille jusqu’à toucher un mur.' },
        { title: 'Projection', text: 'La distance, corrigée de l’effet fish-eye, donne la hauteur de la tranche de mur de cette colonne.' },
        { title: 'Texture', text: 'La tranche est remplie avec la bonne texture, avec le plafond et le sol au-dessus et en dessous.' },
        { title: 'Affichage', text: 'L’image terminée est envoyée à la fenêtre en un seul appel.' },
      ],
    },
    codeNote,
  },

  so_long: {
    lead: 'Un petit jeu 2D en C avec MiniLibX, mon premier projet graphique à 1337 : ramasser tous les trésors de la carte, puis rejoindre le bateau pour s’échapper.',
    meta: [
      { label: 'Type', value: 'Projet solo' },
      { label: 'Thème', value: 'Jeu 2D en C' },
      { label: 'Validé', value: 'Mars 2022' },
      { label: 'Charge', value: '60 h' },
    ],
    demoCaption: 'Enregistré sous macOS en 2022, pendant que je travaillais sur le projet.',
    overview: [
      'so_long est le premier projet graphique du tronc commun de 42 : un jeu 2D vu de dessus, dessiné avec MiniLibX à partir d’une carte texte, où le joueur ramasse tous les objets avant de rejoindre la sortie.',
      'Les cartes sont des fichiers .ber composés de murs, de sol, d’objets à ramasser, de sorties et d’une position de départ, et le jeu doit refuser toute carte qui ne respecte pas les règles.',
    ],
    parts: [
      {
        title: 'Charger et vérifier la carte',
        text: 'Les cartes invalides sont refusées avec une erreur claire.',
        points: [
          'Lit le fichier .ber ligne par ligne avec mon propre get_next_line',
          'Vérifie l’extension, que la carte est rectangulaire et fermée par des murs, et qu’elle a un départ, une sortie et au moins un objet à ramasser',
        ],
      },
      {
        title: 'Dessiner le monde',
        text: 'Une fenêtre à la taille de la carte, dessinée case par case.',
        points: [
          'La taille de la fenêtre vient de la carte, une case par cellule',
          'Des sprites XPM pour les murs, le sol, le trésor, le bateau et le joueur',
        ],
      },
      {
        title: 'Gameplay',
        text: 'Des règles simples, appliquées à chaque touche.',
        points: [
          'W, A, S et D déplacent le joueur, et les murs bloquent le passage',
          'Il faut ramasser tous les trésors avant que le bateau permette de partir',
          'Le nombre de déplacements s’affiche dans le terminal à chaque pas, et fermer la fenêtre quitte proprement',
        ],
      },
    ],
    flow: {
      title: 'Ce qui se passe à chaque touche',
      steps: [
        { title: 'Touche', text: 'W, A, S ou D demande un déplacement d’une case.' },
        { title: 'Vérification', text: 'Si la case suivante est un mur, rien ne se passe.' },
        { title: 'Ramassage', text: 'Un trésor sur cette case est ramassé et compté.' },
        { title: 'Sortie', text: 'Sur le bateau, la partie ne se termine que si tous les trésors ont été ramassés.' },
        { title: 'Affichage', text: 'La carte est redessinée et le compteur de déplacements s’affiche dans le terminal.' },
      ],
    },
    codeLabels: ['Voir le code'],
  },
};
