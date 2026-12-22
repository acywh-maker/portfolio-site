// 사이트에 들어가는 글은 모두 이 파일과 content/projects/*.md, content/cases/*.md 에 있어요.
// 말투 · 표현 규칙은 brand.md 를 따릅니다.
// 이름 자리는 name 하나뿐이에요. 실명으로 바꿀 때 여기만 고치면 돼요.

export const site = {
  name: "돋이",
  role: "콘텐츠 마케터",
  tagline: "데이터와 사람, 두 가지로 콘텐츠를 보는 마케터",

  // 위쪽 메뉴
  nav: {
    label: "주 메뉴",
    home: "Home",
    projects: "Projects",
    about: "About",
  },

  // 홈 (/)
  home: {
    // 첫 화면: 마우스를 따라다니는 핑크 얼룩 밖과 안의 글
    outside: { words: ["데이터와", "사람"], caption: "두 가지로 콘텐츠를 보는 마케터" },
    inside: { words: ["정량에서", "정성"], caption: "지표가 있을 땐 숫자, 초기엔 고객 리뷰에서 찾아요" },
    // 얼룩이 화면을 덮은 뒤 올라오는 문장. em 은 핑크로 바뀌는 낱말이에요.
    statement: [
      ["지표가 있을 땐 ", { em: "숫자" }, "에서,"],
      ["데이터가 부족한 초기엔 ", { em: "고객" }],
      ["리뷰에서 소구점을 찾습니다."],
    ],
    projectsTitle: "Projects",
    projectsLabel: "프로젝트",
    // 옆으로 흐르는 프로젝트 그림. x · y · w 는 화면 너비(vw) · 높이(svh) 기준 자리와 너비예요.
    figures: [
      {
        title: "완결각",
        big: true, x: 4, y: 16, w: 46,
        image: "/img/wangyeol-wide.webp",
        imageMobile: "/img/wangyeol-tall.webp",
        alt: "쌓아둔 자료가, 기다려지는 다음 화로. 완결각",
        text: "저장만 하고 안 보는 자료를 웹소설처럼 하루 한 화씩 연재해 주는 습관 서비스",
      },
      { title: "Job담아", x: 55, y: 50, w: 31, image: "/img/job-dama-2.webp", alt: "Job담아 화면" },
      {
        title: "냅다 NAPDA",
        big: true, x: 91, y: 10, w: 34,
        napda: [
          { image: "/img/napda-logo.webp", alt: "냅다 NAPDA 로고" },
          { image: "/img/napda-bear.webp", alt: "선글라스를 쓰고 두 팔을 든 냅다곰" },
        ],
        text: "소상공인의 숏폼 광고에 광고 티 나지 않는 훅을 붙여 주는 서비스",
      },
      { title: "서랍 ON AIR", x: 130, y: 58, w: 22, image: "/img/seorap-on-air.png", hoverImage: "/img/seorap-pc.webp", alt: "서랍 ON AIR 입장 화면. 마우스를 올리면 테이프가 꽂힌 내 서랍 화면이 보여요" },
      { title: "시간 에너지", x: 157, y: 12, w: 28, image: "/img/time-energy.png", alt: "시간 에너지 화면" },
      { title: "Gmacro", x: 136, y: 14, w: 11, image: "/img/gmacro.png", alt: "Gmacro 화면" },
      {
        title: "최종 프로젝트",
        big: true, x: 190, y: 24, w: 30,
        placeholder: "준비 중",
        text: "AI 직원과 만드는 맞춤 지원 자동화를 구상 중이에요. 직접 만든 Job담아를 실제 지원까지 연결해 보려고 해요.",
      },
    ],
    skillsTitle: "잘하는 일",
    skills: [
      {
        title: "고객의 말에서 메시지 찾기",
        body: "리뷰와 설문에서 사람들이 실제로 쓰는 말을 찾아 카피의 출발점으로 삼아요.",
        proof: "동기 23명 설문으로 문제를 정의했어요. 리뷰에서는 ‘부모의 불안’을 찾았어요. 블로그는 통계를 보고 질문형 소제목으로 바꿨어요(AI 브리핑 인용 1만 건).",
      },
      {
        title: "숏폼·광고 소재 기획부터 제작까지",
        body: "훅 구조를 설계하고, 릴스와 메타 광고 소재를 직접 만들어 올려요.",
        proof: "릴스, 방문 유형별로 나눠 만든 메타 광고 소재, 숏폼 훅 서비스 기획",
      },
      {
        title: "AI로 기획·제작 과정 설계",
        body: "AI가 할 일과 제가 결정할 일을 나누고, AI의 반복 실수는 규칙으로 막아요.",
        proof: "역할별 프롬프트 4종, 실수 방지 스킬 3개",
      },
    ],
    aboutTitle: "소개",
    aboutLead: "기획부터 디자인·영상 제작까지 직접 하는 콘텐츠 마케터",
    aboutBody: [
      "웅진씽크빅 콘텐츠 마케팅 서포터즈 9기에서 2인 팀 리드로 인스타그램 신규 계정의 릴스와 메타 광고를 기획·제작했어요. 멋쟁이사자처럼 그로스 마케팅 부트캠프에서는 9개 팀 통합 캠페인의 메타 광고 소재를 기획·디자인했어요.",
      "AI 네이티브 커리어 캠프에서는 문제를 고르고 근거를 찾아, AI와 함께 서비스 12개를 끝까지 만들고 계속 업데이트 중이에요.",
    ],
    // nowrap 은 줄이 바뀌지 않게 붙여 두는 글이에요.
    aboutList: [
      { term: "블로그", text: "네이버, 티스토리 운영" },
      { term: "제작", text: "CapCut, Midjourney, Figma" },
      { term: "기획과 글", text: "미션캠프 콘텐츠 마케팅 수료(글쓰기, 카피라이팅, 상세페이지 작성)" },
      { term: "AI", text: "Claude, Claude Code" },
    ],
    // 맨 아래 핑크 화면
    finale: { words: ["데이터와", "사람"], caption: "두 가지로 콘텐츠를 보는 마케터" },
  },

  // 프로젝트 목록 (/projects)
  projectsPage: {
    title: "Projects",
    // 맨 위 날짜 목록. date 는 왼쪽에 굴러가는 큰 날짜, slug 가 있으면 그 하위 페이지로 이어져요.
    timeline: [
      {
        date: "2026.12",
        lead: "작업물로 먼저 인사합니다.",
        text: "AI 네이티브 커리어 캠프에서 문제를 고르고, 근거를 찾고, AI와 함께 서비스를 끝까지 만들고 업데이트 중입니다.",
      },
      { date: "2026.11", image: "/img/c-napda.webp", title: "냅다 NAPDA", period: "2026.11.11–12.01", kind: "캠프 2차, 팀 프로젝트", text: "마케터를 맡아 문제 범위를 좁히고, 계정·썸네일·프로모션을 만들었어요." },
      { date: "2026.10", image: "/img/c-wangyeol.webp", title: "완결각", period: "2026.10.28–11.02", kind: "캠프 1차, 개인 프로젝트", text: "기획·카피·화면을 설계하고, Claude Code로 직접 구현했어요." },
      { date: "2026.09", image: "/img/c-naru.webp", title: "나루", slug: "naru", period: "2026.09.03", kind: "멋쟁이사자처럼 AI 바이브톤, 5인", text: "처음 아이디어를 제안하고, 문제 재정의와 서비스 컨셉, 화면을 설계했어요.", award: "대상" },
      { date: "2025.12", image: "/img/c-reading.webp", title: "픽처북아지트 리딩 해빗", period: "2025.12.30–2026.02.06", kind: "웅진씽크빅 콘텐츠 마케팅 서포터즈, 2인", text: "프로젝트를 이끌며 타깃을 조사하고 릴스를 기획, 제작했어요." },
      { date: "2025.04", image: "/img/c-lion-t.webp", title: "멋쟁이사자처럼 부트캠프", period: "2025.04.22–05.16", kind: "기업 과제, 5인", text: "메일과 문자 자동화를 맡아, 누구에게 언제 무엇을 보낼지 설계했어요." },
      { date: "2025.03", image: "/img/c-green.webp", title: "그린캠프 페스티벌", period: "2025.03.26–04.11", kind: "Konkrit 기업 과제, 5인", text: "메타 광고를 세팅하고, 방문 유형별 소재를 기획하고 디자인했어요." },
    ],
    // 카드 묶음. items 는 아래 pages 의 slug, 또는 하위 페이지가 없는 카드예요.
    groups: [
      { title: "AI 네이티브 커리어 캠프 2기", note: "문제, 판단, 과정, 결과로 정리했어요", size: 3, items: ["wangyeol", "napda", "final"] },
      { title: "기업 과제", size: 3, items: ["reading", "green", "lion"] },
      { title: "만든 것들", note: "기획과 결정은 제가, 개발은 Claude Code와 함께 했어요", size: 4, items: ["job", "seorap", "time", "routine", "widget", "peek", "notes", "gmacro"] },
    ],
    detailLabel: "자세히 보기",
  },

  // 프로젝트 하위 페이지 (/projects/<slug>). 순서대로 '다음 프로젝트'가 이어져요.
  // card 는 목록 카드에 보이는 글이에요. light 는 밝은 그림이라 제목을 검정으로 쓰는 카드예요.
  pages: [
    {
      slug: "wangyeol", case: "wangyeol-gak", title: "완결각", kind: "1차, 개인 프로젝트", period: "2026.10.28–11.02",
      card: { image: "/img/c-wangyeol.webp", alt: "웹소설처럼 떠오르는 회차 카드들", summary: "저장만 하고 안 보는 자료를 웹소설처럼 하루 한 화씩 연재해 주는 습관 서비스", note: "동기 23명 중 15명이 안 본 자료 20개 넘음" },
    },
    {
      slug: "napda", case: "napda", title: "냅다 NAPDA", kind: "2차, 팀 프로젝트", period: "2026.11.11–12.01",
      card: { image: "/img/c-napda.webp", alt: "폰 화면 속에서 두 팔을 든 냅다곰", light: true, summary: "소상공인의 숏폼 광고에 광고 티 나지 않는 훅을 붙여 주는 서비스", note: "설문 12명 중 8명이 광고 숏폼을 3초 안에 넘김" },
    },
    { slug: "naru", title: "나루", kind: "멋쟁이사자처럼 AI 바이브톤, 5인", period: "2026.09.03" },
    {
      slug: "reading", title: "픽처북아지트 리딩 해빗", kind: "웅진씽크빅 기업 과제, 2인", period: "2025.12.30–2026.02.06",
      card: { image: "/img/c-reading.webp", alt: "리딩 해빗 인스타그램 화면과 책을 읽는 초록 괴물", light: true, summary: "100권 중 고른 영어 그림책 ‘딱 3권’ 큐레이션 릴스", note: "저장 51개. 같은 기간과 예산으로 광고한 공감형 릴스는 11개 (광고 성과 기준)" },
    },
    {
      slug: "green", title: "그린캠프 페스티벌", kind: "Konkrit 기업 과제, 5인", period: "2025.03.26–04.11",
      card: { image: "/img/c-green.webp", alt: "폰에 띄운 그린캠프 페스티벌 광고 화면", summary: "실제 리뷰 기반 소구점별로 기획한 숙박권 광고 4종", note: "CTR(= 광고를 본 사람 중 누른 비율) 4.82%, 9개 팀 중 3위 (9개 팀 평균 4.25%)" },
    },
    {
      slug: "lion", title: "멋쟁이사자처럼 부트캠프", kind: "기업 과제, 5인", period: "2025.04.22–05.16",
      card: { image: "/img/c-lion-t.webp", alt: "폼 제출 뒤 클릭 여부에 따라 나뉘는 메일 흐름 그림", summary: "지원동기로 메시지를 나눈 리드 자동 응대", note: "리드(= 관심을 남긴 고객) 1건당 수작업 시간 10~17분 → 0분 (추정)" },
    },
    {
      slug: "job", title: "Job담아", kind: "웹사이트",
      card: { image: "/img/c-job.webp", alt: "Job담아 공고 목록 화면 (예시 데이터)", light: true, summary: "추천받은 공고 글을 붙여 넣으면 마감이 가까운 순서로 정리해 주는 공고 보드", note: "추천 공고를 날마다 글로 받다 보니, 곧 마감인 공고를 한눈에 알기 어려웠어요." },
    },
    {
      slug: "seorap", title: "서랍 ON AIR", kind: "웹앱, 개인용",
      card: { image: "/img/c-seorap.webp", alt: "서랍 ON AIR의 테이프 목록 화면과 테이프 안 곡 목록 화면", summary: "노션에 모아 둔 노래를 카세트테이프처럼 서랍에서 꺼내 듣는 음악 플레이어", note: "노션에서는 곡이 끝나도 다음 곡으로 넘어가지 않고, 폰 잠금 화면에서 조작할 수 없었어요." },
    },
    {
      slug: "time", title: "시간 에너지", kind: "웹앱, 개인용",
      card: { image: "/img/c-time.webp", alt: "시간 에너지 주간 설계 화면 (예시 일정)", light: true, summary: "한 주를 시간 블록으로 짜는 주간 설계 도구", note: "시간 관리는 에너지 관리라고 생각해요. 고정 일정을 먼저 빼고, 남은 칸에 할 일을 놓아요." },
    },
    {
      slug: "routine", title: "돋이루틴", kind: "웹앱, 개인용",
      card: { image: "/img/c-routine.webp", alt: "돋이루틴 홈 화면과 단계별 타이머 실행 화면", summary: "단계별 타이머로 실제 걸린 시간을 기록하는 루틴 앱", note: "기록이 쌓이면 단계마다 걸리는 시간을 보여 주고, 계획한 시간을 고치자고 제안해요." },
    },
    {
      slug: "widget", title: "위젯", kind: "아이패드 위젯, 개인용",
      card: { image: "/img/c-widget.webp", alt: "돋이루틴, 주간설계, 노션 일정 세 앱이 위젯 하나로 모이는 그림", light: true, summary: "루틴, 주간 설계, 노션 할 일을 한 화면에 모은 위젯", note: "앱을 하나씩 켜지 않고 오늘 할 일을 보려고 만들었어요." },
    },
    {
      slug: "peek", title: "기웃", kind: "로컬 서비스, 개인용",
      card: { image: "/img/c-peek.webp", alt: "창문 너머를 들여다보는 얼굴 그림", light: true, summary: "재택하는 날 창문처럼 켜 두는 공공 CCTV 화면", note: "재택을 자주 하다 보니 온라인 창문이 있었으면 했어요. 켜 두면 계절이 보이고, 잠깐 산책하는 느낌이 들어요." },
    },
    {
      slug: "notes", title: "강의 정리 스타일", kind: "AI 작업 규칙",
      card: { image: "/img/c-notes.webp", alt: "정리 방법이 다른 종이 네 장 그림", light: true, summary: "강의 종류별로 정한 AI 정리 규칙", note: "새로 배우는 강의와 익숙한 강의는 정리 방법이 달라야 해서 4가지로 나눴어요." },
    },
    {
      slug: "gmacro", title: "Gmacro", kind: "Mac, 윈도우 앱",
      card: { image: "/img/c-gmacro.webp", alt: "Gmacro 아이콘", summary: "창을 여러 개 켜야 하던 매크로(= 반복 입력을 대신하는 기능)를 창 하나로 모은 앱", note: "쓰던 G메크로는 창을 2~3개 켜야 해서 불편했어요. Mac용을 새로 만들어 쓰다가 윈도우로 옮겼어요." },
    },
  ],

  // 하위 페이지가 없는 카드
  extraCards: {
    final: { title: "최종 프로젝트", kind: "4차, 준비 중", image: "/img/c-final.webp", alt: "3주 달력이 그려진 종이", light: true, summary: "AI 직원과 만드는 맞춤 지원 자동화를 구상 중이에요. 직접 만든 Job담아를 실제 지원까지 연결해 보려고 해요." },
  },

  // 하위 페이지 맨 아래 큰 링크
  nextLink: {
    label: "다음 프로젝트",
    lastLabel: "프로젝트 목록",
    lastTitle: "Projects",
  },

  // 프로젝트 하위 페이지 틀(왼쪽 목차 + 오른쪽 본문)에 보이는 글
  detail: {
    tocLabel: "목차",
    nextPrefix: "다음",
    back: "프로젝트 목록",
    meta: { kind: "종류", period: "기간", people: "인원", role: "내 역할", result: "결과", tools: "도구" },
    table: "표",
    code: "코드",
    newWindow: "(새 창)",
    noLink: "링크 준비 중",
    readmeTitle: "README",
  },

  // 소개 (/about): 질문을 누르면 핑크 얼굴이 대답해요.
  aboutPage: {
    title: "About",
    greeting: ["안녕하세요.", "궁금한 걸 골라 주세요."],
    // answer 는 문단 목록, list 는 경험 목록이에요.
    questions: [
      { q: "어떤 마케터예요?", answer: ["데이터와 사람, 두 가지로 콘텐츠를 봐요.", "지표가 있을 땐 숫자에서, 데이터가 부족한 초기엔 고객 리뷰에서 소구점을 찾아요."] },
      {
        q: "어떤 일을 해 봤어요?",
        answer: ["최근 일부터 적어 볼게요."],
        list: [
          { title: "냅다 NAPDA", text: "캠프 2차, 팀 프로젝트" },
          { title: "완결각", text: "캠프 1차, 개인 프로젝트" },
          { title: "나루", text: "멋쟁이사자처럼 AI 바이브톤, 5인" },
          { title: "픽처북아지트 리딩 해빗", text: "웅진씽크빅 콘텐츠 마케팅 서포터즈, 2인" },
          { title: "멋쟁이사자처럼 부트캠프", text: "기업 과제, 5인" },
          { title: "그린캠프 페스티벌", text: "Konkrit 기업 과제, 5인" },
        ],
      },
      { q: "콘텐츠를 만들 때 뭘 먼저 봐요?", answer: ["고객이 그걸 언제 쓰는지부터 봐요. 숏폼은 내 피드에 떴을 때 멈출지를 기준으로 골라요."] },
      { q: "고객을 어떻게 이해해요?", answer: ["\"왜 좋아요?\"보다 \"언제 쓰세요?\"를 물어요. 좋은 이유보다 쓰는 순간에서 소구점이 나오거든요."] },
      { q: "AI는 어떻게 써요?", answer: ["무엇을 만들지는 제가 정하고, 시안은 AI에게 받아요. AI가 같은 실수를 반복하면 규칙으로 정해 두고 다시 안 나오게 해요."] },
      { q: "해커톤에 나가 봤어요?", answer: ["네. 멋쟁이사자처럼 AI 바이브톤에서 '나루'로 대상을 받았고, 2026.12 Beyond Deploy FDE톤에도 참가했어요. 지금은 해커톤 3개를 더 준비하고 있어요."] },
      { q: "블로그도 해요?", answer: ["네이버와 티스토리를 운영해요. 네이버는 2023년 2월부터 일상과 리뷰를 쓰는 취미 블로그이고, 티스토리는 2025년 2월부터 마케팅과 툴 사용기를 기록하는 블로그예요. 두 곳 모두 광고 수익이 나고 있어요. 네이버 글은 2026년 1월부터 AI 브리핑(검색 결과 위 AI 요약)에 1만 회 인용됐어요."] },
      { q: "숫자는 어떻게 써요?", answer: ["출처가 있는 숫자만 쓰고, 확인하지 못한 건 추정이라고 밝혀요."] },
    ],
    allLabel: "모두 보기",
    doneLabel: "프로젝트 보러 가기",
  },

  // 없는 주소 (404)
  notFound: {
    title: "없는 페이지예요",
    code: "404",
    text: "주소가 바뀌었거나 아직 만들지 않은 페이지예요.",
    linkLabel: "첫 화면으로 가기",
    linkTitle: "Home",
  },

  // 케이스 6단계 페이지 (/cases/<slug>). 과제 제출용 케이스예요.
  caseLabel: "CASE",
  projects: [
    {
      slug: "wangyeol-gak",
      no: "01",
      title: "완결각",
      kind: "1차 · 개인 프로젝트",
      period: "2026.10.28 – 11.02",
      summary: "저장만 하고 안 보는 자료를 웹소설처럼 하루 한 화씩 연재해 주는 습관 서비스",
      role: "기획 · 카피 · 화면 설계, Claude Code로 직접 구현",
      tools: "Claude Code · Notion",
    },
    {
      slug: "napda",
      no: "02",
      title: "냅다 NAPDA",
      kind: "2차 · 팀 프로젝트",
      period: "2026.11.11 – 12.01",
      summary: "소상공인의 숏폼 광고에 광고 티 나지 않는 훅을 붙여 주는 서비스",
      role: "마케터 — 리서치 · 회의 자료 · 계정 · 썸네일 · 프로모션",
      tools: "Claude · Notion · Figma · 구글 설문",
    },
  ],
  caseMeta: { period: "기간", role: "내 역할", tools: "도구" },
  caseNext: "다음 케이스",
};
