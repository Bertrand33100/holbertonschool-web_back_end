# ES6 Basics

## Présentation

Ce projet présente les bases d’ECMAScript 2015, appelé ES6, une version du
standard JavaScript qui a introduit plusieurs syntaxes et outils encore utilisés
aujourd’hui. Les exercices montrent comment écrire du JavaScript plus lisible,
gérer la portée des variables, manipuler des fonctions et des objets, puis
parcourir des collections.

Dans ce dépôt, les tâches 0, 1 et 2 sont implémentées. Le tableau des exercices
ci-dessous résume le parcours complet associé à ce projet ; les fichiers des
autres tâches restent à créer au fur et à mesure.

## Objectifs d’apprentissage

À la fin du chapitre, il faut pouvoir expliquer et utiliser :

- ce qu’est ES6 et les principales nouveautés introduites par cette version ;
- la différence entre `const`, `let` et `var`, ainsi que la portée de bloc ;
- les fonctions fléchées et les paramètres par défaut ;
- les paramètres `rest` et la syntaxe `spread` ;
- les chaînes de caractères avec interpolation ;
- les syntaxes abrégées et les propriétés calculées des objets ;
- les itérables, les itérateurs et les boucles `for...of`.

## Notions essentielles

### `const`, `let` et portée de bloc

`const` et `let` sont limités au bloc `{ ... }` dans lequel ils sont déclarés.
`const` empêche de réassigner la variable ; `let` permet de lui attribuer une
nouvelle valeur. On choisit généralement `const` si la variable n’est pas
réassignée, et `let` si elle doit l’être. `var`, contrairement aux deux autres,
est limité à la fonction et peut entraîner des effets inattendus dans les
blocs.

```js
const message = 'Bonjour';
let compteur = 0;
compteur += 1;

if (compteur > 0) {
  const resultat = `${message} !`;
}
```

Une constante contenant un objet ou un tableau ne rend pas son contenu
immuable : ses propriétés ou éléments peuvent changer, mais la variable ne peut
pas être réassignée à un autre objet.

### Fonctions fléchées et `this`

Une fonction fléchée utilise `=>` et peut remplacer une fonction anonyme courte :

```js
const addition = (a, b) => a + b;
const carre = (nombre) => nombre * nombre;
```

Une fonction fléchée ne crée pas son propre `this` : elle reprend celui du
contexte dans lequel elle a été définie. C’est utile lorsqu’une fonction de
rappel doit conserver le `this` de son objet. Une fonction fléchée ne doit pas
être utilisée comme constructeur.

### Paramètres par défaut

On peut donner une valeur par défaut à un paramètre directement dans la
signature. Elle est utilisée lorsque l’argument correspondant vaut `undefined`.

```js
function saluer(nom = 'tout le monde') {
  return `Bonjour ${nom}`;
}
```

### Paramètres `rest` et syntaxe `spread`

Le paramètre `rest` rassemble les arguments restants dans un tableau. Il doit
être placé en dernier dans la liste des paramètres.

```js
function compterArguments(...argumentsRecus) {
  return argumentsRecus.length;
}
```

La syntaxe `spread` décompose un itérable, par exemple un tableau ou une chaîne,
en éléments individuels. Elle peut servir à combiner des tableaux ou à passer
leurs éléments à une fonction. La copie d’un tableau ou d’un objet avec `...`
est superficielle.

```js
const lettres = ['a', 'b'];
const toutesLesLettres = [...lettres, 'c'];
```

### Chaînes avec interpolation

