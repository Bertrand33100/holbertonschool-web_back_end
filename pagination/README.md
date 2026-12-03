# Pagination

Ce projet présente plusieurs façons de paginer les résultats d’un jeu de données avec Python. Il aborde la pagination par numéro de page et taille de page, l’ajout de métadonnées hypermédia (HATEOAS) et une pagination qui reste fiable lorsque des éléments sont supprimés.

## Objectifs

- Calculer les indices à récupérer pour une page donnée.
- Paginer un jeu de données à l’aide des paramètres `page` et `page_size`.
- Fournir des métadonnées de navigation entre les pages.
- Concevoir une pagination qui résiste aux suppressions dans les données.

## Contenu

| Fichier | Description |
| --- | --- |
| `0-simple_helper_function.py` | Définit `index_range`, qui calcule les indices de début et de fin d’une page. |
| `1-simple_pagination.py` | Définit `Server`, qui charge le CSV et renvoie les lignes d’une page. |
| `2-hypermedia_pagination.py` | Ajoute les métadonnées de navigation aux résultats paginés. |
| `3-hypermedia_del_pagination.py` | Utilise un curseur basé sur les indices d’origine pour résister aux suppressions. |

Le parcours aborde également une pagination qui résiste aux suppressions dans les données.

## Exercice 0 — Fonction utilitaire simple

La fonction `index_range(page, page_size)` renvoie un tuple `(début, fin)` adapté au découpage d’une liste Python. Les pages commencent à 1 et l’indice de fin suit la convention Python : il n’est pas inclus dans la tranche.

```python
index_range(1, 7)   # (0, 7)
index_range(3, 15)  # (30, 45)
```

La tranche correspondante s’obtient ainsi :

```python
start, end = index_range(page, page_size)
page_items = dataset[start:end]
```

## Exercice 1 — Pagination simple

La classe `Server` charge `Popular_Baby_Names.csv` une seule fois et conserve les lignes en mémoire, sans l’en-tête. Sa méthode `get_page(page, page_size)` vérifie que les deux paramètres sont des entiers strictement positifs, puis renvoie les lignes de la page demandée. Elle renvoie une liste vide si le début de la page dépasse la taille du jeu de données.

```python
Server = __import__("1-simple_pagination").Server
server = Server()

server.get_page(1, 3)  # Les trois premières lignes de données
server.get_page(3000, 100)  # [] si cette page est hors limites
```

## Exercice 2 — Pagination hypermédia

La méthode `Server.get_hyper(page, page_size)` renvoie les données de la page avec `page`, `page_size`, `next_page`, `prev_page` et `total_pages`. Le champ `page_size` correspond au nombre de lignes effectivement renvoyées. Les liens vers une page précédente ou suivante valent `None` lorsqu’ils n’existent pas.

## Exercice 3 — Pagination hypermédia résistante aux suppressions

La méthode `Server.get_hyper_index(index, page_size)` conserve les indices d’origine des lignes. Si des lignes sont supprimées entre deux requêtes, elle parcourt les indices suivants jusqu’à avoir renvoyé le nombre demandé de lignes ou atteint la fin du jeu de données. Le champ `next_index` permet de reprendre après la dernière ligne renvoyée.

## Exécution

Le projet cible Python 3.9. Pour appeler la fonction, le nom du module commençant par un chiffre, on peut l’importer avec `__import__` :

```python
index_range = __import__("0-simple_helper_function").index_range

print(index_range(1, 7))   # (0, 7)
print(index_range(3, 15))  # (30, 45)
```

## Données

Le parcours utilise le fichier `Popular_Baby_Names.csv` fourni avec l’énoncé. L’exercice 0 calcule uniquement des indices et ne dépend pas de ce fichier.

## Ressources

- [REST API Design: Pagination](https://intranet.hbtn.io/rltoken/VeL1Cbu_NVNND6WKJrECbg)
- [HATEOAS](https://intranet.hbtn.io/rltoken/Mqk-KBxLRtJaQuWZO-oeAQ)
