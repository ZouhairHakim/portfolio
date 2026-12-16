// =====================================================================
// 1. NAVIGATION ENTRE LES ONGLETS
// NOUVEAU : on sélectionne tout ce qui a un attribut data-onglet
// (le menu ET les boutons de la page d'accueil).
// =====================================================================
const boutons = document.querySelectorAll("[data-onglet]");
const onglets = document.querySelectorAll(".onglet");
const menu = document.getElementById("menu");

function afficherOnglet(id) {
  onglets.forEach(function (section) {
    section.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");

  boutons.forEach(function (bouton) {
    bouton.classList.toggle("actif", bouton.dataset.onglet === id);
  });

  menu.classList.remove("ouvert");          // referme le menu sur téléphone
  window.scrollTo({ top: 0, behavior: "smooth" });
}

boutons.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    afficherOnglet(bouton.dataset.onglet);
  });
});

// =====================================================================
// 2. NOUVEAU : MENU « BURGER » SUR TÉLÉPHONE
// =====================================================================
document.getElementById("burger").addEventListener("click", function () {
  menu.classList.toggle("ouvert");          // ajoute ou enlève la classe
});

// =====================================================================
// 3. NOUVEAU : MODE SOMBRE, mémorisé dans le navigateur
// =====================================================================
const boutonTheme = document.getElementById("theme");

// Au chargement : si le visiteur avait choisi le mode sombre, on le remet
if (localStorage.getItem("theme") === "sombre") {
  document.body.classList.add("sombre");
  boutonTheme.textContent = "Mode clair";
}

boutonTheme.addEventListener("click", function () {
  document.body.classList.toggle("sombre");
  // On mémorise le choix et on change le texte du bouton
  if (document.body.classList.contains("sombre")) {
    localStorage.setItem("theme", "sombre");
    boutonTheme.textContent = "Mode clair";
  } else {
    localStorage.setItem("theme", "clair");
    boutonTheme.textContent = "Mode sombre";
  }
});

// =====================================================================
// 4. NOUVEAU : BOUTON « RETOUR EN HAUT »
// =====================================================================
const boutonHaut = document.getElementById("haut");

window.addEventListener("scroll", function () {
  // visible seulement quand on a descendu de plus de 300 pixels
  boutonHaut.classList.toggle("visible", window.scrollY > 300);
});

boutonHaut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// =====================================================================
// 5. VEILLE TECHNOLOGIQUE + NOUVEAU : RECHERCHE
// =====================================================================
const articlesVeille = [
  {
    titre: "Une PME bloquée par un rançongiciel",
    source: "LeMagIT",
    date: "2026-11-24",
    lien: "https://www.lemagit.fr/",
    resume: "Une PME a perdu l'accès à ses fichiers après l'ouverture d'une pièce jointe piégée. Elle a pu redémarrer grâce à ses sauvegardes.",
    interet: "Sensibiliser les utilisateurs et tester régulièrement les sauvegardes."
  },
  {
    titre: "Les bons réflexes de sauvegarde",
    source: "Cybermalveillance.gouv.fr",
    date: "2026-11-18",
    lien: "https://www.cybermalveillance.gouv.fr/",
    resume: "La règle 3-2-1 : trois copies, sur deux supports différents, dont une hors site.",
    interet: "Mettre en place une politique de sauvegarde simple dans une petite structure."
  },
  {
    titre: "Nouvelle campagne d'hameçonnage",
    source: "CERT-FR",
    date: "2026-11-10",
    lien: "https://www.cert.ssi.gouv.fr/",
    resume: "De faux mails imitent un service de livraison pour voler des identifiants.",
    interet: "Savoir reconnaître un mail frauduleux pour aider les utilisateurs."
  }
];

// La fonction reçoit une liste d'articles et les affiche
function afficherVeille(liste) {
  const zone = document.getElementById("liste-veille");
  if (liste.length === 0) {
    zone.innerHTML = "<p>Aucun article ne correspond à votre recherche.</p>";
    return;
  }
  let html = "";
  liste.forEach(function (article) {
    html += `
      <article class="carte">
        <h3>${article.titre}</h3>
        <p class="date-article">${article.source} | ${article.date}</p>
        <p><strong>Résumé :</strong> ${article.resume}</p>
        <p><strong>Intérêt :</strong> ${article.interet}</p>
        <a href="${article.lien}" target="_blank">Lire l'article</a>
      </article>`;
  });
  zone.innerHTML = html;
}

// À chaque lettre tapée, on filtre les articles
document.getElementById("recherche-veille").addEventListener("input", function () {
  const mot = this.value.toLowerCase();
  const resultats = articlesVeille.filter(function (article) {
    return (article.titre + " " + article.resume).toLowerCase().includes(mot);
  });
  afficherVeille(resultats);
});

// =====================================================================
// 6. NOUVEAU : ANNÉE AUTOMATIQUE DANS LE PIED DE PAGE
// =====================================================================
document.getElementById("annee").textContent = new Date().getFullYear();

// Au chargement de la page
afficherVeille(articlesVeille);
afficherOnglet("accueil");
