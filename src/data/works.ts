export type WorkCategory = "Publishing" | "UI/UX";

export interface Work {
  slug: string;
  title: string;
  desc: string;
  year: number;
  category: WorkCategory;
  stack: string[];
  period: string;
  role: string;
  thumb: string;
  url?: string;
  linkNote?: string;
  overview?: string;
  images?: string[];
}

// GitHub Pages(/imhwoo/)에서도 public 폴더 이미지를 찾도록 base 경로를 붙임
const img = (name: string) => `${import.meta.env.BASE_URL}works/${name}`;

// 최신순. year(2026)는 임시값이라 실제 연도로 수정 필요
export const works: Work[] = [
  {
    slug: "hemp",
    title: "HEMP",
    desc: "대시보드",
    overview:
      "헴프 식품·단섬유 가공 현장의 수주, 생산, 재고, 설비 현황을 관리하는 MES입니다. 공정 흐름과 주요 지표를 한눈에 파악할 수 있도록 화면을 구성했습니다.",
    year: 2026,
    category: "Publishing",
    stack: ["React", "TypeScript"],
    period: "1개월",
    role: "팀 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("hemp.png"),
    images: [
      img("hemp-detail1.png"),
      img("hemp-detail2.png"),
      img("hemp-detail3.png"),
      img("hemp-detail4.png"),
    ],
    url: "",
    linkNote: "내부망 기반으로 운영되는 시스템으로 보안 및 운영 환경에 따라 외부 링크를 제공하지 않습니다. 주요 화면은 이미지로 확인하실 수 있습니다.",
  },
  {
    slug: "yujin-smrc",
    title: "유진에스엠알시",
    desc: "대시보드",
    overview:
      "자동차 내장부품 기업의 제조 현장 데이터를 모아 보는 통합 모니터링 대시보드입니다. 설비와 품질 상태를 빠르게 확인할 수 있도록 정보 위계를 정리했습니다.",
    year: 2026,
    category: "Publishing",
    stack: ["React", "TypeScript", "SCSS"],
    period: "1개월",
    role: "팀 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("yujin-smrc.png"),
    images: [
      img("yujin-smrc-detail1.png"),
      img("yujin-smrc-detail2.png"),
    ],
    url: "",
    linkNote: "내부망 기반으로 운영되는 시스템으로 보안 및 운영 환경에 따라 외부 링크를 제공하지 않습니다. 주요 화면은 이미지로 확인하실 수 있습니다.",
  },
  {
    slug: "yujin-smrc-pr",
    title: "유진에스엠알시 홍보관",
    desc: "홍보관 대시보드",
    overview:
      "홍보관 방문객에게 생산 현장을 소개하는 대시보드입니다. 대형 화면에서 멀리서도 읽히도록 수치와 그래프를 크게 배치했습니다.",
    year: 2026,
    category: "Publishing",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    period: "2개월",
    role: "팀 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("yujin-smrc-pr.png"),
    images: [
      img("yujin-smrc-pr-detail1.png"),
      img("yujin-smrc-pr-detail2.png"),
    ],
    url: "",
    linkNote: "내부망 기반으로 운영되는 시스템으로 보안 및 운영 환경에 따라 외부 링크를 제공하지 않습니다. 주요 화면은 이미지로 확인하실 수 있습니다.",
  },
  {
    slug: "nia",
    title: "NIA",
    desc: "홈페이지",
    overview:
      "AI 모델의 성능 평가 결과를 과제별로 비교하는 AI 허브 리더보드입니다. 순위와 점수를 쉽게 비교할 수 있는 표 중심의 화면을 구현했습니다.",
    year: 2025,
    category: "Publishing",
    stack: ["React", "TypeScript", "SCSS"],
    period: "1개월",
    role: "팀 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("nia.png"),
    url: "https://leaderboard.aihub.or.kr/",
  },
  {
    slug: "miryang-smartfarm",
    title: "밀양 스마트팜",
    desc: "홈페이지, DID, 키오스크",
    overview:
      "경남 밀양 스마트팜 혁신밸리의 사업과 시설을 안내하는 서비스입니다. 홈페이지부터 DID, 키오스크, 온실 현황 화면까지 사용 환경에 맞춰 제작했습니다.",
    year: 2025,
    category: "Publishing",
    stack: ["React", "TypeScript", "SCSS"],
    period: "4개월",
    role: "팀 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("miryang-smartfarm.png"),
    images: [
      img("miryang-smartfarm-did.png"),
      img("miryang-smartfarm-did-detail1.png"),
      img("miryang-smartfarm-did-detail2.png"),
      img("miryang-smartfarm-kiosk.png"),
      img("miryang-smartfarm-greenhouse-tv.png"),
    ],
    url: "https://smartfarm.gyeongnam.go.kr/",
  },
  {
    slug: "modu-corpus",
    title: "모두의 말뭉치",
    desc: "홈페이지",
    overview:
      "국립국어원이 구축한 한국어 말뭉치를 찾아보고 신청해 내려받는 서비스입니다. 방대한 자료를 쉽게 탐색할 수 있도록 목록과 상세 화면을 구성했습니다.",
    year: 2025,
    category: "Publishing",
    stack: ["JSP", "CSS", "JavaScript"],
    period: "2개월",
    role: "팀 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("modu-corpus.png"),
    url: "https://kli.korean.go.kr/?lang=ko",
  },
  {
    slug: "minimal-life",
    title: "미니멀라이프",
    desc: "홈페이지",
    overview:
      "가구 브랜드를 주제로 만든 개인 연습 사이트입니다. 여백과 제품 이미지 중심의 레이아웃을 React와 Tailwind CSS로 구현했습니다.",
    year: 2026,
    category: "Publishing",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    period: "2주",
    role: "개인 프로젝트 (연습, 퍼블리싱)",
    thumb: img("minimal-life.png"),
    url: "https://hrin1.github.io/furniture-shop/",
  },
  {
    slug: "deri",
    title: "동양경제연구원",
    desc: "기존 사이트 디자인 리뉴얼",
    overview:
      "연구기관의 기존 홈페이지를 새로 디자인한 리뉴얼 작업입니다. 기관 소개와 연구 자료를 찾기 쉽도록 메뉴와 콘텐츠 구조를 정돈했습니다.",
    year: 2025,
    category: "Publishing",
    stack: ["PHP", "그누보드"],
    period: "1개월",
    role: "1인 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("deri.png"),
    url: "http://www.deri.or.kr",
  },
  {
    slug: "bgcf",
    title: "부산광역시 글로벌도시재단",
    desc: "공공재단 기관 웹사이트",
    overview:
      "재단의 사업과 소식을 시민에게 안내하는 공공기관 홈페이지입니다. 사이트 전반의 인터랙션 개발과 서브페이지 퍼블리싱을 담당했습니다.",
    year: 2024,
    category: "Publishing",
    stack: ["PHP", "그누보드", "jQuery", "JavaScript"],
    period: "4개월",
    role: "3인 프로젝트 (홈페이지 전반 jQuery·JavaScript, 서브페이지 퍼블리싱)",
    thumb: img("bgcf.png"),
    url: "https://www.bgcf.or.kr/",
  },
  {
    slug: "scisp",
    title: "(주)SC ISP",
    desc: "기업 홍보 및 정보 제공 목적의 웹사이트",
    overview:
      "경남 김해의 금속가공 기업 SC ISP를 소개하는 홈페이지입니다. fullpage.js로 섹션 단위 스크롤을 적용해 기업 정보를 순서대로 전달했습니다.",
    year: 2024,
    category: "Publishing",
    stack: ["PHP", "fullpage.js", "그누보드"],
    period: "1개월",
    role: "1인 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("scisp.png"),
    url: "http://scisp.co.kr",
  },
];