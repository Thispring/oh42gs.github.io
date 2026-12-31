// 사이트의 모든 글은 이 파일에서 고칩니다. 언어가 필요한 곳은 { ko, en, ja } 로 씁니다.
// 프로젝트 이미지는 img/<id>/ 에 cover.jpg 와 shot-01.jpg … 로 두고, shots 에 장수를 적습니다.
// sections 의 글에서 "## " 로 시작하는 줄은 작은 제목이 됩니다.
window.SITE = {
  profile: {
    name: { ko: "오기석", en: "OH GISEOK", ja: "オ・ギソク" },
    role: { ko: "게임 클라이언트 프로그래머", en: "Game Client Programmer", ja: "ゲームクライアントプログラマー" },
    email: "oh42gs@gmail.com",
    photo: "img/profile.jpg", // 소개에 나오는 사진
    github: "https://github.com/Thispring",
    now: { ko: "Robo Dream Party 개발 중", en: "Building Robo Dream Party", ja: "Robo Dream Party を開発中" },
    headline: {
      ko: "법고창신의 자세로 나아가는 개발자, 오기석입니다.",
      en: "I’m Oh Giseok, a developer who learns from the past to create something new.", ja: "温故知新の姿勢で歩み続ける開発者、オ・ギソクです。"
    },
    intro: {
      ko: "새로운 기술을 단순히 사용하는 것보다 그 기술이 만들어진 배경과 동작 원리를 이해하는 것을 중요하게 생각합니다. 기술의 장단점과 트레이드 오프를 고민하며 상황에 맞는 방법을 선택하고, 이를 통해 문제를 해결하는 게임 개발자로 성장하고 있습니다.",
      en: "I believe that understanding why a new technology was created and how it works matters more than simply using it. I weigh its strengths, weaknesses and trade-offs, choose the approach that fits the situation, and am growing into a game developer who solves problems that way.", ja: "新しい技術をただ使うことよりも、その技術が生まれた背景と仕組みを理解することを大切にしています。技術の長所と短所、トレードオフを考えながら状況に合った方法を選び、それを通じて問題を解決するゲーム開発者へと成長し続けています。"
    }
  },

  ui: {
    about: { ko: "소개", en: "About", ja: "自己紹介" },
    games: { ko: "게임 프로젝트", en: "Game Projects", ja: "ゲームプロジェクト" },
    videos: { ko: "영상 프로젝트", en: "Video Projects", ja: "映像プロジェクト" },
    skills: { ko: "기술 사항", en: "Skills", ja: "技術" },
    awards: { ko: "수상 경력", en: "Awards", ja: "受賞歴" },
    career: { ko: "학력 · 경력", en: "Education & Work", ja: "学歴・職歴" },
    work: { ko: "경력", en: "Work", ja: "職歴" },
    education: { ko: "학력", en: "Education", ja: "学歴" },
    menu: { ko: "메뉴", en: "Menu", ja: "メニュー" },
    status: { ko: "상태", en: "Status", ja: "ステータス" },
    tools: { ko: "사용 기술", en: "Toolbox", ja: "使用技術" },
    detail: { ko: "자세히 보기", en: "View details", ja: "詳しく見る" },
    techdoc: { ko: "기술 문서", en: "Tech document", ja: "技術資料" },
    production: { ko: "제작 기간", en: "Production", ja: "制作期間" },
    aboutWork: { ko: "작품 설명", en: "About the work", ja: "作品概要" },
    finalVideo: { ko: "완성 영상", en: "Final video", ja: "完成映像" },
    back: { ko: "프로젝트 목록", en: "All projects", ja: "プロジェクト一覧" },
    period: { ko: "개발 기간", en: "Period", ja: "開発期間" },
    team: { ko: "개발 인원", en: "Team", ja: "開発人数" },
    env: { ko: "개발 환경", en: "Built with", ja: "開発環境" },
    platform: { ko: "플랫폼", en: "Platform", ja: "プラットフォーム" },
    ongoing: { ko: "개발 중", en: "In progress", ja: "開発中" },
    overview: { ko: "게임 설명", en: "Overview", ja: "ゲーム概要" },
    video: { ko: "플레이 영상", en: "Gameplay video", ja: "プレイ映像" },
    shots: { ko: "스크린샷", en: "Screenshots", ja: "スクリーンショット" },
    role: { ko: "맡은 부분", en: "My role", ja: "担当箇所" },
    impl: { ko: "핵심 구현", en: "Implementation", ja: "主な実装" },
    trouble: { ko: "트러블슈팅", en: "Troubleshooting", ja: "トラブルシューティング" },
    tbd: { ko: "작성 예정", en: "To be written", ja: "作成予定" },
    troubleTbd: { ko: "문제 → 원인 → 해결 순서로 작성 예정", en: "To be written as problem → cause → fix", ja: "問題 → 原因 → 解決の順に作成予定" },
    imageTbd: { ko: "이미지 준비 중", en: "Image coming soon", ja: "画像準備中" },
    links: { ko: "링크", en: "Links", ja: "リンク" },
    source: { ko: "소스 코드", en: "Source code", ja: "ソースコード" },
    notFound: { ko: "프로젝트를 찾을 수 없습니다.", en: "Project not found.", ja: "プロジェクトが見つかりません。" },
    top: { ko: "맨 위로", en: "Back to top", ja: "トップへ戻る" },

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
      team: { ko: "3명 · 메인 프로그래머, 팀장", en: "3 people · Lead programmer, team lead", ja: "3人 · メインプログラマー、チームリーダー" },
      env: ["Unreal", "C++", "VisualStudio"],
      platform: ["Windows", "macOS", "PC", "MultiPlay"],
      youtube: "l9YqLHXyFzU",
      summary: {
        ko: "꿈속의 이상한 물리 법칙을 즐기는 2~8인 경쟁 파티 게임",
        en: "A 2–8 player party game where dream physics behaves strangely", ja: "夢の中の不思議な物理法則を楽しむ、2〜8人の対戦パーティーゲーム"
      },
      overview: {
        ko: [
          "Unreal Engine 5로 개발 중인 2~8인 동시 경쟁 파티 게임입니다. 로봇이 꾸는 꿈속 세계라는 세계관을 바탕으로, 캐릭터와 오브젝트가 예측 불가능하고 과장된 물리 반응을 보이는 것을 핵심 재미로 삼았습니다.",
          "최후의 1인 모드: 끝까지 살아남는 단 한 명이 승리합니다.",
          "2인 팀 탈출 모드: 2명씩 팀을 이루어 가장 먼저 탈출하는 팀이 승리합니다."
        ],
        en: [
          "A 2–8 player competitive party game in Unreal Engine 5, set inside a robot's dream. The core fun is the exaggerated, unpredictable physics of characters and objects.",
          "Last One Standing: the only survivor wins.",
          "Team Escape: teams of two race to get out first."
        ], ja: ["Unreal Engine 5 で開発中の、2〜8人が同時に競い合うパーティーゲームです。ロボットが見る夢の世界を舞台に、キャラクターやオブジェクトが予測できない大げさな物理反応を見せることを、面白さの中心にしています。", "最後の1人モード：最後まで生き残った1人が勝ちです。", "2人チーム脱出モード：2人1組で、最初に脱出したチームが勝ちです。"]
      },
      role: {
        ko: "전체 기획, 멀티플레이 구현, 플레이어 컴포넌트 시스템 설계를 담당했습니다.",
        en: "Owned the overall game design, multiplayer implementation and the player component system.", ja: "ゲーム全体の企画、マルチプレイの実装、プレイヤーのコンポーネントシステムの設計を担当しました。"
      },
      shots: 5,
      links: [{ label: "Steam", url: "https://store.steampowered.com/app/5398380/Robo_Dream_Party/" }]
    },
    {
      id: "fresh-man",
      title: "Fresh Man",
      start: "2026.03",
      end: "2026.04",
      team: { ko: "1명 · 프로그래머, 기획", en: "Solo · Programming and design", ja: "1人 · プログラミング、企画" },
      env: ["C++", "DirectX 11", "VisualStudio"],
      platform: ["Windows", "PC", "SinglePlay"],
      summary: {
        ko: "DirectX 11 자체 엔진으로 만든 게임잼 출품작",
        en: "A game jam entry built on my own DirectX 11 engine", ja: "DirectX 11 の自作エンジンで制作したゲームジャム出展作"
      },
      overview: {
        ko: ["OpenGameArt.org의 2026 Spring Game Jam 주제 “Fresh”에 맞춰 제작했습니다. DirectX 11을 이용한 자체 엔진으로 개발했습니다."],
        en: ["Made for the OpenGameArt.org Spring Game Jam 2026, themed “Fresh”, on a custom engine built with DirectX 11."], ja: ["OpenGameArt.org の 2026 Spring Game Jam のテーマ「Fresh」に合わせて制作しました。DirectX 11 を使った自作エンジンで開発しています。"]
      },
      shots: 5,
      youtube: "8-K1682pTak",
      sections: [
        {
          title: {"ko": "게임 개요", "en": "Concept", "ja": "ゲーム概要"},
          text: {
            ko: [
              "새로운 게임을 처음 마주했을 때의 설렘과 막막함을 기억하시나요? FreshMan은 바로 그 ‘생소함’을 테마로 기획된 플랫포머 게임입니다. 플레이어는 매 순간 변화하는 규칙 속에서 진정한 의미의 ‘신입생’이 되어 게임을 탐험하게 됩니다.",
              "게임의 규칙을 텍스트나 강제적인 지시로 안내하지 않습니다. 대신 플레이어가 직접 움직이고 시도하며 규칙을 스스로 체득할 수 있도록 레벨 디자인에 담기도록 고민했습니다.",
              "예상치 못한 순간 찾아오는 변화에 당황하지 마세요. 그 변화를 받아들이고 나만의 해답을 찾아내는 과정 자체가 FreshMan이 선사하는 가장 큰 재미니까요. 지금, 당신의 감각을 믿고 이 낯선 여정에 합류하세요.",
            ],
            en: [
              "Remember the excitement, and the feeling of being lost, when you first meet a new game? Fresh Man is a platformer built around that unfamiliarity. The rules keep changing, and you explore the game as a true freshman.",
              "The rules are never explained through text or forced instructions. Instead, I designed the levels so that players pick up the rules themselves by moving and experimenting.",
              "Don't panic when something changes unexpectedly. Accepting the change and finding your own answer is the fun Fresh Man offers. Trust your instincts and join this unfamiliar journey.",
            ],
            ja: [
              "初めてのゲームに向き合ったときの、ときめきと戸惑いを覚えていますか。FreshMan は、まさにその「不慣れさ」をテーマにしたプラットフォーマーです。プレイヤーは刻々と変わるルールの中で、本当の意味での「新入生」となってゲームを探索します。",
              "ゲームのルールは、テキストや強制的な指示では説明しません。プレイヤー自身が動いて試しながらルールを身につけられるよう、レベルデザインに込めました。",
              "思いがけない瞬間に訪れる変化に、慌てないでください。変化を受け入れ、自分なりの答えを見つける過程こそが、FreshMan の一番の楽しさです。自分の感覚を信じて、この不慣れな旅に参加してください。",
            ],
          },
        },
        {
          title: {"ko": "기획 관련", "en": "Design notes", "ja": "企画について"},
          text: {
            ko: [
              "Fresh Man은 게임 프로그래밍 학원 과정에서 그래픽 라이브러리를 활용해 게임 엔진을 제작하는 커리큘럼의 일환으로, 함께 개최된 온라인 게임잼에 출품하기 위해 기획·제작된 게임입니다.",
              "게임잼은 약 1개월의 개발 기간이 주어졌으며, 주제는 ‘Fresh’였습니다. 이를 ‘모든 게이머는 새로운 게임의 신입생(Fresh Man)이다’라는 전체 콘셉트로 확장하고, 다시 ‘새로운 규칙을 배우는 플레이어’라는 아이디어로 구체화했습니다.",
              "이 콘셉트를 게임 로직에 반영하여, 플레이어가 사망할 때마다 입력 키가 변경되는 기믹을 구현했습니다. 또한, 플레이어가 직접 행동을 통해 게임의 규칙을 학습할 수 있도록 강제적인 튜토리얼이나 텍스트 중심의 설명을 배제하고, 레벨 디자인을 통해 이를 자연스럽게 전달하고자 했습니다.",
            ],
            en: [
              "Fresh Man was made for an online game jam that ran alongside a game programming academy course, where we built a game engine on a graphics library.",
              "The jam allowed about a month, with the theme “Fresh”. I expanded it into “every gamer is a freshman in a new game”, then narrowed it to a player who is learning new rules.",
              "To put that into the game logic, the input keys change every time the player dies. I also left out forced tutorials and text-heavy explanations, and let the level design teach the rules through the player's own actions.",
            ],
            ja: [
              "Fresh Man は、ゲームプログラミングスクールでグラフィックライブラリを使ってゲームエンジンを作るカリキュラムの一環として、同時に開催されたオンラインゲームジャムに出品するために企画・制作したゲームです。",
              "ゲームジャムの開発期間は約1か月で、テーマは「Fresh」でした。これを「すべてのゲーマーは新しいゲームの新入生（Fresh Man）である」という全体コンセプトに広げ、さらに「新しいルールを学ぶプレイヤー」というアイデアに具体化しました。",
              "このコンセプトをゲームロジックに反映し、プレイヤーが死ぬたびに入力キーが変わるギミックを実装しました。また、強制的なチュートリアルやテキスト中心の説明は省き、プレイヤー自身の行動を通してルールを学べるよう、レベルデザインで自然に伝えることを目指しました。",
            ],
          },
        }
      ],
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
      award: { ko: "NC AI 공모전 우수상", en: "NC AI contest award", ja: "NC AI コンテスト 優秀賞" },
      team: { ko: "4명 · 기획, 프로그래머", en: "4 people · Design and programming", ja: "4人 · 企画、プログラミング" },
      env: ["Unity", "C#", "VScode"],
      platform: ["Windows", "macOS", "PC", "SinglePlay"],
      summary: {
        ko: "제1회 NC AI ‘VARCO 3D’ 활용 게임 제작 공모전 우수상",
        en: "Excellence Award, 1st NC AI ‘VARCO 3D’ game contest", ja: "第1回 NC AI「VARCO 3D」活用ゲーム制作コンテスト 優秀賞"
      },
      overview: {
        ko: ["제1회 NC AI ‘VARCO 3D’를 활용한 게임 제작 공모전 출품작입니다. 그래픽 팀원 3명이 만든 에셋을 프로젝트에 반영할 수 있도록 작업 흐름을 설계했습니다."],
        en: ["Entry for the 1st NC AI ‘VARCO 3D’ game contest. I designed the workflow that brought assets from three artists into the project."], ja: ["第1回 NC AI「VARCO 3D」を活用したゲーム制作コンテストの出品作です。グラフィック担当3人が作ったアセットをプロジェクトに反映できるよう、作業の流れを設計しました。"]
      },
      shots: 10,
      youtube: "Flv2JUqmpLE",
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
      team: { ko: "4명 · 팀장, 기획, 프로그래머", en: "4 people · Team lead, design, programming", ja: "4人 · チームリーダー、企画、プログラミング" },
      env: ["Unity", "C#", "VScode"],
      platform: ["Windows", "macOS", "PC", "SinglePlay"],
      summary: { ko: "건슈팅 + 디펜스", en: "Gun shooter meets base defense", ja: "ガンシューティング + ディフェンス" },
      overview: {
        ko: ["기계군대의 공격을 막아야 하는 건슈팅 + 디펜스 게임입니다. 엄폐 시스템, 상성 시스템, 아이템, 상점을 통해 다양한 플레이를 할 수 있습니다."],
        en: ["A gun-shooting defense game against a machine army, with cover, type matchups, items and a shop."], ja: ["機械の軍勢の攻撃を防ぐ、ガンシューティング + ディフェンスゲームです。遮蔽システム、相性システム、アイテム、ショップによって、さまざまな遊び方ができます。"]
      },
      shots: 6,
      youtube: "LIh10WImKrg",
      sections: [
        {
          title: {"ko": "게임 시스템", "en": "Game systems", "ja": "ゲームシステム"},
          text: {
            ko: [
              "‘Cord: Marigold‘는 3인칭 시점으로 진행되는 건슈팅, 디펜스 장르의 게임입니다. 게임에서 설정한 스테이지까지 기지 혹은 플레이어의 체력이 0 이상이면 승리하며, 0 이하면 패배하게 됩니다. 승리 시 점수를 기록할 수 있습니다.",
              "플레이어가 사용하는 총기 3종류와 등장하는 Enemy를 3종류로 설정하고, 타입별로 강한 공격이 들어가는 상성 시스템을 추가해, 플레이어가 다양한 무기를 활용할 수 있도록 설계했습니다.",
              "게임의 스테이지는 해당 스테이지에 지정된 소환되는 모든 Enemy를 제거해야 클리어가 됩니다.",
              "스테이지가 끝나면, 상점 UI를 띄워 업그레이드할 수 있는 캔버스가 활성화되며, 상점 시스템을 이용할 수 있습니다.",
              "코인은 Enemy 처치 시 획득할 수 있으며, 타입별로 획득량이 다르게 설정되어 있습니다.",
              "플레이어는 메인화면에서 점수를 볼 수 있으며, 랭킹을 점수별로 세움으로 플레이어 간 경쟁을 유도합니다.",
            ],
            en: [
              "Cord: Marigold is a third-person gun shooter and defense game. You win if the base or the player still has health at the target stage, and lose if it reaches zero. A win records your score.",
              "There are three guns and three enemy types, with a matchup system where each type takes heavy damage from a particular weapon, so players are encouraged to use all of them.",
              "A stage is cleared once every enemy assigned to it has been spawned and defeated.",
              "Between stages a shop screen opens, where you can buy upgrades.",
              "Defeating enemies earns coins, and each type drops a different amount.",
              "Scores are shown on the main menu and ranked, to encourage competition between players.",
            ],
            ja: [
              "「Cord: Marigold」は、三人称視点で進むガンシューティング・ディフェンスゲームです。設定されたステージまで拠点またはプレイヤーの体力が残っていれば勝利、0以下になると敗北です。勝利するとスコアを記録できます。",
              "プレイヤーが使う銃を3種類、登場する敵を3種類とし、タイプごとに大きなダメージが入る相性システムを加えて、さまざまな武器を使い分けられるように設計しました。",
              "ステージは、そのステージに指定されて出現する敵をすべて倒すとクリアになります。",
              "ステージが終わるとショップ画面が開き、アップグレードを購入できます。",
              "コインは敵を倒すと手に入り、タイプごとに獲得量が異なります。",
              "スコアはメイン画面で確認でき、順位を付けることでプレイヤー同士の競争を促します。",
            ],
          },
        },
        {
          title: {"ko": "게임 그래픽 콘셉", "en": "Visual concept", "ja": "グラフィックコンセプト"},
          text: {
            ko: [
              "## 캐릭터 디자인 콘셉트",
              "플레이어 캐릭터는 레지스탕스에 활동 중인 배경을 가지고 있으므로, 역사에 존재했었던 저항 조직인 레지스탕스의 이미지를 참고했습니다. 프랑스 레지스탕스가 유명하므로 차별점을 주고자 동유럽 레지스탕스에서 이미지와 성격을 참고했습니다. 동유럽 레지스탕스의 특징은 역사적으로 주변 강대국에 의해 어려움에 부닥쳤지만, 적극적인 저항 활동으로 역경을 이겨냈다는 점이 있습니다. 이를 활용해 캐릭터 성격 역시 열세에도 불구하고 어려움에 맞닥뜨린다는 강인한 성격을 지니고 있습니다.",
              "## 크리쳐 디자인 콘셉트",
              "플레이어가 상대해야 하는 적은 인공지능과 기계공학으로 막대한 부를 축적한 초거대기업이라는 세계관 설정을 통해, 실제 게임에서 상대해야 하는 크리쳐의 디자인을 기계로 이루어진 로봇 디자인을 메인 콘셉트로 설정했습니다. 또한, 게임의 난이도 설정을 고려한 크리쳐 생성 개수와 상성 시스템을 고려한 총 3가지 디자인이 필요하기에 서로 다른 디자인 콘셉트를 가지고 있습니다.",
              "## 배경 디자인 콘셉트",
              "게임 세계관으로는 레지스탕스가 기업군대의 눈을 피해 황무지에 건설했던 기지입니다. 해당 기지에서 레지스탕스가 활동 중 게임의 목표인 ‘비밀 무기 상자’를 제작하게 되지만, 이로 인해 기업군대에 공격을 받아, 게임을 하는 시점에는 이미 폐허가 돼버린 상태입니다. 기지는 빠르고, 단단하게 건설할 수 있는 철근 콘크리트로 지어졌다는 콘셉트를 가지고 있습니다. 게임에서는 철근 콘크리트의 잔해로 이루어진 기둥과 엄폐물을 활용해 플레이어가 숨을 수 있는 공간으로 활용합니다.",
            ],
            en: [
              "## Character design",
              "The player character belongs to a resistance movement, so I drew on the image of historical resistance groups. The French Resistance is the best known, so to set the game apart I referred to Eastern European resistance movements for the look and personality. They suffered under neighbouring great powers but overcame adversity through active resistance. The character shares that toughness, facing hardship despite being outmatched.",
              "## Creature design",
              "In the setting, the enemy is a megacorporation that made a vast fortune from AI and mechanical engineering, so the creatures are mechanical robots. The number spawned for difficulty balancing and the matchup system called for three designs, each with its own concept.",
              "## Environment design",
              "The setting is a base the resistance built in the wasteland, hidden from the corporate army. While working there they build the “secret weapon crate”, the object of the game, which draws an attack, so the base is already in ruins when play begins. It was built from reinforced concrete, which is quick and sturdy to build with. In the game, pillars and cover made of its rubble give the player places to hide.",
            ],
            ja: [
              "## キャラクターデザイン",
              "プレイヤーキャラクターはレジスタンスで活動しているという背景があるため、歴史上に存在した抵抗組織のイメージを参考にしました。フランスのレジスタンスが有名なので、違いを出すために東ヨーロッパのレジスタンスからイメージと性格を参考にしました。東ヨーロッパのレジスタンスは、周辺の大国によって苦境に立たされながらも、積極的な抵抗活動で逆境を乗り越えたという特徴があります。これを活かし、キャラクターも劣勢にかかわらず困難に立ち向かう、たくましい性格にしています。",
              "## クリーチャーデザイン",
              "プレイヤーの敵は、人工知能と機械工学で莫大な富を築いた超巨大企業という世界観に基づき、機械でできたロボットをメインコンセプトにしました。また、難易度を考えた出現数と相性システムのために3種類のデザインが必要で、それぞれ異なるコンセプトを持っています。",
              "## 背景デザイン",
              "舞台は、レジスタンスが企業軍の目を避けて荒野に建てた拠点です。そこで活動するうちに、ゲームの目標である「秘密兵器の箱」を作ることになりますが、そのために企業軍の攻撃を受け、プレイ時点ではすでに廃墟になっています。拠点は、素早く頑丈に建てられる鉄筋コンクリート造りという設定です。ゲームでは、鉄筋コンクリートの残骸でできた柱や遮蔽物を、プレイヤーが隠れる場所として使います。",
            ],
          },
        },
        {
          title: {"ko": "기획서", "en": "Design document", "ja": "企画書"},
          text: {
            ko: [
              "용량 초과로 인해 기획서 파일 구글드라이브 링크를 업로드합니다.",
            ],
            en: [
              "The design document is too large to attach, so it is shared through Google Drive (written in Korean).",
            ],
            ja: [
              "企画書はファイルが大きいため、Google ドライブのリンクで公開しています（韓国語）。",
            ],
          },
          links: [{"label": "PDF", "url": "https://drive.google.com/file/d/10wWXUbtniexALHGZ-Za95xQs580VtEfX/view?usp=drive_link"}, {"label": "DOCX", "url": "https://docs.google.com/document/d/1lrxzt5WXKMmYQoADG29esS2Nv2Rck3OJ/edit?usp=drive_link"}],
        }
      ],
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
      team: { ko: "3명 · 프로그래머", en: "3 people · Programmer", ja: "3人 · プログラミング" },
      env: ["Unity", "C#", "VScode"],
      platform: ["Windows", "macOS", "PC", "SinglePlay"],
      summary: { ko: "저주받은 장난감 공장을 탈출하는 3D 플랫포머", en: "A 3D platformer escape from a cursed toy factory", ja: "呪われたおもちゃ工場から脱出する3Dプラットフォーマー" },
      overview: {
        ko: ["저주받은 장난감 공장에서 제한 시간 내에 관리 로봇의 공격을 피해 탈출해야 하는 3D 플랫포머 게임입니다."],
        en: ["Escape a cursed toy factory before time runs out while dodging the maintenance robots."], ja: ["呪われたおもちゃ工場で、管理ロボットの攻撃を避けながら、制限時間内に脱出する3Dプラットフォーマーです。"]
      },
      shots: 7,
      youtube: "aMAQvpVFlr4",
      sections: [
        {
          title: {"ko": "게임 시스템", "en": "Game systems", "ja": "ゲームシステム"},
          text: {
            ko: [
              "플레이어는 5분 내에 월드 맵의 오른쪽 끝 지점까지 도달해야 게임에서 승리합니다.",
              "이 과정에서 밀어서 이동할 수 있는 오브젝트를 활용해 길을 만들거나, 은신처로 활용할 수 있습니다.",
              "적의 모든 공격은 붉은색 라이트로 표현되며, 해당 라이트에 닿을 경우 사망 판정이 적용되어 가장 가까운 세이브 포인트에서 부활하게 됩니다.",
            ],
            en: [
              "You win by reaching the far right end of the world map within five minutes.",
              "Along the way, objects you can push around can be used to build a path or to hide behind.",
              "Every enemy attack is shown as red light. Touching it kills you, and you respawn at the nearest save point.",
            ],
            ja: [
              "5分以内にワールドマップの右端までたどり着くと勝利です。",
              "途中では、押して動かせるオブジェクトを使って道を作ったり、隠れ場所にしたりできます。",
              "敵の攻撃はすべて赤いライトで表現され、そのライトに触れると死亡判定となり、最も近いセーブポイントで復活します。",
            ],
          },
        },
        {
          title: {"ko": "게임 그래픽 콘셉트", "en": "Visual concept", "ja": "グラフィックコンセプト"},
          text: {
            ko: [
              "‘인형’과 ‘장난감’이라는 친숙하고 안전한 이미지에 섬뜩한 분위기를 더해, 아이러니한 공포를 테마로 삼아 콘셉트를 기획했습니다.",
              "배경은 저주받은 장난감 공장을 중심으로 설정하였으며, 폭주한 인형들로 인해 사람 없이 로봇만 남아 공장을 관리하고, 로봇이 저주받은 인형들을 폐기하는 세계관입니다.",
              "게임 월드 맵은 공장의 봉제 작업대인 미싱 테이블을 배경으로, 그 위에 장난감 더미가 무질서하게 쌓여 있는 이미지로 구성되어 있습니다.",
              "플레이어 캐릭터는 이 장난감 더미 속에서 깨어난 저주받은 인형이라는 설정을 갖고 있습니다.",
            ],
            en: [
              "The concept is ironic horror: an eerie mood laid over the familiar, safe image of dolls and toys.",
              "The setting is a cursed toy factory. After the dolls ran wild, no people remain, only robots that run the factory and dispose of the cursed dolls.",
              "The world map is a sewing table in the factory, with toys piled on it in disorder.",
              "The player character is a cursed doll that has woken up inside this heap of toys.",
            ],
            ja: [
              "「人形」と「おもちゃ」という親しみやすく安全なイメージに不気味な雰囲気を加え、皮肉な恐怖をテーマにコンセプトを企画しました。",
              "舞台は呪われたおもちゃ工場です。人形が暴走したために人はいなくなり、残ったロボットが工場を管理して、呪われた人形を廃棄しているという世界観です。",
              "ワールドマップは工場の縫製作業台であるミシンテーブルを背景に、その上におもちゃの山が雑然と積まれた様子で構成しています。",
              "プレイヤーキャラクターは、このおもちゃの山の中で目覚めた呪われた人形という設定です。",
            ],
          },
        }
      ],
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
      team: { ko: "4명 · 팀장, 기획, 프로그래머", en: "4 people · Team lead, design, programming", ja: "4人 · チームリーダー、企画、プログラミング" },
      env: ["Unity", "C#", "VScode"],
      platform: ["Windows", "macOS", "PC", "SinglePlay"],
      summary: { ko: "포커 규칙을 바탕으로 만든 카드게임", en: "A card game built on poker hands", ja: "ポーカーのルールをもとにしたカードゲーム" },
      overview: {
        ko: ["3개의 족보 카드를 만들어 상대와 대결합니다. 더 높은 족보를 만드는 것과 족보 카드의 배치가 승패를 가릅니다."],
        en: ["Build three poker hands and face your opponent. Both the strength of each hand and where you place it decide the match."], ja: ["3つの役を作って相手と対戦します。より強い役を作ることと、役の配置が勝敗を分けます。"]
      },
      shots: 9,
      youtube: "RJ1uljOHJCw",
      sections: [
        {
          title: {"ko": "게임 시스템", "en": "Game systems", "ja": "ゲームシステム"},
          text: {
            ko: [
              "TOSPADA는 1대1로 진행되는 카드 게임입니다. 각 플레이어는 52장의 포커 카드 덱에서 무작위로 9장의 카드를 배분받습니다.",
              "플레이어는 이 중 5장을 선택해 포커 족보를 구성하고, 해당 족보에 따라 유닛 카드를 획득합니다. 선택한 5장은 소모되며, 이후 전체 덱에서 새로운 카드 5장을 무작위로 다시 받습니다.",
              "이 과정을 통해 유닛 카드가 총 3장 만들어지면, 상대 유닛과 겨루는 전투 단계로 진입하게 됩니다.",
              "전투는 필드에 배치된 유닛 카드끼리 공격력을 비교하는 방식으로 진행되며, 공격력이 높은 쪽이 승리합니다. 공격력이 같을 경우 무승부로 처리됩니다.",
              "플레이어는 유닛 카드를 3개의 전투 필드에 원하는 순서로 배치할 수 있으며, 전투가 시작되면 각 카드가 공개되고, 순서에 따라 전투가 자동으로 진행됩니다.",
              "세 전투 중 2회 이상 승리한 플레이어가 해당 라운드에서 승리하며, 상대의 체력을 1 감소시킵니다.",
              "전투가 종료되면 다시 유닛 생성 단계로 돌아가며, 어느 한쪽의 체력이 0이 될 때까지 게임이 반복됩니다.",
              "유닛 카드는 동아시아권에서 사용하는 포커 족보 중 ‘백 스트레이트’를 제외한 11가지 족보를 사용합니다. 등장 확률이 높을수록 낮은 공격력을, 희귀할수록 높은 공격력을 가집니다.",
              "또한, 동일한 족보 내에서도 족보를 구성하는 최고 숫자에 따라 공격력이 세분화됩니다. 공격력은 다음과 같이 설정되어 있습니다.",
              "2 < 3 < 4 < 5 < 6 < 7 < 8 < 9 < 10 < J < K < Q < A",
              "문양만으로 구성되는 족보에도 문양에 따라 공격력이 세분화됩니다. 서양식 우열 규칙을 따라 ‘클로버 < 다이아몬드 < 하트 < 스페이드’ 순으로 공격력이 높습니다.",
            ],
            en: [
              "TOSPADA is a one-on-one card game. Each player is dealt 9 random cards from a 52-card poker deck.",
              "You pick 5 of them to make a poker hand and receive a unit card according to that hand. The 5 cards are used up, and you draw 5 new random cards from the deck.",
              "Once you have made 3 unit cards this way, the battle phase against your opponent's units begins.",
              "Battles compare the attack power of the unit cards on the field, and the higher one wins. Equal power is a draw.",
              "You place your unit cards on the 3 battle fields in any order. When battle starts the cards are revealed and the fights play out automatically in order.",
              "Whoever wins at least 2 of the 3 fights takes the round and lowers the opponent's health by 1.",
              "The game then returns to unit creation and repeats until one side's health reaches 0.",
              "Unit cards use 11 of the poker hands played in East Asia, excluding the “back straight”. Common hands have low attack power and rare hands have high attack power.",
              "Within the same hand, attack power is further ranked by its highest number, as follows.",
              "2 < 3 < 4 < 5 < 6 < 7 < 8 < 9 < 10 < J < K < Q < A",
              "Hands made only of suits are ranked by suit, following the Western order: clubs < diamonds < hearts < spades.",
            ],
            ja: [
              "TOSPADA は1対1で対戦するカードゲームです。各プレイヤーには、52枚のポーカーデッキから9枚のカードがランダムに配られます。",
              "その中から5枚を選んでポーカーの役を作り、役に応じたユニットカードを獲得します。選んだ5枚は消費され、デッキから新しいカード5枚をランダムに受け取ります。",
              "こうしてユニットカードが3枚そろうと、相手のユニットと戦う戦闘フェーズに入ります。",
              "戦闘はフィールドに配置したユニットカードの攻撃力を比べ、高い方が勝ちます。攻撃力が同じ場合は引き分けです。",
              "ユニットカードは3つの戦闘フィールドに好きな順番で配置できます。戦闘が始まるとカードが公開され、順番に自動で戦闘が進みます。",
              "3回の戦闘のうち2回以上勝ったプレイヤーがそのラウンドの勝者となり、相手の体力を1減らします。",
              "戦闘が終わるとユニット作成フェーズに戻り、どちらかの体力が0になるまで繰り返します。",
              "ユニットカードには、東アジアで使われるポーカーの役のうち「バックストレート」を除く11種類を使います。出やすい役ほど攻撃力が低く、珍しい役ほど高くなります。",
              "また、同じ役でも、役を構成する最も大きい数字によって攻撃力が細かく分かれます。攻撃力は次の順です。",
              "2 < 3 < 4 < 5 < 6 < 7 < 8 < 9 < 10 < J < K < Q < A",
              "スートだけで決まる役は、スートによって攻撃力が分かれます。西洋式の序列に従い、「クラブ < ダイヤ < ハート < スペード」の順に高くなります。",
            ],
          },
          image: "img/tospada/poker.jpg",
          caption: {"ko": "TOSPADA 족보 이미지", "en": "TOSPADA hand chart", "ja": "TOSPADA の役一覧"},
        },
        {
          title: {"ko": "게임 그래픽 콘셉트", "en": "Visual concept", "ja": "グラフィックコンセプト"},
          text: {
            ko: [
              "메인 그래픽 콘셉트는 현실의 플레잉 카드와 포커가 가진 사행성 이미지와 과거 유럽풍의 분위기를 벗어나는 방향으로 설정하였습니다.",
              "시대적 배경은 과거가 아닌 미래, 즉 SF로 재해석하여 전체 테마를 구성했고, 이에 따라 게임에 사용되는 플레잉 카드를 디자인했습니다.",
              "또한 족보로 구성된 유닛 카드에는 아기자기한 SD 캐릭터를 활용하여 사행성의 이미지를 줄이고, 캐릭터성을 강조한 카드 게임으로 기획하였습니다.",
              "디자인 배경 콘셉트는 먼 미래, 지구의 모든 생명체가 멸망한 후 신비한 힘에 의해 신인류가 탄생하는 세계관입니다.",
              "신인류는 인간형과 수인형으로 구성되어 있으며, 이들이 문명을 재건하는 과정에서 구인류의 포커 카드를 유물로 발견하게 됩니다.",
              "그들은 이 문양을 신성시하게 되었고, 각 문양을 상징하는 국가가 형성되었다는 설정을 바탕으로 세계관을 구축하였습니다.",
              "게임 캐릭터 콘셉트는 크게 비문양 캐릭터와 문양 캐릭터로 나뉩니다.",
              "비문양 캐릭터는 용병을 모티브로 하였으며, 족보가 약할수록 총기나 근접 무기를 사용하고, 족보가 강할수록 과학기술이나 마법을 사용하는 설정입니다.",
              "문양 캐릭터는 각 플레잉 카드 문양의 상징성과 의미를 반영하여 디자인하였습니다.",
            ],
            en: [
              "The main visual concept moves away from the gambling image of real playing cards and poker, and from their old European mood.",
              "The setting is reinterpreted as the future rather than the past, as science fiction, and the playing cards used in the game were designed to match.",
              "Unit cards use cute super-deformed characters to soften the gambling image and make it a character-driven card game.",
              "In the backstory, all life on Earth has perished in the distant future, and a new humanity is born through a mysterious power.",
              "The new humans are both human and beast-folk. While rebuilding civilisation they discover the old humanity's poker cards as relics.",
              "They came to hold the suits sacred, and a nation formed around each suit. The world is built on this premise.",
              "Characters fall into two groups: non-suit characters and suit characters.",
              "Non-suit characters are based on mercenaries. Weaker hands use guns or melee weapons, and stronger hands use technology or magic.",
              "Suit characters are designed around the symbolism and meaning of each suit.",
            ],
            ja: [
              "メインのグラフィックコンセプトは、現実のトランプやポーカーが持つ賭博のイメージと、昔のヨーロッパ風の雰囲気から離れる方向にしました。",
              "時代背景は過去ではなく未来、つまりSFとして解釈し直して全体のテーマを構成し、ゲームで使うトランプもそれに合わせてデザインしました。",
              "役で作られるユニットカードにはかわいいSDキャラクターを使い、賭博のイメージを抑えて、キャラクター性を打ち出したカードゲームとして企画しました。",
              "背景設定は、遠い未来に地球のすべての生命が滅びた後、不思議な力によって新人類が誕生するという世界観です。",
              "新人類は人間型と獣人型からなり、文明を再建する中で、旧人類のポーカーカードを遺物として発見します。",
              "彼らはそのスートを神聖なものと考え、各スートを象徴する国が生まれた、という設定で世界観を作りました。",
              "キャラクターは大きく、スートを持たないキャラクターとスートのキャラクターに分かれます。",
              "スートを持たないキャラクターは傭兵がモチーフで、役が弱いほど銃や近接武器を使い、役が強いほど科学技術や魔法を使う設定です。",
              "スートのキャラクターは、各スートの象徴性と意味を反映してデザインしました。",
            ],
          },
          table: {"ko": [["", "클로버", "다이아", "하트", "스페이드"], ["의미 및 상징", "지식", "재물", "사랑, 믿음", "죽음"], ["디자인 콘셉트", "신앙에 대한 탐구", "상인, 부", "광신도", "괴생명체, 파괴"]], "en": [["", "Clubs", "Diamonds", "Hearts", "Spades"], ["Meaning", "Knowledge", "Wealth", "Love, faith", "Death"], ["Design concept", "Inquiry into faith", "Merchants, riches", "Fanatics", "Monsters, destruction"]], "ja": [["", "クラブ", "ダイヤ", "ハート", "スペード"], ["意味・象徴", "知識", "財産", "愛、信仰", "死"], ["デザインコンセプト", "信仰の探究", "商人、富", "狂信者", "異形の生物、破壊"]]},
          caption: {"ko": "문양 별 캐릭터 디자인 콘셉트", "en": "Character design concept by suit", "ja": "スート別キャラクターデザインコンセプト"},
        }
      ],
      links: [
        { label: "Windows", url: "https://drive.google.com/file/d/1zvfu38_7ixoJsuSYehwvt26DPWS3q7uM/view?usp=drive_link" },
        { label: "macOS", url: "https://drive.google.com/file/d/1fpbHJBM-X1aVQ4_rocC40X9PYiJJj0Vv/view?usp=drive_link" },
        { label: "source", url: "https://github.com/Thispring/Graduation-Game-Project-ScriptOnly" }
      ]
    }
  ],

  // 영상 작업물. 이미지는 img/<id>/ 에 cover.jpg 와 문서 쪽 이미지를 두고, sections 의 pages 에 이름을 적습니다.
  videos: [
    {
      id: "data-back",
      title: { ko: "다큐멘터리 워크숍", en: "Documentary Workshop", ja: "ドキュメンタリー・ワークショップ" },
      start: "2024.09",
      end: "2024.12",
      summary: {
        ko: "「데이터백」 · 어머니의 필름카메라로 부모님의 옛 사진을 재현하며 필름이 주는 감정을 따라가는 다큐멘터리",
        en: "“Data Back” · recreating my parents’ old photos with my mother’s film camera, in search of what film makes us feel",
        ja: "「データバック」· 母のフィルムカメラで両親の昔の写真を再現し、フィルムがくれる感情を追うドキュメンタリー"
      },
      tags: { ko: ["다큐멘터리", "필름사진", "HD"], en: ["Documentary", "Film photography", "HD"], ja: ["ドキュメンタリー", "フィルム写真", "HD"] },
      facts: [
        [{ ko: "작품명", en: "Title", ja: "作品名" }, { ko: "데이터백 (Data Back)", en: "Data Back", ja: "データバック（Data Back）" }],
        [{ ko: "제작 인원", en: "Crew", ja: "制作人数" }, { ko: "1명 · 연출, 촬영, 작가, 편집", en: "Solo · Directing, camera, writing, editing", ja: "1人 · 演出、撮影、構成、編集" }],
        [{ ko: "장르", en: "Genre", ja: "ジャンル" }, { ko: "휴먼, 역사", en: "Human interest, history", ja: "ヒューマン、歴史" }],
        [{ ko: "길이 · 포맷", en: "Length · Format", ja: "長さ · フォーマット" }, { ko: "약 11분 · HD", en: "About 11 min · HD", ja: "約11分 · HD" }]
      ],
      overview: {
        ko: ["장롱에서 발견한 어머니의 필름카메라로, 부모님의 옛 사진을 지금 다시 찍는 재현 사진 프로젝트를 담았습니다.",
          "사진을 쉽게 찍고 바로 확인하는 시대에도 필름을 찾는 사람들이 있는 이유, 필름만이 줄 수 있는 감정이 무엇인지 알아보고자 했습니다.",
          "제목 ‘데이터백’은 필름에 날짜를 새기는 장치의 이름입니다."],
        en: ["The film follows a project to retake my parents’ old photos today, using my mother’s film camera that I found in a wardrobe.",
          "Photos are now easy to take and check at once, yet people still look for film. I wanted to find out why, and what feeling only film can give.",
          "“Data back” is the name of the device that stamps the date onto film."],
        ja: ["タンスで見つけた母のフィルムカメラで、両親の昔の写真を今もう一度撮る「再現写真」プロジェクトを記録しました。",
          "写真を手軽に撮ってすぐ確認できる時代にもフィルムを求める人がいる理由と、フィルムだけがくれる感情を知りたいと考えました。",
          "題名の「データバック」は、フィルムに日付を写し込む装置の名前です。"]
      },
      youtube: "jZq-6DWQPPc",
      sections: [
        {
          title: { ko: "기획안", en: "Proposal", ja: "企画書" },
          text: {
            ko: ["주제는 ‘현대사회에서 필름이라는 아날로그 물건이 줄 수 있는 추억’입니다.",
              "사진 수업을 들은 뒤 집에서 어머니의 필름카메라와 수많은 네거티브 필름을 발견한 것이 출발점이었습니다.",
              "궁금증 → 추억 회상 → 집과 독립기념관에서의 재촬영 → 소감 인터뷰 순서로 구성했습니다."],
            en: ["The theme: the memories that an analog object like film can give in modern life.",
              "It started when, after taking a photography class, I found my mother’s film camera and many negatives at home.",
              "The structure runs from curiosity to looking back, then retaking the photos at home and at the Independence Hall of Korea, and closing interviews.",
              "The documents are in Korean."],
            ja: ["テーマは「現代社会で、フィルムというアナログの物がくれる思い出」です。",
              "写真の授業を受けた後、家で母のフィルムカメラとたくさんのネガフィルムを見つけたことが出発点でした。",
              "疑問 → 思い出の回想 → 自宅と独立記念館での再撮影 → 感想インタビューの順に構成しました。",
              "資料は韓国語です。"]
          },
          pages: ["plan-01", "plan-02", "plan-03"]
        },
        {
          title: { ko: "리서치 자료", en: "Research", ja: "リサーチ資料" },
          text: {
            ko: ["필름 사진과 디지털카메라의 원리, 디지털카메라 등장 이후의 사진 문화 변화를 조사했습니다.",
              "콤팩트 카메라와 데이터백, 재현 사진 사례(Young Me, Now Me)를 출처와 함께 정리했습니다."],
            en: ["I researched how film and digital cameras work, and how photo culture changed after digital cameras arrived.",
              "I also summarised compact cameras, data backs and an earlier photo-recreation project (Young Me, Now Me), with sources."],
            ja: ["フィルム写真とデジタルカメラの仕組み、デジタルカメラ登場後の写真文化の変化を調べました。",
              "コンパクトカメラとデータバック、再現写真の事例（Young Me, Now Me）を出典とともに整理しました。"]
          },
          pages: ["research-01", "research-02", "research-03", "research-04"]
        },
        {
          title: { ko: "제작 일정표", en: "Production schedule", ja: "制作スケジュール" },
          text: {
            ko: ["2024년 9월 기획회의부터 장비 점검, 로케이션 답사, 촬영, 가편집과 종합편집, 12월 시사 준비까지의 일정입니다.",
              "촬영 내용과 부모님 인터뷰 기록이 함께 담겨 있으며, 개인정보는 가렸습니다."],
            en: ["The schedule from the first planning meeting in September 2024 through equipment checks, location scouting, shooting, rough and final edits, to screening preparation in December.",
              "It also records what was shot and the interviews with my parents. Personal details are covered."],
            ja: ["2024年9月の企画会議から、機材点検、ロケハン、撮影、仮編集と総合編集、12月の試写準備までの日程です。",
              "撮影内容と両親へのインタビュー記録も含まれ、個人情報は伏せています。"]
          },
          pages: ["schedule-01", "schedule-02", "schedule-03", "schedule-04", "schedule-05", "schedule-06", "schedule-07", "schedule-08"]
        },
        {
          title: { ko: "촬영 · 편집 구성안", en: "Shooting and editing plan", ja: "撮影 · 編集構成案" },
          text: {
            ko: ["장면별 길이와 화면, 소리, 내레이션을 정리해 촬영과 편집의 기준으로 삼았습니다."],
            en: ["Length, picture, sound and narration for each scene, used as the guide for shooting and editing."],
            ja: ["場面ごとの長さ、映像、音、ナレーションをまとめ、撮影と編集の基準にしました。"]
          },
          pages: ["structure-01", "structure-02", "structure-03", "structure-04", "structure-05"]
        }
      ],
      role: {
        ko: "연출, 촬영, 작가, 편집을 혼자 맡았고 주연으로 직접 출연했습니다.",
        en: "I directed, shot, wrote and edited it on my own, and appear as the lead.",
        ja: "演出、撮影、構成、編集を一人で担当し、主演として出演しました。"
      }
    }
  ],

  skills: [
    { name: "C/C++", text: {
      ko: "동적 메모리 관리와 자료구조 구현 원리를 이해합니다. Vector와 String을 직접 구현했고, 자체 엔진에 런타임 에셋 생성 기능과 레벨 배치 에디터 툴을 만들었습니다.",
      en: "I understand dynamic memory and data structure internals. I wrote my own Vector and String, and added runtime asset creation and a level layout editor to my engine.", ja: "動的メモリ管理とデータ構造の実装原理を理解しています。Vector と String を自分で実装し、自作エンジンにはランタイムでのアセット生成機能と、レベル配置エディターツールを作りました。" } },
    { name: "C#", text: {
      ko: "클래스의 책임과 상속 구조를 분석해 설계 개선 지점을 찾습니다. 기존 Unity 프로젝트를 재검토하며 책임 분리와 상속 구조를 점검했습니다.",
      en: "I review class responsibilities and inheritance to find design problems, and applied this when revisiting an earlier Unity project.", ja: "クラスの責任と継承構造を分析し、設計の改善点を見つけます。過去の Unity プロジェクトを見直し、責任の分離と継承構造を点検しました。" } },
    { name: "Unity", text: {
      ko: "게임 기능을 구현하고 기획·아트 결과물을 통합해 게임을 완성합니다. NC AI 공모전 출품작으로 우수상을 받았습니다.",
      en: "I implement features and integrate design and art into a finished game. One such project won an award at the NC AI contest.", ja: "ゲーム機能を実装し、企画とアートの成果物を統合してゲームを完成させます。NC AI コンテストの出品作で優秀賞を受賞しました。" } },
    { name: "Unreal Engine 5", text: {
      ko: "멀티플레이 기능과 컴포넌트 기반 플레이어 시스템을 설계하고 구현합니다. Robo Dream Party 데모를 Steam에 공개했습니다.",
      en: "I design and build multiplayer features and component-based player systems. The Robo Dream Party demo is public on Steam.", ja: "マルチプレイ機能と、コンポーネントベースのプレイヤーシステムを設計・実装します。Robo Dream Party のデモ版を Steam で公開しました。" } },
    { name: "DirectX", text: {
      ko: "자체 엔진의 오브젝트·그래픽 리소스 관리 구조를 구현하며, 상용 엔진이 이를 관리하는 방식과 필요성을 이해했습니다.",
      en: "Building object and resource management for my own engine taught me how, and why, commercial engines do it.", ja: "自作エンジンのオブジェクトとグラフィックリソースの管理構造を実装し、商用エンジンがそれらを管理する方法と必要性を理解しました。" } },
    { name: "Git / GitHub", text: {
      ko: "브랜치 기반으로 협업하고 팀에 맞는 규칙을 세웁니다. 아트 팀원용 사용 절차와 충돌 예방 규칙을 정리해, 병합 충돌 없이 프로젝트를 마쳤습니다.",
      en: "I work with branches and set team rules. A short guide for our artists let us finish a project without a single merge conflict.", ja: "ブランチを使って協業し、チームに合ったルールを作ります。アート担当向けの利用手順と競合を防ぐルールをまとめ、マージ競合なしでプロジェクトを終えました。" } },
    { name: { ko: "커뮤니케이션", en: "Communication", ja: "コミュニケーション" }, text: {
      ko: "상대의 경험과 배경에 맞춰 필요한 정보를 골라 설명합니다. 코드 리뷰에서는 구현 의도와 선택의 근거를 함께 이야기합니다.",
      en: "I tailor explanations to the listener, and in code review I explain both the intent and the reasons behind my choices.", ja: "相手の経験や背景に合わせて、必要な情報を選んで説明します。コードレビューでは、実装の意図と選んだ理由もあわせて話します。" } }
  ],

  badges: ["C++", "C#", "UNREAL 5", "UNITY", "DIRECTX", "GIT"],

  awards: [
    { date: "2025.09", title: { ko: "우수상", en: "Excellence Award", ja: "優秀賞" },
      from: { ko: "제1회 NC AI ‘VARCO 3D’를 활용한 게임 제작 공모전", en: "1st NC AI ‘VARCO 3D’ Game Development Contest", ja: "第1回 NC AI「VARCO 3D」を活用したゲーム制作コンテスト" }, project: "signal-zero" }
  ],

  // type: "work"는 경력, "edu"는 학력 칸에 나옵니다.
  history: [
    { type: "edu", period: "2018 ~ 2025", title: { ko: "공주대학교 디자인 학사", en: "Kongju National University, BA in Design", ja: "公州大学校（韓国） デザイン学士" },
      notes: { ko: ["본전공: 게임디자인", "복수전공: 영상학", "학점: 3.24 / 4.5"], en: ["Major: Game Design", "Double major: Visual Studies", "GPA: 3.24 / 4.5"], ja: ["主専攻：ゲームデザイン", "複数専攻：映像学", "GPA：3.24 / 4.5"] } },
    { type: "work", period: "2022.07 ~ 2024.12", title: { ko: "탑텐 · 스태프, 단기 AR", en: "TOPTEN · Store staff (part-time)", ja: "TOPTEN（衣料品店）· 店舗スタッフ（アルバイト）" },
      notes: { ko: ["고객응대, POS 계산, 상품 진열, 재고 정리 및 계획", "도급업체 주식회사 아리오 소속"], en: ["Customer service, POS, merchandising and stock planning", "Employed through the contractor Ario"], ja: ["接客、レジ業務（POS）、商品陳列、在庫の整理と計画", "請負会社アリオに所属"] } },
    { type: "edu", period: "2015 ~ 2018", title: { ko: "천안월봉고등학교", en: "Cheonan Wolbong High School", ja: "天安ウォルボン高等学校（韓国）" },
      notes: { ko: ["일반계 이과 졸업"], en: ["General high school, science track"], ja: ["普通科（理系）卒業"] } }
  ]
};
