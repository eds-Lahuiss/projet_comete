/**
 * COMÈTE - Point d'entrée de l'application
 * -------------------------------------------------
 * Rôle : initialiser l'expérience et orchestrer les modules.
 * État : ARCHITECTURE PRÉVISIONNELLE. Les modules listés plus bas
 * seront créés au fur et à mesure du développement.
 *
 * Principe : chaque tableau devient un monde 3D simplifié,
 * découpé en salles, avec un narrateur-passeur bilingue (corse / français).
 */

import * as THREE from 'three';

/* ---------------------------------------------------------------
 * ÉTAT GLOBAL DE L'EXPÉRIENCE
 * --------------------------------------------------------------- */
const state = {
  langue: 'co',          // 'co' (corse) ou 'fr' (français)
  tableauActuel: null,   // identifiant du tableau en cours (ex. 'ajaccio')
  salleActuelle: null,   // identifiant de la salle en cours
  audioActif: false,     // le navigateur exige un clic avant de jouer du son
};

/* ---------------------------------------------------------------
 * MODULES PRÉVUS (à créer dans script/)
 * ---------------------------------------------------------------
 * core/         : scène Three.js, caméra, rendu, boucle d'animation
 * scene/        : écrans de l'expérience (accueil, tableau, salle, fin)
 * audio/        : gestion des musiques, bruitages (sfx) et voix du passeur
 * interaction/  : clic, tactile, déplacement, gestes (ordinateur, téléphone, tablette)
 * ui/           : sous-titres, choix de langue, menus, questionnaire final
 *
 * Les contenus (textes, sous-titres, métadonnées des tableaux, questions)
 * seront lus depuis le dossier data/ au format JSON.
 */

/* ---------------------------------------------------------------
 * 1. INITIALISATION DE LA SCÈNE (provisoire)
 * --------------------------------------------------------------- */
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x101820);

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

/* Objet de test : à supprimer quand le premier environnement sera prêt */
const test = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1, 1),
  new THREE.MeshBasicMaterial({ color: 0xe8b04a, wireframe: true })
);
scene.add(test);

/* ---------------------------------------------------------------
 * 2. BOUCLE D'ANIMATION
 * --------------------------------------------------------------- */
function animate() {
  requestAnimationFrame(animate);
  test.rotation.y += 0.005;
  renderer.render(scene, camera);
}
animate();

/* ---------------------------------------------------------------
 * 3. ADAPTATION À LA TAILLE DE L'ÉCRAN (responsive)
 * --------------------------------------------------------------- */
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ---------------------------------------------------------------
 * À FAIRE
 * ---------------------------------------------------------------
 * - Écran d'accueil : choix de la langue + clic pour activer le son
 * - Chargement des données (data/*.json)
 * - Chargement des modèles (model/environment/<tableau>)
 * - Voix du passeur et sous-titres synchronisés
 * - Navigation entre les salles
 * - Fin : renvoi vers le tableau réel au Palais Fesch
 */