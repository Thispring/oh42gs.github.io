// 사이트의 모든 글은 이 파일에서 고칩니다. 언어가 필요한 곳은 { ko, en } 으로 씁니다.
window.SITE = {
  profile: {
    name: { ko: "오기석", en: "OH GISEOK" },
    role: { ko: "게임 클라이언트 프로그래머", en: "Game Client Programmer" },
    email: "oh42gs@gmail.com",
    github: "https://github.com/Thispring",
    now: { ko: "Robo Dream Party 개발 중", en: "Building Robo Dream Party" },
    headline: {
      ko: "법고창신의 자세로 나아가는 개발자, 오기석입니다.",
      en: "A developer who builds the new on a solid understanding of the old."
    },
    intro: {
      ko: "새로운 기술 역시 과거의 기술과 경험을 토대로 발전한다는 점을 생각하며, 기술의 동작 원리와 트레이드 오프를 이해하는 것을 중요하게 여기고 있습니다. 이를 바탕으로 상황에 맞는 기술을 선택하고, 문제를 해결할 수 있는 게임 클라이언트 프로그래머를 목표로 하고 있습니다.",
      en: "New technology grows out of earlier technology and experience, so I care about how things work and what each choice trades off. My goal is to be a game client programmer who picks the right tool for the situation and solves the problem."
    }
  },

  ui: {
    about: { ko: "소개", en: "About" },
    games: { ko: "게임 프로젝트", en: "Game Projects" },
    videos: { ko: "영상 프로젝트", en: "Video Projects" },
    skills: { ko: "기술 사항", en: "Skills" },
    awards: { ko: "수상 경력", en: "Awards" },
    career: { ko: "학력 · 경력", en: "Education & Work" },
    menu: { ko: "메뉴", en: "Menu" },
    status: { ko: "상태", en: "Status" },
    tools: { ko: "사용 기술", en: "Toolbox" },
    detail: { ko: "자세히 보기", en: "View details" },
    back: { ko: "프로젝트 목록", en: "All projects" },
    period: { ko: "개발 기간", en: "Period" },
    team: { ko: "개발 인원", en: "Team" },
    env: { ko: "개발 환경", en: "Built with" },
    platform: { ko: "플랫폼", en: "Platform" },
    ongoing: { ko: "개발 중", en: "In progress" },
    overview: { ko: "게임 설명", en: "Overview" },
    video: { ko: "플레이 영상", en: "Gameplay video" },
    shots: { ko: "스크린샷", en: "Screenshots" },
    role: { ko: "맡은 부분", en: "My role" },
    impl: { ko: "핵심 구현", en: "Implementation" },
    trouble: { ko: "트러블슈팅", en: "Troubleshooting" },
    tbd: { ko: "작성 예정", en: "To be written" },
    troubleTbd: { ko: "문제 → 원인 → 해결 순서로 작성 예정", en: "To be written as problem → cause → fix" },
    imageTbd: { ko: "이미지 준비 중", en: "Image coming soon" },
    links: { ko: "링크", en: "Links" },
    source: { ko: "소스 코드", en: "Source code" },
    notFound: { ko: "프로젝트를 찾을 수 없습니다.", en: "Project not found." },
    top: { ko: "맨 위로", en: "Back to top" },

    // 시안 B(draft-b)에서만 쓰는 글
    home: { ko: "소개", en: "Home" },
    gamesShort: { ko: "게임", en: "Games" },
    videosShort: { ko: "영상", en: "Videos" },
    skillsShort: { ko: "기술", en: "Skills" },
    history: { ko: "이력", en: "History" },
    hi: { ko: "안녕!!", en: "HI!!" },
    welcome: { ko: "포트폴리오에 오신 것을 환영합니다. 편하게 둘러보세요.", en: "Welcome to my portfolio. Take a look around." },
    changelog: { ko: "최근 소식", en: "Changelog" },
    started: { ko: "개발 시작", en: "development started" },
    finished: { ko: "개발 완료", en: "completed" },
    contact: { ko: "연락처", en: "Contact" },
    featured: { ko: "대표작", en: "Featured" },

    // 시안 C(draft-c)에서만 쓰는 글
    close: { ko: "닫기", en: "Close" },
    reopen: { ko: "닫은 창 다시 열기", en: "Reopen windows" },
    dragHint: { ko: "창은 제목줄을 끌어 옮기고, 동전은 눌러 보세요.", en: "Drag a window by its title bar, and click the coins." },
    pressStart: { ko: "함께 만들 게임이 있다면 연락해 주세요.", en: "Have a game to build together? Get in touch." }
  },

  projects: [
    {
      id: "robo-dream-party",
      title: "Robo Dream Party",
      start: "2026.06",
      end: null,
      team: { ko: "3명 · 메인 프로그래머, 팀장", en: "3 people · Lead programmer, team lead" },
      env: ["Unreal", "C++", "VisualStudio"],
      platform: ["Windows", "macOS", "PC", "MultiPlay"],
      youtube: "l9YqLHXyFzU",
      summary: {
        ko: "꿈속의 이상한 물리 법칙을 즐기는 2~6인 경쟁 파티 게임",
        en: "A 2–6 player party game where dream physics behaves strangely"
      },
      overview: {
        ko: [
          "Unreal Engine 5로 개발 중인 2~6인 동시 경쟁 파티 게임입니다. 로봇이 꾸는 꿈속 세계라는 세계관을 바탕으로, 캐릭터와 오브젝트가 예측 불가능하고 과장된 물리 반응을 보이는 것을 핵심 재미로 삼았습니다.",
          "최후의 1인 모드: 끝까지 살아남는 단 한 명이 승리합니다.",
          "2인 팀 탈출 모드: 2명씩 팀을 이루어 가장 먼저 탈출하는 팀이 승리합니다."
        ],
        en: [
          "A 2–6 player competitive party game in Unreal Engine 5, set inside a robot's dream. The core fun is the exaggerated, unpredictable physics of characters and objects.",
          "Last One Standing: the only survivor wins.",
          "Team Escape: teams of two race to get out first."
        ]
      },
      role: {
        ko: "전체 기획, 멀티플레이 구현, 플레이어 컴포넌트 시스템 설계를 담당했습니다.",
        en: "Owned the overall game design, multiplayer implementation and the player component system."
      },
      links: [{ label: "Steam", url: "https://store.steampowered.com/app/5398380/Robo_Dream_Party/" }]
    },
    {
      id: "fresh-man",
      title: "Fresh Man",
      start: "2026.03",
      end: "2026.04",
      team: { ko: "1명 · 프로그래머, 기획", en: "Solo · Programming and design" },
      env: ["C++", "DirectX 11", "VisualStudio"],
      platform: ["Windows", "PC", "SinglePlay"],
      summary: {
        ko: "DirectX 11 자체 엔진으로 만든 게임잼 출품작",
        en: "A game jam entry built on my own DirectX 11 engine"
      },
      overview: {
        ko: ["OpenGameArt.org의 2026 Spring Game Jam 주제 “Fresh”에 맞춰 제작했습니다. DirectX 11을 이용한 자체 엔진으로 개발했습니다."],
        en: ["Made for the OpenGameArt.org Spring Game Jam 2026, themed “Fresh”, on a custom engine built with DirectX 11."]
      },
      links: [
        { label: "itch.io (Windows)", url: "https://thispring.itch.io/fresh-man" },
        { label: "source", url: "https://github.com/Thispring/Fresh_Man" }
      ]
    },
    {
      id: "signal-zero",
      title: "Signal_ZERO",
      start: "2025.08",
      end: "2025.09",
      award: { ko: "NC AI 공모전 우수상", en: "NC AI contest award" },
      team: { ko: "4명 · 기획, 프로그래머", en: "4 people · Design and programming" },
      env: ["Unity", "C#", "VScode"],
      platform: ["Windows", "macOS", "PC", "SinglePlay"],
      summary: {
        ko: "제1회 NC AI ‘VARCO 3D’ 활용 게임 제작 공모전 우수상",
        en: "Excellence Award, 1st NC AI ‘VARCO 3D’ game contest"
      },
      overview: {
        ko: ["제1회 NC AI ‘VARCO 3D’를 활용한 게임 제작 공모전 출품작입니다. 그래픽 팀원 3명이 만든 에셋을 프로젝트에 반영할 수 있도록 작업 흐름을 설계했습니다."],
        en: ["Entry for the 1st NC AI ‘VARCO 3D’ game contest. I designed the workflow that brought assets from three artists into the project."]
      },
      links: [
        { label: "Windows", url: "https://drive.google.com/file/d/1VdHJm5ZFoXLx-FKhUd7o9kDCNno-rHhl/view?usp=drive_link" },
        { label: "macOS", url: "https://drive.google.com/file/d/1Au9_S1u2VYu-R0du6c2_p5_7zrxpcQBt/view?usp=drive_link" },
        { label: "source", url: "https://github.com/Thispring/Signal_ZERO-ScriptOnly" }
      ]
    },
    {
      id: "cord-marigold",
      title: "Cord: Marigold",
      start: "2025.03",
      end: "2025.06",
      team: { ko: "4명 · 팀장, 기획, 프로그래머", en: "4 people · Team lead, design, programming" },
      env: ["Unity", "C#", "VScode"],
      platform: ["Windows", "macOS", "PC", "SinglePlay"],
      summary: { ko: "건슈팅 + 디펜스", en: "Gun shooter meets base defense" },
      overview: {
        ko: ["기계군대의 공격을 막아야 하는 건슈팅 + 디펜스 게임입니다. 엄폐 시스템, 상성 시스템, 아이템, 상점을 통해 다양한 플레이를 할 수 있습니다."],
        en: ["A gun-shooting defense game against a machine army, with cover, type matchups, items and a shop."]
      },
      links: [
        { label: "Windows", url: "https://drive.google.com/file/d/19D6CXySd6lN7rgg42rRtS_mboQrVkVyU/view?usp=drive_link" },
        { label: "macOS", url: "https://drive.google.com/file/d/1VpC8uMO6C5oWmSdndyjzkfCf9CmK16RZ/view?usp=drive_link" },
        { label: "source", url: "https://github.com/Thispring/GameDesign01-ScriptOnly" }
      ]
    },
    {
      id: "this-is-not-d",
      title: "This is not D",
      start: "2024.09",
      end: "2024.12",
      team: { ko: "3명 · 프로그래머", en: "3 people · Programmer" },
      env: ["Unity", "C#", "VScode"],
      platform: ["Windows", "macOS", "PC", "SinglePlay"],
      summary: { ko: "저주받은 장난감 공장을 탈출하는 3D 플랫포머", en: "A 3D platformer escape from a cursed toy factory" },
      overview: {
        ko: ["저주받은 장난감 공장에서 제한 시간 내에 관리 로봇의 공격을 피해 탈출해야 하는 3D 플랫포머 게임입니다."],
        en: ["Escape a cursed toy factory before time runs out while dodging the maintenance robots."]
      },
      links: [
        { label: "Windows", url: "https://drive.google.com/file/d/19dEpyFZtkxwR7povUbqtlJ0VQR-Dc787/view?usp=sharing" },
        { label: "macOS", url: "https://drive.google.com/file/d/1YgbZ_0cqSjRkVH5SivMYDDFPsDBWPGR3/view?usp=drive_link" },
        { label: "source", url: "https://github.com/Thispring/GameDesign02-ScriptOnly" }
      ]
    },
    {
      id: "tospada",
      title: "TOSPADA",
      start: "2023.03",
      end: "2023.09",
      team: { ko: "4명 · 팀장, 기획, 프로그래머", en: "4 people · Team lead, design, programming" },
      env: ["Unity", "C#", "VScode"],
      platform: ["Windows", "macOS", "PC", "SinglePlay"],
      summary: { ko: "포커 규칙을 바탕으로 만든 카드게임", en: "A card game built on poker hands" },
      overview: {
        ko: ["3개의 족보 카드를 만들어 상대와 대결합니다. 더 높은 족보를 만드는 것과 족보 카드의 배치가 승패를 가릅니다."],
        en: ["Build three poker hands and face your opponent. Both the strength of each hand and where you place it decide the match."]
      },
      links: [
        { label: "Windows", url: "https://drive.google.com/file/d/1zvfu38_7ixoJsuSYehwvt26DPWS3q7uM/view?usp=drive_link" },
        { label: "macOS", url: "https://drive.google.com/file/d/1fpbHJBM-X1aVQ4_rocC40X9PYiJJj0Vv/view?usp=drive_link" },
        { label: "source", url: "https://github.com/Thispring/Graduation-Game-Project-ScriptOnly" }
      ]
    }
  ],

  videos: [
    { title: { ko: "다큐멘터리 워크숍", en: "Documentary Workshop" }, youtube: "jZq-6DWQPPc" }
  ],

  skills: [
    { name: "C/C++", text: {
      ko: "동적 메모리 관리와 자료구조 구현 원리를 이해합니다. Vector와 String을 직접 구현했고, 자체 엔진에 런타임 에셋 생성 기능과 레벨 배치 에디터 툴을 만들었습니다.",
      en: "I understand dynamic memory and data structure internals. I wrote my own Vector and String, and added runtime asset creation and a level layout editor to my engine." } },
    { name: "C#", text: {
      ko: "클래스의 책임과 상속 구조를 분석해 설계 개선 지점을 찾습니다. 기존 Unity 프로젝트를 재검토하며 책임 분리와 상속 구조를 점검했습니다.",
      en: "I review class responsibilities and inheritance to find design problems, and applied this when revisiting an earlier Unity project." } },
    { name: "Unity", text: {
      ko: "게임 기능을 구현하고 기획·아트 결과물을 통합해 게임을 완성합니다. NC AI 공모전 출품작으로 우수상을 받았습니다.",
      en: "I implement features and integrate design and art into a finished game. One such project won an award at the NC AI contest." } },
    { name: "Unreal Engine 5", text: {
      ko: "멀티플레이 기능과 컴포넌트 기반 플레이어 시스템을 설계하고 구현합니다. Robo Dream Party 데모를 Steam에 공개했습니다.",
      en: "I design and build multiplayer features and component-based player systems. The Robo Dream Party demo is public on Steam." } },
    { name: "DirectX", text: {
      ko: "자체 엔진의 오브젝트·그래픽 리소스 관리 구조를 구현하며, 상용 엔진이 이를 관리하는 방식과 필요성을 이해했습니다.",
      en: "Building object and resource management for my own engine taught me how, and why, commercial engines do it." } },
    { name: "Git / GitHub", text: {
      ko: "브랜치 기반으로 협업하고 팀에 맞는 규칙을 세웁니다. 아트 팀원용 사용 절차와 충돌 예방 규칙을 정리해, 병합 충돌 없이 프로젝트를 마쳤습니다.",
      en: "I work with branches and set team rules. A short guide for our artists let us finish a project without a single merge conflict." } },
    { name: { ko: "커뮤니케이션", en: "Communication" }, text: {
      ko: "상대의 경험과 배경에 맞춰 필요한 정보를 골라 설명합니다. 코드 리뷰에서는 구현 의도와 선택의 근거를 함께 이야기합니다.",
      en: "I tailor explanations to the listener, and in code review I explain both the intent and the reasons behind my choices." } }
  ],

  badges: ["C++", "C#", "UNREAL 5", "UNITY", "DIRECTX", "GIT"],

  awards: [
    { date: "2025.09", title: { ko: "우수상", en: "Excellence Award" },
      from: { ko: "제1회 NC AI ‘VARCO 3D’를 활용한 게임 제작 공모전", en: "1st NC AI ‘VARCO 3D’ Game Development Contest" }, project: "signal-zero" }
  ],

  history: [
    { period: "2018 ~ 2025", title: { ko: "공주대학교 디자인 학사", en: "Kongju National University, BA in Design" },
      notes: { ko: ["본전공: 게임디자인", "복수전공: 영상", "학점: 3.24 / 4.5"], en: ["Major: Game Design", "Double major: Video", "GPA: 3.24 / 4.5"] } },
    { period: "2022.07 ~ 2024.12", title: { ko: "탑텐 · 스태프, 단기 AR", en: "TOPTEN · Store staff (part-time)" },
      notes: { ko: ["고객응대, POS 계산, 상품 진열, 재고 정리 및 계획", "도급업체 주식회사 아리오 소속"], en: ["Customer service, POS, merchandising and stock planning", "Employed through the contractor Ario"] } },
    { period: "2015 ~ 2018", title: { ko: "천안월봉고등학교", en: "Cheonan Wolbong High School" },
      notes: { ko: ["일반계 이과 졸업"], en: ["General high school, science track"] } }
  ]
};
