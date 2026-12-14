(function () {
  var email = (window.NISBET_SITE && window.NISBET_SITE.CONTACT_EMAIL) || "";
  if (!email) return;
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    el.textContent = email;
    if (el.tagName === "A") el.setAttribute("href", "mailto:" + email);
  });
})();
