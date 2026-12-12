/* MatthewsGem — shared site script */
(function () {
  var root = document.documentElement;

  /* ── Language (EN / 한국어) ── */
  function setLang(lang) {
    root.dataset.lang = lang;
    root.lang = lang;
    try { localStorage.setItem("mg-lang", lang); } catch (e) {}
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.set === lang));
    });
  }
  document.querySelectorAll(".lang-toggle button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.set); });
  });
  setLang(root.dataset.lang || "en");

  /* ── Game list ── */
  var games = window.MG_GAMES || [];
  var statusText = {
    out:  { en: "Out now",      ko: "출시" },
    soon: { en: "Coming soon",  ko: "출시 예정" },
    dev:  { en: "In development", ko: "개발 중" }
  };
  function t(obj) {
    return '<span data-l="en">' + obj.en + '</span><span data-l="ko">' + obj.ko + "</span>";
  }

  var grid = document.getElementById("collection");
  if (grid) {
    var html = games.map(function (g) {
      return (
        '<a class="game-card" href="/games/' + g.slug + '/" style="--gem:' + g.color + '">' +
          '<div class="game-card__shot"><img src="' + g.cover + '" alt="' + g.title + ' screenshot" loading="lazy"></div>' +
          '<div class="game-card__body">' +
            '<p class="game-card__status status--' + g.status + '">' + t(statusText[g.status] || statusText.dev) + "</p>" +
            "<h3>" + g.title + "</h3>" +
            "<p>" + t(g.tagline) + "</p>" +
            '<p class="game-card__meta"><span>' + t(g.genre) + "</span><span>" + g.platforms.join(", ") + "</span></p>" +
          "</div>" +
        "</a>"
      );
    }).join("");
    html +=
      '<div class="game-card game-card--next">' +
        '<svg class="gem-outline" viewBox="0 0 64 60" aria-hidden="true"><path d="M16 4h32l12 15-28 37L4 19z"/><path d="M4 19h56M16 4l8 15 8 37 8-37 8-15M24 19l8-15 8 15"/></svg>' +
        '<h3>' + t({ en: "Next game", ko: "다음 게임" }) + "</h3>" +
        "<p>" + t({ en: "A new genre is on the workbench. It shows up here first.", ko: "새로운 장르의 다음 게임을 다듬고 있어요. 공개되면 가장 먼저 이곳에 올라옵니다." }) + "</p>" +
      "</div>";
    grid.innerHTML = html;
  }

  document.querySelectorAll("[data-game-links]").forEach(function (nav) {
    nav.innerHTML = games.map(function (g) {
      return '<a href="/games/' + g.slug + '/">' + g.title + "</a>";
    }).join("");
  });

  var year = document.querySelectorAll("[data-year]");
  year.forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
