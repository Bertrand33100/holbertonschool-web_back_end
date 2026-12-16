# Tests unitaires en JavaScript

Ce projet présente les tests automatisés en JavaScript. Il couvre la vérification de fonctions isolées ainsi que des scénarios asynchrones et des tests d'intégration.

## Objectifs pédagogiques

- Organiser des suites et des cas de test avec Mocha.
- Vérifier les résultats avec les assertions de Node.js et Chai.
- Utiliser des espions et des bouchons avec Sinon pour observer ou contrôler les dépendances.
- Préparer et nettoyer les tests avec des hooks.
- Tester du code asynchrone et des interactions HTTP.

## Organisation du projet

Les exercices sont numérotés et progressent des tests de fonctions simples vers des scénarios plus complets. Les fichiers d'implémentation et les tests associés sont ajoutés au fil des exercices.

Le fichier `0-calcul.js` illustre le premier exercice : il exporte `calculateNumber(a, b)`, qui arrondit les deux arguments avec `Math.round`, puis retourne leur somme.

## Outils

- Node.js et npm pour exécuter le code et gérer les dépendances.
- Mocha pour structurer et lancer les tests.
- `assert` (Node.js) et Chai pour vérifier les résultats.
- Sinon pour les espions et les bouchons utilisés dans certains tests.

## Exécution des tests

Depuis le dossier du projet, lancez Mocha en lui indiquant le fichier de test de l'exercice concerné :

```js
npx mocha <fichier-de-test>
```

Les dépendances requises peuvent varier selon l'exercice. Installez celles indiquées par le code ou les consignes correspondantes avant d'exécuter les tests.
```