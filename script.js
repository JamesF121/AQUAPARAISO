const NUMERO = "3022329863"


document.querySelectorAll("[data-wa]").forEach(function (a) {
  var producto = a.dataset.wa;
  var texto = producto ? "?text=" + encodeURIComponent("Hola! Quiero consultar por: " + producto) : "";
  a.href = "https://wa.me/" + NUMERO + texto;
});