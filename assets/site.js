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

  var games = window.MG_GAMES || [];
  var statusText = {
    out:  { en: "Out now",        ko: "출시" },
    soon: { en: "Coming soon",    ko: "출시 예정" },
    dev:  { en: "In development", ko: "개발 중" }
  };
  function t(obj) {
    return '<span data-l="en">' + obj.en + '</span><span data-l="ko">' + obj.ko + "</span>";
  }

  /* ── Game library (title-screen cards) ── */
  var grid = document.getElementById("collection");
  if (grid) {
    var html = games.map(function (g) {
      return (
        '<a class="poster" href="/games/' + g.slug + '/" style="--gem:' + g.color + '">' +
          '<div class="poster__art"><img src="' + g.titleScreen + '" alt="' + g.title + ' title screen" loading="lazy"></div>' +
          '<div class="poster__body">' +
            '<p class="poster__status status--' + g.status + '">' + t(statusText[g.status] || statusText.dev) + "</p>" +
            "<h3>" + g.title + "</h3>" +
            "<p>" + t(g.tagline) + "</p>" +
            '<p class="poster__meta"><span>' + t(g.genre) + "</span><span>" + g.platforms.join(", ") + "</span></p>" +
          "</div>" +
        "</a>"
      );
    }).join("");
    html +=
      '<div class="poster poster--next">' +
        '<div class="idea">' +
          '<p class="idea__hand">' + t({ en: "Idea #" + String(games.length + 1).padStart(2, "0"), ko: "아이디어 #" + String(games.length + 1).padStart(2, "0") }) + "</p>" +
          '<p class="idea__hand idea__hand--big">' + t({ en: "What should be<br>next?", ko: "다음엔 어떤<br>재미를 만들까?" }) + "</p>" +
        "</div>" +
        '<div class="poster__body">' +
          '<p class="poster__status">' + t({ en: "On the workbench", ko: "작업대 위" }) + "</p>" +
          "<h3>" + t({ en: "Next game", ko: "다음 게임" }) + "</h3>" +
          "<p>" + t({ en: "A new genre is being prototyped. It shows up here first.", ko: "새로운 장르를 시험 제작하고 있어요. 공개되면 가장 먼저 이곳에 올라옵니다." }) + "</p>" +
        "</div>" +
      "</div>";
    grid.innerHTML = html;
  }

  /* ── Genre board: fill tiles that already have a game ── */
  document.querySelectorAll(".genre-tile[data-genre]").forEach(function (tile) {
    var g = games.filter(function (x) { return x.genreKey === tile.dataset.genre; })[0];
    if (!g) return;
    tile.classList.add("is-made");
    tile.style.setProperty("--gem", g.color);
    tile.querySelector(".genre-tile__state").innerHTML =
      '<a href="/games/' + g.slug + '/">' + g.title + "</a>";
    var img = document.createElement("img");
    img.src = g.titleScreen; img.alt = ""; img.loading = "lazy";
    tile.prepend(img);
  });
  var made = document.querySelector("[data-made-count]");
  if (made) {
    var kinds = {};
    games.forEach(function (g) { kinds[g.genreKey] = 1; });
    made.textContent = Object.keys(kinds).length;
  }

  /* ── Footer game links ── */
  document.querySelectorAll("[data-game-links]").forEach(function (nav) {
    nav.innerHTML = games.map(function (g) {
      return '<a href="/games/' + g.slug + '/">' + g.title + "</a>";
    }).join("");
  });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
