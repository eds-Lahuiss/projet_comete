# Comète

Expérience web immersive sur l'oralité du territoire corse, à travers des tableaux produits en Corse et la représentant.
Projet de SAE de 3ᵉ année.

## Concept

Chaque tableau devient un petit monde en 3D simplifiée, découpé en salles. Un narrateur-passeur bilingue (corse / français) guide le visiteur et rend accessibles aux jeunes les symboles de l'art insulaire. L'expérience renvoie en fin de parcours vers le tableau original au Palais Fesch.

Tableaux visés : *Vue du port d'Ajaccio* (Peraldi)

L'expérience fonctionne dans un navigateur, sans matériel particulier : ordinateur, téléphone ou tablette.

## Technologies

- **Three.js** : rendu 3D dans le navigateur
- **Vite** : serveur de développement et build
- HTML / CSS / JavaScript (modules ES)

## Prérequis

- [Node.js](https://nodejs.org) (version LTS)

## Installation et lancement

```bash
npm install
npm run dev
```

Ouvrir ensuite l'adresse affichée dans le terminal (par défaut `http://localhost:5173/`).

Pour générer une version optimisée :

```bash
npm run build
```

## Structure du projet

```
projet_comete/
├── index.html           Page d'entrée
├── package.json         Dépendances et commandes
├── script/
│   └── main.js          Point d'entrée : scène, caméra, boucle d'animation
├── style/
│   └── home_screen.css  Styles de l'écran d'accueil
├── asset/               Images, textures, sons
└── data/                Données de l'expérience (textes, narration)
```


## Références

Walter Benjamin (l'aura), Walter Ong (l'oralité secondaire), *What Remains of Edith Finch*, *Immersive Bags* de Miu Miu.

## Auteur

Eric DA SILVA, BUT MMI / IUT DE CORSE, 2026-2027