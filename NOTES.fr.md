# Veil 0.25.0

[English](NOTES.md) · [Українська](NOTES.uk.md) · [Deutsch](NOTES.de.md) · [Español](NOTES.es.md) · **Français** · [日本語](NOTES.ja.md) · [Português do Brasil](NOTES.pt-BR.md) · [简体中文](NOTES.zh-Hans.md) · [한국어](NOTES.ko.md) · [Italiano](NOTES.it.md) · [Polski](NOTES.pl.md) · [繁體中文](NOTES.zh-Hant.md) · [Türkçe](NOTES.tr.md) · [العربية](NOTES.ar.md) · [Nederlands](NOTES.nl.md)

**[Guide d’utilisation](https://suteki.github.io/veil/0.25.0/fr/)** · [README](README.fr.md)

Veil prépare une copie masquée de fichiers Swift et TypeScript sélectionnés à partir d'un commit Git. Il fournit à un agent cette copie masquée, puis permet de revérifier les modifications avec les noms d'origine restaurés.

## Nouveautés de la version 0.25.0

- **Catégories** · **Exclusions du projet** → **Appliquer et analyser** · Une règle par ligne. Les exclusions sont enregistrées sur ce Mac pour le dossier choisi et ses branches. Un code comme F00001 remplace le chemin dans le rapport. Recherchez-le dans cette analyse. Les codes peuvent changer à la prochaine analyse.
- Transmettez uniquement la copie vérifiée à l’agent. Confirmez la protection de Guard pour chaque session séparément. Après la mise à jour, redémarrez le client ou reconnectez MCP.
- **Outils → Comparer les agents** · Actualise les deux copies, choisis deux agents et filtre les modifications différentes ou les fichiers modifiés par un seul agent. Vérifie les noms restaurés et affiche les espaces. Une copie manquante ne prouve pas l’absence de changements. La comparaison est en lecture seule. Reviens à la copie choisie, vérifie les modifications et confirme celles à garder dans le plan du projet.

Si une ancienne version ne trouve pas cette mise à jour, enregistrez les dictionnaires et quittez Veil. Téléchargez le DMG de cette version, remplacez Veil dans Applications et rouvrez-le. Cette opération manuelle ne sera nécessaire qu’une fois.

## Vérifications de sécurité et de confidentialité

**Tests** · 179 réussis · 5 ignorés

**Sécurité et confidentialité** · 8/8 · `veil-privacy-0.25.0.zip`

## Sélectionnez ce que vous souhaitez partager

- Scannez un dossier ou une branche locale pour des informations sensibles. Ajoutez des termes de projet et exportez un rapport au format PDF ou TXT.
- Sélectionnez uniquement les fichiers nécessaires à une tâche. Gérez des alias frais par session ou des dictionnaires séparés pour chaque agent. Comparez les estimations de tokens Ultra avec le masquage original et standard.
- Examine la tâche de sortie et le code. Vérifiez les modifications proposées localement et enregistrez-les séparément avant de décider de les commiter.
- Utilisez Veil seul ou connectez-le à l'Intégrité AI Guard pour des snapshots et des retraits.

## Contrôler une tâche en cours

- Lecture d'un dépôt, balayage des détails privés et préparation d'une copie affiche l'étape actuelle, un indicateur de chargement et le temps écoulé. Appuyez sur Cancel ou sur Esc pour quitter un examen en attente. Un résultat tardif ne peut pas réouvrir un panneau désigné ou surécrire un choix plus récent.
- Les fenêtres du CLI et de l'API MCP affichent le temps restant. Veil refuse une requête de contexte masqué après 120 secondes sans approbation ou si son client MCP se déconnecte.
- Après avoir arrêté un agent, attendez que son processus se termine avant de réutiliser le dossier. Vérifiez la connexion de Guard avant de lancer une nouvelle exécution protégée.

## Essaye-le

Utilisez les fichiers Moonpost [7](examples/moonpost.zip) pour analyser une branche, cacher un calcul et comparer trois propositions. Le guide explique comment conserver le dictionnaire, transférer une session et enregistrer une proposition sans modifier la source.

## Langues

L'interface, les avertissements, les rapports, les guides et les démos de Moonpost sont disponibles dans les 15 langues. Utilisez les liens en haut de cette page pour changer de langue.

## Installer

Utilisez le DMG signé sur Apple Silicon avec macOS 14 ou une version ultérieure. L'application utilise également le DMG pour les mises à jour automatiques. Le ZIP contient la même application pour une installation manuelle. Pour vérifier l'image de disque, téléchargez `SHA256SUMS` dans le même dossier et exécutez cette commande depuis ce dossier.

```sh
grep '  Veil-0.25.0-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Aucune analyse ne garantit une confidentialité à 100 %. Relisez vous-même le code masqué et la consigne avant de les partager.
