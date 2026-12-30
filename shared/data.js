
window.NEST = {
  logo: null,
  lab: {
    abbr: "NEST Lab",
    ko: "나노소자공학 및 반도체 공정기술 연구실",
    en: "Nanodevice Engineering and Semiconductor Technology Laboratory",
    univ: "전북대학교 화학공학부",
    univEn: "School of Chemical Engineering, Jeonbuk National University"
  },
  intro: {
    line: "차세대 반도체 소재를 발굴하고, DRAM과 논리 소자의 고집적화에 필요한 공정과 소자 구조를 개발합니다.",
    p1: "NEST Lab은 차세대 반도체 소재를 발굴하고, 다양한 소재의 표면과 계면 특성을 분석합니다. 표면 처리와 공정 조건이 소재의 물성을 어떻게 바꾸고, 그 변화가 소자의 전기적 특성에 어떤 영향을 미치는지 연구합니다. 이를 바탕으로 DRAM과 논리 소자의 고집적화에 필요한 공정과 소자 구조를 개발합니다.",
    p2: "이러한 연구를 통해 반도체 설비의 작동 원리를 이해하고, 공정 설계부터 소자 제작과 성능 평가까지 수행할 수 있는 인재를 양성합니다."
  },

  research: [
    {
      id: "materials",
      ko: "차세대 반도체 소재 개발 및 특성 분석",
      en: "Next-generation semiconductor materials",
      text: "차세대 반도체 소재를 발굴하고, 표면 처리와 공정 조건이 소재의 물성을 어떻게 바꾸는지 연구합니다.",
      papers: ["10.1039/D5TC00129C", "10.1016/j.apsusc.2020.146537"],
      figure: "β-Ga<sub>2</sub>O<sub>3</sub> 표면을 N<sub>2</sub> 플라즈마로 처리해 열처리 없이 형성한 오믹 접촉",
      detail: [
        { title: "열처리 없이 형성한 β-Ga<sub>2</sub>O<sub>3</sub> 오믹 접촉",
          text: "전극 접촉 영역을 N<sub>2</sub> 플라즈마로 처리해, 열처리 없이 오믹 접촉을 형성했습니다. 플라즈마를 쓰면서도 결정성을 유지했습니다.",
          facts: ["이동도 76 cm<sup>2</sup>/V·s", "전류 온·오프 비 1.7 × 10<sup>10</sup>"] },
        { title: "코발트 위에 직접 성장한 다층 그래핀",
          text: "코발트 박막에 탄소 이온을 주입하고 열처리해, 별도의 전사 공정 없이 표면에 다층 그래핀을 형성했습니다. 반도체 배선 공정에 맞춘 저온 합성법입니다.",
          facts: ["500 °C, 5분 열처리에서 두께 약 3 nm"] }
      ]
    },
    {
      id: "devices",
      ko: "논리·메모리(DRAM) 소자 구조 개발",
      en: "Logic and memory (DRAM) device structures",
      text: "DRAM과 논리 소자의 고집적화에 필요한 공정과 소자 구조를 개발합니다.",
      papers: ["10.1021/acsnano.2c03402", "10.1021/acsnano.4c06159"],
      figure: "전극 아래의 도핑은 유지하고 채널만 선택적으로 식각한 리세스 채널 WSe<sub>2</sub> 트랜지스터",
      detail: [
        { title: "채널만 층 단위로 식각한 리세스 구조",
          text: "WSe<sub>2</sub> 표면을 산화한 뒤 산화층만 선택적으로 식각하는 과정을 반복해, 전극 아래의 도핑은 유지하고 채널 두께만 줄였습니다.",
          facts: ["한 번에 약 2 nm(2–3층) 식각", "이동도 184–196 cm<sup>2</sup>/V·s"] },
        { title: "추가 노광 없이 형성한 모서리 접촉",
          text: "게이트와 h-BN 스페이서를 식각 마스크로 써서 채널의 모서리를 노출시키고, 그 위치에 전극을 증착했습니다. 전극 금속에 따라 n형과 p형을 선택할 수 있습니다.",
          facts: ["WS<sub>2</sub> 소자 이동도 97 cm<sup>2</sup>/V·s (백게이트)", "전류 온·오프 비 약 10<sup>8</sup> (백게이트)"] }
      ]
    },
    {
      id: "surfaces",
      ko: "각종 소재 표면 물성 분석",
      en: "Surface properties of materials",
      text: "다양한 소재의 표면과 계면 특성을 분석하고, 그 변화가 소자의 전기적 특성에 어떤 영향을 미치는지 연구합니다.",
      papers: ["10.1021/acsaelm.6c00671", "10.1016/j.apsusc.2023.157386"],
      figure: "UV 레이저로 접촉 옆 WSe<sub>2</sub> 표면만 선택적으로 산화하는 공정",
      detail: [
        { title: "원하는 영역만 선택적으로 산화하는 UV 레이저 공정",
          text: "325 nm 레이저로 접촉 옆 WSe<sub>2</sub> 표면만 산화해 정공 주입을 개선했습니다. 채널의 결정성은 유지했습니다.",
          facts: ["접촉저항 약 1만분의 1로 감소", "전류 온·오프 비 10<sup>7</sup>"] },
        { title: "손상을 줄인 탄소나노튜브 표면 처리",
          text: "원격(remote) SF<sub>6</sub> 플라즈마로 탄소나노튜브 표면을 불소화하고, 효소를 흡착시켜 포도당 센서를 제작했습니다.",
          facts: ["60분 처리에서 물 접촉각 149.7° → 156.7°", "60분 처리에서 센서 감도 9.5 → 32.3 µA·mM<sup>−1</sup>·cm<sup>−2</sup>"] }
      ]
    }
  ],
  professor: {
    ko: "이동렬",
    en: "Dongryul Lee",
    title: "전북대학교 화학공학부 조교수",
    period: "2026.12 – 현재",
    titleEn: "Assistant Professor, School of Chemical Engineering, Jeonbuk National University",
    photo: "shared/img/professor.jpg",
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=V8EnSW8AAAAJ" },
      { label: "ORCID", url: "https://orcid.org/0000-0003-0939-6825" }
    ],
    career: [
      { when: "2026.12 – 현재", what: "전북대학교 화학공학부 조교수" },
      { when: "2025.03 – 2026.12", what: "서울대학교 화학생물공학부 박사후연구원" },
      { when: "2024.03 – 2025.01", what: "삼성전자 메모리사업부" }
    ],
    education: [
      { when: "2018.03 – 2024.02", what: "고려대학교 화공생명공학과 박사 (석박사 통합과정)", note: "지도교수 김지현. 학위논문: Development of low-dimensional semiconductor field-effect transistor fabrication process and its electronic device applications" },
      { when: "2011.03 – 2018.02", what: "고려대학교 화공생명공학과 학사" }
    ],
    awards: [
      { when: "2022", what: "우수 구두 발표상", note: "한국화학공학회 2022년도 가을 총회 및 학술대회" },
      { when: "2021", what: "우수논문상", note: "고려대학교 대학원" },
      { when: "2019", what: "논문상", note: "제4회 한국LED·광전자학회 학술대회" },
      { when: "2018", what: "Gold Prize", note: "13th Korea-Japan Symposium on Materials and Interfaces" }
    ],
    scholarship: [
      { when: "2020.03 – 2021.02", what: "3·1장학금", note: "(재)3·1문화재단" }
    ],
    patents: [
      { when: "2026", what: "불소 도핑 탄소-효소 복합체 및 이의 제조방법", note: "등록 10-2945541. 김중배, 김지현, 김수진, 이동렬" },
      { when: "2025", what: "접촉 저항이 감소된 트랜지스터 및 그 제조 방법", note: "등록 10-2888829. 김지현, 이승윤, 이동렬" },
      { when: "2025", what: "건식 식각을 이용한 2차원 물질의 원자층 단위 식각 방법", note: "등록 10-2865317. 김지현, 이동렬" },
      { when: "2025", what: "에지컨택 구조의 전계효과트랜지스터 자기정렬 제조방법", note: "등록 10-2832445. 고석진, 김지현, 이동렬" }
    ]
  },
  members: {
    students: null,

    lead: "함께할 학생을 찾습니다",
    intro: "메모리 반도체와 로직 소자의 공정·소재·특성 분석에 관심이 있고, 반도체 선단공정의 기초 원리를 함께 탐구하고 싶은 학생을 언제든 환영합니다.",
    recruitNote: "학계·연구기관·기업 등 졸업 후 희망하는 진로와 관계없이 지원할 수 있습니다",
    recruit: [
      { label: "학부연구생", value: "학부 3학년 이상" },
      { label: "석사과정", value: "학부 졸업예정자 또는 졸업자 중 진학 희망자" },
      { label: "석박사통합과정", value: "학부 졸업예정자 또는 졸업자 중 진학 희망자" },
      { label: "박사과정", value: "석사 졸업예정자 또는 석사학위 소지자 중 진학 희망자" }
    ],
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSf5e8UWmir_bB2pHUf4lBy-c26NVsepN6Gah7Jrq-qLmWSyeQ/viewform"
  },
  contact: [
    { label: "소속", value: "전북대학교 화학공학부" },
    { label: "연구실 호실", value: "전북대학교 공대 6호관 117호" },
    { label: "이메일", value: "deacon.lee@jbnu.ac.kr" },
    { label: "전화", value: "063-270-4842" }
  ],

  site: {
    edit: false,
    univLogo: "shared/img/jbnu.png",
    univUrl: "https://www.jbnu.ac.kr/",
    deptUrl: "https://che.jbnu.ac.kr/",
    mapUrl: "https://www.jbnu.ac.kr/web/intro/campus/sub02.do",
    address: ["(54896) 전북특별자치도 전주시 덕진구 백제대로 567, 전북대학교 화학공학부", "School of Chemical Engineering, Jeonbuk National University, 567 Baekje-daero, Deokjin-gu, Jeonju, Jeonbuk 54896, Republic of Korea"]
  },

  steps: [
    { img: "step-1", title: "차세대 반도체 소재", text: "2D 소재: WSe<sub>2</sub>, h-BN\n와이드밴드갭 소재: β-Ga<sub>2</sub>O<sub>3</sub>" },
    { img: "step-2", title: "웨이퍼 노광", text: "빛으로 웨이퍼에 회로 모양을 옮깁니다." },
    { img: "step-3", title: "플라즈마 식각", text: "플라즈마로 필요한 부분만 깎아 냅니다." },
    { img: "step-4", title: "소자와 특성 평가", text: "전자소자를 만들고 전기적 특성과 표면을 분석합니다." },
    { img: "step-5", title: "첨단 반도체 공정의 다양한 소재 응용", text: "바이오, 고분자 등 여러 소재에 반도체 공정을 응용합니다." }
  ],

  news: [
    { id: "jbnu", when: "2026.12", title: { ko: "이동렬 교수, 전북대학교 화학공학부 부임", en: "Dongryul Lee joins Jeonbuk National University as Assistant Professor" },
      text: { ko: "이동렬 교수가 2026년 12월 전북대학교 화학공학부 조교수로 부임했습니다. 차세대 반도체 소재와 논리·메모리 소자의 공정을 연구합니다. 연구실은 공대 6호관 117호에 있습니다.",
        en: "Dongryul Lee joined the School of Chemical Engineering at Jeonbuk National University as an Assistant Professor in December 2026. His group works on next-generation semiconductor materials and on processes for logic and memory devices. The office is in Room 117, Engineering Building 6." },
      photos: ["shared/img/professor.jpg"], link: "#/members/professor", linkText: { ko: "이동렬 교수 약력", en: "Dongryul Lee, profile" } },
    { id: "wse2-uv-laser", when: "2026.06", title: { ko: "WSe<sub>2</sub> UV 레이저 선택 산화 논문, ACS Applied Electronic Materials 게재", en: "Paper on area-selective UV laser oxidation of WSe<sub>2</sub> published in ACS Applied Electronic Materials" },
      text: { ko: "WSe<sub>2</sub>는 p형 트랜지스터의 채널 소재로 주목받지만 금속과의 접촉저항이 높아 성능이 제한됩니다. 이 연구에서는 325 nm UV 레이저로 금속 접촉 부근만 산화해 WO<sub>x</sub>를 만들고, 그 도핑 효과로 정공 주입을 개선했습니다. 채널의 결정성을 유지하면서 접촉저항을 약 1만분의 1로 낮췄고, 소자 하나로 다섯 가지 논리 연산을 구현했습니다.",
        en: "WSe<sub>2</sub> is a promising channel material for p-type transistors, but high contact resistance at the metal interface limits its performance. We used a 325 nm UV laser to oxidize only the regions near the metal contacts, and the resulting WO<sub>x</sub> improved hole injection through local p-type doping. Contact resistance fell by nearly four orders of magnitude without degrading the crystallinity of the channel, and a single device performed five logic operations." },
      photos: ["shared/img/news-lee2026-toc.webp", "shared/img/news-lee2026-page.webp"], doi: "10.1021/acsaelm.6c00671" },
    { id: "ecs-2026-invited", when: "2026.05", title: { ko: "이동렬 교수, 249th ECS Meeting 초청 연사 선정", en: "Dongryul Lee invited to speak at the 249th ECS Meeting" },
      text: { ko: "이동렬 교수가 2026년 5월 27일 미국 시애틀에서 열린 249th ECS Meeting의 초청 연사로 선정되었습니다. 강연 주제는 플라즈마와 레이저를 이용한 센서 표면 처리입니다. 원격 SF<sub>6</sub> 플라즈마로 탄소나노튜브 효소 센서의 감도를 높인 연구와, 이를 2차원 반도체 pH 센서로 확장한 결과를 다룹니다.",
        en: "Dongryul Lee was selected as an invited speaker at the 249th ECS Meeting in Seattle, with a talk scheduled for 27 May 2026. The talk covers plasma and laser surface treatments for sensors. It describes how remote SF<sub>6</sub> plasma raised the sensitivity of carbon nanotube enzyme sensors, and how the approach extends to pH sensors based on 2D semiconductors." },
      photos: ["shared/img/news-ecs249.webp", "shared/img/a-research-surfaces-2.jpg"], link: "https://doi.org/10.1149/ma2026-01341593mtgabs", linkText: { ko: "ECS Meeting Abstracts MA2026-01, 1593 (2026)", en: "ECS Meeting Abstracts MA2026-01, 1593 (2026)" } },
    { id: "patent-10-2945541", when: "2026.03", title: { ko: "불소 도핑 탄소-효소 복합체 특허 등록", en: "Patent registered: fluorine-doped carbon–enzyme composite" },
      text: { ko: "효소 센서의 감도를 높이려면 전극에 효소를 많이 고정하면서 전기화학 반응도 원활해야 합니다. 이 특허는 원격 SF<sub>6</sub> 플라즈마로 탄소나노튜브 표면을 불소로 개질한 뒤 효소를 흡착시키는 방법을 다룹니다. 60분 처리한 시료의 효소 로딩량은 처리하지 않은 시료의 5.3배였습니다.",
        en: "A sensitive enzyme sensor needs an electrode that holds a large amount of enzyme while keeping the electrochemical reaction efficient. This patent covers a method that fluorinates the surface of carbon nanotubes with remote SF<sub>6</sub> plasma and then adsorbs the enzyme. After 60 min of treatment, enzyme loading was 5.3 times that of untreated nanotubes." },
      photos: ["shared/img/news-pat2945541-1.webp", "shared/img/news-pat2945541-2.webp"], link: "https://doi.org/10.8080/1020230010408", linkText: { ko: "등록특허 10-2945541", en: "Korean Patent 10-2945541" } },
    { id: "patent-10-2888829", when: "2025.11", title: { ko: "접촉 저항이 감소된 트랜지스터 특허 등록", en: "Patent registered: transistor with reduced contact resistance" },
      text: { ko: "2차원 반도체는 윗면에만 금속을 붙이면 접촉저항이 높아집니다. 이 특허는 접촉 영역에 홀을 식각해 반도체의 측면까지 금속과 닿게 하는 트랜지스터 구조를 다룹니다. WSe<sub>2</sub> 소자에서 홀의 면적을 조절해 접촉저항을 796 kΩ·µm에서 2.97 kΩ·µm로 낮췄습니다.",
        en: "Contact resistance is high when metal touches only the top surface of a 2D semiconductor. This patent covers a transistor in which holes are etched into the contact regions so that the metal also touches the edges of the semiconductor. In WSe<sub>2</sub> devices, adjusting the hole area lowered contact resistance from 796 to 2.97 kΩ·µm." },
      photos: ["shared/img/news-pat2888829-1.webp", "shared/img/news-pat2888829-2.webp"], link: "https://doi.org/10.8080/1020240077665", linkText: { ko: "등록특허 10-2888829", en: "Korean Patent 10-2888829" } },
    { id: "patent-10-2865317", when: "2025.09", title: { ko: "2차원 물질의 원자층 단위 식각 특허 등록", en: "Patent registered: atomic-layer etching of 2D materials" },
      text: { ko: "2차원 물질은 두께에 따라 밴드갭이 달라지므로 원하는 층수만큼 정확히 식각하는 기술이 필요합니다. 이 특허는 불소 계열 가스를 표면에 흡착시킨 뒤 이온 충격을 가하는 과정을 반복하는 건식 식각 방법을 다룹니다. 한 번에 1~2층씩 고르게 식각해 두께를 원자층 단위로 조절합니다.",
        en: "The band gap of a 2D material depends on its thickness, so devices need etching that stops at a chosen number of layers. This patent covers a dry etching method that repeats two steps: adsorbing a fluorine-based gas on the surface, then applying ion bombardment. Each cycle removes one to two layers evenly, which allows thickness control at the atomic-layer level." },
      photos: ["shared/img/news-pat2865317-1.webp", "shared/img/news-pat2865317-2.webp"], link: "https://doi.org/10.8080/1020230163678", linkText: { ko: "등록특허 10-2865317", en: "Korean Patent 10-2865317" } },
    { id: "patent-10-2832445", when: "2025.07", title: { ko: "에지 컨택 트랜지스터의 자기정렬 제조방법 특허 등록", en: "Patent registered: self-aligned fabrication of edge-contact transistors" },
      text: { ko: "에지 컨택은 2차원 반도체의 측면에 전극을 연결해 접촉 특성을 개선하는 구조입니다. 이 특허는 게이트 스페이서를 식각 마스크로 사용해 채널과 전극의 위치를 자동으로 맞추는 제조방법을 다룹니다. 자기정렬 방식이어서 소자를 더 작게 만드는 데 유리합니다.",
        en: "An edge contact connects the electrode to the side of a 2D semiconductor to improve contact properties. This patent covers a fabrication method that uses the gate spacer as an etch mask, so the channel and electrodes align automatically. The self-aligned process helps scale the device down." },
      photos: ["shared/img/news-pat2832445-1.webp", "shared/img/news-pat2832445-2.webp", "shared/img/news-pat2832445-3.webp"], link: "https://doi.org/10.8080/1020230144130", linkText: { ko: "등록특허 10-2832445", en: "Korean Patent 10-2832445" } },
    { id: "jmcc-cover", when: "2025.06", title: { ko: "β-Ga<sub>2</sub>O<sub>3</sub> 무열처리 오믹 접촉 논문, Journal of Materials Chemistry C Front cover 선정", en: "Annealing-free Ohmic contact to β-Ga<sub>2</sub>O<sub>3</sub> on the Front cover of Journal of Materials Chemistry C" },
      text: { ko: "β-Ga<sub>2</sub>O<sub>3</sub>에 오믹 접촉을 만들 때는 보통 고온 열처리를 하지만, 이 과정에서 금속과 계면이 손상될 수 있습니다. 이 연구에서는 접촉 영역을 상온에서 N<sub>2</sub> 플라즈마로 처리해 열처리 없이 오믹 접촉을 형성했습니다. β-Ga<sub>2</sub>O<sub>3</sub>의 결정성을 유지하면서 이동도 76 cm<sup>2</sup>/V·s와 온·오프 전류비 1.7 × 10<sup>10</sup>을 얻었습니다.",
        en: "Ohmic contacts to β-Ga<sub>2</sub>O<sub>3</sub> usually need high-temperature annealing, which can damage the metal and the interface. We treated the contact area with N<sub>2</sub> plasma at room temperature and formed Ohmic contacts without annealing. The crystallinity of β-Ga<sub>2</sub>O<sub>3</sub> was preserved, with a mobility of 76 cm<sup>2</sup>/V·s and an on/off current ratio of 1.7 × 10<sup>10</sup>." },
      photos: ["shared/img/cover-jmcc-2025.jpg", "shared/img/news-kim2025-fig.webp", "shared/img/news-kim2025-page.webp"], doi: "10.1039/D5TC00129C" },
    { id: "wse2-mixed-contact", when: "2025.04", title: { ko: "WSe<sub>2</sub> 혼합차원 접촉 구조 논문, ACS Applied Materials & Interfaces 게재", en: "Paper on mixed-dimensional contacts to WSe<sub>2</sub> published in ACS Applied Materials & Interfaces" },
      text: { ko: "WSe<sub>2</sub> 트랜지스터는 금속 접촉에서 페르미 준위가 고정되어 접촉저항이 높아지기 쉽습니다. 이 연구에서는 반도체의 측면에 닿는 1차원 접촉과 윗면에 닿는 2차원 접촉을 결합하고, 두 접촉의 비율을 최적화했습니다. 그 결과 정공 이동도 171 cm<sup>2</sup>/V·s, 접촉저항 2.97 kΩ·µm를 얻었습니다.",
        en: "Fermi-level pinning at the metal contacts tends to raise contact resistance in WSe<sub>2</sub> transistors. We combined one-dimensional contacts at the semiconductor edge with two-dimensional contacts on its surface and optimized the ratio between them. The devices reached a hole mobility of 171 cm<sup>2</sup>/V·s and a contact resistance of 2.97 kΩ·µm." },
      photos: ["shared/img/news-lee2025-toc.webp", "shared/img/news-lee2025-page.webp"], doi: "10.1021/acsami.5c02995" },
    { id: "ws2-ambipolar", when: "2024.09", title: { ko: "WS<sub>2</sub> 원격 p형 도핑 논문, ACS Applied Electronic Materials 게재", en: "Paper on remote p-doping of WS<sub>2</sub> published in ACS Applied Electronic Materials" },
      text: { ko: "WS<sub>2</sub>는 결함 때문에 주로 n형으로 동작해, 전자와 정공을 모두 쓰는 양극성 소자로 만들기 어렵습니다. 이 연구에서는 WS<sub>2</sub> 위에 WSe<sub>2</sub> 분리층과 WO<sub>x</sub> 도핑층을 두어, 채널에 직접 닿지 않고 정공을 도핑했습니다. 그 결과 정공 이동도 267 cm<sup>2</sup>/V·s, 전자 이동도 13.6 cm<sup>2</sup>/V·s인 양극성 트랜지스터를 구현했습니다.",
        en: "Defects make WS<sub>2</sub> mainly n-type, so it is difficult to build ambipolar devices that use both electrons and holes. We placed a WSe<sub>2</sub> separation layer and a WO<sub>x</sub> doping layer on WS<sub>2</sub> to dope holes without direct contact with the channel. The resulting ambipolar transistor showed mobilities of 267 cm<sup>2</sup>/V·s for holes and 13.6 cm<sup>2</sup>/V·s for electrons." },
      photos: ["shared/img/news-bae2024-toc.webp", "shared/img/news-bae2024-page.webp"], doi: "10.1021/acsaelm.4c01307" },
    { id: "saec-edge-contact", when: "2024.08", title: { ko: "2차원 반도체 자기정렬 에지 컨택 공정 논문, ACS Nano 게재", en: "Paper on a self-aligned edge contact process for 2D semiconductors published in ACS Nano" },
      text: { ko: "2차원 반도체의 측면에 전극을 연결하는 에지 컨택은 접촉 특성을 개선할 수 있지만, 보통 접촉 위치를 정하는 노광 공정이 더 필요합니다. 이 연구에서는 h-BN 게이트 스페이서를 식각 마스크로 사용해 추가 노광 없이 에지 컨택을 형성했습니다. WS<sub>2</sub> 트랜지스터에서 최대 이동도 120 cm<sup>2</sup>/V·s, 온·오프 전류비 약 10<sup>8</sup>을 얻었습니다.",
        en: "Edge contacts, which connect electrodes to the side of a 2D semiconductor, can improve contact properties but usually require an extra lithography step to define the contact region. We used an h-BN gate spacer as the etch mask and formed edge contacts without additional lithography. The WS<sub>2</sub> transistors showed a mobility of up to 120 cm<sup>2</sup>/V·s and an on/off current ratio of about 10<sup>8</sup>." },
      photos: ["shared/img/news-ko2024-toc.webp", "shared/img/news-ko2024-page.webp"], doi: "10.1021/acsnano.4c06159" },
    { id: "jacsau-cover", when: "2024.03", title: { ko: "전기장을 이용한 나노입자 응집 논문, JACS Au Cover 선정", en: "Paper on electric field-assisted nanoparticle agglomeration on the Cover of JACS Au" },
      text: { ko: "반도체 공정용 약품에 남은 수 나노미터 크기의 입자는 기존 여과나 증류로 제거하기 어렵습니다. 이 연구에서는 교류 전기장으로 실리콘과 실리케이트 나노입자를 응집시켜 제거하기 쉬운 크기로 키웠습니다. 4 nm보다 작던 입자가 실리케이트는 87 nm 이상, 실리콘은 130 nm까지 커졌습니다.",
        en: "Particles only a few nanometers in size are hard to remove from semiconductor process chemicals by conventional filtration or distillation. We used an alternating electric field to agglomerate silicon and silicate nanoparticles into sizes that are easier to remove. Particles smaller than 4 nm grew to more than 87 nm for silicate and to 130 nm for silicon." },
      photos: ["shared/img/cover-jacsau-2024.jpg", "shared/img/news-jacsau-toc.webp", "shared/img/news-jacsau-page.webp"], doi: "10.1021/jacsau.3c00765" },
    { id: "bp-cortisol", when: "2024.02", title: { ko: "흑린 기반 코르티솔 센서 논문, ACS Applied Materials & Interfaces 게재", en: "Paper on a black phosphorus cortisol sensor published in ACS Applied Materials & Interfaces" },
      text: { ko: "스트레스 호르몬인 코르티솔을 침에서 반복 측정하려면 감도가 높고 다시 쓸 수 있는 센서가 필요합니다. 이 연구에서는 잡음이 적은 흑린 트랜지스터에 항체를 붙인 자성 입자를 결합했습니다. 1 aM 농도의 코르티솔까지 실시간으로 검출했고, 자성 입자를 교체해 칩 하나를 최대 8회 사용했습니다.",
        en: "Repeated measurement of cortisol, a stress hormone, in saliva requires a sensor that is both sensitive and reusable. We combined a low-noise black phosphorus transistor with antibody-functionalized magnetic particles. The sensor detected cortisol down to 1 aM in real time, and replacing the magnetic particles allowed one chip to be used up to eight times." },
      photos: ["shared/img/news-lee2024-toc.webp"], doi: "10.1021/acsami.3c18605" }
  ],

  board: {
    posts: "https://raw.githubusercontent.com/nestlab-jbnu/nestlab-jbnu.github.io/posts/posts.json",
    write: "https://github.com/nestlab-jbnu/nestlab-jbnu.github.io/issues/new"
  },


  covers: [
    { img: "shared/img/cover-jmcc-2025.jpg", journal: "Journal of Materials Chemistry C", issue: "Vol. 13, No. 21 (2025)", doi: "10.1039/D5TC00129C" },
    { img: "shared/img/cover-jacsau-2024.jpg", journal: "JACS Au", issue: "Vol. 4, No. 3 (2024)", doi: "10.1021/jacsau.3c00765" }
  ],

  english: {
    "전북대학교 공대 6호관 117호": "Room 117, Engineering Building 6, Jeonbuk National University",
    "차세대 반도체 소재": "Next-generation semiconductors",
    "2D 소재: WSe<sub>2</sub>, h-BN\n와이드밴드갭 소재: β-Ga<sub>2</sub>O<sub>3</sub>": "2D: WSe<sub>2</sub>, h-BN\nWide-bandgap: β-Ga<sub>2</sub>O<sub>3</sub>",
    "웨이퍼 노광": "Lithography",
    "빛으로 웨이퍼에 회로 모양을 옮깁니다.": "Light transfers the circuit pattern to the wafer.",
    "플라즈마 식각": "Plasma etching",
    "플라즈마로 필요한 부분만 깎아 냅니다.": "Plasma removes material only where it is needed.",
    "소자와 특성 평가": "Devices and characterization",
    "전자소자를 만들고 전기적 특성과 표면을 분석합니다.": "We build electronic devices and analyze their electrical and surface properties.",
    "첨단 반도체 공정의 다양한 소재 응용": "Advanced semiconductor processes for diverse materials",
    "바이오, 고분자 등 여러 소재에 반도체 공정을 응용합니다.": "We apply semiconductor processes to biological, polymer, and other materials.",
    "차세대 반도체 소재를 발굴하고, DRAM과 논리 소자의 고집적화에 필요한 공정과 소자 구조를 개발합니다.": "We explore next-generation semiconductor materials and develop the processes and device structures needed to scale DRAM and logic devices.",
    "NEST Lab은 차세대 반도체 소재를 발굴하고, 다양한 소재의 표면과 계면 특성을 분석합니다. 표면 처리와 공정 조건이 소재의 물성을 어떻게 바꾸고, 그 변화가 소자의 전기적 특성에 어떤 영향을 미치는지 연구합니다. 이를 바탕으로 DRAM과 논리 소자의 고집적화에 필요한 공정과 소자 구조를 개발합니다.": "NEST Lab explores next-generation semiconductor materials and analyzes the surface and interface properties of a wide range of materials. We study how surface treatments and process conditions change material properties, and how those changes affect the electrical characteristics of devices. Building on this, we develop the processes and device structures needed to scale DRAM and logic devices.",
    "이러한 연구를 통해 반도체 설비의 작동 원리를 이해하고, 공정 설계부터 소자 제작과 성능 평가까지 수행할 수 있는 인재를 양성합니다.": "Through this research, we train students who understand how semiconductor equipment works and can carry a project from process design to device fabrication and performance evaluation.",
    "차세대 반도체 소재 개발 및 특성 분석": "Next-generation semiconductor materials and characterization",
    "논리·메모리(DRAM) 소자 구조 개발": "Logic and memory (DRAM) device structures",
    "각종 소재 표면 물성 분석": "Surface properties of materials",
    "차세대 반도체 소재를 발굴하고, 표면 처리와 공정 조건이 소재의 물성을 어떻게 바꾸는지 연구합니다.": "We explore next-generation semiconductor materials and study how surface treatments and process conditions change their properties.",
    "DRAM과 논리 소자의 고집적화에 필요한 공정과 소자 구조를 개발합니다.": "We develop the processes and device structures needed to scale DRAM and logic devices.",
    "다양한 소재의 표면과 계면 특성을 분석하고, 그 변화가 소자의 전기적 특성에 어떤 영향을 미치는지 연구합니다.": "We analyze the surfaces and interfaces of a wide range of materials and study how they affect the electrical characteristics of devices.",
    "β-Ga<sub>2</sub>O<sub>3</sub> 표면을 N<sub>2</sub> 플라즈마로 처리해 열처리 없이 형성한 오믹 접촉": "Ohmic contact to β-Ga<sub>2</sub>O<sub>3</sub> formed without annealing, by N<sub>2</sub> plasma treatment",
    "전극 아래의 도핑은 유지하고 채널만 선택적으로 식각한 리세스 채널 WSe<sub>2</sub> 트랜지스터": "Recessed-channel WSe<sub>2</sub> transistor: only the channel is thinned, and the doping under the electrodes is kept",
    "UV 레이저로 접촉 옆 WSe<sub>2</sub> 표면만 선택적으로 산화하는 공정": "UV laser process that oxidizes only the WSe<sub>2</sub> surface next to the contacts",
    "열처리 없이 형성한 β-Ga<sub>2</sub>O<sub>3</sub> 오믹 접촉": "Annealing-free Ohmic contact to β-Ga<sub>2</sub>O<sub>3</sub>",
    "전극 접촉 영역을 N<sub>2</sub> 플라즈마로 처리해, 열처리 없이 오믹 접촉을 형성했습니다. 플라즈마를 쓰면서도 결정성을 유지했습니다.": "Treating the contact area with N<sub>2</sub> plasma gave an Ohmic contact without annealing, while keeping the crystallinity.",
    "이동도 76 cm<sup>2</sup>/V·s": "Mobility of 76 cm<sup>2</sup>/V·s",
    "전류 온·오프 비 1.7 × 10<sup>10</sup>": "On/off ratio of 1.7 × 10<sup>10</sup>",
    "코발트 위에 직접 성장한 다층 그래핀": "Multilayer graphene grown directly on cobalt",
    "코발트 박막에 탄소 이온을 주입하고 열처리해, 별도의 전사 공정 없이 표면에 다층 그래핀을 형성했습니다. 반도체 배선 공정에 맞춘 저온 합성법입니다.": "Implanting carbon ions into a cobalt film and annealing it formed multilayer graphene on the surface without a transfer step. The low temperature suits back-end-of-line processing.",
    "500 °C, 5분 열처리에서 두께 약 3 nm": "About 3 nm thick after annealing at 500 °C for 5 min",
    "채널만 층 단위로 식각한 리세스 구조": "Recessed channel, etched a few layers at a time",
    "WSe<sub>2</sub> 표면을 산화한 뒤 산화층만 선택적으로 식각하는 과정을 반복해, 전극 아래의 도핑은 유지하고 채널 두께만 줄였습니다.": "Repeating surface oxidation and selective removal of the oxide thinned only the WSe<sub>2</sub> channel and kept the doping under the electrodes.",
    "한 번에 약 2 nm(2–3층) 식각": "About 2 nm (2–3 layers) per cycle",
    "이동도 184–196 cm<sup>2</sup>/V·s": "Mobility of 184–196 cm<sup>2</sup>/V·s",
    "추가 노광 없이 형성한 모서리 접촉": "Edge contacts without extra lithography",
    "게이트와 h-BN 스페이서를 식각 마스크로 써서 채널의 모서리를 노출시키고, 그 위치에 전극을 증착했습니다. 전극 금속에 따라 n형과 p형을 선택할 수 있습니다.": "The gate and h-BN spacers serve as the etch mask that exposes the channel edges, where the electrodes are formed. The contact metal sets n-type or p-type operation.",
    "WS<sub>2</sub> 소자 이동도 97 cm<sup>2</sup>/V·s (백게이트)": "WS<sub>2</sub> device mobility of 97 cm<sup>2</sup>/V·s (back gate)",
    "전류 온·오프 비 약 10<sup>8</sup> (백게이트)": "On/off ratio of about 10<sup>8</sup> (back gate)",
    "원하는 영역만 선택적으로 산화하는 UV 레이저 공정": "UV laser oxidation only where it is needed",
    "325 nm 레이저로 접촉 옆 WSe<sub>2</sub> 표면만 산화해 정공 주입을 개선했습니다. 채널의 결정성은 유지했습니다.": "A 325 nm laser oxidized only the WSe<sub>2</sub> surface next to the contacts, which improved hole injection while keeping the channel crystalline.",
    "접촉저항 약 1만분의 1로 감소": "Contact resistance reduced by about four orders of magnitude",
    "전류 온·오프 비 10<sup>7</sup>": "On/off ratio of 10<sup>7</sup>",
    "손상을 줄인 탄소나노튜브 표면 처리": "Low-damage surface treatment of carbon nanotubes",
    "원격(remote) SF<sub>6</sub> 플라즈마로 탄소나노튜브 표면을 불소화하고, 효소를 흡착시켜 포도당 센서를 제작했습니다.": "Remote SF<sub>6</sub> plasma fluorinated the nanotube surface, and enzymes were then adsorbed to make a glucose sensor.",
    "60분 처리에서 물 접촉각 149.7° → 156.7°": "Water contact angle from 149.7° to 156.7° after 60 min",
    "60분 처리에서 센서 감도 9.5 → 32.3 µA·mM<sup>−1</sup>·cm<sup>−2</sup>": "Sensor sensitivity from 9.5 to 32.3 µA·mM<sup>−1</sup>·cm<sup>−2</sup> after 60 min",
    "전북대학교 화학공학부 조교수": "Assistant Professor, School of Chemical Engineering, Jeonbuk National University",
    "2026.12 – 현재": "2026.12 – present",
    "서울대학교 화학생물공학부 박사후연구원": "Postdoctoral Researcher, School of Chemical and Biological Engineering, Seoul National University",
    "삼성전자 메모리사업부": "Staff Engineer, Memory Business, Samsung Electronics",
    "고려대학교 화공생명공학과 박사 (석박사 통합과정)": "Ph.D., Chemical and Biological Engineering, Korea University (integrated M.S./Ph.D.)",
    "지도교수 김지현. 학위논문: Development of low-dimensional semiconductor field-effect transistor fabrication process and its electronic device applications": "Advisor: Jihyun Kim. Thesis: Development of low-dimensional semiconductor field-effect transistor fabrication process and its electronic device applications",
    "고려대학교 화공생명공학과 학사": "B.S., Chemical and Biological Engineering, Korea University",
    "우수 구두 발표상": "Outstanding Oral Presentation Award",
    "한국화학공학회 2022년도 가을 총회 및 학술대회": "Korean Institute of Chemical Engineers, Fall Meeting 2022",
    "우수논문상": "Outstanding Paper Award",
    "고려대학교 대학원": "Graduate School, Korea University",
    "논문상": "Paper Award",
    "제4회 한국LED·광전자학회 학술대회": "4th Conference of the Korean Society of LED and Optoelectronics",
    "3·1장학금": "3·1 Scholarship",
    "(재)3·1문화재단": "3·1 Cultural Foundation",
    "불소 도핑 탄소-효소 복합체 및 이의 제조방법": "Fluorine-doped carbon–enzyme composite and method for preparing the same",
    "등록 10-2945541. 김중배, 김지현, 김수진, 이동렬": "KR 10-2945541. Jungbae Kim, Jihyun Kim, Sujin Kim, Dongryul Lee",
    "접촉 저항이 감소된 트랜지스터 및 그 제조 방법": "Transistor with reduced contact resistance and method for manufacturing the same",
    "등록 10-2888829. 김지현, 이승윤, 이동렬": "KR 10-2888829. Jihyun Kim, Seungyun Lee, Dongryul Lee",
    "건식 식각을 이용한 2차원 물질의 원자층 단위 식각 방법": "Atomic-layer etching of two-dimensional materials by dry etching",
    "등록 10-2865317. 김지현, 이동렬": "KR 10-2865317. Jihyun Kim, Dongryul Lee",
    "에지컨택 구조의 전계효과트랜지스터 자기정렬 제조방법": "Self-aligned fabrication of field-effect transistors with edge contacts",
    "등록 10-2832445. 고석진, 김지현, 이동렬": "KR 10-2832445. Seokjin Ko, Jihyun Kim, Dongryul Lee",
    "함께할 학생을 찾습니다": "We are looking for students to join us",
    "메모리 반도체와 로직 소자의 공정·소재·특성 분석에 관심이 있고, 반도체 선단공정의 기초 원리를 함께 탐구하고 싶은 학생을 언제든 환영합니다.": "We always welcome students who are interested in the processes, materials, and characterization of memory and logic devices and who want to explore the fundamentals of advanced semiconductor processing with us.",
    "학계·연구기관·기업 등 졸업 후 희망하는 진로와 관계없이 지원할 수 있습니다": "Open to all, whether you plan a career in academia, a research institute, or industry",
    "학부연구생": "Undergraduate researchers",
    "학부 3학년 이상": "Third-year undergraduates and above",
    "석사과정": "M.S. students",
    "석박사통합과정": "Integrated M.S./Ph.D. students",
    "학부 졸업예정자 또는 졸업자 중 진학 희망자": "Those who hold or are about to receive a bachelor's degree and plan to enter graduate school",
    "박사과정": "Ph.D. students",
    "석사 졸업예정자 또는 석사학위 소지자 중 진학 희망자": "Those who hold or are about to receive a master's degree and plan to enter a doctoral program",
    "연구실 호실": "Office",
    "이메일": "Email",
    "전화": "Tel"
  },

  publications: [
    { year: 2026, role: "corr", title: "Area-Selective UV Laser-Assisted Oxidation for Efficient Hole Injection in WSe<sub>2</sub> FETs and Its Application to Multifunctional Logic Operations", authors: "Youngmin Lee, Sanghyun Moon, Seokjin Ko, Donggyu Lee, Seongyun Yang, Woong Choi, Jihyun Kim*, Dongryul Lee*", journal: "ACS Applied Electronic Materials", ref: "8, 5464–5471", doi: "10.1021/acsaelm.6c00671" },
    { year: 2025, role: "corr", title: "Annealing-free Ohmic contact of β-Ga<sub>2</sub>O<sub>3</sub> via nitrogen plasma treatment", authors: "Junghun Kim, Hyoung Woo Kim, Woong Choi, Jihyun Kim, Dongryul Lee*", journal: "Journal of Materials Chemistry C", ref: "13, 10561–10566", doi: "10.1039/D5TC00129C", note: "Front cover" },
    { year: 2025, role: "first", title: "Mixed-Dimensional Contact Architecture to WSe<sub>2</sub> for Efficient Hole Injection", authors: "Seungyun Lee‡, Dongryul Lee‡, Donggyu Lee, Jehwan Park, Jihyun Kim*", journal: "ACS Applied Materials & Interfaces", ref: "17, 25500–25506", doi: "10.1021/acsami.5c02995" },
    { year: 2024, role: "first", title: "Self-Aligned Edge Contact Process for Fabricating High-Performance Transition-Metal Dichalcogenide Field-Effect Transistors", authors: "Seokjin Ko‡, Dongryul Lee‡, Jeongmin Kim, Chang-Koo Kim, Jihyun Kim*", journal: "ACS Nano", ref: "18, 25009–25017", doi: "10.1021/acsnano.4c06159" },
    { year: 2024, role: "first", title: "Achieving Ambipolar Transport Characteristics in the n-WS<sub>2</sub> Channel via Remote p-Doping and its Enhancement-Mode Ambipolar Field-Effect Transistor Operation", authors: "Joonyup Bae‡, Dongryul Lee‡, Jihyun Kim*", journal: "ACS Applied Electronic Materials", ref: "6, 7416–7423", doi: "10.1021/acsaelm.4c01307" },
    { year: 2024, role: "first", title: "Electric Field-Assisted Agglomeration of Trace Nanoparticle Impurities for Ultrahigh Purity Chemicals", authors: "Dongryul Lee‡, Donggyu Lee‡, Sungjune Lee, Hee Jeong Park, Kuk Nam Han, Sam-Jong Choi, Yun Ho Kim*, Jihyun Kim*", journal: "JACS Au", ref: "4, 1031–1038", doi: "10.1021/jacsau.3c00765", note: "Cover" },
    { year: 2024, role: "", title: "Black Phosphorus-Based Reusable Biosensor Platforms for the Ultrasensitive Detection of Cortisol in Saliva", authors: "Sang-Eun Lee, Yoonji Choi, Yuhyeon Oh, Dongryul Lee, Jihyun Kim*, Seunghun Hong*", journal: "ACS Applied Materials & Interfaces", ref: "16, 11305–11314", doi: "10.1021/acsami.3c18605" },
    { year: 2023, role: "first", title: "Damage-free remote SF<sub>6</sub> plasma-treated CNTs for facile fabrication of electrochemical enzyme biosensors", authors: "Sujin Kim‡, Dongryul Lee‡, Kyungmin Ahn, Jihyun Kim*, Jungbae Kim*", journal: "Applied Surface Science", ref: "628, 157386", doi: "10.1016/j.apsusc.2023.157386" },
    { year: 2023, role: "", title: "Photo-enhanced metal-assisted chemical etching of α-gallium oxide grown by halide vapor-phase epitaxy on a sapphire substrate and its applications", authors: "Woong Choi, Dae-Woo Jeon, Ji-Hyeon Park, Dongryul Lee, Soobeen Lee, Kwang Hyeon Baik, Jihyun Kim*", journal: "Materials Advances", ref: "4, 4520–4527", doi: "10.1039/d3ma00424d" },
    { year: 2023, role: "first", title: "Self-Aligned Contact Doping of WSe<sub>2</sub> Metal–Insulator–Semiconductor Field-Effect Transistors Using Hydrogen Silsesquioxane", authors: "HoHyun Im‡, Dongryul Lee‡, Geonyeop Lee, Hong-Yeol Kim*, Jihyun Kim*", journal: "ACS Applied Electronic Materials", ref: "5, 2394–2400", doi: "10.1021/acsaelm.3c00211" },
    { year: 2022, role: "first", title: "Recessed-Channel WSe<sub>2</sub> Field-Effect Transistor via Self-Terminated Doping and Layer-by-Layer Etching", authors: "Dongryul Lee‡, Yongha Choi‡, Junghun Kim, Jihyun Kim*", journal: "ACS Nano", ref: "16, 8484–8492", doi: "10.1021/acsnano.2c03402" },
    { year: 2022, role: "first", title: "Normally Off WSe<sub>2</sub> Nanosheet-Based Field-Effect Transistors with Self-Aligned Contact Doping", authors: "Dongryul Lee, Jin Yong An, Chul-Ho Lee, Ki Wan Bong, Jihyun Kim*", journal: "ACS Applied Nano Materials", ref: "5, 18462–18468", doi: "10.1021/acsanm.2c04283" },
    { year: 2022, role: "", title: "Capacitance–voltage characteristics of Pt/hBN/WSe<sub>2</sub> metal–insulator–semiconductor capacitor doped by charge-transfer process", authors: "HoHyun Im, Geonyeop Lee, Hyunik Park, Dongryul Lee, Jihyun Kim*", journal: "Applied Physics Letters", ref: "120, 023102", doi: "10.1063/5.0075162" },
    { year: 2020, role: "first", title: "Ultra-Wide Bandgap β-Ga<sub>2</sub>O<sub>3</sub> Heterojunction Field-Effect Transistor Using p-Type 4H-SiC Gate for Efficient Thermal Management", authors: "Dongryul Lee, Hyoung Woo Kim, Janghyuk Kim, Jeong Hyun Moon, Geonyeop Lee, Jihyun Kim*", journal: "ECS Journal of Solid State Science and Technology", ref: "9, 065006", doi: "10.1149/2162-8777/aba406" },
    { year: 2020, role: "", title: "BEOL-compatible synthesis of multi-layer graphene by carbon ion implantation on cobalt thin films", authors: "Janghyuk Kim, Hong-Yeol Kim*, Dongryul Lee, Sungjoo An, Jihyun Kim*", journal: "Applied Surface Science", ref: "524, 146537", doi: "10.1016/j.apsusc.2020.146537" },
    { year: 2019, role: "first", title: "High-energy proton irradiation damage on two-dimensional hexagonal boron nitride", authors: "Dongryul Lee‡, Sanghyuk Yoo‡, Jinho Bae, Hyunik Park, Keonwook Kang, Jihyun Kim*", journal: "RSC Advances", ref: "9, 18326–18332", doi: "10.1039/c9ra03121a" }
  ]
};
