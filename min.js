
// Déclaration des variables pour les éléments HTML
const textInput = document.getElementById('textInput');
const excludeSpaces = document.getElementById('excludeSpaces');
const setLimit = document.getElementById('setLimit');
const charCount = document.getElementById('charCount');
const wordCount = document.getElementById('wordCount');
const sentenceCount = document.getElementById('sentenceCount');
const avgLen = document.getElementById('avgLen');
const readingTime = document.getElementById('readingTime');
const limitWarning = document.getElementById('limitWarning');
const extraInfo = document.getElementById('extraInfo');
const pourcentage = document.getElementById('pourcentage'); // élément pour afficher le %

// Fonction pour analyser le texte
function analyseTexte() {
  let texte = textInput.value;

  // Calcul du nombre de caractères
  let nombreCaracteres = excludeSpaces.checked ? texte.replace(/\s/g, '').length : texte.length;

  // Calcul du nombre de mots
  let mots = texte.trim().split(/\s+/).filter(word => word.length > 0);
  let nombreMots = mots.length;

  // Calcul du nombre de phrases
  let phrases = texte.split(/[.!?]+/).filter(sentence => sentence.trim().length > 0);
  let nombrePhrases = phrases.length;

  // Calcul de la longueur moyenne des mots
  let longueurMoyenne = nombreMots > 0 ? Math.round(nombreCaracteres / nombreMots) : 0;

  // Calcul du temps de lecture (200 mots/min)
  let tempsLecture = Math.ceil(nombreMots / 200);

  // Gestion de la limite de mots
  const limite = 50;
  if (setLimit.checked && nombreMots > limite) {
    limitWarning.textContent = "⚠ Limite de 50 mots dépassée !";
  } else {
    limitWarning.textContent = "";
  }

  // Calcul du pourcentage (par rapport à la limite de 50 mots)
  let pourcent = Math.min((nombreMots / limite) * 100, 100);
  pourcentage.textContent = "Progression : " + pourcent.toFixed(1) + "%";

  // Mise à jour de l'affichage
  charCount.textContent = nombreCaracteres;
  wordCount.textContent = nombreMots;
  sentenceCount.textContent = nombrePhrases;
  avgLen.textContent = longueurMoyenne;
  readingTime.textContent = "Temps de lecture : " + tempsLecture + " minute(s)";
}

// Écouteurs d'événements pour mise à jour en temps réel
textInput.addEventListener('input', analyseTexte);
excludeSpaces.addEventListener('change', analyseTexte);
setLimit.addEventListener('change', analyseTexte);

// Initialisation
analyseTexte();