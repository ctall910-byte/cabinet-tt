/* Affiche les produits lus dans data/produits.json.
   <div id="produits-liste" data-type="ebook"> : filtre par type (ebook ou solution). Sans data-type : tous. */
(function () {
  var zone = document.getElementById("produits-liste");
  if (!zone) return;
  var C = window.CABINET || {};
  var type = zone.getAttribute("data-type");
  var fcfa = function (n) { return n.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ") + " FCFA"; };
  fetch("/data/produits.json").then(function (r) { return r.json(); }).then(function (liste) {
    liste = liste.filter(function (p) { return !type || p.type === type; });
    zone.innerHTML = liste.map(function (p) {
      var image = p.image ? '<img src="' + p.image + '" alt="' + p.titre + '" loading="lazy">' : p.titre;
      var prix = p.prix ? fcfa(p.prix) : "Bientôt disponible";
      var lien = p.lien || C.boutique;
      var bouton = (p.prix && lien)
        ? '<a class="btn" href="' + lien + '" rel="noopener">Acheter sur Chariow</a>'
        : '<a class="btn btn-wa" data-wa="Bonjour Cabinet TT, je suis intéressé par « ' + p.titre + ' ».' + '" href="/contact/">Demander sur WhatsApp</a>';
      return '<article class="vignette"><div class="vignette-image">' + image + '</div><div class="vignette-corps"><h3>' + p.titre + "</h3><p>" + p.description + '</p><p class="prix">' + prix + "</p>" + bouton + "</div></article>";
    }).join("") || "<p>Les produits arrivent bientôt.</p>";
    if (window.activerLiensWhatsApp) window.activerLiensWhatsApp();
  });
})();
