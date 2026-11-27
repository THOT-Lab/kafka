// Généré par outils/rapport-vers-module.mjs depuis reports/Entreprise création vie fermeture.md — ne pas éditer à la main.
KAFKA.register({
 "id": "entreprise",
 "numero": "1",
 "titre": "L'entreprise",
 "sousTitre": "Création · Vie · Fermeture",
 "statut": "publie",
 "these": "L'entrepreneur seul finance les incohérences de ses registres",
 "intro": [
  "En 2026, créer une société d'une personne en France reste rapide et bon marché par rapport à l'Allemagne ou aux Pays-Bas : pas de notaire, 1 € de capital, environ **230 € de frais réglementés** et une à trois semaines jusqu'au Kbis. Les difficultés apparaissent ensuite. Elles ne viennent pas surtout de contradictions entre textes, mais de quatre mécanismes qui se répètent de la création à la fermeture. D'abord, la loi place dans l'acte constitutif des données de simple contact : l'adresse du siège figure dans les statuts, si bien qu'un déménagement d'un arrondissement à l'autre coûte **300 à 600 € et plusieurs semaines**, alors qu'il est gratuit pour un particulier. Ensuite, des obligations « avec soi-même » ou en double : l'associé unique approuve les comptes que le président (lui-même) a établis, déclare comme bénéficiaire effectif la personne déjà inscrite au registre, et paie **deux annonces légales** pour informer des créanciers à la dissolution puis à la clôture. Troisième mécanisme, des obligations de fait créées par l'outil ou par le canal, et non par la loi : aucun texte n'impose d'expert-comptable, mais la liasse d'impôt sur les sociétés passe par un canal réservé à des intermédiaires, et la facturation électronique passe par des plateformes privées. Enfin, un guichet unique qui a le monopole du dépôt sans répondre du dossier : l'INPI se dit « opérateur », les greffes, l'URSSAF et l'INSEE décident, et l'usager paie parfois pour corriger l'erreur d'un autre. La « boucle SIRET / compte bancaire » dénoncée par l'auteur du projet est en droit une séquence. Elle ne devient une boucle réelle que dans un cas étroit, quand toutes les banques refusent le dépôt de capital : le droit au compte exige alors un Kbis qu'on ne peut obtenir sans ce dépôt. Les boucles les plus graves se trouvent à la fermeture, où des radiations impossibles privent des entrepreneurs de leurs minima sociaux. La CFE n'est pas un mythe mais un problème de lisibilité : trois décideurs, une base calculée sur l'année N-2, un avis jamais envoyé. Face au Royaume-Uni (création à 100 £, radiation à 13 £), la France se distingue par l'annonce légale payante, la taxe locale due sans bénéfice et le traitement de l'adresse comme modification statutaire. Les corrections les plus rentables sont modestes : sortir l'adresse des statuts, supprimer l'annonce quand le registre publie déjà, fournir un canal fiscal gratuit et rendre le guichet responsable du dossier de bout en bout."
 ],
 "lecture": [
  "**Comment lire ce rapport.** Chaque chapitre s'ouvre par une synthèse courte ; les sous-parties donnent le détail. Chaque fait porte le marqueur de fiabilité des notes de recherche :\n**[vérifié]** : lu dans la source primaire (texte officiel, page administrative, témoignage publié sur Services Publics+) ;\n**[à recontrôler]** : source primaire repérée mais lue par un outil automatique ou par extrait, à relire mot à mot avant publication ;\n**[secondaire]** : guide privé, cabinet, presse ou tiers rapportant la source ;\n**[non vérifié]** : extrait de moteur de recherche ou connaissance générale, à ne pas publier sans contrôle ;\n**[analyse]** : inférence des chercheurs ou de la synthèse, pas un fait sourcé.\nUne méthode limite l'ensemble : pendant la recherche, plusieurs pages de Légifrance, de justice.fr (en maintenance) et d'entreprendre.service-public (erreurs 404) n'ont pas pu être lues en entier. Beaucoup de numéros d'articles sont donc connus par des sources secondaires. Toutes les citations entre guillemets figurent mot pour mot dans les notes. Le rapport distingue ce qui relève de la **loi**, de l'**outil informatique**, de la **pratique des banques** et de celle des **prestataires**."
 ],
 "chiffres": [
  {
   "valeur": "10 %",
   "libelle": "seulement des entreprises jugent les normes « cohérentes les unes avec les autres ».",
   "source": "Sénat, consultation d'avril 2023 (783 réponses) · vérifié",
   "url": "https://www.senat.fr/rap/r22-743/r22-7431.pdf"
  },
  {
   "valeur": "0 € / 192 €",
   "libelle": "pour mettre à jour son adresse après un renommage de rue par la commune : gratuit pour un particulier, payant pour une société.",
   "source": "Question écrite AN n° 7107, 2023, retirée sans réponse · vérifié",
   "url": "https://www.assemblee-nationale.fr/dyn/16/questions/QANR5L16QE7107"
  },
  {
   "valeur": "13,5 %",
   "libelle": "des dossiers de création déposés sur le guichet unique finissent en rejet définitif.",
   "source": "Réponse à la question écrite n° 3284, JO du 17 juin 2025 · à recontrôler",
   "url": "https://questions.assemblee-nationale.fr/q17/17-3284QE.htm"
  },
  {
   "valeur": "+88,8 %",
   "libelle": "de radiations d'office par les greffes en 2025 (83 597) : des sociétés effacées sans avoir été liquidées.",
   "source": "Infogreffe, bilan 2025 · secondaire",
   "url": "https://www.infogreffe.fr/actualites/2025---une-annee-dominee-par-les-difficultes-des-entreprises"
  },
  {
   "valeur": "100 £ / 13 £",
   "libelle": "pour créer, puis fermer volontairement une société au Royaume-Uni, en ligne. Le changement de siège y est gratuit.",
   "source": "Companies House, barème 2026 · vérifié",
   "url": "https://www.gov.uk/government/publications/companies-house-fees/companies-house-fees"
  }
 ],
 "ideesForces": [
  {
   "titre": "Les boucles ne viennent pas surtout de la loi, mais de l'outil et des organismes.",
   "texte": "En droit, créer une société est une chaîne d'étapes. La loi produit surtout de la **disproportion** ; ce sont le guichet unique, les registres non synchronisés et les renvois entre INPI, greffe et URSSAF qui produisent les **boucles**.",
   "chapitres": [
    "boucles",
    "typologie"
   ]
  },
  {
   "titre": "« Pas de SIRET sans banque, pas de banque sans SIRET » : une boucle de fait étroite.",
   "texte": "La loi n'exige pas de SIREN pour ouvrir un compte : les banques ouvrent un compte « société en formation ». La boucle devient réelle seulement si toutes les banques refusent le dépôt de capital : le recours au droit au compte exige alors un Kbis, et seul le notaire permet d'en sortir.",
   "chapitres": [
    "boucles",
    "creation"
   ]
  },
  {
   "titre": "Le guichet unique a le monopole du dépôt, mais personne n'y décide.",
   "texte": "L'État le dit stable ; les usagers décrivent des rejets, des dossiers mal aiguillés impossibles à annuler et des renvois entre l'INPI, les greffes et l'URSSAF.",
   "chapitres": [
    "guichet",
    "voix"
   ]
  },
  {
   "titre": "La société d'une personne paie un droit conçu pour d'autres.",
   "texte": "L'associé unique s'approuve lui-même ses comptes, une adresse est une clause des statuts, le bénéficiaire effectif est déjà connu du registre : des formalités pensées pour protéger des associés ou des tiers, facturées à celui qui est seul.",
   "chapitres": [
    "vie-juridique",
    "fermeture"
   ]
  },
  {
   "titre": "L'expert-comptable n'est obligatoire nulle part, mais le canal l'impose.",
   "texte": "La liasse fiscale passe par un canal réservé aux intermédiaires ; la facturation électronique reproduit le schéma avec des plateformes privées. L'obligation vient de l'outil, pas de la norme.",
   "chapitres": [
    "comptable"
   ]
  },
  {
   "titre": "La CFE est lisible une fois reconstituée — mais rien ne la reconstitue pour l'entrepreneur.",
   "texte": "Trois décideurs, une base calculée sur l'année N-2, un avis jamais envoyé par courrier, une exonération qui dépend d'un formulaire que personne ne signale, et une année entière due à la fermeture.",
   "chapitres": [
    "cfe"
   ]
  },
  {
   "titre": "Fermer coûte plus d'étapes que créer, et peut se révéler impossible.",
   "texte": "Deux annonces, deux formalités, pas de procédure simplifiée pour une société d'une personne, des radiations impossibles dans l'outil pendant que les cotisations courent.",
   "chapitres": [
    "fermeture"
   ]
  },
  {
   "titre": "La France n'est pas la plus lourde à l'entrée ; elle est seule à faire payer la publicité et l'adresse.",
   "texte": "L'Allemagne et les Pays-Bas imposent un notaire. Mais la France est seule, dans l'échantillon, à exiger une annonce payante dans un journal, une taxe locale sans bénéfice et une modification des statuts pour un changement d'adresse.",
   "chapitres": [
    "international"
   ]
  }
 ],
 "parcours": {
  "intro": [
   "Cette carte suit la vie d'une **SASU à associé unique**, de la création à la radiation. Chaque étape indique l'organisme, le coût et le délai quand les notes les donnent, la base légale et son degré de fiabilité. Elle liste aussi les étapes qu'elle **requiert**. Les différences de la micro-entreprise sont signalées dans les notes des étapes : pas de capital, pas de statuts, pas d'annonce légale ni de bénéficiaires effectifs, une seule déclaration de cessation.",
   "Les **boucles** relient des étapes qui semblent se bloquer mutuellement. Chacune reçoit un verdict : **réelle** quand les textes ou les outils officiels créent un vrai cycle, **de fait** quand aucun texte ne lie les étapes mais que la pratique, les bugs ou les banques en créent un, **mythe** quand une simple suite d'étapes est perçue comme un cercle. Les coûts sont ceux de 2026 et viennent souvent de guides privés qui se contredisent. Les étiquettes de fiabilité reprennent celles des notes de recherche, sans nouvelle vérification."
  ],
  "phases": [
   {
    "id": "creation",
    "titre": "Créer",
    "texte": "De la rédaction des statuts au Kbis et au déblocage des fonds : une chaîne critique où la banque intervient deux fois et où le guichet unique de l'INPI est le passage obligé."
   },
   {
    "id": "vie",
    "titre": "Faire vivre",
    "texte": "Des obligations récurrentes réparties sur au moins quatre portails, dont plusieurs consistent pour l'associé unique à se déclarer ou s'approuver lui-même."
   },
   {
    "id": "fermeture",
    "titre": "Fermer",
    "texte": "Deux temps (dissolution puis clôture de la liquidation), deux annonces, deux passages au guichet unique, et des obligations qui continuent tant que la radiation n'est pas inscrite."
   }
  ],
  "etapes": [
   {
    "id": "c-statuts",
    "phase": "creation",
    "titre": "Rédiger le projet de statuts",
    "organisme": "associé unique (éventuellement avocat ou notaire)",
    "cout": "0 à plusieurs centaines d'€",
    "delai": "variable",
    "fiabilite": "secondaire",
    "depend": [],
    "note": "Choix de la forme et de la dénomination. Le projet de statuts est exigé par la banque pour le dépôt du capital. Micro-entreprise : pas de statuts."
   },
   {
    "id": "c-siege",
    "phase": "creation",
    "titre": "Justifier l'adresse du siège",
    "organisme": "bailleur ou domiciliataire",
    "delai": "variable",
    "base": "C. com., art. R123-166-1 à R123-171",
    "baseUrl": "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000020055522/",
    "fiabilite": "non vérifié",
    "depend": [
     "c-statuts"
    ],
    "note": "Bail, attestation d'hébergement ou contrat de domiciliation. Les banques demandent un justificatif de moins de 3 mois. C'est aussi la seule étape préalable commune avec la micro-entreprise.",
    "alerte": "Le choix du lieu de domiciliation fixe plus tard la base minimum et le taux de CFE : le montant de l'impôt dépend d'un choix contractuel sans lien avec l'activité."
   },
   {
    "id": "c-depot-capital",
    "phase": "creation",
    "titre": "Déposer le capital",
    "organisme": "banque, néobanque ou notaire",
    "cout": "69 à 150 € HT en ligne (2026)",
    "delai": "12 à 72 h en ligne",
    "base": "C. com., art. R223-3 (SARL) ; SAS : L227-1 renvoyant à L225-3 et R225-6",
    "baseUrl": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006260329",
    "fiabilite": "à recontrôler",
    "depend": [
     "c-statuts",
     "c-siege"
    ],
    "note": "Compte bloqué au nom de la « société en formation », ouvert sur projet de statuts, pièce d'identité et justificatif de siège. Le dépositaire délivre un certificat sans lequel le greffe refuse l'immatriculation. Micro-entreprise : aucune étape de capital.",
    "alerte": "Norme morte : R223-3 cite toujours la Caisse des dépôts comme dépositaire, alors qu'elle n'accepte plus de dépôts de capital depuis le 1er juin 2021."
   },
   {
    "id": "c-signature",
    "phase": "creation",
    "titre": "Signer les statuts définitifs",
    "organisme": "associé unique",
    "base": "C. com., art. R223-3",
    "baseUrl": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006260329",
    "fiabilite": "à recontrôler",
    "depend": [
     "c-depot-capital"
    ],
    "note": "Les statuts doivent mentionner la libération et le dépôt des fonds : ils ne peuvent être signés qu'une fois le certificat du dépositaire obtenu."
   },
   {
    "id": "c-dirigeant",
    "phase": "creation",
    "titre": "Nommer le président",
    "organisme": "associé unique",
    "cout": "0 €",
    "fiabilite": "non vérifié",
    "depend": [
     "c-signature"
    ],
    "note": "Nomination du dirigeant, déclaration sur l'honneur de non-condamnation et de filiation. L'article exact (A123-51 C. com. selon la mémoire) n'a pas été lu."
   },
   {
    "id": "c-annonce",
    "phase": "creation",
    "titre": "Publier l'annonce de constitution",
    "organisme": "journal d'annonces légales (SHAL/JAL du département)",
    "cout": "142 € HT pour une SASU (forfait 2026, métropole)",
    "delai": "24 à 48 h (pratique)",
    "base": "Arrêté du 19 novembre 2025 (forfait 2026)",
    "fiabilite": "secondaire",
    "depend": [
     "c-signature",
     "c-siege"
    ],
    "note": "L'annonce exige les mentions définitives des statuts et l'adresse du siège. Toute erreur oblige à republier et à repayer. Micro-entreprise : pas d'annonce.",
    "alerte": "Premier poste de frais réglementés (60 à 70 %), pour une publicité payante qui fait doublon avec la publication au RNE et au BODACC. La France est le seul pays de l'échantillon international à l'exiger."
   },
   {
    "id": "c-rbe",
    "phase": "creation",
    "titre": "Déclarer les bénéficiaires effectifs",
    "organisme": "guichet unique, puis greffe (RBE)",
    "cout": "21,41 € TTC (ou 20,34 € : chiffres contradictoires)",
    "delai": "simultané avec le dépôt du dossier",
    "base": "C. mon. fin., art. L561-46",
    "fiabilite": "non vérifié",
    "depend": [
     "c-signature"
    ],
    "note": "Déclaration séparée au registre des bénéficiaires effectifs. Micro-entreprise : non concernée.",
    "alerte": "Dans une SASU, le bénéficiaire effectif est par construction l'associé unique déjà déclaré au RCS. La banque le redemande ensuite au titre de ses propres obligations anti-blanchiment."
   },
   {
    "id": "c-guichet",
    "phase": "creation",
    "titre": "Déposer le dossier au guichet unique",
    "organisme": "INPI (opérateur), puis aiguillage vers les valideurs",
    "cout": "37,45 € TTC de frais de greffe (ou 35,59 €), +15 € si activité artisanale",
    "base": "C. com., art. L123-33 (guichet unique, loi PACTE) ; R123-15 (procédure de secours)",
    "fiabilite": "non vérifié",
    "depend": [
     "c-siege",
     "c-signature",
     "c-dirigeant",
     "c-annonce",
     "c-rbe"
    ],
    "note": "Dépôt exclusif en ligne sur formalites.entreprises.gouv.fr, avec l'attestation de parution et les pièces d'identité. Depuis le 1er janvier 2025, un récépissé daté remplace la procédure de secours Infogreffe en cas de difficulté grave. Micro-entreprise : une déclaration d'EI au régime micro suffit (gratuite, non vérifié).",
    "alerte": "13,5 % des créations sont rejetées définitivement en moyenne nationale. Un micro-entrepreneur témoigne en 2026 : « Le bouton d'annulation est désactivé en statut « En attente de régularisation ». »"
   },
   {
    "id": "c-rcs",
    "phase": "creation",
    "titre": "Faire valider l'immatriculation RCS/RNE",
    "organisme": "greffe du tribunal de commerce (CMA si activité artisanale)",
    "cout": "inclus dans les frais du dépôt",
    "delai": "6 à 14 jours calendaires selon le valideur (T4 2024)",
    "fiabilite": "à recontrôler",
    "depend": [
     "c-guichet"
    ],
    "note": "Le greffe contrôle le dossier et inscrit la société au RCS et au RNE. Fin 2024, plus de 4 500 dossiers attendaient depuis plus d'un mois dans les greffes. Une réponse de décembre 2025 annonce 1 à 9 jours (non vérifié).",
    "alerte": "Aucun acteur ne porte le dossier de bout en bout : l'INPI se présente comme simple opérateur, les greffes, CMA, INSEE et URSSAF comme valideurs."
   },
   {
    "id": "c-siren",
    "phase": "creation",
    "titre": "Recevoir SIREN, SIRET et code APE",
    "organisme": "INSEE (Sirene)",
    "cout": "0 €",
    "delai": "1 à 3 jours ouvrés après validation selon un site, 1 à 4 semaines selon un autre",
    "fiabilite": "secondaire",
    "depend": [
     "c-rcs"
    ],
    "note": "Les identifiants sont attribués lors de l'immatriculation, sans démarche séparée. Micro-entreprise : le SIREN est obtenu directement après la déclaration au guichet unique.",
    "alerte": "Selon la sénatrice Annick Billon, « les entreprises sont bloquées pendant des mois sans numéro siret ». Sans SIRET, les droits ARE à France Travail d'un créateur peuvent rester bloqués."
   },
   {
    "id": "c-kbis",
    "phase": "creation",
    "titre": "Obtenir l'extrait Kbis",
    "organisme": "greffe",
    "cout": "Kbis initial gratuit, puis payant (non vérifié)",
    "delai": "5 à 15 jours ouvrés après dépôt ; Kbis provisoire possible en 48 h une fois le SIREN attribué",
    "fiabilite": "secondaire",
    "depend": [
     "c-rcs",
     "c-siren"
    ],
    "note": "Le Kbis est la clé de sortie de la chaîne : il débloque les fonds et ouvre l'accès au droit au compte. Micro-entreprise : pas de Kbis si l'activité n'est pas commerciale.",
    "alerte": "Le récépissé daté de l'INPI protège la date de dépôt, mais ne produit ni SIREN ni Kbis : il ne débloque donc pas les fonds."
   },
   {
    "id": "c-deblocage",
    "phase": "creation",
    "titre": "Débloquer les fonds",
    "organisme": "dépositaire (banque ou notaire)",
    "cout": "frais bancaires éventuels",
    "delai": "24 à 72 h (pratique)",
    "base": "C. com., art. L223-8",
    "baseUrl": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006222924/2000-09-21",
    "fiabilite": "non vérifié",
    "depend": [
     "c-kbis"
    ],
    "note": "Les fonds ne peuvent être retirés avant l'immatriculation ; ils sont débloqués sur présentation du Kbis.",
    "alerte": "Si la société n'est pas immatriculée 6 mois après le premier dépôt, les apporteurs peuvent retirer les fonds. Ce délai ignore les aléas du guichet unique."
   },
   {
    "id": "c-droit-compte",
    "phase": "creation",
    "titre": "Saisir la Banque de France (droit au compte)",
    "organisme": "Banque de France, puis établissement désigné",
    "cout": "0 €",
    "delai": "désignation en 1 jour ouvré, ouverture dans les 3 jours ouvrés suivant réception des pièces",
    "base": "C. mon. fin., art. L312-1",
    "baseUrl": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044605348",
    "fiabilite": "à recontrôler",
    "depend": [
     "c-kbis"
    ],
    "note": "Recours en cas de refus de toutes les banques, sur attestation de refus. L312-1 n'exige ni SIREN ni immatriculation, mais le formulaire Banque de France pour les personnes morales demande un Kbis de moins de 3 mois (non vérifié, formulaire de 2023).",
    "alerte": "Le filet de sécurité est inaccessible à la société en formation dont le dépôt de capital a été refusé : il faut un Kbis, et le Kbis exige le dépôt."
   },
   {
    "id": "c-compte",
    "phase": "creation",
    "titre": "Ouvrir le compte de fonctionnement",
    "organisme": "banque",
    "cout": "variable",
    "base": "C. séc. soc., art. L613-10 (micro) ; C. mon. fin., art. L312-1 (droit au compte)",
    "fiabilite": "secondaire",
    "depend": [
     "c-deblocage",
     "c-siren"
    ],
    "note": "Souvent le même compte que celui du dépôt, rendu pleinement opérationnel par certaines banques seulement avec Kbis et SIREN. Micro-entreprise : compte dédié obligatoire seulement si le CA dépasse 10 000 € deux années civiles consécutives, et il peut ne pas être un compte professionnel.",
    "alerte": "Une question écrite rapporte que des banques imposent un compte professionnel aux micro-entrepreneurs, « alors même que la loi les exonère expressément de cette obligation »."
   },
   {
    "id": "c-urssaf",
    "phase": "creation",
    "titre": "Être affilié à l'URSSAF",
    "organisme": "URSSAF (transmis par le guichet unique)",
    "cout": "0 €",
    "delai": "notification en 4 à 6 semaines",
    "fiabilite": "secondaire",
    "depend": [
     "c-guichet",
     "c-siren"
    ],
    "note": "Le président de SASU est assimilé salarié : pas de cotisations s'il n'est pas rémunéré. Le micro-entrepreneur et le gérant majoritaire relèvent des indépendants.",
    "alerte": "L'URSSAF procède à sa propre affiliation alors que le guichet unique doit l'alimenter. Une réponse URSSAF admet qu'une erreur de classement à la création « peut effectivement générer des appels de cotisations inadaptés »."
   },
   {
    "id": "c-tva",
    "phase": "creation",
    "titre": "Obtenir régime fiscal et n° de TVA",
    "organisme": "SIE (transmis par le guichet unique)",
    "cout": "0 €",
    "base": "CGI, art. 286 ter",
    "fiabilite": "non vérifié",
    "depend": [
     "c-siren"
    ],
    "note": "Le numéro de TVA intracommunautaire est dérivé du SIREN. Non concerné en franchise en base. Le SIE enverrait un questionnaire « création » distinct (non vérifié)."
   },
   {
    "id": "v-espace-pro",
    "phase": "vie",
    "titre": "Activer l'espace professionnel impots.gouv",
    "organisme": "SIE / impots.gouv",
    "fiabilite": "vérifié",
    "depend": [
     "c-siren"
    ],
    "note": "Indispensable pour consulter les avis, déclarer et payer. Les sources officielles parlent tantôt de « compte fiscal en ligne », tantôt de « Portailpro », tantôt d'« espace professionnel » pour le même accès.",
    "alerte": "Pour lire un avis ou envoyer un message, il faut une habilitation dont le code arrive par courrier. Un usager : « Il est question d'habilitation, de substitution. »"
   },
   {
    "id": "v-1447c",
    "phase": "vie",
    "titre": "Déposer la déclaration CFE 1447-C-SD",
    "organisme": "SIE",
    "delai": "avant le 31 décembre de l'année de création",
    "base": "CGI, art. 1447 s. (cités par la fiche F23547, non relus sur Légifrance)",
    "baseUrl": "https://entreprendre.service-public.gouv.fr/vosdroits/F23547",
    "fiabilite": "vérifié",
    "depend": [
     "c-siren"
    ],
    "note": "Déclaration initiale nécessaire pour bénéficier de l'exonération de CFE l'année de création. La fiche officielle parle d'un dépôt papier au SIE et, en même temps, d'un remplissage en ligne. En pratique, beaucoup de SIE ne l'exigeraient pas (non vérifié).",
    "alerte": "Une exonération de droit est conditionnée à un formulaire que le créateur, passé par le guichet unique « dites-le-nous une fois », n'a aucune raison de connaître."
   },
   {
    "id": "v-urssaf",
    "phase": "vie",
    "titre": "Déclarer et payer les cotisations sociales",
    "organisme": "URSSAF / net-entreprises",
    "fiabilite": "secondaire",
    "depend": [
     "c-urssaf"
    ],
    "note": "Président non rémunéré : aucune DSN ni cotisation. Président rémunéré : DSN mensuelle sur net-entreprises (non vérifié). Indépendants et micro : cotisations provisionnelles, puis régularisation N-1 après la déclaration de revenus.",
    "alerte": "La régularisation décalée arrive quand l'activité a baissé ou cessé. Un usager : « l'URSSAF refuse de s'aligner sur les données de l'INSEE. »"
   },
   {
    "id": "v-correction-registres",
    "phase": "vie",
    "titre": "Faire corriger les registres",
    "organisme": "INSEE / greffe (RNE) / URSSAF, via le guichet unique",
    "fiabilite": "vérifié",
    "depend": [
     "c-rcs",
     "c-siren",
     "c-urssaf"
    ],
    "note": "Quand l'INSEE, le RNE et l'URSSAF ne portent pas la même adresse, la même activité ou le même statut, la correction passe par une formalité au guichet unique. L'URSSAF demande une formalité validée par l'INPI pour corriger à la main (à recontrôler).",
    "alerte": "Une entreprise déclarée fermée à l'INSEE mais pas au RNE : « Ceci a pour effet de bloquer toutes mes démarches au Guichet Unique tant que le RNE n'est pas corrigé. »"
   },
   {
    "id": "v-tva",
    "phase": "vie",
    "titre": "Déclarer et payer la TVA",
    "organisme": "SIE / impots.gouv",
    "delai": "réel simplifié : CA12 annuelle début mai et 2 acomptes (juillet, décembre) ; réel normal : CA3 mensuelle",
    "fiabilite": "non vérifié",
    "depend": [
     "c-tva",
     "v-espace-pro"
    ],
    "note": "Franchise en base maintenue à 37 500 € (services) et 85 000 € (ventes) après l'abandon du seuil unique de 25 000 € (secondaire). Micro-entreprise : le plus souvent en franchise.",
    "alerte": "Le seuil de 25 000 € voté par la loi de finances 2025 n'a jamais été appliqué, gelé trois fois puis écarté : en 2025, un créateur ne pouvait pas savoir s'il devait facturer la TVA."
   },
   {
    "id": "v-comptes",
    "phase": "vie",
    "titre": "Établir les comptes annuels",
    "organisme": "président, en pratique expert-comptable",
    "cout": "100 à 250 € HT par mois d'expert-comptable en ligne (estimation non sourcée)",
    "fiabilite": "secondaire",
    "depend": [
     "c-compte"
    ],
    "note": "La SASU doit produire bilan, compte de résultat et annexe, sans comptabilité simplifiée de type micro. Aucun texte n'impose d'expert-comptable.",
    "alerte": "L'expert-comptable n'est « pas obligatoire », mais devient nécessaire de fait à cause du format imposé pour la liasse fiscale."
   },
   {
    "id": "v-liasse",
    "phase": "vie",
    "titre": "Télétransmettre la liasse IS en EDI",
    "organisme": "SIE, via un partenaire EDI-TDFC ou l'expert-comptable",
    "delai": "2e jour ouvré après le 1er mai (+15 jours en télédéclaration) ; solde d'IS le 15 mai pour un exercice civil",
    "fiabilite": "à recontrôler",
    "depend": [
     "v-comptes",
     "v-espace-pro"
    ],
    "note": "Liasse 2065 et annexes, acomptes d'IS (dispense si l'IS précédent est inférieur à 3 000 €) et solde 2572-SD (dates non vérifiées). L'existence en 2026 d'un mode EFI gratuit pour l'IS n'a pas été vérifiée.",
    "alerte": "Faute de formulaire public pour l'IS, la société est « contrainte de recourir à un “partenaire” EDI-TDFC autorisé, ou passer par un expert-comptable » (questions écrites de 2013-2014)."
   },
   {
    "id": "v-approbation-depot",
    "phase": "vie",
    "titre": "Approuver et déposer les comptes",
    "organisme": "associé unique, puis guichet unique → greffe",
    "cout": "44,62 € de dépôt au greffe (chiffre 2025)",
    "delai": "approbation dans les 6 mois suivant la clôture",
    "base": "C. com., art. L227-9 (approbation) ; L232-25 (confidentialité)",
    "baseUrl": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019291762/",
    "fiabilite": "vérifié",
    "depend": [
     "v-comptes"
    ],
    "note": "L'associé unique approuve les comptes et consigne sa décision dans un registre, puis les dépose au greffe via le guichet unique. Micro et petites entreprises peuvent demander la confidentialité, avec une déclaration selon un modèle fixé par arrêté.",
    "alerte": "Le président établit les comptes, l'associé unique (la même personne) les approuve et consigne sa propre décision. La confidentialité doit être redemandée à chaque dépôt."
   },
   {
    "id": "v-transfert",
    "phase": "vie",
    "titre": "Transférer le siège social",
    "organisme": "associé unique ou président, journal d'annonces légales, guichet unique → greffe",
    "cout": "109 € HT d'annonce + 177,01 € TTC de greffe (2026), soit environ 310 à 360 € TTC ; 626 € HT via un expert-comptable",
    "delai": "6 à 8 semaines (témoignage 2026)",
    "base": "C. com., art. L227-9 (SAS) ; L210-2 (siège dans les statuts)",
    "baseUrl": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019291762/",
    "fiabilite": "à recontrôler",
    "depend": [
     "c-kbis"
    ],
    "note": "L'adresse figurant dans les statuts, la changer est une modification statutaire : décision, nouveaux statuts, annonce (deux si l'on change de ressort de greffe), formalité au guichet unique, BODACC. Les tarifs de greffe divergent selon les sources.",
    "alerte": "Un usager : « Près de 12 heures à m'arracher les cheveux pour enregistrer un simple changement de l'adresse du siège social ». La démarche est gratuite pour un particulier et payante pour une société, même quand la commune renomme la voie (QE 7107, retirée sans réponse)."
   },
   {
    "id": "v-rbe-modif",
    "phase": "vie",
    "titre": "Mettre à jour les bénéficiaires effectifs",
    "organisme": "guichet unique → greffe (RBE)",
    "cout": "37,14 € TTC (2026)",
    "fiabilite": "secondaire",
    "depend": [
     "c-rbe"
    ],
    "note": "Le RBE doit souvent être redéposé lors d'une modification (transfert de siège, changement de dirigeant).",
    "alerte": "L'accès public au RBE a été invalidé par la CJUE en 2022, mais l'entreprise continue de payer chaque mise à jour d'une information que le greffe détient déjà."
   },
   {
    "id": "v-kbis-banque",
    "phase": "vie",
    "titre": "Fournir un Kbis à jour à la banque",
    "organisme": "banque",
    "fiabilite": "vérifié",
    "depend": [
     "c-compte",
     "v-transfert"
    ],
    "note": "Au titre de ses obligations anti-blanchiment, la banque redemande statuts, Kbis et bénéficiaires effectifs. Tant que le transfert de siège n'est pas inscrit, le Kbis porte l'ancienne adresse.",
    "alerte": "Dans un témoignage de 2024, le bug de l'ancien siège non supprimé fait rejeter le dossier par le greffe, facturer chaque nouvelle tentative, et la banque menace de fermer le compte."
   },
   {
    "id": "v-facture-electronique",
    "phase": "vie",
    "titre": "Recevoir les factures électroniques",
    "organisme": "plateforme agréée (société privée)",
    "delai": "réception dès le 1er septembre 2026 ; émission au 1er septembre 2027 pour PME, TPE et micro",
    "base": "Loi de finances 2024, art. 91, modifié par la loi de finances 2026",
    "fiabilite": "vérifié",
    "depend": [
     "c-siren"
    ],
    "note": "Toute entreprise assujettie, y compris en franchise de TVA, doit pouvoir recevoir des factures via une plateforme privée de son choix. Une SASU de services doit aussi faire l'e-reporting de ses encaissements.",
    "alerte": "Le portail public gratuit a été abandonné ; le ministère justifie ce choix car il « aurait constitué une cible évidente et attractive pour une attaque d'ampleur »."
   },
   {
    "id": "v-cfe-avis",
    "phase": "vie",
    "titre": "Consulter l'avis de CFE en ligne",
    "organisme": "SIE / espace professionnel impots.gouv",
    "delai": "mis en ligne courant novembre (non vérifié)",
    "base": "CGI, art. 1447, 1478, 1647 D (cités par la fiche F23547, non relus)",
    "baseUrl": "https://entreprendre.service-public.gouv.fr/vosdroits/F23547",
    "fiabilite": "vérifié",
    "depend": [
     "v-espace-pro",
     "v-1447c"
    ],
    "note": "L'avis est « dématérialisé (et non par courrier) ». Base minimum de 250 € à 7 769 € selon le CA N-2, fixée par la commune ou l'EPCI, puis taux communal, taxe CCI et frais de gestion. Exonération l'année de création, base réduite de 50 % l'année suivante, exonération si CA N-2 ≤ 5 000 €.",
    "alerte": "Le montant dépend de trois décideurs et d'un CA vieux de deux ans, et l'avis n'est jamais envoyé : il faut aller le chercher sur un espace qui porte trois noms."
   },
   {
    "id": "v-cfe-paiement",
    "phase": "vie",
    "titre": "Payer la CFE avant le 15 décembre",
    "organisme": "SIE",
    "delai": "au plus tard le 15 décembre ; acompte de 50 % entre le 26 mai et le 16 juin si la CFE N-1 dépasse 3 000 €",
    "baseUrl": "https://entreprendre.service-public.gouv.fr/vosdroits/F23547",
    "base": "Fiche F23547",
    "fiabilite": "vérifié",
    "depend": [
     "v-cfe-avis"
    ],
    "note": "Paiement en ligne, par prélèvement mensuel (option avant le 30 juin) ou à l'échéance (option avant le 30 novembre). Micro-entreprise : la CFE se paie sur impots.gouv, mais la taxe CCI qui l'accompagne sur le site de l'URSSAF.",
    "alerte": "L'absence de réception de l'avis ne dispense pas du paiement, et le retard est majoré de 5 % (non vérifié) : la seule date à retenir n'est annoncée par aucun courrier."
   },
   {
    "id": "f-dissolution",
    "phase": "fermeture",
    "titre": "Décider la dissolution anticipée",
    "organisme": "associé unique",
    "cout": "0 € (hors conseil)",
    "base": "C. civ., art. 1844-7 ; C. com., art. L237-1 s.",
    "fiabilite": "non vérifié",
    "depend": [
     "c-kbis"
    ],
    "note": "Réservée à une société qui n'est pas en cessation des paiements (sinon, déclaration au tribunal, C. com. L631-1 / L640-1, non vérifié). Micro-entreprise : une seule déclaration de cessation en ligne au guichet unique remplace toute la procédure.",
    "alerte": "Une SASU détenue par une holding peut disparaître par transmission universelle de patrimoine (C. civ. 1844-5) ; détenue par une personne physique, elle doit suivre la liquidation complète. Le rétablissement professionnel, voie la plus légère, est réservé aux personnes physiques."
   },
   {
    "id": "f-liquidateur",
    "phase": "fermeture",
    "titre": "Nommer le liquidateur",
    "organisme": "associé unique (le liquidateur est souvent le dirigeant)",
    "cout": "0 €",
    "base": "C. com., art. L237-1 s.",
    "fiabilite": "non vérifié",
    "depend": [
     "f-dissolution"
    ],
    "note": "Nommé dans la même décision que la dissolution. Le liquidateur établit comptes annuels et rapport dans les 3 mois de chaque clôture d'exercice."
   },
   {
    "id": "f-annonce-dissolution",
    "phase": "fermeture",
    "titre": "Publier l'annonce de dissolution",
    "organisme": "journal d'annonces légales",
    "delai": "quelques jours",
    "fiabilite": "non vérifié",
    "depend": [
     "f-liquidateur"
    ],
    "note": "Première annonce, destinée à informer les créanciers. Forfait réglementé fixé par arrêté annuel, montant 2026 non lu.",
    "alerte": "Deux annonces payantes pour un associé unique qui s'informe lui-même, d'où la pratique de la « dissolution-liquidation simultanée »."
   },
   {
    "id": "f-guichet-dissolution",
    "phase": "fermeture",
    "titre": "Déclarer la dissolution au guichet unique",
    "organisme": "INPI → greffe (RCS)",
    "cout": "environ 190 € de frais de greffe (non vérifié)",
    "delai": "dans le mois suivant la décision, après l'annonce",
    "fiabilite": "secondaire",
    "depend": [
     "f-annonce-dissolution"
    ],
    "note": "Dépôt obligatoirement en ligne depuis le 1er janvier 2023, avec le PV de décision et l'attestation de parution."
   },
   {
    "id": "f-liquidation",
    "phase": "fermeture",
    "titre": "Réaliser l'actif et payer les dettes",
    "organisme": "liquidateur",
    "cout": "variable",
    "delai": "clôture dans les 3 ans de la dissolution",
    "base": "C. civ., art. 1844-8 ; C. com., art. L237-2",
    "fiabilite": "secondaire",
    "depend": [
     "f-guichet-dissolution"
    ],
    "note": "La personnalité morale subsiste « pour les besoins de la liquidation » : vente de l'actif, paiement des dettes, résiliation des contrats, clôture des comptes sociaux et fiscaux.",
    "alerte": "Une société solvable sur le papier mais sans trésorerie pour payer annonces, greffe et dernière CFE est techniquement en cessation des paiements, et doit passer par le tribunal pour quelques centaines d'euros."
   },
   {
    "id": "f-cfe-cessation",
    "phase": "fermeture",
    "titre": "Payer la CFE de l'année de cessation",
    "organisme": "SIE",
    "delai": "dégrèvement à réclamer entre la parution de l'avis et le 31 décembre de l'année suivante",
    "base": "CGI, art. 1478",
    "baseUrl": "https://bofip.impots.gouv.fr/bofip/1255-PGP.html",
    "fiabilite": "à recontrôler",
    "depend": [
     "f-liquidation",
     "v-cfe-avis"
    ],
    "note": "La CFE est due pour l'année entière par qui exerce au 1er janvier. Le dégrèvement des mois restants en cas de cessation totale n'est accordé que sur réclamation. En cas de cession, l'ancien exploitant paie toute l'année.",
    "alerte": "Les guides se contredisent : l'un affirme « Vous êtes exempté de la CFE dès la cessation d'activité », un autre que la CFE est due pour l'année entière."
   },
   {
    "id": "f-comptes-cloture",
    "phase": "fermeture",
    "titre": "Établir les comptes de clôture",
    "organisme": "liquidateur, associé unique, SIE",
    "cout": "droit de partage de 2,5 % du boni net (non vérifié)",
    "base": "CGI, art. 746 (droit de partage)",
    "fiabilite": "non vérifié",
    "depend": [
     "f-liquidation"
    ],
    "note": "Comptes de clôture de liquidation, décision de clôture (quitus au liquidateur, décharge du mandat). En cas de boni, enregistrement au SIE."
   },
   {
    "id": "f-annonce-cloture",
    "phase": "fermeture",
    "titre": "Publier l'annonce de clôture",
    "organisme": "journal d'annonces légales",
    "delai": "quelques jours",
    "fiabilite": "non vérifié",
    "depend": [
     "f-comptes-cloture"
    ],
    "note": "Seconde annonce, qui officialise la fin de la liquidation. Sa preuve de publication est une pièce du dossier de radiation."
   },
   {
    "id": "f-radiation",
    "phase": "fermeture",
    "titre": "Demander la radiation au guichet unique",
    "organisme": "INPI → greffe, puis BODACC",
    "cout": "radiation réputée gratuite, dépôt des comptes de liquidation payant (non vérifié)",
    "delai": "dans le mois suivant la clôture ; radiation en quelques jours à quelques semaines",
    "fiabilite": "secondaire",
    "depend": [
     "f-annonce-cloture",
     "f-comptes-cloture"
    ],
    "note": "Formulaire, preuve de publication, PV de clôture et comptes définitifs. La société cesse d'exister à la publication de la radiation au BODACC. Micro-entreprise : radiation d'office après 24 mois sans chiffre d'affaires (à recontrôler).",
    "alerte": "Un liquidateur témoigne en 2025 : « Cette option, pourtant prévue par la loi, n'existe tout simplement pas sur la plateforme. » Le taux de rejet définitif des radiations atteint 18,5 %."
   },
   {
    "id": "f-cotisations",
    "phase": "fermeture",
    "titre": "Solder cotisations et dernières déclarations",
    "organisme": "URSSAF / SIE",
    "fiabilite": "vérifié",
    "depend": [
     "f-radiation"
    ],
    "note": "Dernières déclarations fiscales (IS, TVA) et régularisation URSSAF finale. Tant que la radiation n'est pas inscrite, l'entreprise reste active pour les organismes et les appels de cotisations continuent.",
    "alerte": "Un ex-micro-entrepreneur radié par l'URSSAF a vu sa nouvelle création refusée parce que son ancien SIREN subsistait ; analyse manuelle de 6 à 10 semaines."
   },
   {
    "id": "f-banque",
    "phase": "fermeture",
    "titre": "Clôturer le compte bancaire",
    "organisme": "banque",
    "fiabilite": "analyse",
    "depend": [
     "f-radiation",
     "f-cotisations"
    ],
    "note": "Le compte doit rester ouvert jusqu'à la radiation pour payer les derniers frais (annonce, greffe, banque). Les archives comptables se conservent 10 ans (C. com. L123-22, non vérifié).",
    "alerte": "Les indépendants du SDI demandent que la clôture d'un compte professionnel soit gratuite « comme pour les particuliers ». Dans un témoignage de 2026, la banque a clôturé le compte pendant la procédure."
   }
  ],
  "boucles": [
   {
    "id": "b-siret-compte",
    "titre": "SIRET ↔ compte bancaire",
    "etapes": [
     "c-siren",
     "c-compte"
    ],
    "verdict": "de-fait",
    "explication": "En droit, L312-1 CMF n'exige ni SIREN ni immatriculation, et les banques ouvrent un compte de « société en formation » sur projet de statuts. La boucle apparaît en pratique quand certaines banques ne rendent le compte opérationnel qu'avec le SIREN, et quand le guichet unique bloque le SIRET pendant des mois. Pour le micro-entrepreneur, c'est un mythe juridique : le SIRET s'obtient sans compte.",
    "source": "Sénat, question de Mme Billon, 2024",
    "url": "https://www.senat.fr/questions/base/2024/qSEQ240612367.html"
   },
   {
    "id": "b-capital-kbis",
    "titre": "Dépôt de capital ↔ Kbis",
    "etapes": [
     "c-depot-capital",
     "c-kbis"
    ],
    "verdict": "mythe",
    "explication": "Ce sont des étapes successives (certificat, immatriculation, Kbis, déblocage des fonds), pas un cercle : le compte bloqué s'ouvre sans Kbis. La friction est réelle, car la banque intervient deux fois et le Kbis est la clé de sortie. Issue alternative : déposer chez un notaire.",
    "source": "Kohen Avocats, 2026 (secondaire)",
    "url": "https://kohenavocats.fr/en/2026/10/20/foreign-company-france-bank-refusal-capital-deposit-droit-au-compte-kbis-abroad/"
   },
   {
    "id": "b-droit-compte-kbis",
    "titre": "Droit au compte ↔ Kbis",
    "etapes": [
     "c-depot-capital",
     "c-droit-compte",
     "c-kbis"
    ],
    "verdict": "reelle",
    "explication": "Si toutes les banques refusent le dépôt de capital, le droit au compte exige un Kbis selon le formulaire Banque de France, et le Kbis exige le certificat de dépôt. Le cycle ne se rompt que par le notaire, plus coûteux et absent des parcours en ligne : la Caisse des dépôts, encore citée par R223-3, n'accepte plus de dépôts depuis 2021. L'exigence du Kbis repose sur un formulaire de 2023 non vérifié.",
    "source": "Banque de France, formulaire droit au compte personne morale (non vérifié)",
    "url": "https://www.banque-france.fr/system/files/2023-07/Banque%20de%20France%20%E2%80%93%20Particuliers%20-%20formulaire_dac_personne_morale.pdf"
   },
   {
    "id": "b-transfert-banque",
    "titre": "Kbis à jour ↔ banque ↔ transfert de siège",
    "etapes": [
     "v-transfert",
     "v-kbis-banque"
    ],
    "verdict": "reelle",
    "explication": "Pendant les années 2023 à 2025, un bug du guichet unique, outil exclusif, laissait l'ancien siège enregistré : le greffe rejetait le dossier, chaque tentative était facturée, et la banque menaçait de fermer le compte faute de Kbis à jour. Le cycle est créé par l'outil officiel lui-même. Issue documentée : le récépissé daté ou un « interlocuteur privilégié à l'INPI », que tout le monde n'a pas.",
    "source": "Services Publics+, 10/04/2024",
    "url": "https://www.plus.transformation.gouv.fr/experiences/4709043_le-guichet-unique-de-linpi-est-un-scandale"
   },
   {
    "id": "b-radiation-cotisations",
    "titre": "Radiation impossible ↔ cotisations",
    "etapes": [
     "f-radiation",
     "f-cotisations"
    ],
    "verdict": "reelle",
    "explication": "La loi prévoit la clôture d'une liquidation volontaire, mais l'outil exclusif ne permettait pas de déclarer la radiation. Tant que la société n'est pas radiée, elle reste active et les cotisations continuent. Plusieurs témoignages de 2024 et 2025 décrivent ce blocage, sans issue autre que l'assistance de l'INPI.",
    "source": "Services Publics+, 09/06/2025",
    "url": "https://www.plus.transformation.gouv.fr/experiences/6178705_avis-tres-negatif-radiation-dentreprise-impossible-le-guichet-unique-de-linpi"
   },
   {
    "id": "b-registres",
    "titre": "Registres INSEE ↔ RNE ↔ URSSAF divergents",
    "etapes": [
     "v-correction-registres",
     "c-rcs",
     "v-urssaf"
    ],
    "verdict": "reelle",
    "explication": "Une entreprise peut être fermée à l'INSEE et active au RNE, ou à jour à l'INSEE et à l'ancienne adresse à l'URSSAF. Le RNE incorrect bloque les démarches au guichet unique, et l'URSSAF exige une formalité validée par ce même guichet pour corriger. L'État ne sait pas lui-même si l'entreprise existe, et aucune voie de correction hors guichet n'est documentée.",
    "source": "Services Publics+, 16/06/2025",
    "url": "https://www.plus.transformation.gouv.fr/experiences/6195628_impossible-de-faire-corriger-le-registre-national-des-entreprises"
   },
   {
    "id": "b-responsabilite",
    "titre": "INPI ↔ greffe ↔ URSSAF",
    "etapes": [
     "c-guichet",
     "c-rcs",
     "c-urssaf"
    ],
    "verdict": "reelle",
    "explication": "L'INPI répond que les décisions « relèvent de leurs compétences » (celles des greffes), le greffe renvoie vers l'URSSAF, l'URSSAF vers une formalité INPI validée. Le cycle naît du monopole légal du guichet unique (dépôt exclusif) combiné aux compétences propres de chaque valideur. Aucun acteur ne répond du dossier de bout en bout.",
    "source": "Services Publics+, 15/05/2026",
    "url": "https://www.plus.transformation.gouv.fr/experiences/7364931_micro-entreprise-toujours-bloquee-apres-un-mois-avec-guichet-unique-inpi"
   },
   {
    "id": "b-cfe-habilitation",
    "titre": "Avis CFE en ligne ↔ code d'habilitation par courrier",
    "etapes": [
     "v-cfe-avis",
     "v-espace-pro"
    ],
    "verdict": "de-fait",
    "explication": "L'avis de CFE n'est plus envoyé par courrier, mais pour le consulter ou écrire au service il faut une habilitation dont le code arrive par courrier. Aucun texte ne crée ce détour : c'est une contrainte de sécurité de l'outil. Issue : activer l'espace professionnel bien avant la mise en ligne des avis en novembre.",
    "source": "Services Publics+, 15/12/2023",
    "url": "https://www.plus.transformation.gouv.fr/experiences/4336895_impotsgouv-espace-professionnel"
   },
   {
    "id": "b-dossier-mal-aiguille",
    "titre": "Dossier mal aiguillé ↔ nouvelle formalité",
    "etapes": [
     "c-guichet",
     "c-rcs"
    ],
    "verdict": "de-fait",
    "explication": "L'algorithme du guichet unique envoie le dossier à un valideur incompétent, puis un bug empêche d'annuler la formalité, donc d'en déposer une nouvelle. L'INPI renvoie au valideur, qui ne traite pas. Aucun texte n'impose ce blocage : il vient de l'outil, et la seule issue est l'intervention manuelle du support.",
    "source": "Services Publics+, 2026",
    "url": "https://www.plus.transformation.gouv.fr/experiences/7328116_dysfonctionnement-grave-incident-blocage-technique-et-carence-du-support-client"
   },
   {
    "id": "b-cfe-sans-ca",
    "titre": "CFE ↔ absence de chiffre d'affaires",
    "etapes": [
     "v-cfe-avis",
     "v-cfe-paiement"
    ],
    "verdict": "mythe",
    "explication": "La CFE n'est pas réclamée « parce qu'on n'a pas de chiffre d'affaires » : il y a exonération l'année de création, réduction de 50 % ensuite, exonération si le CA N-2 est inférieur à 5 000 €, et une doctrine de 2015 tient une entreprise sans salarié ni CA pour non imposable. L'incompréhension est réelle : cette doctrine est absente de la fiche officielle 2026, et l'usager doit la connaître pour la faire valoir.",
    "source": "Legalstart (secondaire) ; Sénat, QE 14558",
    "url": "https://www.legalstart.fr/fiches-pratiques/fiscalite-entreprises/exoneration-cfe/"
   },
   {
    "id": "b-radiation-minima",
    "titre": "Radiation ↔ minima sociaux",
    "etapes": [
     "f-radiation",
     "c-siren"
    ],
    "verdict": "de-fait",
    "explication": "Pas de RSA ni d'ASS tant que l'on est entrepreneur inscrit, pas de radiation tant que le guichet unique ne qualifie pas correctement la demande (six mois pour comprendre qu'il ne s'agissait pas d'un dépôt de bilan). La CAF renvoie vers l'INSEE, qui n'est plus le point d'entrée depuis 2023. Aucun texte ne crée le cercle : il naît de la mauvaise qualification et du renvoi entre organismes.",
    "source": "Services Publics+, 08/02/2026",
    "url": "https://www.plus.transformation.gouv.fr/experiences/7058286_inpi-guichet-unique-cfe-demande-de-radiation"
   },
   {
    "id": "b-compte-cloture",
    "titre": "Compte bancaire ↔ comptes de clôture",
    "etapes": [
     "f-comptes-cloture",
     "f-radiation",
     "f-banque"
    ],
    "verdict": "de-fait",
    "explication": "Les comptes de clôture supposent un solde arrêté, mais les frais de la seconde annonce, du greffe et de la banque tombent pendant ou après leur établissement : le compte doit rester ouvert jusqu'à la radiation. Aucun texte ne lie ces étapes ; la tension vient des pratiques bancaires, et une banque a clôturé le compte pendant la procédure. Point signalé « à documenter » dans les notes.",
    "source": "Notes fermeture (analyse) ; Services Publics+, 08/02/2026",
    "url": "https://www.plus.transformation.gouv.fr/experiences/7058286_inpi-guichet-unique-cfe-demande-de-radiation"
   },
   {
    "id": "b-frais-cessation",
    "titre": "Frais de fermeture ↔ cessation des paiements",
    "etapes": [
     "f-dissolution",
     "f-liquidation"
    ],
    "verdict": "reelle",
    "explication": "La liquidation amiable est réservée aux sociétés qui ne sont pas en cessation des paiements. Une société sans trésorerie pour payer les deux annonces, le greffe et la dernière CFE bascule dans la cessation des paiements, donc au tribunal. Pour une SASU, le rétablissement professionnel est fermé : la seule issue est d'apporter les fonds ou de subir la liquidation judiciaire.",
    "source": "CCI Paris IDF, fermer une société (secondaire)",
    "url": "https://entreprises.cci-paris-idf.fr/fiches-pratiques/comment-fermer-une-societe"
   }
  ]
 },
 "chapitres": [
  {
   "id": "creation",
   "titre": "Créer une société d'une personne : une chaîne d'étapes, pas un cercle, dont l'annonce légale est le premier coût",
   "synthese": [
    "La création d'une SASU ou d'une EURL avec apport en numéraire suit une chaîne linéaire : statuts, justificatif de siège, dépôt des fonds, signature, annonce légale, dépôt au guichet unique avec la déclaration des bénéficiaires effectifs, validation par le greffe, SIREN, Kbis, puis déblocage des fonds. Le budget plancher est d'environ 230 €, dont l'annonce légale représente 60 à 70 %. Le micro-entrepreneur, lui, n'a qu'une déclaration à faire. La création n'est pas le point noir du parcours : le délai théorique français était déjà proche des meilleurs européens. Les défauts tiennent à une publicité payante redondante, à un texte qui cite un dépositaire disparu et à des informations redemandées en aval malgré le principe « Dites-le-nous une fois »."
   ],
   "sections": [
    {
     "titre": "Seize étapes pour une société, trois pour une micro-entreprise",
     "blocs": [
      "Les notes reconstituent un graphe de seize étapes pour une société avec apport en numéraire [analyse]. Le cœur bancaire en est le dépôt des fonds : ils doivent être déposés « dans les huit jours de leur réception », pour le compte de la société en formation, auprès de « la Caisse des dépôts et consignations, chez un notaire ou dans un établissement de crédit », et les statuts doivent mentionner ce dépôt ([Légifrance, art. R223-3 C. com.](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006260329)) [à recontrôler]. Le mandataire ne peut retirer les fonds avant l'immatriculation ; si la société n'est pas immatriculée dans les **six mois** du premier dépôt, les apporteurs peuvent les reprendre ([Légifrance, L223-8](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006222924/2000-09-21)) [non vérifié]. En pratique, les banques demandent le projet de statuts, la liste des souscripteurs pour une SAS, une pièce d'identité et un justificatif de siège de moins de trois mois, puis débloquent les fonds sur présentation du Kbis ([Legalvision](https://www.legalvision.fr/guides-juridiques/creer-son-entreprise/liste-des-documents-pour-ouvrir-un-compte-professionnel/)) [secondaire].",
      "L'annonce légale exige des statuts définitifs, eux-mêmes datés après le certificat de dépôt ; une erreur dans l'annonce oblige à republier et à repayer [analyse]. Le dossier déposé sur formalites.entreprises.gouv.fr est ensuite aiguillé vers les valideurs : greffe pour le RCS, chambre de métiers si l'activité est artisanale, INSEE pour le SIREN, URSSAF et service des impôts. Les identifiants (SIREN, SIRET, RCS, TVA) sont attribués lors de l'immatriculation, sans démarche séparée ([entreprendre.service-public, F31190](https://entreprendre.service-public.gouv.fr/vosdroits/F31190)) [vérifié].",
      "Pour le micro-entrepreneur, la chaîne se réduit à une adresse, une déclaration d'entreprise individuelle au guichet unique, gratuite [non vérifié], puis l'attribution du SIREN et l'affiliation. Pas de capital, pas de statuts, pas d'annonce, pas de bénéficiaires effectifs. Un compte bancaire dédié n'est obligatoire que si le chiffre d'affaires « a dépassé pendant deux années civiles consécutives un montant annuel de 10 000 € », et ce compte « n'est pas tenu d'être un compte professionnel » ([AN, QE 15-31743](https://www.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE31743.pdf)) [secondaire, citant la réponse ministérielle]."
     ]
    },
    {
     "titre": "Environ 230 € de frais réglementés, dont 142 € de journal",
     "blocs": [
      "Pour une SASU en métropole, le forfait d'annonce légale de constitution est de **142 € HT en 2026** (148 € pour une SARL, 199 € pour une SAS, 233 € pour une SAS à La Réunion et à Mayotte), fixé par un arrêté du 19 novembre 2025 entré en vigueur le 1er janvier 2026 ([Coin des entrepreneurs](https://www.lecoindesentrepreneurs.fr/tarifs-2026-annonces-legales/) ; [Hayot Expertise](https://hayot-expertise.fr/blog/annonce-legale-creation-modele-cout-2026)) [secondaire]. Les frais de greffe sont de **37,45 € TTC**, plus **21,41 € TTC** pour les bénéficiaires effectifs selon une source qui les présente comme les tarifs 2026, contre 35,59 € et 20,34 € selon une autre pour 2025 ([Hayot Expertise](https://hayot-expertise.fr/blog/cout-reel-creation-societe-2026-budget) ; [Coin des entrepreneurs 2025](https://www.lecoindesentrepreneurs.fr/tarifs-frais-de-greffe-2025/)) [secondaire, contradictoire]. Le dépôt de capital en ligne coûte de 69 à 150 € HT quand la banque ne l'inclut pas ([Keobiz](https://www.keobiz.fr/le-mag/depot-capital-social/)) [secondaire]. Le plancher sans conseil tourne donc autour de **230 €**, et l'annonce en représente 60 à 70 % [analyse]. Le coût d'une domiciliation commerciale n'a pas été trouvé dans une source fiable.",
      "Le ministère indique un traitement moyen de **6 à 14 jours calendaires** selon le valideur au dernier trimestre 2024 ([AN, QE 3284](https://questions.assemblee-nationale.fr/q17/17-3284QE.htm)) [à recontrôler]. Les guides annoncent un Kbis en 5 à 15 jours ouvrés, et une notification d'affiliation URSSAF en 4 à 6 semaines ([Copeps](https://copeps.fr/actualites/delais-reception-kbis/) ; [Swim.legal](https://www.swim.legal/blog/delais-inpi-creation-entreprise)) [secondaire]. Les délais d'attribution du SIREN varient de 1 à 3 jours ouvrés à 1 à 4 semaines selon les sites [secondaire, contradictoire]."
     ]
    },
    {
     "titre": "Ce qui cloche à la création",
     "blocs": [
      "Quatre défauts se dégagent. **Une norme morte** : R223-3 cite toujours la Caisse des dépôts comme dépositaire, alors qu'elle n'accepte plus de dépôts de capital depuis le 1er juin 2021 ([Coin des entrepreneurs](https://www.lecoindesentrepreneurs.fr/deposer-capital-caisse-depots-consignations-cdc/) ; [Legalplace](https://www.legalplace.fr/guides/obligation-depot-capital/)) [secondaire, plusieurs guides concordants]. Le texte en vigueur offre une option qui n'existe plus [analyse]. **Une publicité en double** : l'annonce payante dans un journal habilité précède la publication au registre et au BODACC, qui sont officiels [analyse]. **Un délai déconnecté** : les six mois de L223-8 ont été écrits avant le guichet unique, alors que plus de 4 500 dossiers attendaient depuis plus d'un mois dans les greffes début décembre 2024 ([AN, QE 3284](https://questions.assemblee-nationale.fr/q17/17-3284QE.htm)) [à recontrôler]. **Des informations redemandées** : la déclaration au guichet unique doit alimenter l'INSEE, l'URSSAF et le service des impôts, mais l'URSSAF procède à sa propre affiliation, le service des impôts enverrait un questionnaire distinct [non vérifié] et la banque redemande statuts, Kbis et bénéficiaires effectifs au titre de ses propres obligations anti-blanchiment [analyse]. Ce dernier point ne relève pas d'une faute de la banque : elle applique une obligation légale distincte, qui produit un doublon pour l'usager [analyse]."
     ]
    }
   ],
   "accroche": "La création d'une SASU ou d'une EURL avec apport en numéraire suit une chaîne linéaire : statuts, justificatif de siège, dépôt des fonds, signature, annonce légale, dépôt au guichet unique avec la déclaration des bénéficiaires effectifs, validation par le greffe, SIREN, Kbis, puis déblocage des fonds.",
   "citations": [
    {
     "texte": "dans les huit jours de leur réception",
     "source": "Légifrance, art. R223-3 C. com.",
     "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006260329",
     "fiabilite": "à recontrôler",
     "section": 0,
     "type": "droit"
    },
    {
     "texte": "la Caisse des dépôts et consignations, chez un notaire ou dans un établissement de crédit",
     "source": "Légifrance, art. R223-3 C. com.",
     "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006260329",
     "fiabilite": "à recontrôler",
     "section": 0,
     "type": "droit"
    },
    {
     "texte": "a dépassé pendant deux années civiles consécutives un montant annuel de 10 000 €",
     "source": "AN, QE 15-31743",
     "url": "https://www.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE31743.pdf",
     "fiabilite": "secondaire, citant la réponse ministérielle",
     "section": 0,
     "type": "politique"
    },
    {
     "texte": "n'est pas tenu d'être un compte professionnel",
     "source": "AN, QE 15-31743",
     "url": "https://www.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE31743.pdf",
     "fiabilite": "secondaire, citant la réponse ministérielle",
     "section": 0,
     "type": "politique"
    }
   ],
   "ideesForces": []
  },
  {
   "id": "boucles",
   "titre": "La boucle SIRET / banque est une boucle de fait étroite ; les boucles vérifiées sont ailleurs",
   "synthese": [
    "Vérifiée arête par arête, la « boucle » SIRET / compte bancaire n'existe pas en droit. Pour une société, on ouvre un compte de « société en formation » avant toute immatriculation, et l'article sur le droit au compte n'exige aucun SIREN. Pour un micro-entrepreneur, le SIRET ne dépend d'aucun compte. La boucle devient réelle dans un seul cas : si toutes les banques refusent le dépôt de capital, le filet de sécurité de la Banque de France exige un Kbis, que seul ce dépôt permet d'obtenir. Il ne reste alors que le notaire. Elle devient une boucle de fait quand le guichet unique bloque le SIRET pendant des semaines et que les banques ou les prestataires exigent ce numéro. Les boucles vérifiées les plus graves sont d'une autre nature : formalité non annulable, radiation impossible, registres désynchronisés, renvois de responsabilité entre organismes."
   ],
   "sections": [
    {
     "titre": "Ce que dit la loi, ce que font les banques",
     "blocs": [
      "Le droit au compte de l'article L312-1 du code monétaire et financier bénéficie à toute personne morale domiciliée en France sans compte de dépôt. Le texte ne mentionne **aucune condition de SIREN ou d'immatriculation**. En cas de refus, la banque délivre gratuitement une attestation ; la Banque de France désigne un établissement en un jour ouvré, qui ouvre le compte dans les trois jours ouvrés suivant la réception des pièces ([Légifrance, L312-1 CMF](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044605348)) [à recontrôler]. Mais le formulaire de la Banque de France pour les personnes morales exige un **extrait Kbis de moins de trois mois** ([Banque de France, formulaire de 2023](https://www.banque-france.fr/system/files/2023-07/Banque%20de%20France%20%E2%80%93%20Particuliers%20-%20formulaire_dac_personne_morale.pdf)) [non vérifié], et la réglementation des pièces renvoie à un « extrait de registre officiel datant de moins de trois mois » ([Légifrance, section droit au compte](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072026/LEGISCTA000028666182/)) [non vérifié].",
      "Dans la pratique courante, les banques ouvrent un compte bloqué au nom de la société en formation sur projet de statuts ; sans attestation de dépôt, le greffe refuse l'immatriculation ([Legalplace](https://www.legalplace.fr/guides/ouvrir-compte-pro-en-ligne/) ; [justice.fr](https://www.justice.fr/fiche/compte-bancaire-professionnel-societe)) [secondaire]. Une banque peut refuser sans motiver, mais doit remettre une attestation de refus ([Propulse by CA](https://propulsebyca.fr/compte-pro/ouvrir-un-compe-pro-sans-kbis)) [secondaire]. Côté micro-entreprise, une question écrite rapporte que de nombreuses banques imposent un compte professionnel « alors même que la loi les exonère expressément de cette obligation » ([AN, QE 15-37790](https://www.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE37790.pdf)) [secondaire]. Ici, le surcoût vient de la **pratique bancaire**, pas de la loi."
     ]
    },
    {
     "titre": "Le verdict : trois situations distinctes",
     "blocs": [
      "| Situation | Classement | Ce qui la produit | Issue |\n|---|---|---|---|\n| Société, banque qui accepte le dépôt | **Séquence** [analyse] | Loi : dépôt → certificat → immatriculation → Kbis → déblocage | Aucune difficulté logique |\n| Société dont toutes les banques refusent le dépôt | **Boucle réelle** [analyse] | Écart entre la loi (L312-1 sans condition d'immatriculation) et la pièce exigée par l'arrêté et le formulaire (Kbis) | Seul le notaire rompt le cercle ; la Caisse des dépôts, toujours citée par R223-3, ne reçoit plus de dépôts |\n| SIRET bloqué par le guichet unique, banque ou prestataire qui exige un SIRET | **Boucle de fait** [analyse] | Outil (délais, rejets) et pratique (néobanques, assureurs, plateformes de paiement) | Attendre ; le récépissé daté ne produit ni SIREN ni Kbis |\n| Micro-entrepreneur à qui la banque impose un compte pro avec SIRET | **Fausse boucle** [analyse] | Pratique bancaire contraire à l'esprit de la loi | Le SIRET s'obtient sans compte |",
      "La boucle ressentie vient probablement de la confusion entre deux comptes : le compte de dépôt du capital, possible sans SIREN, et le compte courant de fonctionnement, que certaines banques, surtout en ligne, ne rendent pleinement opérationnel qu'avec le Kbis [analyse]. Elle devient réelle dans les faits quand le guichet bloque l'immatriculation. La sénatrice Annick Billon écrivait en 2024 que « les entreprises sont bloquées pendant des mois sans numéro siret » ([Sénat, JO du 27/06/2024](https://www.senat.fr/questions/base/2024/qSEQ240612367.html)) [vérifié, étude préalable]. Une micro-entrepreneuse écrit en mai 2026 : « Un mois écoulé, pas de SIRET, droits ARE France Travail bloqués. » ([Services Publics+ 7364931](https://www.plus.transformation.gouv.fr/experiences/7364931_micro-entreprise-toujours-bloquee-apres-un-mois-avec-guichet-unique-inpi)) [vérifié]. Le récépissé daté instauré en 2025 protège la date de dépôt, mais ne débloque ni les fonds ni le droit au compte [analyse]. L'étude préalable classait cette boucle « en partie réelle » ; les notes permettent de préciser qu'elle est **juridiquement une séquence, réellement circulaire dans le seul cas du refus bancaire général, et circulaire de fait quand l'outil bloque**."
     ]
    },
    {
     "titre": "Les boucles vérifiées ailleurs dans le parcours",
     "blocs": [
      "Les notes documentent des boucles plus nettes, toutes situées à l'interface entre la loi et l'outil ou entre administrations [analyse]. Une formalité aiguillée par l'algorithme vers un greffe incompétent ne peut plus être annulée, ce qui empêche d'en déposer une nouvelle ; l'INPI répond qu'il intervient « en qualité d'opérateur » ([Services Publics+](https://www.plus.transformation.gouv.fr/experiences/7328116_dysfonctionnement-grave-incident-blocage-technique-et-carence-du-support-client)) [secondaire]. Dans un autre dossier, « Le bouton d'annulation est désactivé en statut « En attente de régularisation ». » ([SP+ 7364931](https://www.plus.transformation.gouv.fr/experiences/7364931_micro-entreprise-toujours-bloquee-apres-un-mois-avec-guichet-unique-inpi)) [vérifié]. À la fermeture, un entrepreneur ne peut obtenir sa radiation, perd ses minima sociaux faute d'être radié, et la CAF le renvoie vers l'INSEE, qui n'est plus le point d'entrée depuis 2023 (chapitre 8). Un ancien micro-entrepreneur radié par l'URSSAF garde un SIREN qui bloque sa nouvelle création ([SP+ 6754094](https://www.plus.transformation.gouv.fr/experiences/6754094_recreation-dentreprise-apres-radiation-urssaf-auto-entreprise)) [secondaire]. Une activité déjà radiée reste dans le système et bloque la cessation définitive (chapitre 8). Enfin, la boucle de responsabilité : l'INPI renvoie aux greffes, le greffe à l'URSSAF, l'URSSAF à une formalité INPI validée (chapitres 3 et 7). Une dernière boucle est financière : une société solvable mais sans trésorerie pour payer les annonces et le greffe de sa fermeture est en cessation des paiements, et la voie amiable lui est fermée [analyse]."
     ]
    }
   ],
   "accroche": "Vérifiée arête par arête, la « boucle » SIRET / compte bancaire n'existe pas en droit.",
   "citations": [
    {
     "texte": "extrait de registre officiel datant de moins de trois mois",
     "source": "Légifrance, section droit au compte",
     "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072026/LEGISCTA000028666182/",
     "fiabilite": "non vérifié",
     "section": 0,
     "type": "droit"
    },
    {
     "texte": "alors même que la loi les exonère expressément de cette obligation",
     "source": "AN, QE 15-37790",
     "url": "https://www.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE37790.pdf",
     "fiabilite": "secondaire",
     "section": 0,
     "type": "politique"
    },
    {
     "texte": "les entreprises sont bloquées pendant des mois sans numéro siret",
     "source": "Sénat, JO du 27/06/2024",
     "url": "https://www.senat.fr/questions/base/2024/qSEQ240612367.html",
     "fiabilite": "vérifié, étude préalable",
     "section": 1,
     "type": "politique"
    },
    {
     "texte": "Un mois écoulé, pas de SIRET, droits ARE France Travail bloqués.",
     "source": "Services Publics+ 7364931",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7364931_micro-entreprise-toujours-bloquee-apres-un-mois-avec-guichet-unique-inpi",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "usager"
    },
    {
     "texte": "Le bouton d'annulation est désactivé en statut « En attente de régularisation",
     "source": "SP+ 7364931",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7364931_micro-entreprise-toujours-bloquee-apres-un-mois-avec-guichet-unique-inpi",
     "fiabilite": "vérifié",
     "section": 2,
     "type": "usager"
    }
   ],
   "ideesForces": []
  },
  {
   "id": "guichet",
   "titre": "Le guichet unique : stable selon l'État, sans responsable selon les usagers",
   "synthese": [
    "Après des débuts chaotiques en 2023, l'État présente depuis 2024 le guichet unique comme « fonctionnel et stable », avec une disponibilité de 100 % et un traitement de 6 à 14 jours. Les chiffres officiels montrent pourtant qu'**une formalité de création sur sept et une modification sur cinq** sont définitivement rejetées. Les témoignages de 2025 et 2026 décrivent moins des pannes que l'absence d'un responsable : le guichet a le monopole du dépôt, mais pas la compétence de décider ni de corriger. Ce problème vient de la **loi PACTE**, qui a séparé l'opérateur des valideurs, autant que de l'**outil**."
   ],
   "sections": [
    {
     "titre": "Les chiffres officiels : volumes, délais et rejets",
     "blocs": [
      "Le guichet unique et le registre national des entreprises ont connu « d'importants dysfonctionnements » à leur mise en service le 1er janvier 2023. Selon l'audit flash de la Cour des comptes de décembre 2023, rapporté par des tiers, seulement 6 % des créations passaient par le portail en 2022 ([Copeps](https://copeps.fr/actualites/inpi-cour-des-comptes/) ; [Sénat, question Maurey](https://www.senat.fr/questions/base/2024/qSEQ240210102.html)) [secondaire ; rapport original non lu]. La réponse du ministère de l'Économie publiée le 17 juin 2025 donne les chiffres les plus complets ([AN, QE 3284](https://questions.assemblee-nationale.fr/q17/17-3284QE.htm)) [à recontrôler] : 6,6 millions de formalités depuis 2023, dont 1,5 million de créations, 980 000 modifications, 540 000 cessations et 820 000 dépôts de comptes en 2024 ; un traitement moyen de 6 à 14 jours calendaires selon le valideur ; et des taux de rejet définitif de **13,5 % pour les créations, 21,9 % pour les modifications, 18,5 % pour les radiations et 10,9 % pour les comptes annuels**. Le ministère reconnaît lui-même des écarts de taux de rejet entre valideurs et territoires.",
      "Les réponses suivantes sont plus rassurantes : un délai d'immatriculation de 1 à 9 jours (décembre 2025), un service « fonctionnel et stable » (septembre 2025), une disponibilité de 100 % (Sénat, mars 2026) ([AN, QE 6265](https://questions.assemblee-nationale.fr/q17/17-6265QE.htm) ; [AN, QE 4379](https://questions.assemblee-nationale.fr/q17/17-4379QE.htm)) [non vérifié, extraits]. Selon une réponse ministérielle, « aucune paralysie du service du guichet unique n'a été enregistrée depuis le 1er janvier 2025 » ([AN, QE 4448](https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE4448.pdf)) [non vérifié]. Depuis le 1er janvier 2025, la procédure de secours par Infogreffe est remplacée par un **récépissé daté** que l'INPI délivre en cas de difficulté grave, et dont la date vaut date de dépôt ([Legifiscal](https://www.legifiscal.fr/actualites-fiscales/3982-guichet-unique-nouvelle-procedure-cas-dysfonctionnement-2025.html) ; [Lefebvre Dalloz](https://open.lefebvre-dalloz.fr/actualites/droit-affaires/nouvelle-procedure-cas-difficulte-grave-fonctionnement-guichet-unique_ff30d7928-3d5e-4dd9-bb46-705763cf8393)) [secondaire].",
      "Les deux lectures sont compatibles [analyse]. Un service peut être disponible et rapide en moyenne tout en laissant sans issue une minorité de dossiers qui, rapportée à 1,5 million de créations par an, représente des dizaines de milliers d'entrepreneurs. Une partie des rejets tient sans doute à des dossiers incomplets ; l'écart entre territoires montre qu'une autre partie tient à des règles de contrôle divergentes entre valideurs [analyse]."
     ]
    },
    {
     "titre": "Ce que décrivent les usagers en 2025 et 2026",
     "blocs": [
      "Une micro-entrepreneuse écrit en mai 2026 : « Le Guichet Unique, monopole depuis janvier 2023, est inutilisable pour un profane. » Son dossier est parti au greffe, qui a répondu que l'activité relevait de l'URSSAF. L'INPI répond : « Nous prenons note de votre commentaire, lequel nous permettra de faire évoluer le guichet unique. » ([SP+ 7364931](https://www.plus.transformation.gouv.fr/experiences/7364931_micro-entreprise-toujours-bloquee-apres-un-mois-avec-guichet-unique-inpi)) [vérifié]. Un autre usager écrit en décembre 2025 : « Depuis que tout est centralisé sur l'INPI, c'est un vrai cauchemar ! » ([SP+ 6908838](https://www.plus.transformation.gouv.fr/experiences/6908838_le-guichet-unique-inpi-est-un-cauchemar)) [vérifié]. Un troisième dénonce, dès novembre 2024, « une véritable et inadmissible discrimination pour les entreprises qui font leur propres formalités » ([SP+ 5343777](https://www.plus.transformation.gouv.fr/experiences/5343777_formalites-des-entreprises-le-fiasco-du-guichet-unique)) [vérifié]. D'autres témoignages évoquent près de trois heures pour une formalité, contre moins de trente minutes auparavant au RCS, et plus de trente appels aux conseillers ([SP+ 5342486](https://www.plus.transformation.gouv.fr/experiences/5342486_des-demarches-impossibles-sur-le-guichet-unique-de-linpi)) [à recontrôler]. En janvier 2023, un avocat lyonnais parlait déjà d'« un véritable fiasco », et une expert-comptable demandait : « Pourquoi avoir fait Guichet unique alors qu'infogreffe.fr marchait si bien ? » ([L'Écho du Mardi](https://www.echodumardi.com/?p=69613)) [secondaire]."
     ]
    },
    {
     "titre": "Le monopole sans la responsabilité",
     "blocs": [
      "La réponse type de l'INPI résume le problème. À un usager qui a payé trois fois pour un transfert de siège, il répond que « les décisions de régularisation, de rejet ou de coûts relèvent de leurs compétences », c'est-à-dire celles des greffes ([SP+ 7505775](https://www.plus.transformation.gouv.fr/experiences/7505775_transfert-de-siege-hors-ressort)) [vérifié]. La loi PACTE a créé un **canal exclusif** de dépôt sans transférer la **compétence de décision**, qui reste aux greffes, aux chambres de métiers, à l'INSEE et à l'URSSAF [analyse]. Aucun acteur ne porte le dossier de bout en bout. Le problème est aggravé par la tarification : depuis 2026, le Conseil national des greffiers aurait demandé que les frais soient facturés « systématiquement, que la formalité soit validée ou refusée » ([LegalVision](https://www.legalvision.fr/cabinet-formalites-juridiques/tribune-juridique/refus-de-formalite-double-les-frais-de-greffe/)) [à recontrôler, page en 404]. Un usager a dû payer « 1,24€ de supplément du fait du rejet » et fournir des documents « comme si les greffes ne pouvaient pas se les communiquer » ([SP+ 7338460](https://www.plus.transformation.gouv.fr/experiences/7338460_changement-dadresse-du-siege-social)) [vérifié]. Le montant est dérisoire, le principe ne l'est pas : l'usager paie pour une correction qu'un acteur public lui impose [analyse]."
     ]
    }
   ],
   "accroche": "Après des débuts chaotiques en 2023, l'État présente depuis 2024 le guichet unique comme « fonctionnel et stable », avec une disponibilité de 100 % et un traitement de 6 à 14 jours.",
   "citations": [
    {
     "texte": "aucune paralysie du service du guichet unique n'a été enregistrée depuis le 1er janvier 2025",
     "source": "AN, QE 4448",
     "url": "https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE4448.pdf",
     "fiabilite": "non vérifié",
     "section": 0,
     "type": "politique"
    },
    {
     "texte": "Le Guichet Unique, monopole depuis janvier 2023, est inutilisable pour un profane.",
     "source": "SP+ 7364931",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7364931_micro-entreprise-toujours-bloquee-apres-un-mois-avec-guichet-unique-inpi",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "usager"
    },
    {
     "texte": "Nous prenons note de votre commentaire, lequel nous permettra de faire évoluer le guichet unique.",
     "source": "SP+ 7364931",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7364931_micro-entreprise-toujours-bloquee-apres-un-mois-avec-guichet-unique-inpi",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "usager"
    },
    {
     "texte": "Depuis que tout est centralisé sur l'INPI, c'est un vrai cauchemar !",
     "source": "SP+ 6908838",
     "url": "https://www.plus.transformation.gouv.fr/experiences/6908838_le-guichet-unique-inpi-est-un-cauchemar",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "usager"
    },
    {
     "texte": "une véritable et inadmissible discrimination pour les entreprises qui font leur propres formalités",
     "source": "SP+ 5343777",
     "url": "https://www.plus.transformation.gouv.fr/experiences/5343777_formalites-des-entreprises-le-fiasco-du-guichet-unique",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "usager"
    },
    {
     "texte": "Pourquoi avoir fait Guichet unique alors qu'infogreffe.fr marchait si bien ?",
     "source": "L'Écho du Mardi",
     "url": "https://www.echodumardi.com/?p=69613",
     "fiabilite": "secondaire",
     "section": 1,
     "type": "officiel"
    },
    {
     "texte": "les décisions de régularisation, de rejet ou de coûts relèvent de leurs compétences",
     "source": "SP+ 7505775",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7505775_transfert-de-siege-hors-ressort",
     "fiabilite": "vérifié",
     "section": 2,
     "type": "usager"
    },
    {
     "texte": "systématiquement, que la formalité soit validée ou refusée",
     "source": "LegalVision",
     "url": "https://www.legalvision.fr/cabinet-formalites-juridiques/tribune-juridique/refus-de-formalite-double-les-frais-de-greffe/",
     "fiabilite": "à recontrôler, page en 404",
     "section": 2,
     "type": "officiel"
    },
    {
     "texte": "1,24€ de supplément du fait du rejet",
     "source": "SP+ 7338460",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7338460_changement-dadresse-du-siege-social",
     "fiabilite": "vérifié",
     "section": 2,
     "type": "usager"
    },
    {
     "texte": "comme si les greffes ne pouvaient pas se les communiquer",
     "source": "SP+ 7338460",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7338460_changement-dadresse-du-siege-social",
     "fiabilite": "vérifié",
     "section": 2,
     "type": "usager"
    }
   ],
   "ideesForces": []
  },
  {
   "id": "vie-juridique",
   "titre": "Vie juridique : l'adresse inscrite dans les statuts et l'associé unique qui s'approuve lui-même",
   "synthese": [
    "Trois obligations récurrentes frappent la société d'une personne. Le **transfert de siège** est une modification des statuts, parce que la loi exige que les statuts mentionnent le siège ; il coûte de 300 à 500 € de frais officiels, davantage avec un prestataire, contre zéro pour un particulier qui déménage. Les **comptes annuels** sont établis par le président, approuvés par l'associé unique qui est la même personne, consignés dans un registre, puis déposés au greffe ; la confidentialité doit être demandée à chaque dépôt. La **déclaration des bénéficiaires effectifs** répète, pour une SASU détenue par une personne physique, une information déjà inscrite au registre. Ces obligations relèvent de la loi, pas de l'outil ; l'outil y ajoute ses propres défaillances."
   ],
   "sections": [
    {
     "titre": "Transfert de siège : qui décide, faut-il refaire les statuts, combien ça coûte",
     "blocs": [
      "En SARL et EURL, le transfert du siège en France « peut être décidé par le ou les gérants, sous réserve de ratification de cette décision par les associés » ([Légifrance, art. L223-18](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031013015)) [vérifié via l'extrait Légifrance]. En SAS et SASU, aucune règle légale ne fixe la compétence : « les statuts déterminent les décisions qui doivent être prises collectivement par les associés » ([Légifrance, art. L227-9](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019291762/)) [vérifié via l'extrait]. Cet article a été modifié par l'ordonnance n° 2025-229 du 12 mars 2025, en vigueur depuis le 1er octobre 2025, dont le contenu exact n'a pas été lu [vérifié via l'extrait]. Quand les statuts sont muets, les guides divergent entre décision du président et décision collective ([kohenavocats.fr](https://kohenavocats.fr/2026/10/28/transfert-siege-social-qui-decide-ratification-opposabilite-2026/) ; [Captain Contrat](https://www.captaincontrat.com/modification/transfert-de-siege/toutes-les-formalites-de-transfert-de-votre-siege-social)) [secondaire].",
      "Faut-il « refaire » les statuts ? Pas les réécrire, mais les **mettre à jour** : l'article L210-2 du code de commerce impose que les statuts déterminent le siège, et même une clause qui autorise le président à transférer le siège ne dispense pas de modifier l'article concerné ([Captain Contrat](https://www.captaincontrat.com/modification/transfert-de-siege/toutes-les-formalites-de-transfert-de-votre-siege-social)) [secondaire ; L210-2 à recontrôler]. C'est la **source législative** de toute la chaîne qui suit : décision, statuts mis à jour, annonce légale, formalité au guichet, insertion au BODACC [analyse].",
      "Les coûts s'additionnent. L'annonce de transfert coûte **109 € HT** en métropole en 2026, et il en faut **deux** en cas de changement de ressort de greffe ; si l'annonce regroupe plusieurs modifications, elle est facturée au caractère ([lecoindesentrepreneurs.fr](https://www.lecoindesentrepreneurs.fr/tarifs-2026-annonces-legales/) ; [legalvision.fr](https://www.legalvision.fr/cabinet-formalites-juridiques/tribune-juridique/nouveaux-prix-annonces-legales/) ; [wisestart.fr](https://wisestart.fr/guides/juridique/transfert-siege-social-hors-departement-cout/)) [secondaire]. Les frais de greffe d'une modification statutaire sont de **177,01 € TTC en 2026** selon une source ([lecoindesentrepreneurs.fr](https://www.lecoindesentrepreneurs.fr/tarifs-2026-frais-de-greffe/)) [secondaire], mais d'autres guides avancent 173,97 €, 188,81 €, 222,63 €, 230,79 € ou 243,27 € selon le ressort ([LegalPlace](https://www.legalplace.fr/guides/cout-transfert-siege-social/) ; [Indy](https://www.indy.fr/guide/creation-entreprise/etapes/siege-social/cout/) ; [Legalstart](https://www.legalstart.fr/fiches-pratiques/demarches-creation/frais-greffe/)) [secondaire]. Que six chiffres circulent pour un tarif réglementé est en soi un signe d'opacité [analyse]. La déclaration des bénéficiaires effectifs doit souvent être redéposée (37,14 € en 2026) [secondaire].",
      "Les notes estiment le coût officiel minimal à **310 à 360 € TTC** dans le même ressort, **450 à 500 €** hors ressort, et **500 à 900 €** avec un prestataire [analyse]. Un témoignage chiffre un transfert du 12e au 11e arrondissement de Paris à **626 € HT par société** via l'expert-comptable, pour un délai de « 6 à 8 semaines », et parle d'un « mécanisme administratif coûteux et rigide » ([tool-advisor.fr](https://tool-advisor.fr/creation-entreprise/comparatif/transfert-de-siege-social-prix/)) [secondaire]. Un usager qui a déménagé hors ressort en 2026 résume : « Total : plus de 356 €, soit le double de ce qui était annoncé au départ. » et « Deux réclamations, trois paiements, un mois de retard sur une formalité qui aurait dû être traitée en une fois. » ([SP+ 7505775](https://www.plus.transformation.gouv.fr/experiences/7505775_transfert-de-siege-hors-ressort)) [vérifié]."
     ]
    },
    {
     "titre": "Le cas limite : la commune renomme la rue",
     "blocs": [
      "Le cas le plus net est celui où l'entreprise ne déménage pas. La loi 3DS oblige les communes à créer une base d'adresses locales, ce qui conduit à renommer ou renuméroter des voies. La députée Barbara Pompili a relevé en 2023 que cette démarche, « étant gratuite pour les particuliers, elle est payante pour les sociétés », et que le transfert « revient à 192,01 euros sur le site de l'INPI, sans oublier le coût de la publication ». La question a été **retirée sans réponse** le 26 septembre 2023, en fin de mandat ([AN, QE 7107](https://www.assemblee-nationale.fr/dyn/16/questions/QANR5L16QE7107)) [vérifié]. Une décision administrative impose donc à l'entreprise une modification statutaire payante, sans qu'aucune autorité ne se soit prononcée [analyse]. L'outil a ajouté ses propres défauts : une question au Sénat a signalé des **transferts de siège vers de mauvaises adresses** et des radiations erronées ([Sénat, question Billon, 2024](https://www.senat.fr/questions/base/2024/qSEQ240612367.html)) [à recontrôler], et un usager ne peut plus modifier son siège parce qu'une erreur corrigée à l'INSEE et chez Infogreffe bloque encore la procédure ([SP+ 7010865](https://www.plus.transformation.gouv.fr/experiences/7010865_quand-un-blocage-administratif-paralyse-une-entreprise)) [vérifié]."
     ]
    },
    {
     "titre": "Comptes annuels : la formalité avec soi-même",
     "blocs": [
      "L'associé unique de SAS « approuve les comptes, après rapport du commissaire aux comptes s'il en existe un, dans le délai de six mois à compter de la clôture », et ses décisions sont répertoriées dans un registre ; il « ne peut déléguer ses pouvoirs » ([Légifrance, art. L227-9](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019291762/)) [vérifié via l'extrait]. Dans une SASU, la même personne établit les comptes comme président, les approuve comme associé unique et consigne sa propre décision dans un registre. Aucun tiers n'est protégé par cette approbation [analyse]. En EURL dont le gérant est l'associé unique, le dépôt des comptes tiendrait lieu d'approbation (L223-31), ce qui créerait une asymétrie avec la SASU [non vérifié]. La SASU ne peut pas non plus opter pour une comptabilité de type micro : bilan, compte de résultat et annexe sont exigés ([Dougs](https://www.dougs.fr/blog/des-obligations-en-comptabilite-sasu/)) [secondaire].",
      "Le dépôt au greffe coûte environ **44,62 €** (chiffre 2025) ([Legalstart](https://www.legalstart.fr/fiches-pratiques/demarches-creation/frais-greffe/)) [secondaire]. Depuis la loi PACTE, les micro-entreprises peuvent déclarer leurs comptes non publics et les petites entreprises masquer leur compte de résultat, à condition de joindre une **déclaration de confidentialité** à chaque dépôt ([Légifrance, art. L232-25](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038611013)) [vérifié]. Le relèvement des seuils d'environ 25 % par le décret n° 2024-152 a élargi ce bénéfice ([Lefebvre Dalloz](https://formation.lefebvre-dalloz.fr/actualite/nouveaux-seuils-de-taille-des-entreprises-compter-du-1er-mars-2024)) [secondaire]. La confidentialité reste une option à redemander chaque année, là où un statut par défaut suffirait [analyse]."
     ]
    },
    {
     "titre": "Bénéficiaires effectifs : une déclaration payante de ce que le registre sait déjà",
     "blocs": [
      "La déclaration coûte 21,41 € à la création et **37,14 €** à chaque modification en 2026 ([lecoindesentrepreneurs.fr](https://www.lecoindesentrepreneurs.fr/tarifs-2026-frais-de-greffe/)) [secondaire]. Elle répond à une obligation européenne de lutte contre le blanchiment, qui a sa logique pour les structures opaques. Mais son régime a changé deux fois : la Cour de justice de l'Union a invalidé l'accès du grand public le 22 novembre 2022, jugé disproportionné ([Jones Day](https://www.jonesday.com/fr/insights/2023/04/eu-court-limits-access-to-information-on-beneficial-owners-of-eu-companies)) [secondaire], et la France a filtré l'accès en juillet 2024 ([actu-juridique.fr](https://www.actu-juridique.fr/breves/entreprise/registre-des-beneficiaires-effectifs-les-nouvelles-modalites-dacces/)) [secondaire]. Pour une SASU dont l'associé unique est une personne physique déjà inscrite au RCS, le bénéficiaire effectif est cette personne par construction : la déclaration séparée et payante duplique une donnée que le greffe détient [analyse]. La banque la redemande ensuite au titre de ses propres obligations [analyse]."
     ]
    }
   ],
   "accroche": "Trois obligations récurrentes frappent la société d'une personne.",
   "citations": [
    {
     "texte": "peut être décidé par le ou les gérants, sous réserve de ratification de cette décision par les associés",
     "source": "Légifrance, art. L223-18",
     "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031013015",
     "fiabilite": "vérifié via l'extrait Légifrance",
     "section": 0,
     "type": "droit"
    },
    {
     "texte": "les statuts déterminent les décisions qui doivent être prises collectivement par les associés",
     "source": "Légifrance, art. L227-9",
     "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019291762/",
     "fiabilite": "vérifié via l'extrait",
     "section": 0,
     "type": "droit"
    },
    {
     "texte": "Total : plus de 356 €, soit le double de ce qui était annoncé au départ.",
     "source": "SP+ 7505775",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7505775_transfert-de-siege-hors-ressort",
     "fiabilite": "vérifié",
     "section": 0,
     "type": "usager"
    },
    {
     "texte": "Deux réclamations, trois paiements, un mois de retard sur une formalité qui aurait dû être traitée en une fois.",
     "source": "SP+ 7505775",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7505775_transfert-de-siege-hors-ressort",
     "fiabilite": "vérifié",
     "section": 0,
     "type": "usager"
    },
    {
     "texte": "étant gratuite pour les particuliers, elle est payante pour les sociétés",
     "source": "AN, QE 7107",
     "url": "https://www.assemblee-nationale.fr/dyn/16/questions/QANR5L16QE7107",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "politique"
    },
    {
     "texte": "revient à 192,01 euros sur le site de l'INPI, sans oublier le coût de la publication",
     "source": "AN, QE 7107",
     "url": "https://www.assemblee-nationale.fr/dyn/16/questions/QANR5L16QE7107",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "politique"
    },
    {
     "texte": "approuve les comptes, après rapport du commissaire aux comptes s'il en existe un, dans le délai de six mois à compter de la clôture",
     "source": "Légifrance, art. L227-9",
     "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019291762/",
     "fiabilite": "vérifié via l'extrait",
     "section": 2,
     "type": "droit"
    }
   ],
   "ideesForces": []
  },
  {
   "id": "comptable",
   "titre": "L'expert-comptable n'est obligatoire nulle part, mais le canal fiscal et la facturation électronique le rendent nécessaire",
   "synthese": [
    "Aucun texte n'impose à une SASU ou à une EURL de recourir à un expert-comptable, et le commissaire aux comptes n'est exigé qu'au-delà de seuils très supérieurs à la taille d'une société d'une personne. L'obligation naît du **canal** : une société à l'impôt sur les sociétés doit télétransmettre sa liasse en mode EDI, réservé à des partenaires payants, faute de formulaire public gratuit (constat de 2013-2014 à vérifier pour 2026). La facturation électronique reproduit le même schéma depuis septembre 2026 : l'obligation est publique, le canal est privé. Le ressenti de l'entrepreneur (« on m'oblige à prendre un comptable ») est donc juste dans les faits et faux en droit."
   ],
   "sections": [
    {
     "titre": "Ce que dit la loi et ce qu'impose le canal",
     "blocs": [
      "Les guides s'accordent : l'expert-comptable n'est « pas obligatoire » pour une SASU, à condition de maîtriser le plan comptable, la TVA et la fiscalité ([Dougs](https://www.dougs.fr/blog/des-obligations-en-comptabilite-sasu/) ; [copeps.fr](https://copeps.fr/actualites/sasu-avec-aucune-rentabilite-charge/)) [secondaire]. Mais des questions écrites de 2013-2014 relevaient que le portail fiscal ne proposait aucun formulaire en ligne pour l'impôt sur les sociétés et les liasses, contrairement à la TVA : la société est « contrainte de recourir à un “partenaire” EDI-TDFC autorisé, ou passer par un expert-comptable » ([AN QE 14-27570](https://www.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE27570.pdf) ; [AN QE 14-55753](https://www.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE55753.pdf)) [à recontrôler : extraits, situation 2026 non vérifiée]. Il est possible qu'un formulaire 2065 simplifié existe désormais en saisie en ligne ; les notes ne l'ont pas vérifié. Si le constat tient en 2026, il s'agit d'une **obligation de fait créée par le format de transmission, pas par la norme** [analyse].",
      "Le commissaire aux comptes n'est requis qu'au-delà de seuils alignés sur les seuils européens par la loi PACTE, puis relevés par le décret n° 2024-152 ; le défaut de nomination au-delà entraîne la nullité des délibérations ([Lefebvre Dalloz](https://formation.lefebvre-dalloz.fr/actualite/nomination-du-commissaire-aux-comptes-les-seuils-prendre-en-compte-pour-les-mandats-2024)) [secondaire]. Les montants cités de mémoire (5 M€ de bilan, 10 M€ de chiffre d'affaires, 50 salariés) sont très au-delà d'une SASU unipersonnelle [non vérifié].",
      "Le coût de l'expert-comptable en ligne pour une SASU unipersonnelle serait de l'ordre de 1 200 à 3 000 € par an [non vérifié : aucune source fiable lue]. L'enquête du Syndicat des indépendants de mars 2025 (2 140 répondants) donne l'ordre de grandeur du phénomène : **85 % des indépendants externalisent** leurs tâches administratives, pour un coût d'environ **2 % du chiffre d'affaires** ([L'info durable](https://www.linfodurable.fr/les-patrons-de-tpe-jugent-la-simplification-administrative-prioritaire-selon-une-etude-50058)) [vérifié]. Ce coût fixe, indépendant du chiffre d'affaires, pèse le plus sur les plus petites structures [analyse]."
     ]
    },
    {
     "titre": "Facturation électronique : une obligation publique, un canal privé",
     "blocs": [
      "Depuis le **1er septembre 2026**, toutes les entreprises doivent pouvoir **recevoir** des factures électroniques ; les PME et micro-entreprises ont jusqu'au **1er septembre 2027** pour en **émettre**. Le canal est une plateforme agréée, définie comme « une entreprise privée immatriculée par l'État », au libre choix de l'entreprise. Une SASU de conseil, dont la TVA est exigible à l'encaissement, doit en outre transmettre ses données de paiement (e-reporting) ([impots.gouv.fr](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique)) [vérifié]. L'obligation de réception concerne aussi les entreprises en franchise de TVA ([Keobiz](https://www.keobiz.fr/le-mag/facturation-electronique-calendrier-2026-2027/)) [secondaire].",
      "Le gouvernement assume ce choix. Interrogé en juillet 2026 sur les TPE, dont « beaucoup redoutent le coût financier de cette transition », le ministère répond que les solutions sont « parfois gratuites ou à très faible coût », reconnaît que « ce temps administratif n'est pas toujours valorisé mais constitue néanmoins une réelle charge », et justifie l'absence de portail public par le fait qu'il « aurait constitué une cible évidente et attractive pour une attaque d'ampleur » ([AN, QE 16666](https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE16666)) [vérifié]. Une autre question relève que des micro-entreprises qui émettent quelques factures par an doivent choisir entre **101 plateformes agréées** ([AN, QE 15776](https://questions.assemblee-nationale.fr/q17/17-15776QE.htm)) [à recontrôler]. Des offres gratuites existent, comme celle annoncée par le réseau des chambres de métiers en juillet 2026 ([artisanat.fr](https://www.artisanat.fr/media/3163/download)) [à recontrôler]. L'argument de sécurité est sérieux ; reste que l'État crée une obligation dont il délègue le seul canal d'exécution au marché, comme pour la liasse fiscale [analyse]."
     ]
    }
   ],
   "accroche": "Aucun texte n'impose à une SASU ou à une EURL de recourir à un expert-comptable, et le commissaire aux comptes n'est exigé qu'au-delà de seuils très supérieurs à la taille d'une société d'une personne.",
   "citations": [
    {
     "texte": "contrainte de recourir à un “partenaire” EDI-TDFC autorisé, ou passer par un expert-comptable",
     "source": "AN QE 14-27570",
     "url": "https://www.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE27570.pdf",
     "fiabilite": "à recontrôler : extraits, situation 2026 non vérifiée",
     "section": 0,
     "type": "politique"
    },
    {
     "texte": "une entreprise privée immatriculée par l'État",
     "source": "impots.gouv.fr",
     "url": "https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "officiel"
    },
    {
     "texte": "beaucoup redoutent le coût financier de cette transition",
     "source": "AN, QE 16666",
     "url": "https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE16666",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "politique"
    },
    {
     "texte": "parfois gratuites ou à très faible coût",
     "source": "AN, QE 16666",
     "url": "https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE16666",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "politique"
    },
    {
     "texte": "ce temps administratif n'est pas toujours valorisé mais constitue néanmoins une réelle charge",
     "source": "AN, QE 16666",
     "url": "https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE16666",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "politique"
    },
    {
     "texte": "aurait constitué une cible évidente et attractive pour une attaque d'ampleur",
     "source": "AN, QE 16666",
     "url": "https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE16666",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "politique"
    }
   ],
   "ideesForces": []
  },
  {
   "id": "cfe",
   "titre": "La CFE est lisible une fois reconstituée, mais aucun document ne la reconstitue pour l'entrepreneur",
   "synthese": [
    "La cotisation foncière des entreprises est due par presque toute entreprise, même sans local, sur une base minimum que chaque commune fixe dans une fourchette nationale indexée sur le chiffre d'affaires de l'année N-2. Ses règles tiennent en une fiche officielle, mais le montant dépend de trois décideurs (État, commune ou intercommunalité, CCI), l'avis n'est jamais envoyé par courrier, une exonération de droit suppose un formulaire que le créateur ignore, et la règle la plus protectrice (pas de CFE sans chiffre d'affaires pour une entreprise sans salarié) n'apparaît pas sur la fiche. L'étude préalable classait la « CFE sans chiffre d'affaires » comme un mythe ; il faut corriger : c'est **en partie vrai, et surtout illisible**. Le reste de la fiscalité ajoute une déclaration pour un impôt nul (CVAE) et des seuils instables (TVA)."
   ],
   "sections": [
    {
     "titre": "Pourquoi l'entrepreneur ne sait pas d'où vient le montant",
     "blocs": [
      "La CFE concerne « toute entreprise et personne exerçant une activité professionnelle non salariée », y compris à domicile ou chez les clients. Sa base réelle est la valeur locative des biens utilisés en N-2, au taux voté par la commune ([entreprendre.service-public, F23547](https://entreprendre.service-public.gouv.fr/vosdroits/F23547)) [vérifié]. Sans local, une **base minimum** s'applique, dans une fourchette fixée par la loi selon le chiffre d'affaires de N-2 [vérifié, même source] :",
      "| Chiffre d'affaires HT de N-2 | Base minimum 2026 (montant fixé par la commune ou l'EPCI) |\n|---|---|\n| ≤ 5 000 € | exonération |\n| ≤ 10 000 € | 250 € à 597 € |\n| 10 001 à 32 600 € | 250 € à 1 194 € |\n| 32 601 à 100 000 € | 250 € à 2 509 € |\n| 100 001 à 250 000 € | 250 € à 4 183 € |\n| 250 001 à 500 000 € | 250 € à 5 974 € |\n| > 500 000 € | 250 € à 7 769 € |",
      "Il s'agit d'une **base** : s'y appliquent le taux communal, la taxe additionnelle CCI (1,12 % de la base) et 1 % de frais de gestion ([F23547](https://entreprendre.service-public.gouv.fr/vosdroits/F23547)) [vérifié]. Le montant réellement payé ne figure donc sur aucun barème national [analyse]. Les numéros d'articles du CGI (1447, 1478, 1647 D) n'ont pas été relus sur Légifrance [non vérifié].",
      "Quatre facteurs rendent la CFE incompréhensible [analyse]. Trois décideurs fixent le montant : l'État pour la fourchette, la commune ou l'intercommunalité pour la base et le taux, la CCI pour la taxe additionnelle. La base porte sur N-2, sans lien visible avec l'activité de l'année. L'avis est « dématérialisé (et non par courrier) » ([F23547](https://entreprendre.service-public.gouv.fr/vosdroits/F23547)) [vérifié], sur un espace que la fiche appelle « compte fiscal en ligne » et « Portailpro » et que d'autres sources nomment « espace professionnel » [vérifié]. L'échéance du **15 décembre** n'est annoncée par aucun courrier, alors que le retard serait majoré de 5 % [non vérifié pour la majoration]. Accéder à l'avis peut même exiger une habilitation : un usager écrit « Je voulais consulter mon avis CFE. » puis « Il est question d'habilitation, de substitution. », et l'administration répond qu'elle comprend que « la situation peut sembler complexe » ([SP+ 4336895](https://www.plus.transformation.gouv.fr/experiences/4336895_impotsgouv-espace-professionnel)) [vérifié].",
      "Le gouvernement a reconnu en 2014 que la réforme du barème pouvait aussi « être source de recettes supplémentaires pour les collectivités », et que la DGFiP peinait à outiller les collectivités en raison du secret fiscal ([AN, QE 24767](https://questions.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE24767.pdf)) [à recontrôler]. Des intercommunalités révisent leurs bases minimum au nom de l'« équité fiscale » ([Pays de Landi](https://www.paysdelandi.com/wp-content/uploads/2024/07/DB-2024-06-065-Fiscalite-Base-minimum-de-CFE-2025.pdf)) [secondaire]."
     ]
    },
    {
     "titre": "Les exonérations existent, mais il faut les connaître",
     "blocs": [
      "La fiche officielle pose qu'« Une entreprise est exonérée de CFE l'année de sa création », puis que la base est réduite de moitié l'année suivante ; une entreprise dont le chiffre d'affaires de N-2 ne dépasse pas 5 000 € est exonérée ([F23547](https://entreprendre.service-public.gouv.fr/vosdroits/F23547)) [vérifié]. Mais l'exonération de l'année de création suppose une **déclaration 1447-C-SD** au service des impôts avant le 31 décembre, que la fiche présente à la fois comme un dépôt papier et comme une démarche en ligne [vérifié]. Le créateur passé par le guichet unique, censé dispenser de redéclarer, n'a aucune raison de connaître ce formulaire [analyse]. Certains services des impôts ne l'exigeraient pas, selon des forums [non vérifié].",
      "La règle la plus protectrice est doctrinale. En 2015, le ministre a indiqué que les entreprises sans salariés sont « considérées comme n'ayant pas débuté leur activité tant qu'elles n'ont réalisé aucun chiffre d'affaires ou recettes », et ne sont donc pas imposables ([Sénat, QE 14558](https://www.senat.fr/questions/base/2015/qSEQ150114558.html)) [vérifié]. Cette règle est **absente de la fiche officielle 2026** [analyse]. Une SASU sans salarié et sans chiffre d'affaires ne devrait donc rien payer, mais l'entrepreneur qui reçoit un avis doit connaître cette doctrine pour la faire valoir [analyse]. La fiche elle-même alterne « année de création » et « année de démarrage de l'activité » [vérifié], et un bandeau indiquerait qu'elle ne concerne pas les micro-entrepreneurs alors que le corps du texte les inclut [à recontrôler, à relire visuellement]."
     ]
    },
    {
     "titre": "La domiciliation fixe l'impôt",
     "blocs": [
      "Sans local, la base minimum et le taux sont ceux de la **commune de domiciliation**, qui peut être le domicile du dirigeant ou le lieu d'un contrat de domiciliation commerciale ; avec plusieurs établissements, elle est due au principal établissement, « pas forcément le siège social » ([F23547](https://entreprendre.service-public.gouv.fr/vosdroits/F23547)) [vérifié]. Le montant d'un impôt dépend donc d'un choix contractuel sans rapport avec l'activité, ce qui ouvre un levier d'optimisation et une source d'iniquité entre entreprises identiques [analyse]. En Allemagne, la seule taxe locale comparable, la Gewerbesteuer, porte sur le **bénéfice** : une GmbH sans bénéfice ne paie rien ([§ 11 GewStG](https://www.gesetze-im-internet.de/gewstg/__11.html)) [vérifié]."
     ]
    },
    {
     "titre": "CVAE, TVA et calendrier : instabilité et déclarations inutiles",
     "blocs": [
      "La CVAE n'est due qu'au-delà de 500 000 € de chiffre d'affaires, mais « Toute entreprise dont le chiffre d'affaires est supérieur à 152 500 € doit réaliser la déclaration » ([entreprendre.service-public, F23546](https://entreprendre.service-public.gouv.fr/vosdroits/F23546)) [vérifié]. Entre ces deux seuils, l'entreprise **déclare un impôt nul** [analyse]. Sa suppression a suivi quatre trajectoires en quatre ans ; dans le texte retenu après le 49-3 pour 2026, « l'article 11 disparaît purement et simplement », et la suppression est renvoyée à 2030 ([Legifiscal, n° 4401](https://www.legifiscal.fr/actualites-fiscales/4401-plf-2026-49-3-baisse-cvae-2026.html)) [secondaire]. La franchise de TVA a connu le même sort : un seuil unique de 25 000 € voté en loi de finances pour 2025, gelé trois fois, puis abandonné par une loi spéciale ; « Le seuil de 25.000 € adopté par la loi de finances pour 2025 est donc écarté » ([Legifiscal, n° 4289](https://www.legifiscal.fr/actualites-fiscales/4289-adoption-definitive-texte-seuils-franchise-base-tva.html)) [secondaire]. En 2025, un créateur ne pouvait pas savoir s'il devait facturer la TVA [analyse].",
      "Pour une SASU au réel simplifié, président non rémunéré, sans salarié ni véhicule, les notes comptent **7 à 10 actes par an sur trois ou quatre portails** (impots.gouv, net-entreprises, urssaf.fr, guichet unique) : liasse et solde d'IS, déclaration annuelle et acomptes de TVA, CFE, comptes au greffe, déclaration de revenus du dirigeant ; un président rémunéré ajoute douze DSN par an [analyse ; dates non relues sur impots.gouv]. Les notions de base ne coïncident pas entre impôts : la CFE retient le chiffre d'affaires de N-2, la CVAE celui de l'année, la franchise de TVA ceux de N-1 et N ([F23547](https://entreprendre.service-public.gouv.fr/vosdroits/F23547) ; [F23546](https://entreprendre.service-public.gouv.fr/vosdroits/F23546)) [vérifié]."
     ]
    }
   ],
   "accroche": "La cotisation foncière des entreprises est due par presque toute entreprise, même sans local, sur une base minimum que chaque commune fixe dans une fourchette nationale indexée sur le chiffre d'affaires de l'année N-2.",
   "citations": [
    {
     "texte": "toute entreprise et personne exerçant une activité professionnelle non salariée",
     "source": "entreprendre.service-public, F23547",
     "url": "https://entreprendre.service-public.gouv.fr/vosdroits/F23547",
     "fiabilite": "vérifié",
     "section": 0,
     "type": "officiel"
    },
    {
     "texte": "Je voulais consulter mon avis CFE.",
     "source": "SP+ 4336895",
     "url": "https://www.plus.transformation.gouv.fr/experiences/4336895_impotsgouv-espace-professionnel",
     "fiabilite": "vérifié",
     "section": 0,
     "type": "usager"
    },
    {
     "texte": "Il est question d'habilitation, de substitution.",
     "source": "SP+ 4336895",
     "url": "https://www.plus.transformation.gouv.fr/experiences/4336895_impotsgouv-espace-professionnel",
     "fiabilite": "vérifié",
     "section": 0,
     "type": "usager"
    },
    {
     "texte": "être source de recettes supplémentaires pour les collectivités",
     "source": "AN, QE 24767",
     "url": "https://questions.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE24767.pdf",
     "fiabilite": "à recontrôler",
     "section": 0,
     "type": "politique"
    },
    {
     "texte": "Une entreprise est exonérée de CFE l'année de sa création",
     "source": "F23547",
     "url": "https://entreprendre.service-public.gouv.fr/vosdroits/F23547",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "officiel"
    },
    {
     "texte": "considérées comme n'ayant pas débuté leur activité tant qu'elles n'ont réalisé aucun chiffre d'affaires ou recettes",
     "source": "Sénat, QE 14558",
     "url": "https://www.senat.fr/questions/base/2015/qSEQ150114558.html",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "politique"
    },
    {
     "texte": "Toute entreprise dont le chiffre d'affaires est supérieur à 152 500 € doit réaliser la déclaration",
     "source": "entreprendre.service-public, F23546",
     "url": "https://entreprendre.service-public.gouv.fr/vosdroits/F23546",
     "fiabilite": "vérifié",
     "section": 3,
     "type": "officiel"
    },
    {
     "texte": "l'article 11 disparaît purement et simplement",
     "source": "Legifiscal, n° 4401",
     "url": "https://www.legifiscal.fr/actualites-fiscales/4401-plf-2026-49-3-baisse-cvae-2026.html",
     "fiabilite": "secondaire",
     "section": 3,
     "type": "officiel"
    },
    {
     "texte": "Le seuil de 25.000 € adopté par la loi de finances pour 2025 est donc écarté",
     "source": "Legifiscal, n° 4289",
     "url": "https://www.legifiscal.fr/actualites-fiscales/4289-adoption-definitive-texte-seuils-franchise-base-tva.html",
     "fiabilite": "secondaire",
     "section": 3,
     "type": "officiel"
    }
   ],
   "ideesForces": []
  },
  {
   "id": "urssaf",
   "titre": "URSSAF : silencieuse pour le président non payé, désynchronisée pour les indépendants",
   "synthese": [
    "Le président de SASU est assimilé salarié : non rémunéré, il ne cotise pas et l'URSSAF est quasi absente de sa vie, avec en contrepartie aucune protection (pas de retraite ni d'indemnités journalières). Les difficultés sociales touchent surtout le gérant d'EURL et le micro-entrepreneur, travailleurs indépendants : régularisations décalées d'un an, et surtout des fichiers qui ne suivent pas le registre. La médiation des indépendants a doublé en 2023, et les trois quarts des saisines portent sur l'affiliation, le calcul ou le recouvrement."
   ],
   "sections": [
    {
     "titre": "Le décalage et la désynchronisation",
     "blocs": [
      "Pour les indépendants, l'URSSAF ajuste les cotisations provisionnelles de l'année et régularise celles de l'année précédente après la déclaration de revenus ([Previssima](https://www.previssima.fr/actualite/travailleurs-independants-vous-pouvez-realiser-votre-declaration-de-revenus-2024-a-compter-du-10-avril-2025.html)) [secondaire]. Les appels de régularisation arrivent donc parfois quand l'activité a baissé ou cessé, comme la CFE calculée sur N-2 : deux prélèvements « en retard » sur la réalité économique [analyse]. Pour le président de SASU rémunéré, des DSN mensuelles s'ajoutent [non vérifié].",
      "Les fichiers ne se synchronisent pas. Une micro-entrepreneuse écrit en avril 2026 : « Pourtant, l'URSSAF refuse de s'aligner sur les données de l'INSEE. » ([SP+ 7274240](https://www.plus.transformation.gouv.fr/experiences/7274240_incompetence-administrative-en-cascade-lurssaf-multiplie-les-erreurs-dadresse)) [vérifié] ; l'URSSAF lui demande la formalité validée par l'INPI pour corriger son dossier à la main [à recontrôler]. Dans un autre dossier, l'URSSAF explique que si elle ignore la nouvelle activité, « c'est parce que l'INPI n'a pas transmis l'information » ([SP+ 7022348](https://www.plus.transformation.gouv.fr/experiences/7022348_abus)) [à recontrôler]. Un usager bloqué par une fenêtre de refus « même avec mon SIRET et mon numéro de Sécurité sociale » s'entend répondre : « Ce blocage n'est donc pas une anomalie technique, mais une conséquence du type d'affiliation enregistré. » ([SP+ 6992033](https://www.plus.transformation.gouv.fr/experiences/6992033_incoherence)) [vérifié]. Un autre découvre un second compte créé à son insu et une demande de cotisations pour 2023 et 2024 ([SP+ 6530623](https://www.plus.transformation.gouv.fr/experiences/6530623_creation-dun-autre-compte-sans-que-je-le-sache)) [vérifié]. Le micro-entrepreneur paie la CFE sur impots.gouv mais la taxe CCI qui l'accompagne sur le site de l'URSSAF ([F23547](https://entreprendre.service-public.gouv.fr/vosdroits/F23547)) [vérifié]."
     ]
    },
    {
     "titre": "La médiation absorbe les défauts de coordination",
     "blocs": [
      "La médiation des travailleurs indépendants a vu ses demandes augmenter de **110 %** en 2023, au-delà de 8 500 dossiers, après la reprise du recouvrement forcé ; **78 %** portent sur l'affiliation, le calcul ou le recouvrement ([CPSTI, communiqué](https://www.ghr.fr/IMG/pdf/cpsti-communique-presse-rapport-mediation-2023.pdf)) [à recontrôler]. Le droit à l'erreur (loi ESSOC de 2018) existe mais ne couvre ni la mauvaise foi ni les erreurs répétées [non vérifié]. Dans l'enquête du SDI, l'URSSAF obtient **5,4 sur 10**, devant la Sécurité sociale (4,9) et derrière les impôts (5,9) ([L'info durable](https://www.linfodurable.fr/les-patrons-de-tpe-jugent-la-simplification-administrative-prioritaire-selon-une-etude-50058)) [vérifié]. Le rapport du médiateur national de l'URSSAF n'a pas été trouvé."
     ]
    }
   ],
   "accroche": "Le président de SASU est assimilé salarié : non rémunéré, il ne cotise pas et l'URSSAF est quasi absente de sa vie, avec en contrepartie aucune protection (pas de retraite ni d'indemnités journalières).",
   "citations": [
    {
     "texte": "Pourtant, l'URSSAF refuse de s'aligner sur les données de l'INSEE.",
     "source": "SP+ 7274240",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7274240_incompetence-administrative-en-cascade-lurssaf-multiplie-les-erreurs-dadresse",
     "fiabilite": "vérifié",
     "section": 0,
     "type": "usager"
    },
    {
     "texte": "c'est parce que l'INPI n'a pas transmis l'information",
     "source": "SP+ 7022348",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7022348_abus",
     "fiabilite": "à recontrôler",
     "section": 0,
     "type": "usager"
    },
    {
     "texte": "même avec mon SIRET et mon numéro de Sécurité sociale",
     "source": "SP+ 6992033",
     "url": "https://www.plus.transformation.gouv.fr/experiences/6992033_incoherence",
     "fiabilite": "vérifié",
     "section": 0,
     "type": "usager"
    },
    {
     "texte": "Ce blocage n'est donc pas une anomalie technique, mais une conséquence du type d'affiliation enregistré.",
     "source": "SP+ 6992033",
     "url": "https://www.plus.transformation.gouv.fr/experiences/6992033_incoherence",
     "fiabilite": "vérifié",
     "section": 0,
     "type": "usager"
    }
   ],
   "ideesForces": []
  },
  {
   "id": "fermeture",
   "titre": "Fermer coûte plus d'étapes que créer, et peut se révéler impossible",
   "synthese": [
    "Fermer une SASU ou une EURL solvable exige deux décisions, deux annonces légales, deux formalités au guichet unique et au moins un à trois mois, pour 330 à 500 € de frais obligatoires. La transmission universelle de patrimoine, qui évite la liquidation, est réservée à l'associé unique personne morale. Le rétablissement professionnel, voie la plus légère pour effacer des dettes, est réservé aux personnes physiques. La SASU du fondateur cumule donc les deux exclusions. Le micro-entrepreneur ferme en une déclaration, mais doit souvent payer la CFE de toute l'année. Les cas les plus graves du dossier sont ici : radiations que l'outil ne permet pas, et entrepreneurs privés de RSA faute d'être radiés. La perception de complexité de la cessation a bondi de 19 points en 2022, et les radiations d'office ont presque doublé en 2025, signe d'un stock de sociétés jamais fermées."
   ],
   "sections": [
    {
     "titre": "La liquidation amiable : deux fois chaque étape",
     "blocs": [
      "La fermeture amiable suit trois temps : dissolution, liquidation, radiation ([justice.fr](https://www.justice.fr/fiche/cessation-activite-societe-dissolution-volontaire)) [à recontrôler]. La déclaration de dissolution se fait obligatoirement en ligne sur le guichet unique depuis 2023, dans le mois suivant la décision et après l'annonce ([LegalPlace](https://www.legalplace.fr/guides/dissolution-entreprise/) ; [CCI Paris IDF](https://entreprises.cci-paris-idf.fr/fiches-pratiques/comment-fermer-une-societe)) [secondaire]. La liquidation doit être close dans les trois ans ; le dossier de radiation, déposé dans le mois suivant la clôture, comprend la preuve de la seconde annonce, le procès-verbal et les comptes définitifs ; la société disparaît à la publication de la radiation au BODACC ([CCI Paris IDF](https://entreprises.cci-paris-idf.fr/fiches-pratiques/comment-fermer-une-societe)) [secondaire]. Le coût est estimé à **330 à 500 €** de frais obligatoires ([LegalPlace](https://www.legalplace.fr/guides/dissolution-entreprise/)) [secondaire], et un guide cite 14,35 € pour la seule radiation, montant probablement ancien ([LegalVision](https://www.legalvision.fr/guides-juridiques/fermer-son-entreprise/formalites-dissolution-et-liquidation-amiable-societe/)) [secondaire, à recontrôler]. Les sources ne concordent pas.",
      "Les deux temps ont une raison : la personnalité morale doit survivre pour vendre l'actif et payer les créanciers, que la première annonce informe [analyse]. Mais pour un associé unique sans actif ni passif, cela double les formalités sans contrepartie visible : deux annonces payantes, deux passages au guichet, deux décisions de la même personne envers elle-même. La pratique de la « dissolution-liquidation simultanée » existe pour cette raison ([Le Coin des entrepreneurs](https://www.lecoindesentrepreneurs.fr/dissolution-liquidation-anticipee-demarches-formalites/)) [secondaire].",
      "La **transmission universelle de patrimoine** permet à un associé unique personne morale de dissoudre la société par décision unilatérale, sans liquidation, après un délai d'opposition des créanciers de **30 jours** ([Eurojuris](https://www.eurojuris.fr/articles/realiser-une-transmission-universelle-de-patrimoine-en-crise-sanitaire-39538.htm) ; [Kohen Avocats](https://kohenavocats.fr/?p=2139269)) [à recontrôler]. Elle est inapplicable à l'associé unique personne physique [non vérifié : règle connue, non confirmée par une source lue]. La même SASU disparaît donc en un mois si elle appartient à une holding, et en plusieurs mois avec deux annonces si elle appartient à son fondateur [analyse].",
      "La **mise en sommeil** permet de suspendre l'activité deux ans au plus, mais les comptes annuels, leur approbation et leur dépôt restent obligatoires, et les cotisations du dirigeant restent dues ([CCI Paris IDF](https://www.entreprises.cci-paris-idf.fr/fiches-pratiques/quelles-sont-les-regles-de-la-mise-en-sommeil-dune-societe)) [secondaire]. La pause coûte presque autant qu'une activité [analyse]."
     ]
    },
    {
     "titre": "Le micro-entrepreneur : une déclaration, puis la CFE de l'année entière",
     "blocs": [
      "La micro-entreprise se ferme par une déclaration de cessation sur le guichet unique, et l'URSSAF radie d'office après 24 mois sans chiffre d'affaires ([autoentrepreneur.urssaf.fr](https://www.autoentrepreneur.urssaf.fr/portail/accueil/gerer-mon-auto-entreprise/cesser-mon-auto-entreprise.html)) [à recontrôler]. Mais la CFE est due pour l'année entière par l'exploitant au 1er janvier ; le dégrèvement des mois restants en cas de cessation totale n'est accordé que **sur réclamation** ([impots.gouv.fr](https://www.impots.gouv.fr/professionnel/questions/lannee-de-cessation-suis-je-redevable-de-la-totalite-de-la-cotisation) ; [BOFiP](https://bofip.impots.gouv.fr/bofip/1255-PGP.html)) [à recontrôler]. Une fermeture au 2 janvier rend donc exigible la CFE de l'année, et la charge de la démarche est inversée [analyse]. Les guides se contredisent : l'un affirme « Vous êtes exempté de la CFE dès la cessation d'activité », l'autre que la CFE est due pour l'année ([copeps](https://copeps.fr/actualites/radiation-auto-entrepreneur-et-cfe/) ; [propulsebyca](https://propulsebyca.fr/micro-entrepreneur/cessation-activite)) [secondaire]. Le passage de la micro-entreprise à une société est traité comme une cession, sans prorata ([BOFiP](https://bofip.impots.gouv.fr/bofip/1255-PGP.html)) [à recontrôler]. Et un ex-micro-entrepreneur radié par l'URSSAF a vu sa nouvelle création refusée parce que son ancien SIREN subsistait ; l'URSSAF annonce une analyse manuelle de **6 à 10 semaines** ([SP+ 6754094](https://www.plus.transformation.gouv.fr/experiences/6754094_recreation-dentreprise-apres-radiation-urssaf-auto-entreprise)) [secondaire]."
     ]
    },
    {
     "titre": "L'entreprise endettée : la sortie légère fermée aux sociétés",
     "blocs": [
      "Le **rétablissement professionnel** efface les dettes en procédure courte, mais il est réservé au débiteur **personne physique** dont l'actif est inférieur à **15 000 €**, sans salarié depuis six mois ([Lefebvre Dalloz](https://formation.lefebvre-dalloz.fr/actualite/retablissement-professionnel-et-effacement-des-dettes-la-lumiere-de-la-reforme-du-droit-des-entreprises-en-difficulte-par-lordonnance-du-15-septembre-2021-ndeg2021-1193) ; [Bpifrance Création](https://bpifrance-creation.fr/encyclopedie/prevenir-traiter-difficultes/traitement-difficultes/procedure-retablissement)) [à recontrôler]. Le micro-entrepreneur y a accès ; le fondateur de SASU, qui a choisi la société « pour protéger son patrimoine », n'a que la liquidation judiciaire [analyse]. Une société qui ne peut payer ses frais de fermeture est techniquement en cessation des paiements et bascule au tribunal pour quelques centaines d'euros [analyse]."
     ]
    },
    {
     "titre": "Radiations impossibles et sociétés zombies",
     "blocs": [
      "C'est ici que l'outil contredit le plus nettement la loi. Un usager écrit en 2025 : « Le site bloque à l'étape de déclaration de la radiation » et « Cette option, pourtant prévue par la loi, n'existe tout simplement pas sur la plateforme. » ([SP+ 6178705](https://www.plus.transformation.gouv.fr/experiences/6178705_avis-tres-negatif-radiation-dentreprise-impossible-le-guichet-unique-de-linpi)) [vérifié]. À La Réunion, en 2026, une cessation définitive échoue depuis trois semaines parce que le système affiche « Au moins une modification doit être demandée avant de valider votre brouillon », alors que l'activité est déjà radiée ([SP+ 7351491](https://www.plus.transformation.gouv.fr/experiences/7351491_cessation-entreprise-impossible-inpi-depuis-1-mois-bug-connu-par-eux)) [vérifié]. Dans les Hauts-de-Seine, une demande de radiation tentée par téléphone, formulaire de contact et formulaire en ligne aboutit à ce constat : « Elles ont mis six mois pour enfin comprendre que c'était une simple demande de radiation et non un dépôt de bilan ». Entre-temps, l'ASS est suspendue et le RSA refusé, car « le simple statut d'entrepreneur interdit l'accès au RSA / ASS » ; la CAF renvoie vers l'INSEE ([SP+ 7058286](https://www.plus.transformation.gouv.fr/experiences/7058286_inpi-guichet-unique-cfe-demande-de-radiation)) [vérifié]. C'est une **boucle réelle entre administrations** : pas de minimum social tant qu'on est inscrit, pas de radiation tant que le guichet ne qualifie pas la demande, et un renvoi vers un organisme qui n'est plus le point d'entrée [analyse].",
      "Le greffe peut radier d'office une société qui a déclaré une cessation totale depuis plus de deux ans (R123-130) ([Le Monde du Droit](https://www.lemondedudroit.fr/affaires/273-societes/17975-avis-ccrcs-radiation-au-rcs-apres-cessation-totale-dactivite-de-la-societe-en-cas-dabsence-persistante-de-liquidation.html)) [à recontrôler]. Les radiations d'office ont atteint **83 597 en 2025, en hausse de 88,8 %** ([Le Moniteur](https://www.lemoniteur.fr/negoce/en-2025-les-radiations-dentreprises-ont-explose.PRVWPSYBRNFBLKXGRTNBPYYNXU.html)) [secondaire], sur 454 673 radiations au RCS contre 310 066 en 2024 ([Infogreffe](https://www.infogreffe.fr/actualites/2025---une-annee-dominee-par-les-difficultes-des-entreprises)) [secondaire]. Or la radiation d'office **ne met pas fin aux fonctions du gérant** ([Gazette du Palais](https://www.labase-lextenso.fr/gazette-du-palais/2020-n15/la-radiation-d-office-d-une-societe-du-rcs-ne-met-pas-fin-aux-fonctions-de-son-gerant-GPL377d2)) [secondaire] : la société disparaît du registre sans être liquidée, et les dettes subsistent [analyse]. L'ampleur des radiations d'office suggère que la fermeture volontaire est assez coûteuse ou opaque pour que beaucoup abandonnent leur société plutôt que la liquider [analyse ; une partie relève aussi de campagnes de nettoyage, selon [France Stratégie](https://www.strategie-plan.gouv.fr/point-de-vue/sorties-volontaires-dentreprises-ont-retrouve-2021-rythme-de-2019), à recontrôler].",
      "La perception suit : selon le baromètre DITP 2022, la cessation d'activité est jugée complexe par **53 % des entreprises (+19 points)**, quand la création ne l'est plus que par 37 % (−21 points) ([Sénat, rapport n° 743](https://www.senat.fr/rap/r22-743/r22-7431.pdf)) [secondaire]. Le Syndicat des indépendants demande que la clôture d'un compte bancaire professionnel soit gratuite, « comme pour les particuliers » ([L'info durable](https://www.linfodurable.fr/les-patrons-de-tpe-jugent-la-simplification-administrative-prioritaire-selon-une-etude-50058)) [secondaire]. Le compte doit rester ouvert jusqu'à la radiation pour payer les derniers frais, alors que les comptes de clôture supposent un solde arrêté ; aucune source n'a documenté la pratique des banques sur ce point [analyse]."
     ]
    }
   ],
   "accroche": "Fermer une SASU ou une EURL solvable exige deux décisions, deux annonces légales, deux formalités au guichet unique et au moins un à trois mois, pour 330 à 500 € de frais obligatoires.",
   "citations": [
    {
     "texte": "Vous êtes exempté de la CFE dès la cessation d'activité",
     "source": "copeps",
     "url": "https://copeps.fr/actualites/radiation-auto-entrepreneur-et-cfe/",
     "fiabilite": "secondaire",
     "section": 1,
     "type": "officiel"
    },
    {
     "texte": "Le site bloque à l'étape de déclaration de la radiation",
     "source": "SP+ 6178705",
     "url": "https://www.plus.transformation.gouv.fr/experiences/6178705_avis-tres-negatif-radiation-dentreprise-impossible-le-guichet-unique-de-linpi",
     "fiabilite": "vérifié",
     "section": 3,
     "type": "usager"
    },
    {
     "texte": "Cette option, pourtant prévue par la loi, n'existe tout simplement pas sur la plateforme.",
     "source": "SP+ 6178705",
     "url": "https://www.plus.transformation.gouv.fr/experiences/6178705_avis-tres-negatif-radiation-dentreprise-impossible-le-guichet-unique-de-linpi",
     "fiabilite": "vérifié",
     "section": 3,
     "type": "usager"
    },
    {
     "texte": "Au moins une modification doit être demandée avant de valider votre brouillon",
     "source": "SP+ 7351491",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7351491_cessation-entreprise-impossible-inpi-depuis-1-mois-bug-connu-par-eux",
     "fiabilite": "vérifié",
     "section": 3,
     "type": "usager"
    },
    {
     "texte": "Elles ont mis six mois pour enfin comprendre que c'était une simple demande de radiation et non un dépôt de bilan",
     "source": "SP+ 7058286",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7058286_inpi-guichet-unique-cfe-demande-de-radiation",
     "fiabilite": "vérifié",
     "section": 3,
     "type": "usager"
    },
    {
     "texte": "le simple statut d'entrepreneur interdit l'accès au RSA / ASS",
     "source": "SP+ 7058286",
     "url": "https://www.plus.transformation.gouv.fr/experiences/7058286_inpi-guichet-unique-cfe-demande-de-radiation",
     "fiabilite": "vérifié",
     "section": 3,
     "type": "usager"
    }
   ],
   "ideesForces": []
  },
  {
   "id": "voix",
   "titre": "Ce que vivent les entrepreneurs : l'incohérence plus que le volume",
   "synthese": [
    "Les enquêtes convergent : les entrepreneurs se plaignent moins du nombre de règles que de leur incohérence et de l'impossibilité de joindre quelqu'un qui tranche. Seuls 10 % des répondants à la consultation du Sénat jugent les normes « cohérentes les unes avec les autres ». Les témoignages de Services Publics+ de 2024 à 2026 décrivent tous le même schéma : un organisme renvoie à un autre, l'usager paie ou attend, la réponse est une formule. Ces sources ont un biais : elles recueillent des plaintes. Elles ne mesurent pas la part des parcours sans difficulté."
   ],
   "sections": [
    {
     "titre": "Les chiffres des enquêtes",
     "blocs": [
      "La consultation du Sénat d'avril 2023 (783 réponses, 95 % de TPE-PME) donne les résultats les plus utiles au projet : **84 %** trouvent les règles « pas faciles à comprendre », **90 %** les jugent pas assez adaptées à toutes les situations, **seulement 10 %** les jugent « cohérentes les unes avec les autres », 82 % constatent des coûts supplémentaires et près de la moitié ont renoncé à une aide publique à cause des formalités ([Sénat, rapport n° 743](https://www.senat.fr/rap/r22-743/r22-7431.pdf)) [vérifié]. Les répondants parlent de « furie administrative » et d'« anxiété permanente » ; une remarque type : « Le mode d'emploi du document est encore plus obscur que le document lui-même. » [vérifié, même source]. L'enquête du SDI de mars 2025 ajoute : **78 %** jugent la simplification prioritaire, **95 %** ne voient aucune amélioration du temps passé, **70 %** trouvent les documents « abscons », et l'administratif prend environ **8 heures par semaine** ([L'info durable](https://www.linfodurable.fr/les-patrons-de-tpe-jugent-la-simplification-administrative-prioritaire-selon-une-etude-50058)) [vérifié]. Selon CCI France et OpinionWay (2022), 61 % des dirigeants jugent leurs obligations plus compliquées qu'au début du quinquennat précédent, et l'administration est perçue comme contrôleur (59 %) plus que comme conseil (27 %) ([Sénat, rapport n° 743](https://www.senat.fr/rap/r22-743/r22-7431.pdf)) [secondaire]. Les formalités étaient déjà la première difficulté citée par les créateurs (43 %) dans l'enquête SINE 2018 de l'INSEE ([Insee](https://www.insee.fr/fr/statistiques/6214003)) [à recontrôler]. Le Médiateur des entreprises voit la part des litiges avec l'administration passer de 7 % à 12 % entre 2024 et 2025 ([economie.gouv.fr](https://www.economie.gouv.fr/node/3240022)) [à recontrôler]."
     ]
    },
    {
     "titre": "Ce que les témoignages ajoutent",
     "blocs": [
      "Les témoignages précisent la nature des griefs [analyse]. Le premier est la **boucle de responsabilité** : INPI, greffe et URSSAF se renvoient le dossier (chapitres 3 et 7). Le deuxième, des **registres désynchronisés** : INSEE à jour, URSSAF en retard, activité fantôme qui bloque la cessation. Le troisième, une **étape légale absente de l'outil obligatoire** (clôture de liquidation). Le quatrième, **payer pour corriger l'erreur d'un autre**. Le cinquième, des **effets en cascade** sur d'autres droits : ARE bloquée faute de SIRET, RSA refusé faute de radiation. Les réponses publiées sont surtout des formules de compassion, des renvois vers les canaux de contact ou, dans un cas, une réponse « générée par une IA à 100 % » ([SP+ 6530623](https://www.plus.transformation.gouv.fr/experiences/6530623_creation-dun-autre-compte-sans-que-je-le-sache)) [vérifié]."
     ]
    },
    {
     "titre": "Ce que les sources ne disent pas",
     "blocs": [
      "Reddit a été inaccessible et les forums spécialisés n'ont fourni aucun message lisible. **Aucun verbatim** n'a été trouvé sur les statuts, la TVA, l'expert-comptable, les annonces légales ou la banque, hormis une revendication du SDI. Aucune enquête de la presse nationale n'a été lue. Le portrait est donc celui des points de blocage les plus aigus, pas du parcours moyen [analyse]."
     ]
    }
   ],
   "accroche": "Les enquêtes convergent : les entrepreneurs se plaignent moins du nombre de règles que de leur incohérence et de l'impossibilité de joindre quelqu'un qui tranche.",
   "citations": [
    {
     "texte": "cohérentes les unes avec les autres",
     "source": "Sénat, rapport n° 743",
     "url": "https://www.senat.fr/rap/r22-743/r22-7431.pdf",
     "fiabilite": "vérifié",
     "section": 0,
     "type": "politique"
    },
    {
     "texte": "Le mode d'emploi du document est encore plus obscur que le document lui-même.",
     "source": "L'info durable",
     "url": "https://www.linfodurable.fr/les-patrons-de-tpe-jugent-la-simplification-administrative-prioritaire-selon-une-etude-50058",
     "fiabilite": "vérifié, même source",
     "section": 0,
     "type": "usager"
    },
    {
     "texte": "générée par une IA à 100 %",
     "source": "SP+ 6530623",
     "url": "https://www.plus.transformation.gouv.fr/experiences/6530623_creation-dun-autre-compte-sans-que-je-le-sache",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "usager"
    }
   ],
   "ideesForces": []
  },
  {
   "id": "international",
   "titre": "Comparaison internationale : la France n'est pas la plus lourde à l'entrée, mais elle seule fait payer la publicité et l'adresse",
   "synthese": [
    "Sur six pays de référence, la France n'est pas la plus coûteuse à la création : l'Allemagne et les Pays-Bas imposent un notaire, l'Allemagne un capital de 25 000 € pour une GmbH. Trois traits restent propres à la France dans l'échantillon : l'**annonce légale payante dans un journal** (à la création, au transfert de siège et deux fois à la fermeture), une **taxe locale due sans bénéfice**, et le **changement d'adresse traité comme une modification statutaire**. Le Royaume-Uni fixe la référence minimale : 100 £ pour créer, 13 £ pour fermer, une confirmation annuelle à 50 £. Le classement B-READY de la Banque mondiale ne couvre pas encore la France."
   ],
   "sections": [
    {
     "titre": "Le tableau comparatif",
     "blocs": [
      "| Étape | France (SASU) | Royaume-Uni (Ltd) | Estonie (OÜ) | Allemagne (GmbH) | Pays-Bas (BV) | Danemark (ApS) | Portugal (Lda) |\n|---|---|---|---|---|---|---|---|\n| Création | Guichet unique ; ≈ 230 € dont 142 € HT d'annonce [secondaire] | 100 £ en ligne [vérifié] | 265 € en ligne [secondaire] | Notaire 600 à 2 000 € [secondaire] | 85,15 € + notaire [secondaire] | ≈ 670 DKK (2024) [secondaire] | 360 € « na Hora » [secondaire] |\n| Capital minimum | 1 € [non vérifié] | aucun [non vérifié] | 0,01 € [secondaire] | 25 000 € (UG : 1 €) [secondaire] | 0,01 € [secondaire] | 20 000 DKK depuis 2025 [secondaire] | 1 € par quota [secondaire] |\n| Annonce légale payante | **Oui** | Non | Non [non vérifié] | Non [non vérifié] | Non [non vérifié] | Non [non vérifié] | Non [non vérifié] |\n| Changement de siège | Statuts + annonce + greffe, 300 à 600 € [analyse] | Formulaire AD01, sans frais au barème [à recontrôler] | Mise à jour en ligne [non vérifié] | Notaire si changement de commune [non vérifié] | Mise à jour au KvK [non vérifié] | Mise à jour sur Virk [non vérifié] | [non vérifié] |\n| Taxe locale | CFE due sans bénéfice | Business rates sur le local [non vérifié] | Aucune [non vérifié] | Gewerbesteuer sur le bénéfice [vérifié] | Aucune [non vérifié] | Aucune [non vérifié] | Derrama sur le bénéfice [non vérifié] |\n| Fermeture simple | Deux annonces, deux formalités, 330 à 500 € [secondaire] | DS01 : 13 £ en ligne [vérifié] | Radiation simplifiée sans actif [secondaire] | Sperrjahr d'un an minimum [secondaire] | Turboliquidatie sans actif [non vérifié] | [non vérifié] | [non vérifié] |",
      "Sources : [Companies House fees](https://www.gov.uk/government/publications/companies-house-fees/companies-house-fees) ; [enty.io](https://enty.io/blog/how-much-cost-form-company-estonia-2026) ; [qonto.com](https://qonto.com/de/blog/rechtsformen/gmbh/gruendungskosten) ; [intercompanysolutions.com](https://intercompanysolutions.com/blog/dutch-bv-registration-requirements-statutory-rules-for-2026) ; [Danske Erhverv](https://www.danskerhverv.dk/presse-og-nyheder/nyheder/2025/marts/godt-nyt-nu-bliver-det-billigere-at-oprette-et-anpartsselskab/) ; [doutorfinancas.pt](https://www.doutorfinancas.pt/empresas/o-que-e-que-preciso-para-constituir-uma-empresa/) ; [§ 11 GewStG](https://www.gesetze-im-internet.de/gewstg/__11.html) ; [IHK Frankfurt](https://www.frankfurt-main.ihk.de/recht/uebersicht-alle-rechtsthemen/gesellschaftsrecht2/gmbh-liquidation-5193452) ; [eestifirma.ee](https://www.eestifirma.ee/en/simplified-liquidation-of-the-company/)."
     ]
    },
    {
     "titre": "Ce que montrent les comparaisons",
     "blocs": [
      "Au Royaume-Uni, la radiation volontaire est « usually the cheapest way to close it », à condition de n'avoir eu aucune activité dans les trois derniers mois ni menace de liquidation ([GOV.UK](https://www.gov.uk/closing-a-limited-company/how-to-apply-to-strike-off) ; [GOV.UK strike-off](https://www.gov.uk/strike-off-your-company-from-companies-register)) [vérifié]. La confirmation annuelle coûte 50 £ en ligne [vérifié]. Le modèle britannique sépare l'adresse, simple donnée du registre, de l'acte de société [analyse]. L'Allemagne montre l'autre extrême : notaire obligatoire, et un Sperrjahr d'un an pendant lequel aucun actif ne peut être distribué, si strict qu'un tribunal berlinois refuse la radiation d'une société sans actif qui ne l'a pas respecté ([IHK Frankfurt](https://www.frankfurt-main.ihk.de/recht/uebersicht-alle-rechtsthemen/gesellschaftsrecht2/gmbh-liquidation-5193452)) [secondaire]. La France se situe entre les deux, avec la double publication payante comme spécificité [analyse]. Le Portugal impose un comptable certifié dès la déclaration de début d'activité [secondaire] : la dépendance française à l'expert-comptable n'est pas unique, mais elle n'y est pas assumée par la loi [analyse].",
      "Le délai théorique français de création (4 jours dans Doing Business) était proche des meilleurs européens (3,5 jours au Danemark, en Estonie et aux Pays-Bas) ([IndexMundi](https://www.indexmundi.com/facts/indicators/IC.REG.DURS/rankings/europe)) [secondaire]. Un tiers évoque des délais réels de 3 à 6 semaines d'après une étude de la Banque de France de 2023 qu'il n'a pas été possible de retrouver ([getdefacto.com](https://getdefacto.com/article/european-countries-business-friendly-smes)) [secondaire, à recontrôler]. Dans B-READY, le Royaume-Uni obtient 91,3 pour l'entrée en activité, l'Estonie 89,4 et le Portugal 82,4 ; pour l'insolvabilité, l'Estonie 82,4, le Portugal 77,5 et le Royaume-Uni 70,1. La France, l'Allemagne, les Pays-Bas et le Danemark appartiennent à la vague 2026, non publiée au 28 octobre 2026 ([API Banque mondiale](https://api.worldbank.org/v2/country/EST;PRT;NLD;DNK;DEU;GBR;FRA/indicator/IC.BRE.BE.OS?format=json&date=2020:2026&per_page=100) ; [World Bank, covered economies](https://www.worldbank.org/en/businessready/about-us/covered-economies)) [vérifié]."
     ]
    },
    {
     "titre": "Une fenêtre européenne",
     "blocs": [
      "La directive (UE) 2025/25, publiée le 10 janvier 2025, crée un certificat de société de l'Union et une procuration numérique, et généralise le principe « once-only » pour les filiales et succursales ([EUR-Lex](https://eur-lex.europa.eu/eli/dir/2025/25/oj/eng)) [vérifié] ; elle doit être transposée au plus tard le 31 juillet 2027 ([Linklaters](https://www.linklaters.com/knowledge/articles/alerts-newsletters-and-guides/2025/may/22/modernisation-eu-digital-corporate-law)) [secondaire]. Aucune mesure française de transposition n'a été trouvée. Cette échéance offre une occasion de proposer des simplifications nationales, comme la suppression de l'annonce légale quand le registre publie déjà [analyse]."
     ]
    }
   ],
   "accroche": "Sur six pays de référence, la France n'est pas la plus coûteuse à la création : l'Allemagne et les Pays-Bas imposent un notaire, l'Allemagne un capital de 25 000 € pour une GmbH.",
   "citations": [
    {
     "texte": "usually the cheapest way to close it",
     "source": "GOV.UK",
     "url": "https://www.gov.uk/closing-a-limited-company/how-to-apply-to-strike-off",
     "fiabilite": "vérifié",
     "section": 1,
     "type": "international"
    }
   ],
   "ideesForces": []
  },
  {
   "id": "typologie",
   "titre": "Typologie : quatorze absurdités, dont la plupart naissent entre la loi, l'outil et les organismes",
   "synthese": [
    "Classées selon les neuf familles de l'étude préalable, les absurdités du cas « entreprise » se concentrent dans trois familles : **norme contre outil**, **incohérence entre administrations** et **fausse boucle**. Deux mécanismes très présents ici n'y trouvent pas de place nette : l'obligation **disproportionnée** (identique pour une personne seule et pour une société à plusieurs associés, ou exercée envers soi-même) et le **coût sans service** (payer une publicité en double ou la correction d'une erreur commise par un autre). Il est proposé d'en faire deux familles supplémentaires."
   ],
   "sections": [
    {
     "titre": "Le tableau des absurdités",
     "blocs": [
      "| # | Absurdité | Famille | Origine | Fiabilité du cas |\n|---|---|---|---|---|\n| A1 | Le droit au compte exige un Kbis que seul un dépôt bancaire permet d'obtenir | 3. Incohérence entre administrations (boucle réelle, cas étroit) | Loi + arrêté et formulaire | à recontrôler / non vérifié |\n| A2 | R223-3 cite la Caisse des dépôts, qui ne reçoit plus de dépôts depuis 2021 | 4. Incohérence temporelle (norme morte) | Loi non mise à jour | à recontrôler / secondaire |\n| A3 | Formalité mal aiguillée impossible à annuler ; clôture de liquidation absente de l'outil ; cessation bloquée par une activité fantôme | 2. Norme contre outil | Outil | vérifié (SP+) |\n| A4 | Monopole de dépôt sans responsabilité de décision ; renvois INPI, greffe, URSSAF | 3. Incohérence entre administrations | Loi PACTE + organisation | vérifié (SP+) |\n| A5 | Registres INSEE, RNE, URSSAF divergents ; SIREN maintenu après radiation URSSAF | 3. Incohérence entre administrations | Outil + organisation | vérifié / secondaire |\n| A6 | Pas de RSA sans radiation, pas de radiation sans formalité qualifiée | 3. Incohérence entre administrations (boucle réelle) | Organisation + outil | vérifié (SP+) |\n| A7 | Adresse dans les statuts : déménager ou subir un renommage de rue coûte 300 à 600 € | 10. Disproportion (proposée) | Loi (L210-2) | vérifié (QE 7107) / secondaire |\n| A8 | Annonce légale payante en plus du BODACC ; deux annonces à la fermeture | 11. Coût sans service (proposée) | Loi et arrêtés tarifaires | secondaire |\n| A9 | Payer un supplément pour une correction exigée par le greffe ; frais facturés même en cas de rejet | 11. Coût sans service (proposée) | Tarification des greffes | vérifié (SP+) / à recontrôler |\n| A10 | Associé unique qui s'approuve lui-même ; bénéficiaire effectif déjà au registre ; confidentialité à redemander chaque année | 10. Disproportion (proposée) | Loi | vérifié via extraits / analyse |\n| A11 | Expert-comptable non obligatoire, mais liasse en EDI ; facturation électronique par plateforme privée | 2. Norme contre outil (obligation de fait par le canal) | Administration fiscale | à recontrôler / vérifié |\n| A12 | CFE : exonération de droit soumise à un formulaire inconnu ; règle « sans CA » absente de la fiche ; avis non envoyé ; montant fixé par la commune de domiciliation ; CFE de l'année entière à la fermeture | 6. Règle générale et exceptions dispersées | Loi + doctrine + information | vérifié (F23547, QE 14558) |\n| A13 | Déclarer la CVAE pour un impôt nul ; seuils de TVA et calendrier CVAE changés quatre fois | 4. Incohérence temporelle | Lois de finances | vérifié / secondaire |\n| A14 | TUP réservée à l'associé personne morale ; rétablissement professionnel réservé à la personne physique | 1. Collision normative (asymétrie de régimes) | Loi | à recontrôler / non vérifié |\n| — | « Pas de SIRET sans compte » pour un micro-entrepreneur ; « la CFE sans CA » ; dépôt de capital et Kbis | 9. Fausse boucle | Pratique bancaire / lisibilité | secondaire / vérifié |"
     ]
    },
    {
     "titre": "Ce que la typologie apprend",
     "blocs": [
      "Trois enseignements se dégagent [analyse]. D'abord, **la loi produit surtout de la disproportion, l'outil et l'organisation produisent les boucles**. Les règles légales (adresse statutaire, annonce, approbation par l'associé unique) sont cohérentes entre elles ; elles sont simplement calibrées pour des sociétés à plusieurs associés et des créanciers à informer. Les vrais cercles naissent quand un canal exclusif rencontre des compétences dispersées. Ensuite, **une partie des difficultés relève des prestataires et des banques**, pas de l'État : compte professionnel imposé au micro-entrepreneur, tarifs incohérents entre plateformes juridiques, prix d'un transfert doublé par l'intermédiaire. L'outil Kafka doit les attribuer correctement pour rester crédible. Enfin, **la fermeture concentre les cas les plus graves**, parce qu'elle a été traitée en dernier par l'outil et qu'elle touche des personnes qui n'ont souvent plus de revenus."
     ]
    }
   ],
   "accroche": "Classées selon les neuf familles de l'étude préalable, les absurdités du cas « entreprise » se concentrent dans trois familles : norme contre outil, incohérence entre administrations et fausse boucle.",
   "citations": [],
   "ideesForces": []
  },
  {
   "id": "conclusion",
   "titre": "la société d'une personne paie un droit conçu pour d'autres",
   "synthese": [
    "Ce cas d'usage précise le diagnostic de l'étude préalable. L'insouveraineté de l'entrepreneur seul ne tient pas à un excès de règles contradictoires. Le droit des sociétés lui applique, presque à l'identique, un appareil pensé pour des associés multiples, des créanciers à informer et des actes à publier : il en paie le coût sans en recevoir le bénéfice, puisqu'il est à la fois le président, l'associé, le bénéficiaire effectif et souvent le seul créancier. Par-dessus cet appareil, l'État a construit des canaux exclusifs (guichet unique, liasse EDI, plateformes de facturation) sans y attacher la responsabilité de bout en bout ni de voie gratuite. La conséquence est une obligation de fait de passer par un intermédiaire, qui rétablit la « fracture juridique » entre ceux qui ont un conseil et ceux qui n'en ont pas."
   ],
   "sections": [
    {
     "titre": "Conclusion",
     "blocs": [
      "Pour Kafka, cela déplace la cible. Le gisement principal n'est pas la collision de deux articles, mais l'écart entre ce que la loi permet et ce que le canal laisse faire, et la disproportion d'une obligation par rapport à la taille de celui qui la subit. Ces deux mécanismes sont mesurables : nombre d'actes, coût, délai et nombre d'interlocuteurs par événement de vie, comparés à un particulier dans la même situation et au Royaume-Uni. Ils sont aussi politiquement transversaux : aucune des corrections proposées ne supprime une protection, puisque le registre, le BODACC et les contrôles anti-blanchiment demeurent. C'est la condition posée par l'étude préalable pour que l'outil ne soit pas classé dans le camp de la dérégulation."
     ]
    }
   ],
   "accroche": "Ce cas d'usage précise le diagnostic de l'étude préalable.",
   "citations": [],
   "ideesForces": []
  },
  {
   "id": "corrections",
   "titre": "Corrections proposées",
   "synthese": [],
   "sections": [
    {
     "titre": "Corrections proposées",
     "blocs": [
      "Chaque mesure vise une absurdité du tableau du chapitre 11. Le niveau indique où se trouve le levier ; aucune n'a été chiffrée par les sources, et toutes sont des propositions [analyse].",
      "| # | Mesure | Absurdité visée | Niveau du levier | Principe |\n|---|---|---|---|---|\n| C1 | Retirer l'adresse du siège du contenu obligatoire des statuts, ou prévoir qu'un transfert de siège se fasse par simple mise à jour au registre, sans annonce légale | A7 | Loi (L210-2 et règles de publicité) | 6 |\n| C2 | Rendre gratuit et automatique le changement d'adresse imposé par une décision communale (base d'adresses de la loi 3DS) | A7, A9 | Décret tarifaire ; échange de données commune–registre | 8 |\n| C3 | Supprimer l'annonce légale dans un journal quand l'information est publiée au registre et au BODACC, à commencer par les sociétés d'une personne ; à défaut, une seule annonce à la fermeture | A8 | Loi ; transposition de la directive 2025/25 | 9, 13 |\n| C4 | Ouvrir une fermeture simplifiée pour la société sans actif ni passif (une décision, une formalité, un délai d'opposition), sur le modèle du DS01 britannique ou de la TUP | A8, A14 | Loi | 7, 13 |\n| C5 | Étudier l'ouverture du rétablissement professionnel à la société unipersonnelle de faible actif détenue par une personne physique | A14 | Loi (livre VI du code de commerce) | 7 |\n| C6 | Faire du guichet unique le responsable de bout en bout : droit d'annuler une formalité mal aiguillée, interlocuteur unique, délai de réponse publié par valideur | A3, A4 | Décret et convention INPI–valideurs | 3 |\n| C7 | Interdire la facturation d'un supplément pour une correction demandée par le greffe, et rembourser les frais en cas de rejet imputable à l'outil | A9 | Tarif réglementé des greffes | 8 |\n| C8 | Inscrire dans l'outil chaque procédure prévue par la loi (clôture de liquidation, cessation après radiation partielle) et maintenir un canal de repli tant qu'un chemin manque | A3 | Outil ; arrêté sur le récépissé | 4 |\n| C9 | Fixer une date de radiation unique, opposable aux organismes sociaux, et donner à la CAF et à France Travail l'accès à l'état du dossier de cessation | A5, A6 | Échanges de données ; circulaire CNAF | 12 |\n| C10 | Ajouter à l'arrêté sur le droit au compte une pièce de substitution pour la société en formation (projet de statuts et justificatif d'identité) ; supprimer la Caisse des dépôts de R223-3 | A1, A2 | Arrêté ; décret | 14, 15 |\n| C11 | Aligner le délai de six mois de L223-8 sur le récépissé du guichet (suspension du délai pendant l'instruction) | A2 | Loi | 15 |\n| C12 | Proposer une saisie gratuite en ligne de la liasse IS simplifiée pour les petites sociétés (à vérifier si elle existe déjà) et une offre publique minimale de réception et d'émission de factures électroniques | A11 | Administration fiscale | 5 |\n| C13 | Dispenser l'associé unique d'approbation formelle, le dépôt des comptes valant approbation comme en EURL (à vérifier), et rendre la confidentialité automatique pour les micro-entreprises | A10 | Loi (L227-9, L232-25) | 7 |\n| C14 | Dispenser de déclaration séparée des bénéficiaires effectifs la société dont l'associé unique personne physique est inscrit au RCS, le registre générant la donnée | A10 | Loi et décret, dans le respect de la directive anti-blanchiment | 9 |\n| C15 | Appliquer d'office l'exonération de CFE de l'année de création à partir des données du guichet unique ; inscrire sur la fiche officielle la règle de non-imposition sans chiffre d'affaires ; appliquer d'office le prorata en cas de cessation déclarée | A12 | Doctrine, formulaires, échanges guichet–DGFiP | 10 |\n| C16 | Envoyer une notification active (courriel) de l'avis et de l'échéance de CFE ; afficher sur l'avis le calcul (base minimum communale, taux, taxe CCI) | A12 | Administration fiscale | 11 |\n| C17 | Supprimer la déclaration de CVAE pour les entreprises dont le chiffre d'affaires est inférieur au seuil d'imposition | A13 | Loi de finances | 7, 16 |\n| C18 | Publier un barème officiel unique et daté des frais de greffe et d'annonce par événement, consultable avant paiement | A7, A8, A9 | Arrêté ; site officiel | 18 |"
     ]
    }
   ],
   "accroche": "",
   "citations": [],
   "ideesForces": []
  }
 ],
 "principesIntro": [
  "Les principes reprennent ceux de l'étude préalable (numéro d'origine entre parenthèses) en les précisant pour l'entreprise, et en ajoutent de nouveaux. **Solide** : exigence consacrée en droit positif ou constat institutionnel vérifié. **Intermédiaire** : constats convergents mais en partie secondaires. **Politique** : choix normatif défendable mais exposé à des objections."
 ],
 "principes": [
  {
   "id": "p1",
   "titre": "Vérifier qu'une boucle en est vraiment une (principe 5 précisé)",
   "enonce": "Avant de qualifier une dépendance de circulaire, l'outil teste chaque arête et distingue quatre cas : séquence, boucle réelle (cercle sans issue pour au moins une catégorie d'usagers), boucle de fait (cercle produit par un délai ou une pratique) et fausse boucle.",
   "fondement": "la boucle SIRET / banque, séquence en droit, circulaire seulement en cas de refus bancaire général ou de blocage de l'outil (chapitre 2).",
   "reserve": "",
   "solidite": "solide.",
   "niveau": "solide"
  },
  {
   "id": "p2",
   "titre": "Attribuer chaque absurdité à sa source (principe 4 précisé)",
   "enonce": "Chaque signalement indique s'il relève de la loi, du règlement, de l'outil, de l'organisation entre organismes, de la banque ou d'un prestataire privé.",
   "fondement": "le compte professionnel imposé au micro-entrepreneur « alors même que la loi les exonère expressément de cette obligation » ; les tarifs incohérents entre plateformes juridiques.",
   "reserve": "",
   "solidite": "solide sur le plan méthodologique.",
   "niveau": "solide"
  },
  {
   "id": "p3",
   "titre": "Le guichet qui a le monopole répond du dossier (principe 6 précisé)",
   "enonce": "Quand la loi impose un canal exclusif, l'opérateur de ce canal doit pouvoir suivre, débloquer et annuler un dossier, quel que soit le valideur.",
   "fondement": "la réponse type « les décisions de régularisation, de rejet ou de coûts relèvent de leurs compétences » ; la formalité non annulable.",
   "reserve": "",
   "solidite": "politique, mais cohérente avec le principe de l'étude préalable selon lequel toute contradiction a un responsable.",
   "niveau": "politique"
  },
  {
   "id": "p4",
   "titre": "Ce que la loi prévoit, l'outil obligatoire doit le permettre (nouveau)",
   "enonce": "Toute procédure légale doit avoir son chemin dans le téléservice exclusif ; à défaut, un canal de repli doit rester ouvert.",
   "fondement": "la clôture de liquidation « pourtant prévue par la loi » absente de la plateforme ; principe 12 de l'étude préalable (canal de repli humain).",
   "reserve": "",
   "solidite": "solide.",
   "niveau": "solide"
  },
  {
   "id": "p5",
   "titre": "Pas d'obligation de fait par le canal (nouveau)",
   "enonce": "Si la loi n'impose aucun intermédiaire, l'État fournit un moyen gratuit d'exécuter l'obligation.",
   "fondement": "la liasse IS en EDI (constat de 2013-2014 à vérifier) ; la facturation électronique par plateformes privées, dont le ministère reconnaît qu'elle « constitue néanmoins une réelle charge ».",
   "reserve": "",
   "solidite": "intermédiaire (constat sur la liasse à actualiser), politique pour la revendication de gratuité.",
   "niveau": "intermediaire"
  },
  {
   "id": "p6",
   "titre": "Une donnée de contact n'est pas un acte constitutif (nouveau)",
   "enonce": "Une information qui change sans que la nature de l'entreprise change (adresse) se met à jour au registre comme pour un particulier, sans modification statutaire ni publicité.",
   "fondement": "L210-2 et la chaîne qu'il déclenche ; la QE 7107 (« gratuite pour les particuliers, elle est payante pour les sociétés ») ; l'AD01 britannique.",
   "reserve": "",
   "solidite": "intermédiaire (L210-2 à relire, gratuité britannique à confirmer).",
   "niveau": "intermediaire"
  },
  {
   "id": "p7",
   "titre": "Proportionner l'obligation à la structure (nouveau)",
   "enonce": "Une formalité destinée à protéger des associés ou des tiers est allégée quand ces tiers n'existent pas : associé unique, bénéficiaire effectif identique à l'associé inscrit, société sans actif ni passif.",
   "fondement": "l'approbation des comptes par l'associé unique (L227-9) ; l'asymétrie EURL / SASU à vérifier ; la TUP réservée aux personnes morales.",
   "reserve": "",
   "solidite": "intermédiaire.",
   "niveau": "intermediaire"
  },
  {
   "id": "p8",
   "titre": "Ne pas faire payer l'erreur d'un autre (nouveau)",
   "enonce": "Une correction exigée par l'administration, ou rendue nécessaire par une décision publique (renommage de voie), ne doit rien coûter à l'usager.",
   "fondement": "le supplément après rejet, les « trois paiements » d'un transfert, la QE 7107 restée sans réponse.",
   "reserve": "",
   "solidite": "politique, mais difficile à contester.",
   "niveau": "politique"
  },
  {
   "id": "p9",
   "titre": "Publier une fois (principe 13 précisé)",
   "enonce": "Une information publiée dans un registre officiel n'est pas republiée à titre payant ailleurs, et une pièce détenue par un organisme n'est pas redemandée par un autre.",
   "fondement": "annonce légale et BODACC ; pièces que les greffes ne se transmettent pas ; principe « Dites-le-nous une fois » ; principe « once-only » de la directive 2025/25.",
   "reserve": "",
   "solidite": "intermédiaire (texte de transposition à venir).",
   "niveau": "intermediaire"
  },
  {
   "id": "p10",
   "titre": "Une exonération de droit s'applique d'office (nouveau, déclinaison du principe 10)",
   "enonce": "Un droit que la loi accorde ne doit pas dépendre d'un formulaire que l'usager n'a aucun moyen de connaître, et une doctrine protectrice doit figurer dans l'information officielle.",
   "fondement": "la 1447-C pour l'exonération de création ; la doctrine de 2015 sur l'absence de chiffre d'affaires, absente de la fiche 2026 ; le prorata de CFE accordé seulement sur réclamation.",
   "reserve": "",
   "solidite": "solide sur le constat.",
   "niveau": "solide"
  },
  {
   "id": "p11",
   "titre": "L'impôt dû doit être notifié (nouveau)",
   "enonce": "Quand l'administration supprime l'envoi papier, elle garantit une notification active de l'échéance et un accès à l'avis sans habilitation préalable par courrier.",
   "fondement": "l'avis CFE « dématérialisé (et non par courrier) » ; le témoignage sur l'habilitation.",
   "reserve": "",
   "solidite": "intermédiaire.",
   "niveau": "intermediaire"
  },
  {
   "id": "p12",
   "titre": "Un statut unique d'existence entre registres (nouveau, déclinaison du principe 13)",
   "enonce": "Une entreprise est active ou radiée pour tous les organismes à la même date, et cette date est opposable aux organismes sociaux.",
   "fondement": "la radiation URSSAF qui laisse subsister le SIREN ; le RSA refusé faute de radiation ; l'INSEE et l'URSSAF divergents.",
   "reserve": "",
   "solidite": "solide sur le constat.",
   "niveau": "solide"
  },
  {
   "id": "p13",
   "titre": "Fermer ne coûte pas plus que créer (nouveau)",
   "enonce": "Le nombre d'actes, le coût et le délai de la fermeture d'une société sans actif ni passif ne dépassent pas ceux de sa création.",
   "fondement": "deux annonces et deux formalités ; la radiation britannique à 13 £ ; la perception de complexité de la cessation en hausse de 19 points ; l'explosion des radiations d'office.",
   "reserve": "",
   "solidite": "politique, appuyée sur une comparaison vérifiée.",
   "niveau": "politique"
  },
  {
   "id": "p14",
   "titre": "Un filet de sécurité doit être accessible à ceux qui en ont besoin (nouveau)",
   "enonce": "Une procédure de secours ne peut exiger la pièce que son absence empêche d'obtenir.",
   "fondement": "le droit au compte qui exige un Kbis pour une société en formation (à recontrôler).",
   "reserve": "",
   "solidite": "solide comme principe, intermédiaire sur le cas.",
   "niveau": "solide"
  },
  {
   "id": "p15",
   "titre": "Pas de norme morte (déclinaison du principe 8)",
   "enonce": "L'outil signale les dispositions en vigueur qui renvoient à une option disparue en pratique.",
   "fondement": "la Caisse des dépôts toujours citée par R223-3 ; le délai de six mois de L223-8 non ajusté au guichet unique.",
   "reserve": "",
   "solidite": "solide.",
   "niveau": "solide"
  },
  {
   "id": "p16",
   "titre": "Suivre la stabilité des seuils (principe 8 précisé)",
   "enonce": "Un seuil modifié plusieurs fois en peu d'années, ou voté sans jamais être appliqué, est signalé comme facteur d'insécurité.",
   "fondement": "la franchise de TVA à 25 000 € écartée, la CVAE et ses quatre calendriers.",
   "reserve": "",
   "solidite": "solide.",
   "niveau": "solide"
  },
  {
   "id": "p17",
   "titre": "Mesurer le coût par événement de vie et le comparer (principe 9 précisé)",
   "enonce": "Pour chaque événement (créer, déménager, approuver les comptes, fermer), l'outil chiffre actes, coût, délai et interlocuteurs, et les compare à un particulier dans la même situation et à un pays de référence.",
   "fondement": "626 € HT pour un transfert dans Paris contre zéro pour un particulier ; Companies House.",
   "reserve": "",
   "solidite": "intermédiaire (barèmes officiels à fixer).",
   "niveau": "intermediaire"
  },
  {
   "id": "p18",
   "titre": "Ne reprendre aucun chiffre non sourcé (principe 17)",
   "enonce": "Les tarifs réglementés contradictoires (six montants pour un transfert de siège) sont affichés avec leurs sources et l'écart signalé comme tel, jamais lissés.",
   "fondement": "divergences entre guides sur les frais de greffe.",
   "reserve": "",
   "solidite": "solide, condition de crédibilité.",
   "niveau": "solide"
  }
 ],
 "lacunes": {
  "id": "lacunes-a-combler",
  "titre": "Lacunes à combler",
  "synthese": [],
  "sections": [
   {
    "titre": "Sources primaires repérées mais non lues",
    "blocs": [
     "Les articles L210-2, L223-31, L227-9 (version issue de l'ordonnance n° 2025-229), L232-1, L237-2, L645-1 et R645-1 du code de commerce, l'article 1844-5 du code civil, ainsi que les articles 1447, 1478 et 1647 D du CGI n'ont pas été relus sur Légifrance. L'arrêté du 19 novembre 2025 sur le tarif des annonces, le tarif réglementé des greffes pour 2026, l'arrêté du 20 décembre 2024 sur le récépissé et l'arrêté fixant les pièces du droit au compte pour les personnes morales restent à lire. Le rapport de la Cour des comptes de décembre 2023 sur le guichet unique n'a été connu que par des tiers. Les fiches entreprendre.service-public F37359, F31417 et F31917 ont renvoyé des erreurs."
    ]
   },
   {
    "titre": "Chiffres contradictoires à trancher",
    "blocs": [
     "Les frais de greffe de création (37,45 € ou 35,59 €), de bénéficiaires effectifs (21,41 € ou 20,34 €) et de transfert de siège (six montants entre 173,97 € et 243,27 €), le coût de la radiation (14,35 € ou davantage) et le délai d'attribution du SIREN varient selon les sources. Seul le barème officiel permettra de les fixer."
    ]
   },
   {
    "titre": "Points de droit à vérifier",
    "blocs": [
     "Le constat de 2013-2014 sur l'absence de formulaire public pour la liasse IS est-il toujours exact en 2026 ? La dispense d'approbation en EURL (L223-31) existe-t-elle et n'a-t-elle pas d'équivalent en SASU ? La TUP est-elle bien exclue pour l'associé personne physique ? La Banque de France accepte-t-elle des statuts au lieu du Kbis pour une société en formation ? Le guichet unique demande-t-il un IBAN à la création ? Le transfert de siège met-il à jour automatiquement l'INSEE, l'URSSAF et le service des impôts ?"
    ]
   },
   {
    "titre": "Données manquantes",
    "blocs": [
     "Aucun chiffre officiel n'a été trouvé sur le coût annuel de conformité d'une SASU d'une personne, le coût moyen de l'expert-comptable, le coût de la domiciliation, le délai réel de fermeture de bout en bout, le nombre de sociétés dormantes, le nombre de rétablissements professionnels ou l'usage du droit à l'erreur. Les statistiques 2026 du guichet unique, le rapport du médiateur de l'URSSAF et les scores B-READY de la France manquent."
    ]
   },
   {
    "titre": "Voix absentes",
    "blocs": [
     "Aucun verbatim n'a été trouvé sur les statuts, la TVA, l'expert-comptable, les annonces légales ou la banque. Reddit, LinkedIn et les forums spécialisés n'ont pas pu être lus, ni la presse nationale. Les organisations d'auto-entrepreneurs (FNAE, Union des auto-entrepreneurs) et l'U2P n'ont pas de position trouvée sur le guichet unique. Le point de vue des greffes, des banques et des journaux d'annonces légales, qui défendent l'utilité de leurs prestations, n'est pas représenté : il faudra l'entendre pour que les corrections C3, C7 et C10 soient équilibrées."
    ]
   },
   {
    "titre": "Comparaison à compléter",
    "blocs": [
     "La gratuité de l'AD01 britannique, les procédures de changement de siège et de fermeture au Danemark, au Portugal et aux Pays-Bas, et l'absence d'annonce légale payante hors de France sont en partie [non vérifié]. Les textes français de transposition des directives 2019/1151 et 2025/25 n'ont pas été trouvés."
    ]
   },
   {
    "titre": "La lacune décisive",
    "blocs": [
     "Le projet ne dispose pas encore d'un barème officiel unique, par événement de vie, du coût, du délai et du nombre d'actes imposés à une société d'une personne. Sans lui, chaque absurdité reste un témoignage ou une estimation de guide privé. Reconstituer ce barème à partir des arrêtés tarifaires et des fiches officielles, puis le confronter au particulier et au Royaume-Uni, est la première tâche à mener pour que l'outil Kafka puisse chiffrer la disproportion au lieu de la décrire."
    ]
   }
  ]
 },
 "sourceRapport": "reports/Entreprise création vie fermeture.md"
});
