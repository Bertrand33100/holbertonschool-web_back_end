# Node.js basics — guide du chapitre

Ce dossier regroupe les exercices d’introduction à Node.js. Le chapitre part
de l’exécution d’un fichier JavaScript et mène à la création de petits serveurs
HTTP avec Node.js et Express. Ce guide rassemble les notions nécessaires pour
suivre l’ensemble du projet.

## Objectifs du chapitre

À la fin du projet, il faut pouvoir expliquer et utiliser les points suivants :

- exécuter du JavaScript avec Node.js ;
- découper un programme en modules et les importer ;
- lire un fichier avec le module `fs` ;
- récupérer des arguments et des variables d’environnement avec `process` ;
- créer un serveur HTTP avec le module `http` de Node.js ;
- créer un serveur Express et organiser ses routes ;
- exécuter du code ES6 avec Babel ;
- relancer automatiquement le serveur pendant le développement avec Nodemon.

## Environnement du projet

Le sujet cible Node.js 20 sur Ubuntu 20.04. Les fichiers JavaScript ont
l’extension `.js`, se terminent par une nouvelle ligne et exportent les
fonctions demandées avec CommonJS :

```js
module.exports = maFonction;
```

Le projet utilise un fichier `database.csv` contenant les colonnes
`firstname`, `lastname`, `age` et `field`. Les exemples de lecture de fichier et
de serveur du chapitre s’appuient sur ces données.

## 1. Exécuter JavaScript avec Node.js

Node.js exécute JavaScript en dehors d’un navigateur. La commande `node` reçoit
le chemin du fichier à lancer :

```bash
node 0-console.js
```

Une fonction qui écrit un message dans la sortie standard peut utiliser
`console.log` :

```js
function displayMessage(message) {
  console.log(message);
}

module.exports = displayMessage;
```

Pour réutiliser cette fonction dans un autre fichier, on l’importe avec
`require` :

```js
const displayMessage = require('./0-console');

displayMessage('Hello NodeJS!');
```

## 2. Modules Node.js

Un module est un fichier qui expose des fonctions ou des valeurs réutilisables.
Dans les exercices CommonJS, `module.exports` définit ce que le fichier expose
et `require()` charge ce contenu.

Node.js fournit aussi des modules intégrés, par exemple :

- `fs` pour lire et écrire des fichiers ;
- `path` pour construire des chemins de fichiers ;
- `http` pour créer un serveur HTTP ;
- `process` pour accéder aux arguments, à l’environnement et au processus en
  cours.

Un module intégré s’importe sans chemin relatif :

```js
const fs = require('fs');
const path = require('path');
```

Un module du projet s’importe avec un chemin relatif :

```js
const maFonction = require('./mon-module');
```

## 3. Lire un fichier et le CSV

Le module `fs` permet de lire le fichier de données. Pour construire un chemin
à partir du dossier courant, on peut utiliser `path` :

```js
const fs = require('fs');
const path = require('path');

const databasePath = path.join(__dirname, 'database.csv');
const contents = fs.readFileSync(databasePath, 'utf8');
```

La lecture synchrone (`readFileSync`) bloque l’exécution jusqu’à la fin de la
lecture. La lecture asynchrone (`readFile`) permet au programme de poursuivre
son travail pendant l’accès au disque et transmet le résultat dans un callback :

```js
fs.readFile(databasePath, 'utf8', (error, contents) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log(contents);
});
```

Pour traiter un CSV simple comme celui du projet, on peut séparer les lignes,
ignorer l’en-tête et découper chaque ligne sur la virgule :

```js
const lines = contents.trim().split('\n');
const students = lines.slice(1).map((line) => line.split(','));
```

Cette méthode convient aux données fournies dans le projet, où les champs ne
contiennent pas de virgule. Un CSV général peut contenir des champs entre
guillemets avec des virgules : dans ce cas, il faut utiliser un parseur CSV.

## 4. Arguments et environnement avec `process`

`process.argv` contient les paramètres de la ligne de commande. Les deux
premières valeurs désignent l’exécutable Node.js et le fichier lancé ; les
arguments du programme commencent à l’indice `2` :

```js
const databasePath = process.argv[2];

if (!databasePath) {
  console.error('Veuillez fournir le chemin du fichier CSV.');
  process.exit(1);
}
```

