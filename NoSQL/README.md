# NoSQL et MongoDB

Ce chapitre présente les bases des bases de données NoSQL avec MongoDB. Il couvre le modèle orienté documents, les opérations CRUD dans le shell MongoDB, l’accès aux données avec PyMongo et quelques requêtes d’agrégation.

## Objectifs d’apprentissage

À la fin du chapitre, il faut pouvoir expliquer les notions ci-dessous sans aide extérieure, puis les mettre en pratique :

- ce que signifie NoSQL et en quoi ce modèle diffère d’une base relationnelle ;
- les propriétés ACID : atomicité, cohérence, isolation et durabilité ;
- les principaux modèles NoSQL : documents, clé-valeur, colonnes et graphes ;
- le stockage de documents et l’organisation MongoDB en bases, collections et documents ;
- les avantages et les limites d’une base NoSQL selon le besoin ;
- la lecture, l’insertion, la modification et la suppression de documents ;
- l’utilisation de MongoDB depuis le shell et depuis Python avec PyMongo ;
- le filtrage, le comptage et l’agrégation de données.

Voir aussi la [consigne « explain to anyone »](https://intranet.hbtn.io/rltoken/2Kw4G-iwbeaF3gBMQiUZJg) du projet.

## Repères sur MongoDB

MongoDB est une base orientée documents. Les données sont organisées en **bases de données**, puis en **collections** qui contiennent des **documents**. Un document est un ensemble de champs et de valeurs au format BSON, proche du JSON. Les documents d’une même collection peuvent avoir des champs différents.

Les opérations CRUD correspondent à :

| Opération | Rôle | Exemples MongoDB |
| --- | --- | --- |
| Create | Créer un document | `insertOne()`, `insertMany()` |
| Read | Lire des documents | `find()`, `findOne()` |
| Update | Modifier des documents | `updateOne()`, `updateMany()` |
| Delete | Supprimer des documents | `deleteOne()`, `deleteMany()` |

Une base NoSQL n’est pas automatiquement préférable à une base relationnelle : le choix dépend notamment de la structure des données, des requêtes attendues, de la cohérence nécessaire et de l’échelle visée. ACID décrit les garanties d’une transaction ; ce sont des propriétés à comprendre et à mettre en regard des besoins de l’application.

## Parcours des exercices

Les exercices 0 à 7 utilisent le shell MongoDB. Les exercices 8 à 12 utilisent Python et PyMongo. Les exercices 100 à 102 approfondissent les filtres et les agrégations.

| Exercice | Fichier | Travail demandé |
| --- | --- | --- |
| 0 | `0-list_databases` | Afficher les bases de données disponibles. |
| 1 | `1-use_or_create_database` | Sélectionner ou créer la base `hbtn_0c_0`. |
| 2 | `2-insert` | Insérer dans la collection `school` un document dont le nom est `Holberton School`. Le nom de la base est fourni au shell MongoDB. |
| 3 | `3-all` | Afficher tous les documents de la collection `school`. |
| 4 | `4-match` | Afficher les documents de `school` dont le nom est `Holberton School`. |
| 5 | `5-count` | Compter les documents de la collection `school`. |
| 6 | `6-update` | Ajouter l’adresse `972 Mission street` au document `Holberton School`. |
| 7 | `7-delete` | Supprimer de `school` les documents dont le nom est `Holberton School`. |
| 8 | `8-all.py` | Écrire `list_all(mongo_collection)`, qui renvoie la liste de tous les documents d’une collection. |
| 9 | `9-insert_school.py` | Écrire `insert_school(mongo_collection, **kwargs)`, qui insère un document et renvoie son identifiant. |
| 10 | `10-update_topics.py` | Écrire `update_topics(mongo_collection, name, topics)`, qui remplace les sujets d’une école identifiée par son nom. |
| 11 | `11-schools_by_topic.py` | Écrire `schools_by_topic(mongo_collection, topic)`, qui renvoie les écoles associées au sujet demandé. |
| 12 | `12-log_stats.py` | Afficher les statistiques des requêtes HTTP enregistrées dans `logs.nginx`, dont le nombre total de logs, les méthodes et les requêtes `GET /status`. |
| 13 | `100-find` | Utiliser une expression régulière pour trouver les écoles dont le nom commence par `Holberton`. |
| 14 | `101-students.py` | Calculer et afficher les meilleurs étudiants à partir de la moyenne de leurs notes. |
| 15 | `102-log_stats.py` | Compléter les statistiques de logs avec les dix adresses IP les plus présentes dans `logs.nginx`. |

## Exigences du projet

### Fichiers MongoDB Command

- Environnement cible : Ubuntu 20.04 LTS et MongoDB 4.4.
- Chaque fichier se termine par une nouvelle ligne.
- La première ligne de chaque fichier est un commentaire : `// my comment`.
- Le nombre de lignes des fichiers peut être vérifié avec `wc`.
- Un `README.md` doit se trouver à la racine du projet.

### Scripts Python

- Environnement cible : Ubuntu 20.04 LTS, Python 3.9 et PyMongo 4.8.0.
- Chaque fichier se termine par une nouvelle ligne et commence par `#!/usr/bin/env python3`.
- Le code suit `pycodestyle` 2.5.* ; la longueur des fichiers peut être vérifiée avec `wc`.
- Chaque module et chaque fonction ont une docstring accessible à l’import.
- Le code ne s’exécute pas lors de l’import d’un module ; le point d’entrée est protégé par `if __name__ == "__main__":`.
- Un `README.md` doit se trouver à la racine du projet.

## Installer MongoDB 4.4 dans le sandbox Ubuntu 22.04

Le projet cible MongoDB 4.4. Les commandes ci-dessous reproduisent le contournement fourni pour le sandbox Ubuntu 22.04, qui a besoin de `libssl1.1` pour lancer MongoDB 4.x. Elles sont spécifiques à cet environnement. MongoDB 4.4 est arrivé en fin de vie le 29 février 2024 ; consultez le [calendrier officiel du support](https://www.mongodb.com/legal/support-policy/lifecycles) avant de l’utiliser hors de ce cadre.

### 1. Installer la dépendance `libssl1.1`

```bash
echo "deb http://security.ubuntu.com/ubuntu focal-security main" | sudo tee /etc/apt/sources.list.d/focal-security.list
sudo apt update
sudo apt install -y libssl1.1
sudo rm /etc/apt/sources.list.d/focal-security.list
sudo apt update
```

### 2. Ajouter la clé et le dépôt MongoDB 4.4

```bash
curl -fsSL https://www.mongodb.org/static/pgp/server-4.4.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/4.4 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-4.4.list
sudo apt update
```

### 3. Installer MongoDB et préparer les répertoires

```bash
sudo apt install -y mongodb-org
sudo mkdir -p /var/lib/mongodb /var/log/mongodb
sudo chown -R mongodb:mongodb /var/lib/mongodb /var/log/mongodb
```

### 4. Démarrer et vérifier `mongod`

```bash
sudo -u mongodb /usr/bin/mongod --config /etc/mongod.conf &
mongod --version
```

La commande `mongod --version` doit afficher une version `v4.4.x`. Le `&` lance le processus en arrière-plan.

Installer PyMongo dans l’environnement Python du projet :

```bash
python3 -m pip install pymongo==4.8.0
```

## Exécution

Les scripts Mongo Shell se transmettent au client avec `cat`. Par exemple :

```bash
cat 0-list_databases | mongo
cat 1-use_or_create_database | mongo
cat 2-insert | mongo hbtn_0c_0
cat 3-all | mongo hbtn_0c_0
```

### Exercice 0 — Lister les bases de données

Le fichier `0-list_databases` affiche toutes les bases disponibles. Son contenu est :

```javascript
// my comment
show dbs
```

Lancer le script avec le client historique `mongo` :

```bash
cat 0-list_databases | mongo
```

Les scripts Python se lancent avec Python 3. Les fonctions PyMongo attendent une collection MongoDB qui leur est fournie par le code appelant. Par exemple :

```bash
python3 9-insert_school.py
python3 12-log_stats.py
```

Les exercices de statistiques supposent que les données de logs ont été chargées dans la base `logs`, collection `nginx`. Le serveur local est accessible par défaut à `mongodb://localhost:27017`.

## Exemples de requêtes dans le shell

Une collection s’interroge avec `find()`. Un filtre est passé sous forme de document :

```javascript
db.school.find({ name: "Holberton School" })
db.school.countDocuments({})
db.school.updateOne(
  { name: "Holberton School" },
  { $set: { address: "972 Mission street" } }
)
db.school.deleteMany({ name: "Holberton School" })
```

Dans PyMongo, les opérations équivalentes s’effectuent sur un objet `Collection`, par exemple `mongo_collection.find({"name": "Holberton School"})`. Les résultats de `find()` sont des curseurs ; on peut les parcourir ou les convertir en liste.

## Ressources

- [NoSQL Databases Explained](https://intranet.hbtn.io/rltoken/0HR2bZ3XFJzkttuEVF5Rug)
- [What is NoSQL?](https://intranet.hbtn.io/rltoken/JGxz6PJsAN9cjBBT_WVCAg)
- [MongoDB with Python Crash Course — Tutorial for Beginners](https://intranet.hbtn.io/rltoken/PkdXgnfXUfJIk5iqf9Wp4A)
- [MongoDB Tutorial 2: Insert, Update, Remove, Query](https://intranet.hbtn.io/rltoken/y6ncfHy0Hn7uqaIyitWQRg)
- [Aggregation](https://intranet.hbtn.io/rltoken/sIORcQADQT2Wf2opdMu30Q)
- [Introduction to MongoDB and Python](https://intranet.hbtn.io/rltoken/BLt93wwWTkVQWVlSDerI1g)
- [`mongo` Shell Methods](https://intranet.hbtn.io/rltoken/q-RfEFpmN-fGiX-SvmQjHA)
- [The `mongo` Shell](https://intranet.hbtn.io/rltoken/fmrWM3wzfC2d2-WHqzzPBQ)
