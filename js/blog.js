/* Liste du blog avec filtre par catégorie (lit data/articles.json) */
(function () {
  var liste = document.getElementById("blog-liste");
  var filtres = document.getElementById("blog-filtres");
  if (!liste) return;
  var CATEGORIES = ["Gestion du commerce", "Fiscalité et régularisation", "Entrepreneuriat", "Outils et solutions digitales", "Réflexions et mindset"];
  var articles = [];
  function dessiner(cat) {
    var f = articles.filter(function (a) { return !cat || a.categorie === cat; });
    liste.innerHTML = f.map(function (a) {
      return '<a class="carte" href="' + a.lien + '"><span class="meta">' + a.categorie + "</span><h3>" + a.titre + "</h3><p>" + a.resume + '</p><span class="lien">Lire l\'article</span></a>';
    }).join("") || "<p>Aucun article dans cette catégorie pour le moment.</p>";
  }
  fetch("/data/articles.json").then(function (r) { return r.json(); }).then(function (data) {
    articles = data.sort(function (a, b) { return b.date.localeCompare(a.date); });
    filtres.innerHTML = [""].concat(CATEGORIES).map(function (c, i) {
      return '<button type="button" data-cat="' + c + '" aria-pressed="' + (i === 0) + '">' + (c || "Tous") + "</button>";
    }).join("");
    filtres.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      filtres.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      dessiner(b.getAttribute("data-cat"));
    });
    dessiner("");
  }).catch(function () { liste.innerHTML = "<p>Les articles seront bientôt disponibles.</p>"; });
})();
