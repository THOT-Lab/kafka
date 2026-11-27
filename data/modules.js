// Registre des modules de Kafka. Chaque fichier de données publié appelle KAFKA.register(module).
// Les modules à venir sont déclarés ici avec leur statut et leurs pistes, puis remplacés par leur fichier.
window.KAFKA = {
  modules: [],
  register(module) {
    const index = this.modules.findIndex(item => item.id === module.id);
    if (index === -1) this.modules.push(module);
    else this.modules[index] = module;
    this.modules.sort((a, b) => a.numero.localeCompare(b.numero));
  },
};

KAFKA.register({
  id: 'entreprise', numero: '1', statut: 'a-venir',
  titre: "L'entreprise", sousTitre: 'Création · Vie · Fermeture',
  these: "Premier cas d'usage : ce que doit franchir un entrepreneur, de l'immatriculation à la fermeture.",
  pistes: [
    'Création : guichet unique de l\'INPI, boucles signalées du type « pas de SIRET sans compte bancaire, pas de compte sans SIRET » (à vérifier).',
    'Vie : transfert de siège d\'une société d\'une personne (coût, refonte des statuts, formalités).',
    'Vie : la CFE — origine, calcul, échéances, communication.',
    'Vie : l\'obligation de recourir à un expert-comptable ou à un commissaire aux comptes, et son coût.',
    'Fermeture : dissolution, liquidation, radiation — les procédures et leurs surprises.',
  ],
});
KAFKA.register({
  id: 'mairies', numero: '2', statut: 'a-venir',
  titre: 'Les mairies', sousTitre: 'Rôle et injonctions contradictoires',
  these: 'Le maire, dernier maillon de normes qu\'il ne choisit pas et qui se contredisent.',
  pistes: [],
});
KAFKA.register({
  id: 'permis', numero: '3', statut: 'a-venir',
  titre: 'Le permis de construire', sousTitre: 'Peut-on encore faire librement ?',
  these: 'Ce que l\'on peut — ou non — faire de son terrain, et à quel prix.',
  pistes: [],
});
