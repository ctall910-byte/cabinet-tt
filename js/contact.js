/* Affiche les coordonnées de js/config.js sur la page Contact */
(function () {
  var z = document.getElementById("contact-liste");
  if (!z) return;
  var C = window.CABINET || {};
  var manque = '<span class="a-remplacer">À REMPLACER dans js/config.js</span>';
  z.innerHTML =
    "<li><strong>Téléphone :</strong> " + (C.telephone || manque) + "</li>" +
    "<li><strong>E-mail :</strong> " + (C.email ? '<a href="mailto:' + C.email + '">' + C.email + "</a>" : manque) + "</li>" +
    "<li><strong>Adresse :</strong> " + (C.adresse || manque) + "</li>";
})();
