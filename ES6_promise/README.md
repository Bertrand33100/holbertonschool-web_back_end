# ES6 Promises

## Présentation

Une opération asynchrone commence sans bloquer le reste du programme. Une
Promise représente le résultat qui sera disponible plus tard : soit une valeur,
soit une erreur. Ce projet étudie les Promises, le chaînage des opérations,
`async`/`await` et la gestion des erreurs.

## Objectifs d’apprentissage

À la fin du chapitre, il faut pouvoir :

- expliquer pourquoi une Promise est utilisée et reconnaître ses états ;
- créer, résoudre et rejeter une Promise ;
- chaîner les méthodes `then`, `catch` et `finally` ;
- utiliser les méthodes statiques de `Promise` pour construire ou combiner des
  opérations asynchrones ;
- gérer une erreur avec `throw`, `try` et `catch` ;
- écrire une fonction `async` et attendre un résultat avec `await`.

## États d’une Promise

Une Promise passe par l’un de ces états :

- **en attente** (`pending`) : le résultat n’est pas encore connu ;
- **réussie** (`fulfilled`) : l’opération a produit une valeur ;
- **rejetée** (`rejected`) : l’opération a échoué et fournit une raison.

Une Promise est réglée lorsqu’elle est réussie ou rejetée. Son état et son
résultat ne changent ensuite plus. Les fonctions de rappel enregistrées avec
`.then()` et les méthodes associées s’exécutent après la résolution, dans la
boucle d’événements JavaScript.

## Créer une Promise

Le constructeur reçoit une fonction exécutrice appelée immédiatement avec deux
fonctions : `resolve` pour réussir et `reject` pour échouer.

```js
function lireProfil() {
  return new Promise((resolve, reject) => {
    const profil = { nom: 'Ada' };

    if (profil) {
      resolve(profil);
    } else {
      reject(new Error('Profil introuvable'));
    }
  });
}
```

Pour une valeur déjà disponible, `Promise.resolve(valeur)` crée une Promise
réussie. `Promise.reject(erreur)` crée une Promise rejetée.

## Chaîner les traitements

`.then(onFulfilled, onRejected)` enregistre un traitement de réussite et, en
option, un traitement de rejet. Il renvoie une nouvelle Promise. La valeur
retournée par le rappel est transmise à l’étape suivante ; si le rappel renvoie
une Promise, la chaîne attend son résultat.

```js
lireProfil()
  .then((profil) => profil.nom)
  .then((nom) => `Bonjour ${nom}`)
  .catch((erreur) => `Erreur : ${erreur.message}`)
  .finally(() => console.log('Traitement terminé'));
```

`.catch(onRejected)` traite un rejet survenu plus tôt dans la chaîne. Une
exception lancée dans un rappel de `.then()` rejette également la Promise
suivante. `.finally(onFinally)` s’exécute après une réussite ou un rejet ; en
général, il laisse passer le résultat initial.

## Méthodes statiques de `Promise`

| Méthode | Résultat |
|---|---|
| `Promise.resolve(value)` | Promise réussie avec `value`. |
| `Promise.reject(reason)` | Promise rejetée avec `reason`. |
| `Promise.all(iterable)` | Réussit avec les résultats dans l’ordre d’entrée quand toutes réussissent ; échoue dès qu’une entrée échoue. |
| `Promise.allSettled(iterable)` | Attend toutes les entrées et décrit chacune comme réussie ou rejetée. |
| `Promise.race(iterable)` | Se règle selon la première entrée qui se règle, réussite ou rejet. |
| `Promise.any(iterable)` | Réussit à la première réussite ; rejette avec `AggregateError` si toutes échouent. |

Ces méthodes prennent un itérable, généralement un tableau de Promises. Elles
permettent de choisir si le programme a besoin de tous les résultats, du premier
résultat disponible ou de toutes les réussites possibles.

## Exceptions et Promises

`throw` signale une erreur. Un bloc `try...catch` peut l’intercepter dans du
code synchrone. Dans une chaîne de Promises, `.catch()` intercepte les erreurs
et les rejets. Une fonction `async` permet aussi d’utiliser `try...catch` avec
`await`.

```js
async function chargerProfil() {
  try {
    const profil = await lireProfil();
    return profil;
  } catch (erreur) {
    throw new Error(`Impossible de charger le profil : ${erreur.message}`);
  }
}
```

## Fonctions `async` et opérateur `await`

Une fonction déclarée avec `async` renvoie toujours une Promise. `await` attend
la résolution d’une Promise dans cette fonction. Si elle est réussie, `await`
produit sa valeur ; si elle est rejetée, il lève la raison du rejet, que `try`
et `catch` peuvent traiter. `await` suspend uniquement la suite de la fonction
concernée ; il ne bloque pas tout le programme.

```js
async function afficherNom() {
  const profil = await lireProfil();
  return profil.nom;
}
```

## Données d’exercice fournies

`utils.js` exporte deux fonctions de soutien :

- `uploadPhoto()` renvoie une Promise réussie avec un statut et le nom d’une
  photo ;
- `createUser()` renvoie une Promise réussie avec un prénom et un nom.

Elles servent aux exercices qui combinent plusieurs Promises. Chaque résultat
peut être traité avec `.then()` ou `await`.

## Tâche 0 — Retourner une Promise

Le fichier [`0-promise.js`](0-promise.js) exporte `getResponseFromAPI()`, qui
renvoie une Promise. On peut vérifier son type ainsi :

```js
import getResponseFromAPI from './0-promise.js';

console.log(getResponseFromAPI() instanceof Promise); // true
```

## Installation et commandes

Le projet utilise Node.js 20, Babel, Jest et ESLint. Depuis le dossier
`ES6_promise`, installer les dépendances avec :

```bash
npm install
```

Commandes disponibles :

```bash
npm run dev 0-main.js
npm run lint -- 0-promise.js
npm test
npm run full-test
```

Les fichiers `*-main.js` et les tests peuvent être fournis séparément par la
plateforme de cours. Le dossier `node_modules/` contient les dépendances
installées ; il est exclu de Git par `.gitignore`.

## Ressources

- [Promises — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [Utiliser les Promises — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Using_promises)
- [Fonctions asynchrones — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function)
- [Opérateur `await` — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/await)
