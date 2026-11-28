# BICOLOR — Front-end

Interface web de **BICOLOR**, un site de jeux autour des couleurs, réservé aux utilisateurs inscrits. Ce dépôt contient le **front (React)**. L'API (Symfony) est dans un dépôt séparé : [Pro-Project-Oclock-Bicolor-Back](https://github.com/Mohamed-Elhamidi/Pro-Project-Oclock-Bicolor-Back).

> Projet réalisé en équipe pendant la formation O'Clock. Voir la section [Ma contribution](#ma-contribution).

## Fonctionnalités

- Inscription et connexion (jeton JWT conservé côté navigateur)
- **4 jeux** sur les couleurs, avec score en fin de partie (10 manches)
- Page des scores, page de profil, mentions légales
- Interface adaptée aux petits écrans (Tailwind CSS)

## Les jeux

| Jeu                  | Principe                                                                                |
| -------------------- | --------------------------------------------------------------------------------------- |
| Guess the Color      | Retrouver le code hexadécimal d'une couleur affichée, parmi 4 choix                     |
| Classify Color       | Classer des nuances d'une même teinte, du plus clair au plus foncé (glisser-déposer)    |
| Guess the Hexa Color | Retrouver la couleur correspondant à un nom (« chartreuse »), parmi 4 choix             |
| **Speed Color**      | Comme le jeu 1, mais chronométré : 1 point par bonne réponse, +1 si moins de 2 secondes |

## Stack technique

- **React 18** et **TypeScript**, construit avec **Vite**
- **Redux Toolkit** (état global : jeton et utilisateur) et **React Router**
- **Tailwind CSS** et Sass
- `react-beautiful-dnd` (glisser-déposer du jeu 2)

## Installation

Prérequis : Node.js et npm, et l'[API](https://github.com/Mohamed-Elhamidi/Pro-Project-Oclock-Bicolor-Back) lancée en local.

```bash
git clone <url-du-dépôt>
cd <dossier>
npm install

# Adresse de l'API
cp .env.example .env

npm run dev
```

### Variable d'environnement

| Variable       | Rôle                                          |
| -------------- | --------------------------------------------- |
| `VITE_API_URL` | Adresse de l'API, ex. `http://127.0.0.1:8000` |

Les variables `VITE_` sont visibles dans le code envoyé au navigateur : on n'y met jamais de secret.

## Speed Color : le chrono affiché, le score calculé par le serveur

Le chronomètre affiché au joueur (`useEffect` et `setInterval`) est **purement visuel**. Le front n'envoie jamais de temps ni de score : il envoie l'identifiant du round et le choix du joueur, et le serveur mesure le temps lui-même et décide des points (voir le README de l'API).

## Limites connues

- Le score des jeux 1 à 3 est envoyé par le navigateur : il pourrait être falsifié.
- Pas encore de tests automatisés côté front.

## Ma contribution

- **Speed Color (jeu 4)** : composant React, chronomètre, appels à l'API.
- **Corrections** : 10 manches jouables au lieu de 9 dans les jeux 1, 2 et 3, bouton START entièrement cliquable, retrait du dossier `vendor/` PHP committé par erreur.

- - **Jeux 1, 2 et 3** : conception et développement en binôme avec un coéquipier, côté front.
- **Authentification** : pages de connexion et d'inscription.
- **Jeu 2 (Classify Color)** : mise en place du glisser-déposer.
- **Interface et style** : mise en forme avec Tailwind CSS, en tenant compte des idées de design et de couleurs proposées par l'équipe du back.

## Équipe

- **Lien front / back** : raccordement des écrans aux fonctionnalités de l'API, avec des échanges réguliers avec l'équipe back pour comprendre leurs routes et participer à certaines fonctionnalités.
