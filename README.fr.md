# Veil

[![Version 0.25.1](badges/fr/release.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Tests 187/187](badges/fr/total.svg)](#sécurité-et-transparence) [![Tests séparés 5/5](badges/fr/separate.svg)](#sécurité-et-transparence) [![Sécurité et confidentialité 8/8](badges/fr/checks.svg)](#sécurité-et-transparence) [![macOS Notarisé](badges/fr/apple.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Rapports Signés](badges/fr/reports.svg)](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip)

[Contrôles du développeur et historique des versions](#sécurité-et-transparence)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · **Français** · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[Guide d’utilisation](https://suteki.github.io/veil/0.25.1/fr/)** · [Télécharger pour Mac](https://github.com/Suteki/veil/releases) · [Notes de version · 0.25.1](NOTES.fr.md)

**Veil** pour macOS masque les noms internes de votre projet et vous permet de ne partager avec un agent IA que le code dont il a besoin.

Sélectionnez des fichiers Swift ou TypeScript à partir d'un seul commit Git. Veil crée une copie séparée sur votre Mac et remplace les noms de fichiers, de fonctions et de variables par des alias. Lorsque l'agent retourne ses modifications, Veil restaure les noms d'origine pour une revue. Vous décidez ce qui est intégré dans le dépôt.

Veil fonctionne seul. [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) ajoute un suivi de session, des snapshots et un retour en arrière.

[GateCheck](https://github.com/Suteki/gatecheck) vérifie les réglages de sécurité de macOS, le DNS et les dépôts Git sans rien modifier.

[Premier lancement](#commencez-par-un-contrôle-de-confidentialité) · [Cas pratiques](#partager-du-code-pour-une-revue) · [Essayer Moonpost](#essayer-une-modification-réversible) · [Veil + Guard](#protégez-la-session-avec-guard) · [CLI / MCP](#terminal-et-mcp)

![Sélectionner un fichier, le masquer, vérifier le multiplicateur et préparer la livraison](media/veil-flow-fr.gif)

*Moonpost est un service de livraison fictif. Ces écrans sont des interfaces réelles de Veil. L'exemple utilise des modifications de fichiers locaux et un récepteur simulé de Guard. Vous pouvez les répéter sans envoyer de code à un modèle.*

**Aucun contrôle automatique ne garantit une confidentialité à 100 %.** Relisez vous-même chaque fichier et la consigne avant l’envoi. Un agent local qui a accès au dossier d’origine peut toujours en lire le contenu.

Les données de Moonpost sont fictives, y compris les identifiants de session et de carte.

## Commencez par un contrôle de confidentialité

Sur un Mac avec puce Apple et macOS 14 ou ultérieur, ouvrez le DMG signé et notarié. Glissez **Veil** dans Applications, puis ouvrez-le. L’[écran d’accueil](media/veil-home-fr.png) propose un **contrôle de confidentialité** avant la création d’une copie. Pour changer de langue, ouvrez le menu du globe dans la barre d’outils.

Si une ancienne version ne trouve pas cette mise à jour, enregistrez les dictionnaires et quittez Veil. Téléchargez le DMG de cette version, remplacez Veil dans Applications et rouvrez-le. Cette opération manuelle ne sera nécessaire qu’une fois.

- Sélectionnez un dossier pour inclure les fichiers actuels, les éléments cachés et les modifications locales. Sélectionnez une branche Git locale pour inspecter ses fichiers committés. L'option branche ne prend pas en compte les modifications non enregistrées.
- Ajoutez des termes privés tels que le nom du produit. Ouvrez une recherche pour l'analyser localement. Vérifiez les fichiers sautés et imposez des limites, même si le scan n'a trouvé rien.
- Exporter des sections sélectionnées ou le résumé sous forme de rapport PDF ou TXT. Lisez le rapport avant de le partager. Un contrôle complété ne certifie pas le projet comme sûr.

**Contrôle de confidentialité → Exclusions du projet → Utiliser les règles .gitignore**

Les règles s’appliquent aux sous-dossiers et même aux fichiers suivis. Décoche cette option pour vérifier aussi ces fichiers.

![Exclusions du projet](media/veil-exclusions-fr.png)

`veil --no-gitignore audit ./`

![Quatre fichiers marqués après l'ajout de Moonpost à la recherche locale](media/veil-audit-fr.png)

## Partager du code pour une revue

**Mes dernières modifications contiennent-elles le nom du client ?** Lancez le [contrôle de confidentialité](media/veil-audit-fr.png) sur le dossier en recherchant ce nom, puis sur la branche. Un résultat limité au dossier peut venir d’une modification locale. Vérifiez les fichiers ignorés dans les deux cas.

**La formule de remise est confidentielle.** Relisez la [copie masquée](media/veil-compare-fr.png). Si `0.17` révèle le taux négocié, excluez la formule. Donnez à l’agent un test séparé avec des taux fictifs et relisez aussi la consigne.

**Il me faut deux propositions indépendantes.** Créez une copie pour chacun des agents [Codex et Claude Code](media/veil-agents-fr.png) à partir du même commit. Conservez le dictionnaire de chaque copie. Rétablissez les noms et exécutez les mêmes tests sur les deux propositions avant de choisir.

**Un collègue a corrigé le fichier pendant le travail de l’agent.** [Examinez les modifications](media/veil-review-fr.png) et enregistrez la proposition à part. Comparez-la au fichier actuel et reprenez uniquement ce qui manque pour préserver la correction de votre collègue.

**Les lignes semblent identiques. Qu’est-ce qui a changé ?** Activez **Afficher les espaces** lors de la relecture. Un point indique une espace, ⇥ une tabulation et ↵ un saut de ligne. Vérifiez les codes Unicode avant d’accepter le changement. Ces marques n’apparaissent que dans l’aperçu.

![Avant le partage · Rapport de confidentialité](media/veil-compare-fr.png)

[Règles de masquage · Gestion des nombres](media/veil-policy-fr.png)

## Sécurité et transparence

**0.25.1 · 2027-01-02** · Les 187 tests ont réussi. Les 5 tests ignorés lors de la première exécution ont réussi séparément. Le tableau reprend les résultats initiaux des rapports signés.

Le développeur signe un bilan des tests, des essais de charge et des contrôles de sécurité et de confidentialité de cet installateur. Les tests ignorés sont comptés séparément.

Ces vérifications du développeur ne couvrent que les versions et les scénarios indiqués. Elles n’examinent pas le contenu chiffré et ne permettent pas d’exclure des transferts dans d’autres situations. Elles ne constituent pas une certification indépendante.

| Version | Build | Tests · réussis | Ignorés | Sécurité et confidentialité | Rapports |
|---|---:|---:|---:|---:|---|
| [0.25.1](https://github.com/Suteki/veil/releases/tag/v0.25.1) | 73 | 182 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip) |
| [0.25.0](https://github.com/Suteki/veil/releases/tag/v0.25.0) | 72 | 179 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.0/veil-privacy-0.25.0.zip) |
| [0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1) | 61 | 165 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.24.2.1/veil-privacy-0.24.2.1.zip) |

### Mode hors ligne

Ouvrez **Veil → Sécurité et confidentialité** pour voir ce qui reste sur votre Mac, quand l’application se connecte et comment vérifier la version installée. Activez le **mode hors ligne** pour suspendre les vérifications de mise à jour, les téléchargements, les vérifications d'intégrité à distance et les retours d'information. Vous pouvez toujours vérifier la signature locale. Un agent ayant accès à votre projet original peut toujours le lire.

Active-le séparément dans chaque application. Il ne désactive pas d'autres agents, navigateurs ou services système. Désactive-le pour reçevoir à nouveau les mises à jour.

![Mode hors ligne](media/veil-privacy-fr.png)

### Vérifiez l'installeur

Téléchargez le DMG et le `veil-privacy-0.25.1.zip` de la même version. Décompressez le ZIP dans un dossier vide et placez-y le DMG. Confirmez l’empreinte de la clé publique par un autre canal de confiance. Exécutez les commandes dans ce dossier avec Terminal. Arrêtez-vous en cas d’échec.

```sh
printf '%s  public.pem\n' 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5 | shasum -a 256 -c - &&
openssl dgst -sha256 -verify public.pem -signature SHA256SUMS.sig SHA256SUMS &&
shasum -a 256 -c SHA256SUMS
```

[Accessibilité](media/veil-accessibility-fr.png)

## Essayer une modification réversible

La tâche consiste à augmenter le niveau de réserves de carburant pour un vol Moonpost de 5 % à 8 %. L'agent a besoin uniquement de `Reserve.swift`. Les informations de contact et les adresses de dispatch peuvent être omises du texte.

[Téléchargez les sept fichiers d'exemple](examples/moonpost.zip) et suivez [la configuration locale Git](examples/README.md#français). Utilisez un répertoire propre en dehors de répertoires existants.

1. Balayer `flight/reserve` avec `Moonpost` comme terme personnalisé. Quatre des sept fichiers doivent être marqués.
2. Ouvrez cette branche pour le masquage. [Sélectionnez uniquement `Reserve.swift`](media/veil-scope-fr.png), choisissez **Par agent → Antigravity** et activez **Ultra**. Ce choix ne lance aucun agent.
3. [Comparer les deux versions](media/veil-compare-fr.png) dans Veil. Les noms `landingReserve`, `usableFuel` et `safetyMargin` doivent être absents de la [copie masquée](media/veil-ultra-fr.png). Le multiplicateur doit rester visible.
4. Exporter dans un nouveau dossier en dehors du repository. Dans le fichier Swift généré, modifier uniquement `0.05` en `0.08` avec un éditeur de texte.
5. Sélectionnez **Vérifier les modifications**. Lisez la différence avec les noms d'origine, sélectionnez `Reserve.swift` et cliquez sur **Enregistrer séparément…**. Comparez la proposition enregistrée avec l'original. Le repository devrait toujours afficher `0.05`.

![Vérification de la modification proposée avec les noms de fonctionnalités restaurés](media/veil-review-fr.png)

## Comparer trois propositions

Utilisez **Par session** pour un ensemble frais d'alias chaque fois. Choisissez **Par agent** afin de fournir à chaque destinataire une copie et un dictionnaire distinct. Conservez chaque proposition avec son propre dictionnaire. Enregistrez des copies chiffrées des dictionnaires avant de fermer une session ou de transférer du travail.

![Copies séparées pour Codex, Claude Code et Antigravity](media/veil-agents-fr.png)

L'exemple attribue 7 % à Codex, 9 % à Claude Code et 8 % à Antigravity. Ces sont des entrées de test. Comparez les propositions par rapport au même commit de départ. Choisissez la modification de 8 % et exécutez les tests du projet avant de faire un commit.

**Outils → Comparer les agents** · Actualise les deux copies, choisis deux agents et filtre les modifications différentes ou les fichiers modifiés par un seul agent. Vérifie les noms restaurés et affiche les espaces. Une copie manquante ne prouve pas l’absence de changements. La comparaison est en lecture seule. Reviens à la copie choisie, vérifie les modifications et confirme celles à garder dans le plan du projet.

![Comparer les agents](media/veil-choices-fr.gif)

### Le mode Ultra utilise-t-il moins de tokens ?

Ouvrez [la comparaison des tokens](media/veil-tokens-fr.png). Comparez Ultra avec le masquage standard **et** l'original. Des alias plus courts peuvent réduire le coût du masquage, mais un fichier petit peut toujours nécessiter plus de tokens que l'original. Les compteurs varient selon le tokeniser et les alias. Ils ne mesurent ni les frais du fournisseur ni la qualité de la réponse.

![Nouveaux alias · Estimation du nombre de jetons](media/veil-tokens-fr.png)

[Comparer les agents](media/veil-proposals-fr.png)

## Protégez la session avec Guard

1. Ouvrez des versions compatibles des deux applications sous le même utilisateur macOS. Préparez une copie masquée en dehors du dépôt source.
2. Sélectionnez **Protégez cette session avec Guard**. Attendez la confirmation et vérifiez l'ID de session dans Agent Pulse. Vérifiez l'état réel du snapshot avant de compter sur la récupération.
3. Pour un [handoff](media/veil-guard-fr.png), enregistrez d'abord les autres dictionnaires actifs. Choisissez **Transférer vers Guard**. L'application recevant réutilise la copie et les alias. Revoyez votre sélection. L'autorisation d'écriture ne se transmet pas.
4. Vérifiez les modifications proposées dans Guard. Vérifiez les chemins et effectuez une sauvegarde avant d'approver une écriture, ou enregistrez séparément. Si l'espace est limité ou si le fichier original a été modifié, arrêtez et réévaluez la situation.

![Protégez la session avec Guard](media/veil-guard-fr.png)

[macOS invité · Guard](media/veil-guest-fr.png)

## Terminal et MCP

À partir du dossier Moonpost extrait, après avoir créé la branche demo, exécutez ces vérifications locales.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

L'exemple de CLI utilise les règles intégrées et trois fichiers. Le quatrième match dans l'image provient de l'ajout du nom `Moonpost`.

Utilisez `"$veil" --help` pour choisir les fichiers, chiffrer un paquet, examiner les propositions, générer des rapports et récupérer votre travail. La CLI et l’application conservent des historiques distincts. La configuration MCP de base ne donne pas accès à tous les dossiers.

Dans Guard, ouvrez **Réglages → Diagnostic → Configurer MCP** et configurez séparément Guard et Veil pour le même client. Redémarrez-le et vérifiez `guard_status` et `veil_status`. Pour un transfert protégé, activez **Tâches protégées avec approbation** sur les deux serveurs, redémarrez le client et vérifiez `guard_preflight` et `veil_connected`.

Pour Antigravity, Claude Code, Gemini CLI ou Kiro, `veil run` prépare un transfert à usage unique. Vérifiez le code, le destinataire, la tâche masquée et les fichiers avant de donner votre accord. La demande expire après 120 secondes sans réponse. Annulez toute demande inattendue.

![Prompt · Codex CLI](media/veil-prompt-fr.png)

![veil --help](media/cli.png)

## Continuer après une pause

Utilisez **Health Check** pour vérifier Git, les politiques locales, le tokenizer et la récupération avant une tâche longue. Dans **Outils → Politique de masquage → Privacité avancée**, choisissez la manière dont les noms sont attribués. Une nouvelle préparation génère des alias frais. Réouvrez une session existante pour conserver son dictionnaire.

Dans **Outils → Gérer les données…**, exportez le coffre et conservez la clé séparément. Vérifiez l'archive avant de supprimer les données. Si une session a été interrompue, ouvrez à nouveau son reçu et vérifiez le commit et l'espace de travail avant d'importer les modifications.

![Gérer les données · Coffre Veil](media/veil-vault-fr.png)

## Limites et récupération

- Ce workflow cible des fichiers Swift et TypeScript sélectionnés à partir d'un commit. L'historique Git, les fichiers non liés et les médias ne sont pas inclus dans la copie masquée. Il ne faut jamais envoyer le dictionnaire, la comparaison d'origine, les chemins locaux ou les instructions non revues avec la copie.
- Les noms peuvent changer alors que la structure, les nombres, les dépendances et le comportement restent identifiables. Du code masqué peut ne pas compiler. Vérifiez et testez le code restauré localement.
- Un dossier masqué ne peut pas isoler un processus du reste du Mac. Utilisez un hôte séparé avec accès uniquement à une copie revue lorsque l'isolation est importante.
- Un dictionnaire perdu peut rendre impossible de récupérer les noms d'origine.

![Récupérer les modifications · Règles de récupération](media/veil-rules-fr.png)
