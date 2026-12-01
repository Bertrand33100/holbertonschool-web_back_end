# MySQL Advanced

## Présentation

Ce chapitre de Holberton School permet d'approfondir les connaissances en SQL et en MySQL.

L'objectif est d'apprendre à créer des bases de données plus robustes, à améliorer les performances des requêtes et à automatiser certaines opérations directement dans la base de données.

Nous étudions notamment les contraintes, les index, les procédures stockées, les fonctions, les vues et les déclencheurs (_triggers_).

---

## 1. Objectifs pédagogiques

À la fin de ce chapitre, je dois être capable de :

- Créer des tables avec des contraintes.
- Garantir l'intégrité et l'unicité des données.
- Optimiser les requêtes SQL avec des index.
- Créer et utiliser des procédures stockées.
- Créer des fonctions personnalisées.
- Créer des vues pour simplifier les requêtes.
- Utiliser des triggers pour automatiser certaines actions.

---

## 2. Les notions fondamentales

### CREATE TABLE

Permet de créer une nouvelle table dans une base de données.

```sql
CREATE TABLE users (
    id INT,
    name VARCHAR(255)
);
```

### PRIMARY KEY

Définit la clé primaire d'une table.

Elle permet d'identifier chaque enregistrement de manière unique.

Une clé primaire ne peut pas contenir de doublons ni de valeur NULL.

### AUTO_INCREMENT

Permet de générer automatiquement un identifiant numérique lors de l'insertion d'un nouvel enregistrement.

### NOT NULL

Indique qu'une colonne doit obligatoirement contenir une valeur.

### UNIQUE

Empêche l'insertion de valeurs identiques dans une colonne ou un ensemble de colonnes.

### VARCHAR(255)

Permet de stocker du texte avec une longueur variable, jusqu'à 255 caractères.

### IF NOT EXISTS

Évite une erreur lorsque l'on tente de créer une table qui existe déjà.

---

## 3. Différence entre les contraintes

| Instruction    | Rôle                                     |
| -------------- | ---------------------------------------- |
| PRIMARY KEY    | Identifie chaque enregistrement          |
| AUTO_INCREMENT | Génère automatiquement un identifiant    |
| NOT NULL       | Rend une valeur obligatoire              |
| UNIQUE         | Empêche les doublons                     |
| VARCHAR(255)   | Stocke du texte                          |
| INT            | Stocke un nombre entier                  |
| IF NOT EXISTS  | Évite une erreur si la table existe déjà |

**À retenir :** chaque contrainte possède un rôle précis. Plusieurs contraintes peuvent être associées à une même colonne.

---

## 4. Index SQL

Un index permet d'accélérer la recherche de données dans une table.

Sans index, MySQL peut devoir parcourir de nombreuses lignes pour trouver une information.

Avec un index, la recherche peut être beaucoup plus rapide.

Exemple :

```sql
CREATE INDEX idx_email ON users(email);
```

Attention : les index améliorent certaines recherches, mais ils occupent de l'espace et peuvent ralentir les opérations d'écriture.

---

## 5. Procédures stockées

Une procédure stockée est un ensemble d'instructions SQL enregistré directement dans la base de données.

Elle permet de réutiliser plusieurs instructions sans devoir les réécrire à chaque utilisation.

---

## 6. Fonctions SQL

Une fonction permet d'effectuer un traitement et de retourner une valeur.

Elle peut être utilisée dans une requête SQL.

---

## 7. Vues (Views)

Une vue est une représentation virtuelle des données provenant d'une ou plusieurs tables.

Elle permet de simplifier les requêtes et de présenter uniquement les informations nécessaires.

Exemple :

```sql
CREATE VIEW user_list AS
SELECT id, name
FROM users;
```

---

## 8. Triggers

Un trigger est un mécanisme qui exécute automatiquement une action lorsqu'un événement survient sur une table.

Exemples d'événements :

- INSERT : insertion d'une donnée.
- UPDATE : modification d'une donnée.
- DELETE : suppression d'une donnée.

Les triggers permettent notamment d'automatiser certaines opérations et de contrôler les modifications.

---

# 9. Exercices du chapitre

## Task 0 – We are all unique!

**Fichier :** `0-uniq_users.sql`

### Objectif

Créer une table `users` avec trois colonnes :

| Colonne | Type         | Contraintes                           |
| ------- | ------------ | ------------------------------------- |
| id      | INT          | NOT NULL, AUTO_INCREMENT, PRIMARY KEY |
| email   | VARCHAR(255) | NOT NULL, UNIQUE                      |
| name    | VARCHAR(255) | Aucune contrainte supplémentaire      |

### Script SQL

```sql
-- Creates the users table with a unique email address.
CREATE TABLE IF NOT EXISTS users (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255)
);
```

### Explication

- `CREATE TABLE` : crée la table.
- `IF NOT EXISTS` : évite une erreur si la table existe déjà.
- `id` : identifiant de chaque utilisateur.
- `AUTO_INCREMENT` : génère automatiquement les identifiants.
- `PRIMARY KEY` : garantit l'identification unique des utilisateurs.
- `email` : adresse email obligatoire.
- `UNIQUE` : empêche deux utilisateurs d'utiliser la même adresse.
- `name` : nom de l'utilisateur.

### Tests

Exécuter le script :

```bash
cat 0-uniq_users.sql | mysql -uroot -p holberton
```

Vérifier la structure :

```sql
DESCRIBE users;
```

Insérer des utilisateurs :

```sql
INSERT INTO users (email, name)
VALUES ("bob@dylan.com", "Bob");

INSERT INTO users (email, name)
VALUES ("sylvie@dylan.com", "Sylvie");
```

Tester l'unicité :

```sql
INSERT INTO users (email, name)
VALUES ("bob@dylan.com", "Jean");
```

Résultat attendu : MySQL refuse l'insertion car l'adresse email existe déjà.

---

# 10. Bonnes pratiques SQL

- Écrire les mots-clés SQL en majuscules.
- Ajouter un commentaire avant chaque requête.
- Terminer chaque instruction SQL par un point-virgule.
- Respecter les contraintes demandées.
- Éviter les contraintes inutiles.
- Vérifier les résultats avec des requêtes de test.
- Utiliser les index lorsque cela améliore réellement les performances.

---

# 11. Environnement de travail

| Outil           | Version / environnement |
| --------------- | ----------------------- |
| Système         | Ubuntu 20.04 LTS        |
| Base de données | MySQL 8.0               |
| Langage         | SQL                     |
| Éditeur         | Visual Studio Code      |
| Terminal        | Ubuntu / WSL            |

---

# 12. Ce que je dois savoir expliquer sans Google

À la fin de ce chapitre, je dois pouvoir expliquer :

1. La différence entre PRIMARY KEY et UNIQUE.
2. Le fonctionnement de AUTO_INCREMENT.
3. Pourquoi utiliser NOT NULL.
4. Comment créer une table avec des contraintes.
5. Le rôle des index dans l'optimisation.
6. La différence entre procédure stockée et fonction.
7. Le fonctionnement d'une vue.
8. Le rôle et le fonctionnement d'un trigger.

---

## Conclusion

Ce chapitre permet de comprendre comment construire des bases de données plus fiables, mieux organisées et plus performantes.

La maîtrise des contraintes SQL est essentielle pour garantir la cohérence des données. Les procédures stockées, les fonctions, les vues et les triggers permettent ensuite de développer des traitements directement au niveau de la base de données.

**Objectif personnel :** comprendre chaque instruction SQL, savoir pourquoi je l'utilise et être capable de reconstruire les requêtes sans recopier un exemple.
