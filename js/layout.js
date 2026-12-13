/* Menu, pied de page, bouton WhatsApp : écrits ici une seule fois pour toutes les pages. */
(function () {
  var C = window.CABINET || {};
  var MENU = [
    ["/formations/", "Formations"],
    ["/fiscalite/", "Régularisation"],
    ["/gestion/", "Gestion"],
    ["/solutions/", "Solutions digitales"],
    ["/boutique/", "Boutique"],
    ["/blog/", "Blog"],
    ["/a-propos/", "À propos"],
    ["/contact/", "Contact"]
  ];
  var PIED = [
    ["/ressources/", "Ressources gratuites"],
    ["/diagnostic/", "Diagnostic gratuit"],
    ["/faq/", "Questions fréquentes"],
    ["/liens/", "Tous nos liens"]
  ];

  function lienWhatsApp(message) {
    if (!C.whatsapp) return "/contact/";
    return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(message || "Bonjour, je vous écris depuis le site du Cabinet TT.");
  }

  function li(liste, courant) {
    return liste.map(function (m) {
      var actif = courant.indexOf(m[0]) === 0 ? ' aria-current="page"' : "";
      return '<a href="' + m[0] + '"' + actif + ">" + m[1] + "</a>";
    }).join("");
  }

  var chemin = location.pathname;

  var entete = document.getElementById("entete");
  if (entete) {
    entete.className = "entete";
    entete.innerHTML =
      '<div class="conteneur entete-ligne">' +
      '<a class="logo" href="/"><img src="/images/logo.png" alt="Cabinet TT - Gérer, Investir, Grandir" width="62" height="48"></a>' +
      '<button class="menu-bouton" type="button" aria-expanded="false" aria-controls="menu">Menu</button>' +
      '<nav class="menu" id="menu" aria-label="Menu principal">' + li(MENU, chemin) + "</nav>" +
      "</div>";
    var bouton = entete.querySelector(".menu-bouton");
    var menu = entete.querySelector(".menu");
    bouton.addEventListener("click", function () {
      var ouvert = menu.classList.toggle("ouvert");
      bouton.setAttribute("aria-expanded", ouvert);
    });
  }

  var pied = document.getElementById("pied");
  if (pied) {
    pied.className = "pied";
    var contacts = "";
    if (C.telephone) contacts += "<li>Tél. : " + C.telephone + "</li>";
    if (C.email) contacts += '<li><a href="mailto:' + C.email + '">' + C.email + "</a></li>";
    if (C.adresse) contacts += "<li>" + C.adresse + "</li>";
    var reseaux = "";
    if (C.tiktok) reseaux += '<li><a href="' + C.tiktok + '" rel="noopener">TikTok</a></li>';
    if (C.facebook) reseaux += '<li><a href="' + C.facebook + '" rel="noopener">Facebook</a></li>';
    if (C.boutique) reseaux += '<li><a href="' + C.boutique + '" rel="noopener">Boutique Chariow</a></li>';
    pied.innerHTML =
      '<div class="conteneur"><div class="pied-grille">' +
      "<div><h3>Cabinet TT</h3><p>Gérer · Investir · Grandir<br>Nous accompagnons les petits commerçants et les entrepreneurs du Mali.</p></div>" +
      "<div><h3>Pages utiles</h3><ul>" + PIED.map(function (p) { return '<li><a href="' + p[0] + '">' + p[1] + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h3>Nous joindre</h3><ul>" + (contacts || "<li>Coordonnées bientôt disponibles</li>") +
      '<li><a href="' + lienWhatsApp() + '">Écrire sur WhatsApp</a></li>' + reseaux + "</ul></div>" +
      '</div><div class="pied-bas">© ' + new Date().getFullYear() + " Cabinet TT. Tous droits réservés.</div></div>";
  }

  /* Bouton WhatsApp toujours visible */
  var wa = document.createElement("a");
  wa.className = "wa-flottant";
  wa.href = lienWhatsApp();
  wa.textContent = "WhatsApp";
  wa.setAttribute("aria-label", "Écrire au Cabinet TT sur WhatsApp");
  document.body.appendChild(wa);

  /* Tout lien avec data-wa="message" devient un lien WhatsApp prérempli */
  window.activerLiensWhatsApp = function () {
    document.querySelectorAll("a[data-wa]").forEach(function (a) {
      a.href = lienWhatsApp(a.getAttribute("data-wa"));
    });
  };
  window.activerLiensWhatsApp();
})();