Les littéraux de gabarit utilisent les accents graves (`` ` ``). `${...}` permet
d’insérer une expression dans la chaîne ; les retours à la ligne sont aussi
possibles.

```js
const prenom = 'Ada';
const phrase = `Bonjour ${prenom} !`;
```

### Objets : raccourcis, propriétés calculées et méthodes

Quand la variable et la propriété ont le même nom, la syntaxe abrégée évite de
répéter celui-ci. Une propriété calculée utilise une expression entre crochets.
La syntaxe de méthode abrégée permet de définir une méthode directement dans
l’objet.

```js
const revenu = 400;
const budget = {
  revenu,
  [`revenu-${2026}`]: revenu,
  afficher() {
    return this.revenu;
  },
};
```

### Itérables, itérateurs et `for...of`

Un itérable fournit un itérateur, notamment via `Symbol.iterator`. Un itérateur
produit les valeurs une par une ; sa méthode `next()` renvoie un objet contenant
`value` et `done`. Les tableaux et les chaînes sont des exemples d’itérables.

La boucle `for...of` parcourt directement les valeurs d’un itérable :

```js
for (const lettre of ['a', 'b', 'c']) {
  console.log(lettre);
}
```

## Parcours des exercices

Les exercices suivants couvrent les notions du projet. Les tâches 13 et 14 sont
avancées dans certaines versions de l’énoncé.

| Tâche | Fichier | Notion travaillée |
|---|---|---|
| 0 | `0-constants.js` | Utiliser `const` et `let` à la place de `var`. |
| 1 | `1-block-scoped.js` | Corriger la portée des variables dans un bloc conditionnel. |
| 2 | `2-arrow.js` | Réécrire une fonction de rappel avec une fonction fléchée et préserver `this`. |
| 3 | `3-default-parameter.js` | Définir les valeurs par défaut des paramètres. |
| 4 | `4-rest-parameter.js` | Compter les arguments avec le paramètre `rest`. |
| 5 | `5-spread-operator.js` | Combiner des tableaux et les caractères d’une chaîne avec `spread`. |
| 6 | `6-string-interpolation.js` | Construire une chaîne avec un littéral de gabarit. |
| 7 | `7-getBudgetObject.js` | Employer la syntaxe abrégée des propriétés d’objet. |
| 8 | `8-getBudgetCurrentYear.js` | Créer des propriétés d’objet dont les clés sont calculées. |
| 9 | `9-getFullBudget.js` | Définir des méthodes avec la syntaxe ES6 abrégée. |
| 10 | `10-loops.js` | Parcourir et modifier un tableau avec `for...of`. |
| 11 | `11-createEmployeesObject.js` | Créer un objet dont la clé dépend du nom du service. |
| 12 | `12-createReportObject.js` | Construire un rapport d’employés et compter les services. |
| 13 | `100-createIteratorObject.js` | Créer un itérateur qui parcourt les employés du rapport. |
| 14 | `101-iterateThroughObject.js` | Parcourir l’itérateur et assembler les noms d’employés. |

## Installation et utilisation

Le projet est configuré pour Node.js 20 et npm 9. Depuis ce dossier, installez
les dépendances déclarées dans `package.json` :

```bash
npm install
```

Les modules ES6 sont transformés par Babel. Pour lancer un fichier d’exemple :

```bash
npm run dev 0-main.js
```

Les commandes prévues dans `package.json` incluent également :

```bash
npm run lint -- 0-constants.js
npm test
npm run full-test
```

Les fichiers d’exemple `*-main.js` et les tests peuvent être fournis séparément
par l’environnement de cours.

## Fichiers à envoyer sur GitHub

Envoyez les fichiers du projet : les exercices réalisés, ce README, les fichiers
de configuration, `package.json`, `package-lock.json` et `.gitignore`. N’envoyez
pas `node_modules/` : ce dossier contient les dépendances installées et est déjà
exclu par `.gitignore`. Le `package-lock.json`, lui, peut être versionné pour
reproduire l’installation des mêmes versions de dépendances.

## Référence

Le tableau des tâches suit une version publique du parcours ES6 Basics. Les
consignes de la plateforme de cours restent la référence pour savoir quelles
tâches sont obligatoires dans votre session : [ES6 Basics — parcours public](https://github.com/Libertyoni/alx-frontend-javascript).
