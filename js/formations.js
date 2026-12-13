/* Affiche les formations lues dans data/formations.json */
(function () {
  var zone = document.getElementById("formations-liste");
  if (!zone) return;
  var fcfa = function (n) { return n.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ") + " FCFA"; };
  fetch("/data/formations.json").then(function (r) { return r.json(); }).then(function (liste) {
    zone.innerHTML = liste.map(function (f) {
      var msg = "Bonjour Cabinet TT, je veux m'inscrire à la formation « " + f.titre + " ».";
      return '<article class="vignette"><div class="vignette-corps"><h3>' + f.titre + "</h3>" +
        '<div class="infos"><span><strong>Public :</strong> ' + f.public + "</span><span><strong>Durée :</strong> " + f.duree + "</span></div>" +
        '<ul class="liste">' + f.programme.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>" +
        '<p class="prix">' + fcfa(f.prix) + '</p><a class="btn btn-wa" data-wa="' + msg.replace(/"/g, "&quot;") + '" href="/contact/">S\'inscrire sur WhatsApp</a></div></article>';
    }).join("");
    if (window.activerLiensWhatsApp) window.activerLiensWhatsApp();
  });
})();
