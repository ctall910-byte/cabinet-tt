/* Affiche les 3 derniers articles (lus dans data/articles.json). */
(function () {
  var zone = document.getElementById("articles-recents");
  if (!zone) return;
  fetch("/data/articles.json")
    .then(function (r) { return r.json(); })
    .then(function (liste) {
      if (!liste.length) { zone.innerHTML = "<p>Les premiers articles arrivent bientôt.</p>"; return; }
      liste.sort(function (a, b) { return b.date.localeCompare(a.date); });
      zone.innerHTML = liste.slice(0, 3).map(function (a) {
        return '<a class="carte" href="' + a.lien + '"><h3>' + a.titre + "</h3><p>" + a.resume + '</p><span class="lien">Lire l\'article</span></a>';
      }).join("");
    })
    .catch(function () { zone.innerHTML = "<p>Les articles seront bientôt disponibles.</p>"; });
})();
