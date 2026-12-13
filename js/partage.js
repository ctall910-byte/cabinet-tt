/* Boutons de partage d'un article */
(function () {
  var z = document.getElementById("partage");
  if (!z) return;
  var url = encodeURIComponent(location.href), titre = encodeURIComponent(document.title);
  z.className = "partage";
  z.innerHTML =
    '<a class="btn btn-wa" href="https://wa.me/?text=' + titre + "%20" + url + '" rel="noopener">Partager sur WhatsApp</a>' +
    '<a class="btn btn-contour" href="https://www.facebook.com/sharer/sharer.php?u=' + url + '" rel="noopener">Facebook</a>' +
    '<button class="btn btn-contour" type="button">Copier le lien</button>';
  z.querySelector("button").addEventListener("click", function () {
    var b = this;
    (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(function () { b.textContent = "Lien copié"; }, function () { b.textContent = "Copiez l'adresse dans la barre"; });
  });
})();
