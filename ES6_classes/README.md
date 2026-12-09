# ES6 classes

## Présentation

ES6, aussi appelé ECMAScript 2015, a introduit la syntaxe `class` pour définir
des objets avec un état, des méthodes et des relations d’héritage. En JavaScript,
les instances et l’héritage reposent toujours sur les prototypes : la syntaxe des
classes fournit une façon claire de les organiser.

Ce chapitre couvre la création de classes, leurs constructeurs et leurs
méthodes, les accesseurs, les méthodes statiques, l’héritage avec `extends` et
`super`, ainsi que les propriétés calculées et les symboles.

## Objectifs d’apprentissage

À la fin du chapitre, il faut pouvoir :

- déclarer une classe et créer des instances avec `new` ;
- initialiser les propriétés d’une instance avec `constructor` ;
- définir des méthodes d’instance, des accesseurs et des méthodes statiques ;
- étendre une classe, appeler le constructeur parent et redéfinir une méthode ;
- utiliser une expression comme nom de méthode ;
- expliquer le rôle des prototypes et des symboles dans les objets JavaScript.

## Déclarer une classe

Une classe peut être exportée depuis un module, puis importée dans un autre
fichier. Le constructeur reçoit les valeurs nécessaires à l’initialisation de
l’instance.

```js
export default class ClassRoom {
  constructor(maxStudentsSize) {
    this._maxStudentsSize = maxStudentsSize;
  }
}
```

On crée ensuite une instance avec `new` :

```js
import ClassRoom from './0-classroom.js';

const room = new ClassRoom(10);
console.log(room._maxStudentsSize); // 10
```

Si aucune méthode `constructor` n’est écrite, JavaScript fournit un constructeur
par défaut. Une classe ne peut définir qu’un seul constructeur.

## État, méthodes et prototypes

Les propriétés comme `_maxStudentsSize` décrivent l’état de chaque instance.
Dans cet exercice, le préfixe `_` signale une propriété que les autres parties
du programme devraient traiter comme interne ; il ne rend pas la propriété
réellement privée.

Les méthodes d’instance s’écrivent directement dans le corps de la classe :

```js
class ClassRoom {
  constructor(maxStudentsSize) {
    this._maxStudentsSize = maxStudentsSize;
  }

  describe() {
    return `Capacité maximale : ${this._maxStudentsSize}`;
  }
}
```

Une méthode d’instance est partagée par les instances via le prototype de la
classe. Dans une méthode, `this` désigne l’instance qui appelle cette méthode.
Les classes doivent être instanciées avec `new` et leur corps s’exécute en mode
strict.

## Accesseurs : `get` et `set`

Un getter permet de lire une valeur avec une syntaxe de propriété. Un setter
permet de vérifier ou de transformer une valeur au moment où elle est modifiée.

```js
class Course {
  constructor(name) {
    this._name = name;
  }

  get name() {
    return this._name;
  }

  set name(value) {
    if (typeof value !== 'string') {
      throw new TypeError('Le nom doit être une chaîne de caractères.');
    }
    this._name = value;
  }
}
```

On utilise l’accesseur comme une propriété : `course.name` ou
`course.name = 'JavaScript'`.

## Méthodes statiques

Une méthode précédée de `static` appartient à la classe elle-même. On l’appelle
avec le nom de la classe, et non sur une instance. Les méthodes statiques sont
adaptées aux opérations liées au type plutôt qu’à un objet particulier.

```js
class Course {
  static isValidName(name) {
    return typeof name === 'string' && name.length > 0;
  }
}

Course.isValidName('JavaScript'); // true
```

## Héritage : `extends` et `super`

`extends` crée une classe enfant à partir d’une classe parente. Le constructeur
de la classe enfant appelle `super(...)` pour initialiser la partie héritée de
l’objet. Cet appel doit avoir lieu avant d’utiliser `this` dans le constructeur
enfant.

```js
class Building {
  constructor(sqft) {
    this._sqft = sqft;
  }

  describe() {
    return `Surface : ${this._sqft} m²`;
  }
}

class House extends Building {
  constructor(sqft, rooms) {
    super(sqft);
    this._rooms = rooms;
  }

  describe() {
    return `${super.describe()}, pièces : ${this._rooms}`;
  }
}
```

Une classe enfant hérite des méthodes du parent et peut les redéfinir. `super`
permet d’appeler le constructeur ou une méthode de la classe parente.

## Noms calculés et symboles

Une expression placée entre crochets peut fournir le nom d’une méthode. Un
`Symbol` fournit une clé unique, utile pour définir des comportements associés
à une classe sans entrer en collision avec des clés textuelles.

```js
const methodName = 'describe';

class Building {
  [methodName]() {
    return 'Bâtiment';
  }
}
```

Les symboles réservés comme `Symbol.iterator` permettent aussi à un objet de
participer aux protocoles intégrés de JavaScript. Cette utilisation relève de
la métaprogrammation : une classe peut adapter son comportement aux opérations
du langage.

## Points à retenir

- Une déclaration de classe n’est pas utilisable avant sa déclaration.
- `new` crée l’instance et appelle le constructeur.
- `this` désigne l’instance dans une méthode d’instance.
- `static` place une méthode sur la classe, pas sur ses instances.
- `extends` établit l’héritage et `super` donne accès à la classe parente.
- Le préfixe `_` est une convention, pas un mécanisme de confidentialité. La
  syntaxe des champs privés `#nom` est arrivée après ES6.

## Exercice de départ

Le fichier [`0-classroom.js`](0-classroom.js) définit `ClassRoom`. Son
constructeur reçoit `maxStudentsSize` et l’assigne à `_maxStudentsSize`.

## Ressources

- [Classes JavaScript — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Classes)
- [Déclaration `class` — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/class)
- [Héritage avec `extends` — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Classes/extends)
- [Aperçu du projet ES6 Classes](https://github.com/tayloradam1999/holbertonschool-web_back_end)
