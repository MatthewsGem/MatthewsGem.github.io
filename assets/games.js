/*
  MatthewsGem game list
  ---------------------
  새 게임을 추가하려면 아래 배열에 항목을 하나 추가하세요.
  홈페이지의 게임 라이브러리, "세상의 모든 재미" 장르 보드, 하단 링크가 자동으로 바뀝니다.

  slug     : 게임 페이지 폴더 이름  → /games/<slug>/
  color    : 게임 대표 색 (카드와 페이지 강조색)
  status   : "out" = 출시됨, "soon" = 출시 예정, "dev" = 개발 중
  store    : 스토어 링크 (없으면 "")
  genreKey : 장르 보드에서 채울 칸
             runner, puzzle, rhythm, action, arcade, strategy,
             simulation, roguelike, idle, racing, shooter, board
  title    : 타이틀 화면 스크린샷 (세로 9:16 권장)
*/
window.MG_GAMES = [
  {
    slug: "slimerush",
    title: "Slime Rush",
    color: "#17B26A",
    status: "soon",
    store: "",
    platforms: ["Android"],
    genreKey: "runner",
    genre: { en: "Runner", ko: "러너" },
    tagline: {
      en: "Grow a bouncing army of slimes, build a team of powers and blast through to the boss.",
      ko: "슬라임 군단을 키우고, 능력을 조합해서 보스까지 돌파하세요."
    },
    titleScreen: "/assets/img/slimerush/start.jpg"
  }
];
