// 1. On récupère le bouton et la page
const bouton = document.getElementById("bouton-theme");
const page = document.documentElement;

// 2. Fonction qui applique un thème ("clair" ou "fonce")
function appliquerTheme(theme) {
  page.setAttribute("data-theme", theme);
  bouton.textContent = theme === "fonce" ? "☀️ Mode clair" : "🌙 Mode foncé";
  localStorage.setItem("theme", theme); // on mémorise le choix
}

// 3. Au chargement : on reprend le thème mémorisé (sinon "clair")
appliquerTheme(localStorage.getItem("theme") || "clair");

// 4. Au clic : on bascule d'un thème à l'autre
bouton.addEventListener("click", function () {
  const actuel = page.getAttribute("data-theme");
  appliquerTheme(actuel === "clair" ? "fonce" : "clair");
});