Les variables d’environnement se lisent avec `process.env`. Elles sont souvent
utilisées pour choisir un port avec une valeur par défaut :

```js
const port = process.env.PORT || 1245;
```

Une application peut ainsi recevoir le chemin du CSV en argument et son port
par variable d’environnement, sans modifier son code.

## 5. Créer un serveur avec le module `http`

Le module natif `http` fournit `createServer`. Le callback reçoit la requête
(`request`) et la réponse (`response`). La réponse doit notamment définir son
contenu et se terminer avec `end()` :

```js
const http = require('http');

const app = http.createServer((request, response) => {
  response.statusCode = 200;
  response.setHeader('Content-Type', 'text/plain; charset=utf-8');
  response.end('Hello from Node.js');
});

app.listen(1245, () => {
  console.log('Serveur disponible sur le port 1245');
});
```

Pour gérer plusieurs URL, le serveur examine les propriétés de la requête,
comme `request.method` et `request.url`, puis choisit la réponse à envoyer.
Il faut renvoyer un code de statut et terminer chaque réponse, y compris pour
les routes inconnues.

## 6. Créer un serveur avec Express

Express simplifie la définition des routes. On crée une application, on associe
une méthode HTTP et un chemin à une fonction, puis on démarre l’écoute :

```js
const express = require('express');

const app = express();

app.get('/', (request, response) => {
  response.send('Hello from Express');
});

app.listen(process.env.PORT || 1245);
```

Les méthodes usuelles reflètent les opérations HTTP : `get` pour lire,
`post` pour créer, `put` ou `patch` pour modifier, et `delete` pour supprimer.

## 7. Routes Express et paramètres

Une route peut inclure des paramètres dans son chemin. Express les rend
disponibles dans `request.params` :

```js
app.get('/students/:field', (request, response) => {
  const field = request.params.field;
  response.send(`Étudiants du domaine ${field}`);
});
```

Les paramètres de requête apparaissent dans `request.query`. Par exemple,
`/students?field=CS` donne accès à `request.query.field`. Les paramètres de
chemin identifient une partie de la route ; les paramètres de requête servent
souvent à filtrer ou préciser le résultat.

L’ordre des routes compte : une route précise doit être déclarée avant une
route générique qui pourrait capturer la même URL. Une route non reconnue doit
renvoyer une réponse appropriée, généralement le statut HTTP `404`.

## 8. ES6 avec Babel et rechargement avec Nodemon

Babel transforme certaines syntaxes JavaScript récentes pour les exécuter dans
l’environnement configuré par le projet. `babel-node` lance Node.js en
appliquant cette transformation. La configuration Babel indique le preset et
la version de Node ciblée.

Nodemon surveille les fichiers du projet. Quand un fichier change, il relance
la commande de développement. Le script `dev` fourni dans le sujet combine
Nodemon, `babel-node` et le serveur :

```bash
npm run dev
```

Cela accélère le cycle de modification et d’exécution. Pour lancer un fichier
JavaScript directement sans transformation Babel, on utilise `node fichier.js`.

## Commandes du projet

Après avoir installé les dépendances décrites par `package.json`, les commandes
du sujet permettent de lancer les outils disponibles :

```bash
npm install
npm run test
npm run check-lint
npm run dev
```

Le sujet mentionne également `npm run full-test` pour la vérification globale
lorsque ce script est défini dans `package.json`. Les tests fournis par la
plateforme peuvent aussi être lancés séparément.

## Repères pour résoudre les exercices

1. Vérifier les arguments et les chemins avant de lire les données.
2. Préciser l’encodage `utf8` lors de la lecture du CSV.
3. Gérer les erreurs de lecture au lieu de supposer que le fichier existe.
4. Exporter chaque fonction demandée avec `module.exports`.
5. Pour un serveur, couvrir les routes attendues et les URL inconnues.
6. Terminer chaque réponse HTTP et utiliser le statut adapté.
7. Respecter l’interface attendue par le checker : nom du fichier, signature de
   fonction, format de réponse et chemin des données.

## État des exercices

Le premier exercice, **0. Executing basic javascript with Node JS**, se trouve
dans [`0-console.js`](./0-console.js). Il exporte `displayMessage`, qui affiche
le message reçu. Les notions et exemples ci-dessus servent de référence pour
l’ensemble du chapitre.
