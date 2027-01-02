# Veil · 0.24.2.1

[Guide d’utilisation](https://suteki.github.io/veil/0.24.2.1/fr/) · [Télécharger pour Mac](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)


### Premiers pas

- [Présentation](#overview)
- [Commencez par un contrôle de confidentialité](#install)
- [Partager du code pour une revue](#cases)
- [Limites et récupération](#limits)

### Projet d’exemple

- [Moonpost · Git](#moonpost-git)
- [Essayer une modification réversible](#moonpost)
- [Comparer trois propositions](#compare)

### Fiches pratiques

- [Démo · Masquage et restauration](#v-demo)
- [Contrôle de confidentialité · Raisons de saut](#v-audit)
- [Branche et fichiers · Dépendances](#v-scope)
- [Règles de masquage · Gestion des nombres](#v-numbers)
- [Nouveaux alias · Estimation du nombre de jetons](#v-rotation)
- [Avant le partage · Rapport de confidentialité](#v-export)
- [Par agent · Comparer les agents](#v-recipients)
- [Copie pour un autre agent · ZIP](#v-zip)
- [Prompt · Codex CLI](#v-codex)
- [Protéger la session avec Guard](#v-guard)
- [macOS invité · Guard](#v-guest)
- [Récupérer les modifications · Règles de récupération](#v-return)
- [Afficher les espaces](#review-changes)
- [Vérifier le plan du projet · Annuler l’action](#v-apply)
- [Reprendre une session · Coffre chiffré](#v-recovery)
- [Gérer les données · Coffre Veil](#v-vault)
- [Diagnostic · Rapports](#v-diagnostics)
- [Intégrité de l'application · Mise à jour de Veil](#v-updates)
- [Protégez la session avec Guard](#connected)
- [Continuer après une pause](#recovery)

### Référence

- [Raccourcis et préférences](#shortcuts)
- [Accessibilité](#accessibility)
- [Terminal et MCP](#terminal)
- [Référence de la CLI](#cli-reference)
- [Outils MCP](#mcp-tools)
- [Mode hors ligne](#offline)
- [Contrôler une tâche en cours](#cancel)
- [Notes de version](#release)

<a id="overview"></a>

## Présentation

**Veil** pour macOS masque les noms internes de votre projet et vous permet de ne partager avec un agent IA que le code dont il a besoin.

Sélectionnez des fichiers Swift ou TypeScript à partir d'un seul commit Git. Veil crée une copie séparée sur votre Mac et remplace les noms de fichiers, de fonctions et de variables par des alias. Lorsque l'agent retourne ses modifications, Veil restaure les noms d'origine pour une revue. Vous décidez ce qui est intégré dans le dépôt.

Veil fonctionne seul. [AI Integrity Guard](https://suteki.github.io/ai-integrity-guard/0.24.2.1/fr/) ajoute un suivi de session, des snapshots et un retour en arrière.

[GateCheck](https://github.com/Suteki/gatecheck) vérifie les réglages de sécurité de macOS, le DNS et les dépôts Git sans rien modifier.

![Sélectionner un fichier, le masquer, vérifier le multiplicateur et préparer la livraison](../media/veil-flow-fr.gif)

*Moonpost est un service de livraison fictif. Ces écrans sont des interfaces réelles de Veil. L'exemple utilise des modifications de fichiers locaux et un récepteur simulé de Guard. Vous pouvez les répéter sans envoyer de code à un modèle.*

**Aucun contrôle automatique ne garantit une confidentialité à 100 %.** Relisez vous-même chaque fichier et la consigne avant l’envoi. Un agent local qui a accès au dossier d’origine peut toujours en lire le contenu.

<a id="install"></a>

## Commencez par un contrôle de confidentialité

[Télécharger pour Mac · 0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

Si votre ancienne version de Veil ne peut pas se mettre à jour, installez la version actuelle une fois à la main. Sauvegardez les dictionnaires, quittez Veil et remplacez l’app dans Applications. Rouvrez-la et vérifiez la version.

Un nouveau lancement ramène à la fenêtre active du même compte macOS. CLI et MCP peuvent fonctionner en parallèle.

Sur un Mac avec puce Apple et macOS 14 ou ultérieur, ouvrez le DMG signé et notarié. Glissez **Veil** dans Applications, puis ouvrez-le. L’[écran d’accueil](../media/veil-home-fr.png) propose un **contrôle de confidentialité** avant la création d’une copie. Pour changer de langue, ouvrez le menu du globe dans la barre d’outils.

![Veil](../media/veil-home-fr.png)

- Sélectionnez un dossier pour inclure les fichiers actuels, les éléments cachés et les modifications locales. Sélectionnez une branche Git locale pour inspecter ses fichiers committés. L'option branche ne prend pas en compte les modifications non enregistrées.
- Ajoutez des termes privés tels que le nom du produit. Ouvrez une recherche pour l'analyser localement. Vérifiez les fichiers sautés et imposez des limites, même si le scan n'a trouvé rien.
- Exporter des sections sélectionnées ou le résumé sous forme de rapport PDF ou TXT. Lisez le rapport avant de le partager. Un contrôle complété ne certifie pas le projet comme sûr.

![Contrôle de confidentialité](../media/veil-scan-fr.png) ![Contrôle de confidentialité · Raisons de saut](../media/veil-audit-fr.png)

<a id="cases"></a>

## Partager du code pour une revue

**Mes dernières modifications contiennent-elles le nom du client ?** Lancez le [contrôle de confidentialité](../media/veil-audit-fr.png) sur le dossier en recherchant ce nom, puis sur la branche. Un résultat limité au dossier peut venir d’une modification locale. Vérifiez les fichiers ignorés dans les deux cas.

![Contrôle de confidentialité · Raisons de saut](../media/veil-audit-fr.png)

**La formule de remise est confidentielle.** Relisez la [copie masquée](../media/veil-compare-fr.png). Si `0.17` révèle le taux négocié, excluez la formule. Donnez à l’agent un test séparé avec des taux fictifs et relisez aussi la consigne.

![Vérifier et créer… → Comparer → Afficher l’original](../media/veil-compare-fr.png)

**Il me faut deux propositions indépendantes.** Créez une copie pour chacun des agents [Codex et Claude Code](../media/veil-agents-fr.png) à partir du même commit. Conservez le dictionnaire de chaque copie. Rétablissez les noms et exécutez les mêmes tests sur les deux propositions avant de choisir.

![Par agent · Comparer les agents](../media/veil-agents-fr.png)

**Un collègue a corrigé le fichier pendant le travail de l’agent.** [Examinez les modifications](../media/veil-review-fr.png) et enregistrez la proposition à part. Comparez-la au fichier actuel et reprenez uniquement ce qui manque pour préserver la correction de votre collègue.

![Récupérer les modifications](../media/veil-review-fr.png)

<a id="limits"></a>

## Limites et récupération

- Ce workflow cible des fichiers Swift et TypeScript sélectionnés à partir d'un commit. L'historique Git, les fichiers non liés et les médias ne sont pas inclus dans la copie masquée. Il ne faut jamais envoyer le dictionnaire, la comparaison d'origine, les chemins locaux ou les instructions non revues avec la copie.
- Les noms peuvent changer alors que la structure, les nombres, les dépendances et le comportement restent identifiables. Du code masqué peut ne pas compiler. Vérifiez et testez le code restauré localement.
- Un dossier masqué ne peut pas isoler un processus du reste du Mac. Utilisez un hôte séparé avec accès uniquement à une copie revue lorsque l'isolation est importante.
- Un dictionnaire perdu peut rendre impossible de récupérer les noms d'origine.

![Règles de masquage](../media/veil-policy-fr.png)

<a id="moonpost-git"></a>

## Moonpost · Git

[Télécharger les sept fichiers d’exemple](../examples/moonpost.zip)

Une équipe de livraison lunaire veut faire passer la réserve de carburant à l’atterrissage de 5 % à 8 %. Le ZIP contient du code Swift et TypeScript, des paramètres et des coordonnées fictives sur des domaines réservés. Aucune donnée d’authentification ni aucun historique Git n’y figurent.

Décompressez l’archive dans un nouveau dossier en dehors de tout dépôt. Installez Git si nécessaire. Dans Terminal, ouvrez le dossier `Moonpost` obtenu et exécutez ces commandes. L’identité fictive ne vaut que pour ce commit.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

![Branche et fichiers](../media/veil-scope-fr.png)

<a id="moonpost"></a>

## Essayer une modification réversible

La tâche consiste à augmenter le niveau de réserves de carburant pour un vol Moonpost de 5 % à 8 %. L'agent a besoin uniquement de `Reserve.swift`. Les informations de contact et les adresses de dispatch peuvent être omises du texte.

[Téléchargez les sept fichiers d'exemple](../examples/moonpost.zip) et suivez [la configuration locale Git](#moonpost-git). Utilisez un répertoire propre en dehors de répertoires existants.

1. Balayer `flight/reserve` avec `Moonpost` comme terme personnalisé. Quatre des sept fichiers doivent être marqués.

   ![1 · Contrôle de confidentialité · Raisons de saut](../media/veil-audit-fr.png)

2. Ouvrez cette branche pour le masquage. [Sélectionnez uniquement `Reserve.swift`](../media/veil-scope-fr.png), choisissez **Par agent → Antigravity** et activez **Ultra**. Ce choix ne lance aucun agent.

   ![2 · Branche et fichiers](../media/veil-scope-fr.png)

3. [Comparer les deux versions](../media/veil-compare-fr.png) dans Veil. Les noms `landingReserve`, `usableFuel` et `safetyMargin` doivent être absents de la [copie masquée](../media/veil-ultra-fr.png). Le multiplicateur doit rester visible.

   ![3 · Vérifier et créer… → Comparer → Afficher l’original](../media/veil-compare-fr.png)

4. Exporter dans un nouveau dossier en dehors du repository. Dans le fichier Swift généré, modifier uniquement `0.05` en `0.08` avec un éditeur de texte.

   ![4 · Ultra · Nouveaux alias · Estimation du nombre de jetons](../media/veil-ultra-fr.png)

5. Sélectionnez **Vérifier les modifications**. Lisez la différence avec les noms d'origine, sélectionnez `Reserve.swift` et cliquez sur **Enregistrer séparément…**. Comparez la proposition enregistrée avec l'original. Le repository devrait toujours afficher `0.05`.

   ![5 · Récupérer les modifications](../media/veil-review-fr.png)

<a id="compare"></a>

## Comparer trois propositions

Utilisez **Par session** pour un ensemble frais d'alias chaque fois. Choisissez **Par agent** afin de fournir à chaque destinataire une copie et un dictionnaire distinct. Conservez chaque proposition avec son propre dictionnaire. Enregistrez des copies chiffrées des dictionnaires avant de fermer une session ou de transférer du travail.

![Par agent · Comparer les agents](../media/veil-agents-fr.png)

L'exemple attribue 7 % à Codex, 9 % à Claude Code et 8 % à Antigravity. Ces sont des entrées de test. Comparez les propositions par rapport au même commit de départ. Choisissez la modification de 8 % et exécutez les tests du projet avant de faire un commit.

![Récupérer les modifications](../media/veil-review-fr.png)

### Le mode Ultra utilise-t-il moins de tokens ?

Ouvrez [la comparaison des tokens](../media/veil-tokens-fr.png). Comparez Ultra avec le masquage standard **et** l'original. Des alias plus courts peuvent réduire le coût du masquage, mais un fichier petit peut toujours nécessiter plus de tokens que l'original. Les compteurs varient selon le tokeniser et les alias. Ils ne mesurent ni les frais du fournisseur ni la qualité de la réponse.

![Nouveaux alias · Estimation du nombre de jetons](../media/veil-tokens-fr.png)

<a id="v-demo"></a>

## Démo · Masquage et restauration

Testez le cycle complet sans modèle avec la démo intégrée. Le projet Moonpost à télécharger propose un autre exercice.

1. **Démo → Aperçu de la copie** · `Reserve.swift`

   ![1 · Veil](../media/veil-home-fr.png) ![1 · Branche et fichiers](../media/veil-scope-fr.png)

2. **Vérifier et créer… → Comparer → Créer une copie** · Confirmez l’aperçu, créez le dossier et remplacez uniquement `+` par `-` dans le fichier Swift exporté.

   ![2 · Vérifier et créer… → Comparer → Afficher l’original](../media/veil-compare-fr.png)

3. **Vérifier les modifications → Enregistrer séparément…** Choisissez un dossier écriturable en dehors de la source et de la copie de l'agent.

   ![3 · Récupérer les modifications](../media/veil-review-fr.png)

4. **Ouvrir le résultat** · Comparez les deux fichiers. Seul le signe de l’opération doit changer dans la proposition enregistrée. Le dépôt de démonstration conserve `+`.

   ![4 · Ouvrir le résultat](../media/veil-saved-fr.png)

<a id="v-audit"></a>

## Contrôle de confidentialité · Raisons de saut

Effectuez deux vérifications avec les mêmes termes. Une occurrence limitée au dossier peut provenir d’un fichier ignoré ou d’une modification sans commit.

1. **Outils → Contrôle de confidentialité → Dossier** · Contient des fichiers cachés, des modifications locales et des fichiers ignorés par Git. Saute les métadonnées .git.

   ![1 · Veil](../media/veil-home-fr.png)

2. **Branche Git** · Vérifie la pointe d'une branche locale sans passer à une autre branche. Exclut l'historique et les modifications locales.

3. **Noms supplémentaires à rechercher** · Marques, clients ou noms internes séparés par des virgules. `Moonpost, Skylark`. Utilisez jusqu'à 128 noms, y compris des termes de politique, avec jusqu'à 256 octets par nom.

   ![2–3 · Contrôle de confidentialité](../media/veil-scan-fr.png)

4. **Vérifier → Vérifier en premier** · Examinez d'abord les secrets potentiels et les correspondances pour des termes personnalisés.

5. **Sauté** · Vérifiez les éléments sautés séparément. Vérifie les noms de fichiers et le texte UTF-8 jusqu'à 1 Mo par fichier pour rechercher des clés, des mots de passe, des adresses, des chemins locaux, des métadonnées et des caractères cachés. Jusqu'à 100 000 éléments et 256 Mo de contenu.

   ![4–5 · Contrôle de confidentialité · Raisons de saut](../media/veil-audit-fr.png)

**Rapport · PDF / TXT** · Les filtres de liste ne limitent pas le rapport. Les rapports utilisent des codes et des numéros de lignes sans chemins ni contenu de fichier. Veil conserve les résultats en mémoire uniquement.

![Rapport · PDF / TXT](../media/veil-audit-report-fr.png)

**Effacer le résultat** · Cela efface les résultats et les paramètres de vérification. Les fichiers et les rapports enregistrés restent sur le disque.

Ce contrôle ne garantit pas une protection à 100 %. Vérifiez les fichiers manuellement avant de les partager.

<a id="v-scope"></a>

## Branche et fichiers · Dépendances

Déposez un dossier Git ou appuyez sur ⌘O. Sélectionnez une branche et des fichiers à partir d'un seul commit. La copie exclut les modifications locales.

1. **Rechercher des chemins** · `Reserve.swift`. Vérifiez l’identifiant du commit. La recherche conserve les sélections précédentes.

2. **Sélection uniquement** · Sélectionnez jusqu'à 40 fichiers totaux de 1 MiB. Pour du code complexe, réduisez la sélection.

   ![1–2 · Rechercher des chemins](../media/veil-scope-fr.png)

3. **Outils → Dépendances → Fichier de départ → Rechercher les dépendances** · Cochez les fichiers candidats. Choisissez le fichier de départ et examinez le sous-ensemble proposé. Résolvez vous-même les imports manquants.

4. **Remplacer la sélection et vérifier** · Veil lit uniquement les fichiers sélectionnés du commit. Les suggestions de dépendances sont approximatives. Les examiner et exécuter des tests.

   ![3–4 · Branche et fichiers · Dépendances](../media/veil-context-fr.png)

**Aucun fichier ne correspond à ces filtres** · **Afficher tous les fichiers** · Si un fichier est indisponible, vérifiez son extension et sa taille. Les fichiers vides ou de plus de 256 Kio sont exclus. Désélectionnez d'autres fichiers pour libérer de l'espace. Le nombre de fichiers et la taille totale sont limités.

**Recarrez les branches et effacez la sélection** · L'onglet a été modifié. Actualisez la liste et sélectionnez l'onglet à nouveau.

<a id="v-numbers"></a>

## Règles de masquage · Gestion des nombres

Réglez la politique avant l’aperçu. Pour un taux confidentiel tel que `0.17`, déterminez si l’agent a besoin de la valeur réelle.

1. **Outils → Règles de masquage** · Standard conserve les nombres simples. Stricte conserve les nombres courts. Maximum remplace tous les nombres. Vérifiez les calculs après restauration.

   ![1 · Outils → Règles de masquage](../media/veil-policy-fr.png)

2. **Personnalisé → Gestion des nombres** · Réduisez le nombre maximal de fichiers pour une tâche ciblée. Gardez le contrôle par compilateur actif si possible.

   ![2 · Personnalisé → Gestion des nombres](../media/veil-numbers-fr.png)

3. **Termes restreints, un par ligne** · `Moonpost` ↵ `Skylark`.

4. **Appliquer la politique** · L'administrateur peut définir des limites plus strictes. Ces paramètres restent en vigueur jusqu'à fermeture de la fenêtre.

   ![3–4 · Termes restreints, un par ligne](../media/veil-terms-fr.png)

**Aperçu de la copie → Rapport de confidentialité → Comparer** · La structure du code et les dépendances peuvent identifier le projet. Ce rapport concerne uniquement les fichiers. Vérifiez la demande en séparé.

![Vérifier et créer… → Comparer → Afficher l’original](../media/veil-compare-fr.png)

<a id="v-rotation"></a>

## Nouveaux alias · Estimation du nombre de jetons

Avant de créer le dossier, essayez un autre jeu de noms et comparez les résultats.

1. **Outils → Règles de masquage → Confidentialité avancée → Par session** · Chaque session dispose d'un dictionnaire frais. Le transfert vers Veil ou Guard le conserve.

   ![1 · Outils → Règles de masquage → Confidentialité avancée → Par session](../media/veil-policy-fr.png)

2. **Ultra · alias courts** · Les noms les plus fréquents ont des alias les plus courts. Votre sélection de fichier, l'indentation et les règles de confidentialité restent les mêmes. Les noms courts sont plus susceptibles de se répéter entre sessions indépendantes. Veil vérifie les surcharges entre les copies des agents dans la session en cours.

   ![2 · Ultra · alias courts](../media/veil-scope-fr.png)

3. **Aperçu de la copie → Nouveaux alias → Comparer les copies** · Une structure de code similaire peut révéler le projet même après des changements de noms.

   ![3 · Aperçu de la copie → Nouveaux alias → Comparer les copies](../media/veil-ultra-fr.png)

4. **Rapport de confidentialité → Résumé** · Comparez les nombres de jetons de l’original, de la copie standard et de la copie actuelle. Même la copie réduite peut dépasser l’original. Seulement le contenu des fichiers. Les prompts, les réponses, le cache et les lectures répétées sont exclus. Les modèles peuvent compter les tokens différemment.

   ![4 · Nouveaux alias · Estimation du nombre de jetons](../media/veil-tokens-fr.png)

<a id="v-export"></a>

## Avant le partage · Rapport de confidentialité

Examinez chaque fichier en local. Un import peut trahir la marque même après le renommage de toutes les fonctions.

1. **Vérification de retour** · Le test confirme que Veil sait restituer l’original avant modification. Il n’évalue pas ce qu’un tiers pourrait en déduire.

   ![1 · Ultra · Nouveaux alias · Estimation du nombre de jetons](../media/veil-ultra-fr.png)

2. **Vérifier et créer… → Comparer → Afficher l’original** · La structure du code et les dépendances peuvent identifier le projet. Vérifiez la copie et l'invite séparément. Ce rapport concerne les fichiers préparés pour l'export.

   ![2 · Vérifier et créer… → Comparer → Afficher l’original](../media/veil-compare-fr.png)

3. **Créer une copie** · Examinez chaque fichier, cochez la case de confirmation et choisissez un dossier vide en dehors du dépôt. Un agent local peut encore lire l’original. Pour l’isoler, ouvrez uniquement la copie dans une machine virtuelle macOS.

   ![3 · Créer une copie](../media/veil-confirmation-fr.png)

4. **Outils → Enregistrer le dictionnaire** · Pour retrouver les noms d’origine, vous avez besoin du dictionnaire ou du code de récupération. Conservez les codes hors des dossiers de travail.

   ![4 · Reprendre une session · Coffre chiffré](../media/veil-library-fr.png)

**Ouvrir la copie** · Partagez uniquement le dossier généré. Conservez les noms de fichiers et les alias. Vérifiez les modifications et enregistrez le dictionnaire avant de fermer.

Ce contrôle ne garantit pas une protection à 100 %. Vérifiez les fichiers manuellement avant de les partager.

<a id="v-recipients"></a>

## Par agent · Comparer les agents

Donnez la même version initiale à deux personnes avec des dictionnaires distincts. Sélectionnez chaque destinataire et créez son dossier.

1. **Outils → Règles de masquage → Confidentialité avancée → Par agent** · Chaque agent possède ses propres alias et dossier. Basculer pour récupérer les modifications de cet agent.

   ![1 · Outils → Règles de masquage → Confidentialité avancée → Par agent](../media/veil-policy-fr.png)

2. **Codex → Claude Code → Codex** · La nouvelle copie utilise le même commit avec ses propres noms et code de récupération. Les modifications provenant du premier agent restent dans votre session actuelle.

   ![2 · Codex → Claude Code → Codex](../media/veil-scope-fr.png)

3. **Vérifier les modifications** · Répétez la vérification pour chaque destinataire une fois ses modifications enregistrées dans sa copie.

   ![3 · Vérifier les modifications](../media/veil-review-fr.png)

4. **Outils → Comparer les agents** · Dernière vérification de chaque copie. Vérifiez à nouveau après les modifications.

   ![4 · Par agent · Comparer les agents](../media/veil-agents-fr.png)

**Terminer la session** · Tous les dictionnaires des agents vont se fermer. Enregistrez le code de récupération ou le dictionnaire de chaque copie. Les dossiers resteront sur le disque.

<a id="v-zip"></a>

## Copie pour un autre agent · ZIP

Pour une relecture externe, partez d’un dossier de travail existant. Ne joignez jamais le code de récupération à l’archive envoyée.

1. **Outils → Copie pour un autre agent… → Agent** · Un autre agent reçoit une copie séparée.

   ![1 · Outils → Copie pour un autre agent… → Agent](../media/veil-zip-fr.png)

2. **Formater → ZIP sans métadonnées de source** · Le ZIP contient uniquement les fichiers prévus. Les timestamps d'origine et les données cachées de Finder sont exclus. L'archive n'est pas chiffrée.

3. **J’ai vérifié la nouvelle copie → Créer une copie** · Un lancement externe ne hérite pas de la protection de Guard. Réactivez la session dans Veil pour l'activer.

   ![2–3 · Formater → ZIP sans métadonnées de source](../media/veil-format-fr.png)

4. **Code de récupération privé** · Conservez ce code séparément. Partagez uniquement la copie avec l'agent. Pour consulter les modifications, sélectionnez la même branche, fichiers et politique, puis choisissez Resume. Extrayez d'abord le ZIP.

   ![4 · Code de récupération privé](../media/veil-receipt-fr.png)

**Continuer… → Choisir la copie → Vérifier les modifications** · Vérifiez le code de retour, la branche, le commit, la politique et les fichiers sélectionnés.

<a id="v-codex"></a>

## Prompt · Codex CLI

Pour une demande directe, utilisez une copie destinée à Codex avec Codex CLI installé. Vérifiez la politique avant de créer la copie.

1. **Outils → Règles de masquage → Autoriser les demandes Codex approuvées et le partage avec invités → Appliquer la politique** · Codex CLI s’exécute sur ce Mac et transmet la tâche et le contexte de travail au fournisseur. L’accès des commandes à l’original est vérifié avant le lancement. Il ne s’agit pas d’une machine virtuelle.

   ![1 · Prompt · Codex CLI](../media/veil-terms-fr.png)

2. **Prompt → Message de tâche ou de compilateur → Aperçu de la requête exacte** · Remplacez les noms des clients par leurs rôles. Retirez les chemins des messages du compilateur et relisez le texte envoyé ligne par ligne.

   ![2 · Prompt → Message de tâche ou de compilateur → Aperçu de la requête exacte](../media/veil-draft-fr.png)

3. **J’ai vérifié la requête et la copie → Envoyer à Codex** · N’approuvez l’envoi que si la copie et le message peuvent tous deux quitter ce Mac.

   ![3 · J’ai vérifié la requête et la copie → Envoyer à Codex](../media/veil-consent-fr.png)

**Réécrire sur Mac · Proposer des noms** · Les suggestions locales nécessitent le modèle Apple sur appareil. Le collage manuel et les échanges directs sont hors de Veil.

**Les demandes réseau sont désactivées par la politique de cette session.** Enregistrez le dictionnaire et vérifiez la politique avant de préparer une autre session. Respectez les restrictions de l’administrateur.

**Arrêt de la requête** · La demande a été interrompue. Vérifiez les modifications déjà enregistrées.

<a id="v-guard"></a>

## Protéger la session avec Guard

Ouvrez Guard sur le même Mac et créez le dossier dans Veil. La connexion seule ne prouve pas l’existence d’un instantané du projet.

1. **Vérifier la connexion → Protéger la session avec Guard** · Pulse reçoit des compteurs. Guard enregistre un instantané avant d’écrire dans le projet.

2. **Statistiques de la session** · Vérifiez l’identifiant de session dans Pulse. Contrôlez le chemin et l’espace libre avant d’autoriser l’écriture.

   ![1–2 · Vérifier la connexion → Protéger la session avec Guard](../media/veil-guard-fr.png)

3. **Transfert vers Guard** · Seule la copie active sera transférée. Les dictionnaires des autres agents vont se fermer. Enregistrez-les ou conservez leurs codes de récupération avant de continuer.

4. **Transférer la session** · Le dictionnaire, les chemins de travail et les règles de récupération passent à l’autre app sur ce Mac. La copie reste en place. Cette fenêtre libère la session après confirmation. Vérifiez à nouveau les modifications avant de les appliquer.

   ![3–4 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-fr.png)

**Protection de la session par Guard non confirmée** · Protection non confirmée. Les demandes et les écritures de Codex sont suspendues.

Aucune confirmation. Vérifiez les deux fenêtres avant d'écrire.

<a id="v-guest"></a>

## macOS invité · Guard

Le lancement du système invité se fait depuis la vue Veil de Guard. Choisissez un destinataire compatible et un dossier exporté.

1. **Guard · Veil → Outils → macOS invité** · Choisissez une image propre sans données personnelles de macOS APFS. Veil crée une copie. Aucun filtre de système n'est activé. NAT peut atteindre des adresses locales.

2. **Agent → Autoriser le réseau pour invités via NAT** · Pour une tâche locale, laissez le réseau désactivé. Ne montez jamais le dépôt original dans le système invité.

3. **Choisissez un point de départ et lancez le clone** · Dans le système invité, copiez les fichiers de `Input` vers `Export/Project`. Ouvrez Terminal dans `Export/Project` et lancez l’agent. Éteignez le système invité après les modifications.

   ![1–3 · macOS invité · Guard](../media/veil-guest-fr.png)

4. **Résultat d'importation** · Examinez les fichiers reçus et refusez les ajouts inattendus.

   ![4 · Résultat d'importation](../media/veil-review-fr.png)

<a id="v-return"></a>

## Récupérer les modifications · Règles de récupération

Si un nouvel identifiant ou un fichier renommé bloque l’examen, conservez le dossier modifié. Vérifiez le destinataire et le code de récupération.

1. **Vérifier les modifications** · Conserver l'ensemble de fichiers original. Vérifiez les noms, les tailles, les liens et les fichiers supplémentaires.

   ![1 · Vérifier les modifications](../media/veil-review-fr.png)

2. **Outils → Règles de récupération** · Définissez vos propres chemins pour les nouveaux fichiers et les renommages, les alias pour la suppression et les noms locaux pour de nouvelles symboles. Ne collez jamais des règles fournies par un agent.

3. **Enregistrer les règles → Vérifier les modifications** · Associez par exemple le nouvel identifiant `extra` à `amount` uniquement si ce nom est libre. Vérifiez à nouveau les différences.

   ![2–3 · Outils → Règles de récupération](../media/veil-rules-fr.png)

`{"create":{},"delete":[],"rename":{},"names":{"extra":"amount"}}`

Placeholder inconnu ou endommagé. Demandez à l'agent de conserver les alias et les délimiteurs de chaîne.

Nom ambigu ou nouveau. Spécifiez un alias ou ajoutez un nom dans les règles de retour.

**Récupération suspendue** · Gardez une copie et votre code de récupération privé. Vérifiez la raison ci-dessus.

<a id="review-changes"></a>

## Afficher les espaces

**Vérifier les modifications → Modifications uniquement** · Après la vérification, les flèches sous la liste changent de fichier et celles au-dessus du code passent d’une modification à l’autre.

![Récupérer les modifications](../media/veil-review-fr.png)

**Afficher les espaces** · Vérifiez les retraits et les fins de ligne. Les marques apparaissent automatiquement si seuls des espaces ou caractères invisibles ont changé.

![Afficher les espaces](../media/veil-whitespace-fr.png)

**Vérifier le plan du projet…** · Par exemple, conservez le nouveau multiplicateur et ignorez une modification indépendante dans un autre bloc. Enregistrez les fichiers restaurés entiers à part. Pour certains blocs, des suppressions ou des renommages, examinez le plan avant de confirmer. Un renommage sélectionne les deux chemins.

![Vérifier le plan du projet](../media/veil-plan-fr.png)

<a id="v-apply"></a>

## Vérifier le plan du projet · Annuler l’action

Pour essayer une partie du correctif, cochez ses fragments et examinez le plan. Pour une proposition séparée, sélectionnez des fichiers entiers.

1. **Vérifier les modifications → Enregistrer séparément…** Enregistrer dans un dossier séparé nécessite des fichiers complets sans suppression.

   ![1 · Vérifier les modifications → Enregistrer séparément…](../media/veil-review-fr.png)

2. **Vérifier le plan du projet…** Vérifiez le dépôt, la branche et le commit. Relisez chaque ajout, remplacement et suppression. Arrêtez-vous si un collègue a touché aux mêmes lignes. Résolvez les modifications Git mises en scène avant d'écrire.

3. **Je valide les modifications listées → Écrire dans le projet** · Veil crée une sauvegarde chiffrée avant d’écrire. L’annulation nécessite l’accès au trousseau. Aucun commit n’est créé. Examine les modifications Git et exécutez vos tests.

   ![2–3 · Vérifier le plan du projet](../media/veil-plan-fr.png)

4. **Outils → Coffre chiffré → Sauvegardes → Vérifier l'annulation** · Sauvegardes. Ouvrez le dépôt correspondant pour annuler.

   ![4 · Outils → Coffre chiffré → Sauvegardes → Vérifier l'annulation](../media/veil-undo-fr.png)

**Écriture par Guard** · Transférer cette session vers Guard pour écrire dans le projet.

**Fusionner les édits non superposés avant la revue** · Le contenu a été modifié. Actualisez l'aperçu ou examinez un fusion à trois niveaux.

<a id="v-recovery"></a>

## Reprendre une session · Coffre chiffré

Utilisez une session enregistrée ou votre code privé. Une nouvelle copie de la même branche aura d’autres alias.

1. **Outils → Coffre chiffré → Réglages → Enregistrer automatiquement les dictionnaires** · S'applique aux dossiers de workspace nouveaux. Veil chiffre les dictionnaires sur ce Mac et permet le récupération après une interruption. Pour les exports ZIP, enregistrez le code de retour séparément.

   ![1 · Outils → Coffre chiffré → Réglages → Enregistrer automatiquement les dictionnaires](../media/veil-retention-fr.png)

2. **Sessions → Ouvrir** · Ouvrez le coffre et sélectionnez une copie enregistrée. Aucun agent ne démarrera automatiquement.

3. **Choisissez de nouveaux chemins…** Si les chemins ont changé, sélectionnez le repository et copiez le dossier à nouveau dans le coffre.

   ![2–3 · Sessions → Ouvrir](../media/veil-library-fr.png)

4. **Continuer… → Choisir la copie** · Sélectionnez les mêmes fichiers et commitez. Entrez le code privé et choisissez le dossier contenant les modifications.

   ![4 · Continuer… → Choisir la copie](../media/veil-scope-fr.png)

**Session refusée. Vérifiez la branche, la copie et la politique.** Vérifiez le code de retour, la branche, le commit, la politique et les fichiers sélectionnés.

**Supprimer l'enregistrement** · L'espace de travail, les codes de retour et les sauvegardes restent disponibles.

<a id="v-vault"></a>

## Gérer les données · Coffre Veil

Dictionnaires enregistrés, sauvegardes et journal local. Veil et Guard en mode autonome utilisent des coffres séparés.

1. **Outils → Gérer les données… → Exporter…** L'archive inclut des enregistrements non expirés. Déplacez les projets d'origine, les dossiers agent et les éditions séparément. Les dates d'expiration restent les mêmes. Afficher ou copier la clé, puis la sauvegarder ailleurs en sécurité.

   ![1 · Gérer les données · Coffre Veil](../media/veil-vault-fr.png)

2. **Clé enregistrée → Sélectionnez le dossier et exportez…** Chaque archive reçoit une nouvelle clé. Vous en avez besoin pour l'ouvrir. Enregistrer la clé en dehors de l'archive.

   ![2 · Clé enregistrée → Sélectionnez le dossier et exportez…](../media/veil-export-fr.png)

3. **Importer… → Sélectionner un archive… → Clé d'archive → Vérifier l'archive** · Vérifiez la clé et les ajouts proposés avant l’importation. Conservez le coffre d’origine jusqu’à la vérification de l’exportation.

4. **Importer** · Ouvrez uniquement vos propres archives. L’importation ne modifie pas les projets et saute les enregistrements identiques.

   ![3–4 · Importer… → Sélectionner un archive… → Clé d'archive → Vérifier l'archive](../media/veil-import-fr.png)

**Tout effacer…** Cela supprime tous les dictionnaires, sauvegardes et événements dans ce coffre Veil. Vous ne pourrez plus reprendre ces sessions ni annuler les écritures à partir de ces sauvegardes. Les dossiers partagés et les fichiers ZIP distincts resteront en place. Saisissez le mot indiqué uniquement pour effacer tout le coffre.

![Tout effacer…](../media/veil-clear-fr.png)

**Clé incorrecte, fichier endommagé ou format d'archive incompatibles.** Vérifiez l'accès à la clé et à l'archive. Faites une sauvegarde avant la récupération.

<a id="v-diagnostics"></a>

## Diagnostic · Rapports

Contrôlez l’état du système avant une tâche longue. Si les estimations manquent, vérifiez d’abord le compteur de jetons avant de modifier la politique de masquage.

1. **Diagnostic** · Cette vérification du coffre affiche jusqu'à un enregistrement. Exportez l'archive pour vérifier tous les enregistrements.

   ![1 · Diagnostic](../media/veil-components-fr.png)

2. **Diagnostic JSON…** Vérifiez uniquement les résultats et les compteurs. Aucun chemin, contenu de fichier ou clés.

   ![2 · Diagnostic JSON…](../media/veil-details-fr.png)

3. **Rapport → Signaler le contenu** · Ouvrez le rapport après avoir préparé la copie. Sélectionnez uniquement les chiffres à partager. Pour une note courte, choisissez TXT.

4. **Formater · PDF / TXT** · Les chemins, le code et les clés sont exclus. Le fichier exporté n'est pas chiffré.

   ![3–4 · Diagnostic · Rapports](../media/veil-report-fr.png)

**Veil → Envoyer un retour d’expérience…** Décrivez le problème sans commande, code ou marque. Votre retour est transmis au développeur. Aucun fichier ni journal n'est joint.

![Veil → Envoyer un retour d’expérience…](../media/veil-feedback-fr.png)

<a id="v-updates"></a>

## Intégrité de l'application · Mise à jour de Veil

Si votre ancienne version de Veil ne peut pas se mettre à jour, installez la version actuelle une fois à la main. Sauvegardez les dictionnaires, quittez Veil et remplacez l’app dans Applications. Rouvrez-la et vérifiez la version.

Enregistrez les dictionnaires et fermez le projet avant la mise à jour. Consultez les vérifications adaptées à votre version installée.

1. **Veil → Sécurité et confidentialité → Vérifier localement** · Les rapports sont disponibles uniquement lorsqu’ils sont publiés pour cette version. Une signature valide ne garantit pas la confidentialité.

2. **Comparer avec GitHub** · GitHub reçoit une requête pour l'étiquette de version. Les sommes de contrôle sont comparées sur cette Mac.

   ![1–2 · Intégrité de l'application](../media/veil-privacy-fr.png)

3. **Vérifier les mises à jour…** Veil se redémarre uniquement lorsque aucun projet n'est ouvert. Les vérifications de mise à jour ne transmettent pas de fichiers ni de dictionnaires vers GitHub.

   ![3 · Veil → Vérifier les mises à jour…](../media/veil-updates-fr.png)

Les sommes de contrôle diffèrent. Arrêtez le partage des projets et réinstallez la version signée.

**Mode hors ligne** · Les vérifications réseau et la livraison des retours sont suspendues. Vous pouvez toujours vérifier la signature localement. Seulement cette application est en mode hors ligne. Les agents, les navigateurs, les services système et les autres applications peuvent toujours se connecter.

<a id="connected"></a>

## Protégez la session avec Guard

1. Ouvrez des versions compatibles des deux applications sous le même utilisateur macOS. Préparez une copie masquée en dehors du dépôt source.

   ![1 · Ultra · Nouveaux alias · Estimation du nombre de jetons](../media/veil-ultra-fr.png)

2. Sélectionnez **Protégez cette session avec Guard**. Attendez la confirmation et vérifiez l'ID de session dans Agent Pulse. Vérifiez l'état réel du snapshot avant de compter sur la récupération.

   ![2 · Protéger la session avec Guard](../media/veil-guard-fr.png)

3. Pour un [handoff](../media/veil-guard-fr.png), enregistrez d'abord les autres dictionnaires actifs. Choisissez **Transférer vers Guard**. L'application recevant réutilise la copie et les alias. Revoyez votre sélection. L'autorisation d'écriture ne se transmet pas.

   ![3 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-fr.png)

4. Vérifiez les modifications proposées dans Guard. Vérifiez les chemins et effectuez une sauvegarde avant d'approver une écriture, ou enregistrez séparément. Si l'espace est limité ou si le fichier original a été modifié, arrêtez et réévaluez la situation.

   ![4 · Vérifier le plan du projet](../media/veil-plan-fr.png)

<a id="recovery"></a>

## Continuer après une pause

Utilisez **Health Check** pour vérifier Git, les politiques locales, le tokenizer et la récupération avant une tâche longue. Dans **Outils → Politique de masquage → Privacité avancée**, choisissez la manière dont les noms sont attribués. Une nouvelle préparation génère des alias frais. Réouvrez une session existante pour conserver son dictionnaire.

![Diagnostic](../media/veil-components-fr.png) ![Reprendre une session · Coffre chiffré](../media/veil-library-fr.png)

Dans **Outils → Gérer les données…**, exportez le coffre et conservez la clé séparément. Vérifiez l'archive avant de supprimer les données. Si une session a été interrompue, ouvrez à nouveau son reçu et vérifiez le commit et l'espace de travail avant d'importer les modifications.

![Gérer les données · Coffre Veil](../media/veil-vault-fr.png)

<a id="shortcuts"></a>

## Raccourcis et préférences

Ces raccourcis fonctionnent dans l’application. Fermez d’abord les boîtes de dialogue. La recherche porte sur la liste actuelle.

- `⌘O` · Choisir un dépôt
- `⌘K` · Rechercher une commande
- `⌘F` · Rechercher

![Veil](../media/veil-home-fr.png)

### Thème

Système · Clair · Sombre · MIL

![Accessibilité](../media/veil-accessibility-fr.png)

### Veil → Vérifier les mises à jour…

Terminez les tâches en cours et enregistrez votre travail avant la mise à jour. Rouvrez l’app depuis Applications et vérifiez la version.

![Veil → Vérifier les mises à jour…](../media/veil-updates-fr.png)

### Veil → Envoyer un retour d’expérience…

Précisez la version, les étapes et le résultat attendu. Supprimez les chemins privés, les clés et le texte du projet avant l’envoi.

![Veil → Envoyer un retour d’expérience…](../media/veil-feedback-fr.png)

<a id="accessibility"></a>

## Accessibilité

**Thème → Accessibilité** · Choisissez un profil de vision des couleurs ou le mode monochrome. Activez les formes et augmentez le contraste. Chaque app a ses propres réglages.

![Accessibilité](../media/veil-accessibility-fr.png)

**Palette de couleurs**

- Protanopie · rouge

- Deutéranopie · vert

- Tritanopie · bleu

- Monochrome

- Utiliser des formes et des motifs

- Augmenter le contraste

<a id="terminal"></a>

## Terminal et MCP

À partir du dossier Moonpost extrait, après avoir créé la branche demo, exécutez ces vérifications locales.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

![CLI · --help](../media/cli.png)

L'exemple de CLI utilise les règles intégrées et trois fichiers. Le quatrième match dans l'image provient de l'ajout du nom `Moonpost`.

Utilisez `"$veil" --help` pour choisir les fichiers, chiffrer un paquet, examiner les propositions, générer des rapports et récupérer votre travail. La CLI et l’application conservent des historiques distincts. La configuration MCP de base ne donne pas accès à tous les dossiers.

Dans Guard, ouvrez **Réglages → Diagnostic → Configurer MCP** et configurez séparément Guard et Veil pour le même client. Redémarrez-le et vérifiez `guard_status` et `veil_status`. Pour un transfert protégé, activez **Tâches protégées avec approbation** sur les deux serveurs, redémarrez le client et vérifiez `guard_preflight` et `veil_connected`.

![Veil · MCP](../media/veil-mcp-fr.png)

Pour Antigravity, Claude Code, Gemini CLI ou Kiro, `veil run` prépare un transfert à usage unique. Vérifiez le code, le destinataire, la tâche masquée et les fichiers avant de donner votre accord. La demande expire après 120 secondes sans réponse. Annulez toute demande inattendue.

![Prompt → Message de tâche ou de compilateur → Aperçu de la requête exacte](../media/veil-draft-fr.png)

<a id="cli-reference"></a>

## Référence de la CLI

Exécutez les exemples dans Terminal. Remplacez les paramètres en majuscules par vos valeurs. Placez les chemins contenant des espaces entre guillemets.

Placez-vous dans le dépôt Moonpost. Utilisez une branche locale et des chemins relatifs. Gardez les reçus, identifiants et différences confidentiels.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" --version
"$veil" branches "$PWD"
"$veil" files "$PWD" flight/reserve
"$veil" --ultra preview "$PWD" flight/reserve Reserve.swift
printf '%s' 'demo@example.invalid' | "$veil" scan
```

![CLI · --help](../media/cli.png)

| Commande | Résultat |
| --- | --- |
| `--version` · `--help` | Vérifier la version installée et les arguments acceptés. |
| `scan` | Analyser jusqu’à 12 000 octets UTF-8 sur l’entrée standard. |
| `audit FOLDER [LOCAL_BRANCH]` | Examiner un dossier ou le commit d’une branche. Vérifiez les éléments ignorés même si la commande réussit. |
| `branches REPO` · `files REPO BRANCH` | Lister les branches avec leurs commits ou les fichiers admissibles. |
| `scope REPO BRANCH ROOT FILE...` | Estimer les dépendances dans la sélection. |
| `preview REPO BRANCH FILE...` | Examiner le contenu masqué et comparer les tokens. |
| `privacy REPO BRANCH FILE...` | Consulter le résumé des risques. Vérifiez les fichiers manuellement. |
| `report pdf NEW_FILE REPO BRANCH FILE...` · `report txt NEW_FILE REPO BRANCH FILE...` | Enregistrer un résumé dans un nouveau fichier. |
| `export REPO BRANCH PARENT FILE...` · `pack REPO BRANCH PARENT FILE...` | Créer un dossier de travail ou un ZIP non chiffré. Conservez le reçu séparément. |
| `connected` · `run REPO BRANCH [FILE...]` | Vérifiez Guard, puis fournissez la tâche sur l’entrée standard. Codex se lance directement après approbation. Les autres clients compatibles utilisent un code à usage unique. |
| `check REPO BRANCH RECEIPT KIND FILE...` | Les vérifications locales demandent une autorisation et peuvent exécuter du code du projet. |
| `undo REPO BACKUP_ID` | Vérifiez d’abord l’aperçu de l’annulation. La confirmation écrit les changements. |
| `sample PARENT WIDTH HEIGHT` | Générer des fichiers de test. |
| `--consent diagnostics` | Afficher des données de diagnostic agrégées avec votre accord. |
| `mcp-config` | Afficher la configuration du client. Redémarrez le client après modification. |
| `mcp` · `mcp REPO BRANCH FILE...` · `--workflow mcp` | Serveur local sur l’entrée et la sortie standard. Contrôle-D termine un test manuel. |

**KIND** · `typecheck`, `swiftTest`, `swiftBuild`.

Un audit réussi produit un rapport. Consultez `flagged`, `skipped`, `truncated`, `detailsOmitted`. Comparez le dossier et la branche pour repérer les modifications locales.

```sh
"$veil" audit "$PWD"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
```

### RECEIPT · WORKSPACE

Placez les options avant la commande. Après export, reprenez le même commit, les mêmes fichiers, les mêmes réglages et le même reçu privé. Réexaminez tout plan modifié. N’automatisez jamais l’approbation.

| Commande | Résultat |
| --- | --- |
| `review REPO BRANCH RECEIPT WORKSPACE FILE...` · `restore REPO BRANCH RECEIPT WORKSPACE PARENT FILE...` | Examiner les modifications ou enregistrer les fichiers restaurés à part. |
| `plan REPO BRANCH RECEIPT WORKSPACE FILE...` · `apply REPO BRANCH RECEIPT WORKSPACE FILE...` | Lisez le plan. N’approuvez que l’empreinte exacte que vous avez vérifiée. L’application du plan modifie l’original. |
| `prompt REPO BRANCH RECEIPT WORKSPACE FILE...` · `codex REPO BRANCH RECEIPT WORKSPACE FILE...` | Lire la tâche sur l’entrée standard. Vérifiez l’aperçu avant l’envoi à Codex. |
| `reply REPO BRANCH RECEIPT WORKSPACE FILE...` | Restaurer les noms dans une réponse lue sur l’entrée standard. |
| `archive REPO BRANCH RECEIPT WORKSPACE FILE...` · `list` · `resume SESSION_ID` · `reconnect SESSION_ID` · `revoke SESSION_ID` | Enregistrer, lister, reprendre ou transmettre des sessions pour examen. La révocation empêche la reprise. |

![Branche et fichiers](../media/veil-scope-fr.png)

### Options

`veil [OPTIONS] COMMAND [ARGS...]`

| Options | Résultat |
| --- | --- |
| `policy JSON` · `--policy JSON` | Conservez la même politique durant la session. |
| `--ultra` · `--agent NAME` | Alias courts ou copie par destinataire. |
| `--compiler` · `--stub PATH` | Exiger les vérifications du compilateur ou un substitut fixe pour une dépendance. |
| `--decisions JSON` | Décisions locales sur les fichiers et les noms. |
| `--pick PATH` · `--hunk PATH INDEX` · `--merge` | Choisir des chemins ou des modifications numérotées à partir de zéro. Fusionnez uniquement les modifications sans chevauchement. |
| `--approve DIGEST` | Associer l’approbation à l’empreinte affichée. |
| `--codex PATH` | Exécutable Codex local de confiance. |

**NAME** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`, `cursor`, `local`, `other`. **run** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`.

![Règles de masquage](../media/veil-policy-fr.png)

### Exemple · --policy

Conservez le fichier JSON hors du projet et indiquez son chemin. La politique de la machine peut imposer des limites plus strictes.

```json
{
  "version": 1,
  "level": "strict",
  "forbidden": ["Moonpost"],
  "retentionDays": 7,
  "permitModel": false,
  "requireCompiler": false,
  "maxFiles": 40
}
```

<a id="mcp-tools"></a>

## Outils MCP

Le client peut transmettre les résultats. Évitez les secrets dans les arguments.

Afficher la configuration du client. Redémarrez le client après modification.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" mcp-config
```

![Veil · MCP](../media/veil-mcp-fr.png)

### Codex · TOML

```toml
[mcp_servers.veil]
command = "/Applications/Veil.app/Contents/MacOS/veil"
args = ["mcp"]
```

| Accès | Résultat |
| --- | --- |
| `veil_status` | Niveau d’accès et version. |
| `veil_scan {"text":"demo@example.invalid"}` | Analyser le texte transmis, jusqu’à 12 000 octets UTF-8. Le client voit déjà ce texte. |

### veil_privacy

Sélection fixée au démarrage. Redémarrez le serveur pour changer de fichiers.

![Contrôle de confidentialité · Raisons de saut](../media/veil-audit-fr.png)

```toml
args = ["mcp", "/absolute/path/to/Moonpost", "flight/reserve", "Reserve.swift"]
```

| MCP | Résultat |
| --- | --- |
| `veil_privacy` | Consulter le résumé des risques. Vérifiez les fichiers manuellement. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Texte ou PDF en base64. |

### --share-masked

Autorisez la lecture du contenu masqué uniquement après vérification et avec `"permitModel": true`.

```text
veil --policy JSON --share-masked mcp REPO BRANCH FILE...
```

![Vérifier et créer… → Comparer → Afficher l’original](../media/veil-compare-fr.png)

| MCP | Résultat |
| --- | --- |
| `veil_files` · `veil_read {"id":"1"}` | Lister les alias et lire par ID. Pour poursuivre, passez `nextOffset` comme `offset`. |

### --workflow

```toml
args = ["--workflow", "mcp"]
```

`mode` · `standard`, `ultra`. `veil_accept` · `claude`, `gemini`, `antigravity`, `kiro`.

![Protéger la session avec Guard](../media/veil-guard-fr.png)

| MCP | Résultat |
| --- | --- |
| `veil_connected` | Vérifier la connexion à Guard. |
| `veil_accept {"agent":"kiro","code":"CODE"}` · `veil_start {"task":"Review 0.05","mode":"ultra"}` | Accepter le transfert dans les trois minutes ou commencer par une tâche sans secrets. Confirmez localement. |
| `veil_files` · `veil_read {"id":"1"}` | Lister les alias et lire par ID. Pour poursuivre, passez `nextOffset` comme `offset`. |
| `veil_submit {"id":"1","text":"MASKED_FILE_TEXT"}` | Transmettre en mémoire le fichier masqué complet. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Texte ou PDF en base64. |
| `veil_review` · `veil_end` | Envoyer pour examen sans appliquer ou abandonner les modifications en attente. |

Commencez avec `veil_start` ou `veil_accept`. Gardez le même serveur ouvert jusqu’à l’examen. Confirmez à nouveau l’accès après 15 minutes d’inactivité. Une panne efface les modifications en mémoire. Si Guard redémarre, vérifiez l’instantané et ouvrez une nouvelle session.

Ces réglages concernent uniquement ce serveur. Vérifiez séparément les autres droits du client sur les fichiers et le shell.

### Si un outil manque

Remplacez les arguments de l’entrée existante sans ajouter de deuxième serveur. Redémarrez le client et listez les outils. Vérifiez le chemin de l’exécutable après une mise à jour. Pour vous déconnecter, retirez l’entrée et redémarrez le client.

<a id="offline"></a>

## Mode hors ligne

Ouvrez **Veil → Sécurité et confidentialité** pour voir ce qui reste sur votre Mac, quand l’application se connecte et comment vérifier la version installée. Activez le **mode hors ligne** pour suspendre les vérifications de mise à jour, les téléchargements, les vérifications d'intégrité à distance et les retours d'information. Vous pouvez toujours vérifier la signature locale. Un agent ayant accès à votre projet original peut toujours le lire.

![Mode hors ligne](../media/veil-privacy-fr.png)

Active-le séparément dans chaque application. Il ne désactive pas d'autres agents, navigateurs ou services système. Désactive-le pour reçevoir à nouveau les mises à jour.

<a id="cancel"></a>

## Contrôler une tâche en cours

- Lecture d'un dépôt, balayage des détails privés et préparation d'une copie affiche l'étape actuelle, un indicateur de chargement et le temps écoulé. Appuyez sur Cancel ou sur Esc pour quitter un examen en attente. Un résultat tardif ne peut pas réouvrir un panneau désigné ou surécrire un choix plus récent.
- Les fenêtres du CLI et de l'API MCP affichent le temps restant. Veil refuse une requête de contexte masqué après 120 secondes sans approbation ou si son client MCP se déconnecte.
- Après avoir arrêté un agent, attendez que son processus se termine avant de réutiliser le dossier. Vérifiez la connexion de Guard avant de lancer une nouvelle exécution protégée.

![Contrôler une tâche en cours](../media/veil-progress-fr.png)

<a id="release"></a>

## Notes de version

[Notes de version · v0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

[Afficher les espaces](#review-changes) · Après la vérification, les flèches sous la liste changent de fichier et celles au-dessus du code passent d’une modification à l’autre.

![Afficher les espaces](../media/veil-whitespace-fr.png)

[Accessibilité](#accessibility) · Choisissez un profil de vision des couleurs ou le mode monochrome. Activez les formes et augmentez le contraste. Chaque app a ses propres réglages.

![Accessibilité](../media/veil-accessibility-fr.png)

### Installer


Utilisez le DMG signé sur Apple Silicon avec macOS 14 ou une version ultérieure. L'application utilise également le DMG pour les mises à jour automatiques. Le ZIP contient la même application pour une installation manuelle. Pour vérifier l'image de disque, téléchargez `SHA256SUMS` dans le même dossier et exécutez cette commande depuis ce dossier.

![Veil → Vérifier les mises à jour…](../media/veil-updates-fr.png)

```sh
grep '  Veil-0.24.2.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Aucune analyse ne garantit une confidentialité à 100 %. Relisez vous-même le code masqué et la consigne avant de les partager.
