# Plateforme E-commerce « vetements » – Gestion de Catalogue et de Stocks

Application web de vente en ligne de prêt-à-porter développée avec **HTML5, CSS3, JavaScript, PHP et MySQL**.

---

## Problème
Dans un site e-commerce sans gestion dynamique des données, le suivi des articles disponibles devient vite source d'erreurs : risque de vendre des produits en rupture de stock, absence de mise à jour automatique après commande et manque de visibilité sur l'état réel de l'inventaire.

## Solution
Conception et développement d'une boutique en ligne complète reliée à une base de données relationnelle **MySQL** :
- **Interface & Navigation (Front-end) :** Organisation claire du catalogue par univers (**Homme** / **Femme**) et par catégories (*Shoes, Jackets, Pants*) en HTML5/CSS3.
- **Panier interactif (JavaScript) :** Ajout et suppression d'articles en temps réel, persistance via `localStorage` et calcul dynamique du montant total.
- **Gestion des stocks & Commandes (Back-end PHP/SQL) :** Vérification automatique des quantités disponibles avant validation de l'achat, enregistrement des coordonnées client et décrémentation immédiate du stock en base de données (`mysqli`).

## Résultat
- **Catalogue structuré :** 22 références produits centralisées et gérées proprement dans une base relationnelle MySQL.
- **Fiabilité des commandes :** Élimination des commandes sur articles épuisés grâce au contrôle de stock en temps réel côté serveur.
- **Base analytique prête pour la BI :** Données de produits, prix et mouvements de stocks structurées de manière exploitable pour de futures analyses de ventes et tableaux de bord décisionnels.

---

## Technologies utilisées
- **Front-end :** HTML5, CSS3, JavaScript (ES6, `localStorage`)
- **Back-end :** PHP 8 (`mysqli`)
- **Base de données :** MySQL / phpMyAdmin

---

## Installation rapide (en local)
1. Cloner ou télécharger ce dépôt dans le dossier `htdocs` de **XAMPP** (ou `www` de **WampServer**).
2. Ouvrir **phpMyAdmin** (`http://localhost/phpmyadmin`) et importer le fichier `.sql` pour créer la base de données et les 22 articles.
3. Lancer Apache et MySQL, puis ouvrir `http://localhost/nom-du-dossier/vetements.html` dans votre navigateur.

---

## Aperçu de l'interface
- **Page d'accueil :** Choix des collections Homme et Femme
- **Catalogue produits :** Navigation par catégories et ajout au panier
- **Panier & Commande :** Calcul dynamique du total et formulaire de validation client

---

## Auteur
**Ahmed Hichri** — Étudiant en 2e année Business Computing (spécialité Business Intelligence) à l'ESEN Manouba.# Plateforme-E-commerce-VETEMENTS-
