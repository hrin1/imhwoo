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
    year: 2026,
    category: "Publishing",
    stack: ["React", "TypeScript"],
    period: "1개월",
    role: "팀 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("hemp.png"),
    url: "",
  },
  {
    slug: "yujin-smrc",
    title: "유진에스엠알시",
    desc: "대시보드",
    year: 2026,
    category: "Publishing",
    stack: ["React", "TypeScript", "SCSS"],
    period: "1개월",
    role: "팀 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("yujin-smrc.png"),
    url: "",
  },
  {
    slug: "yujin-smrc-pr",
    title: "유진에스엠알시 홍보관",
    desc: "홍보관 대시보드",
    year: 2026,
    category: "Publishing",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    period: "2개월",
    role: "팀 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("yujin-smrc-pr.png"),
    url: "",
  },
  {
    slug: "nia",
    title: "NIA",
    desc: "홈페이지",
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
    year: 2025,
    category: "Publishing",
    stack: ["React", "TypeScript", "SCSS"],
    period: "4개월",
    role: "팀 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("miryang-smartfarm.png"),
    url: "https://smartfarm.gyeongnam.go.kr/",
  },
  {
    slug: "minimal-life",
    title: "미니멀라이프",
    desc: "홈페이지",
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
    year: 2024,
    category: "Publishing",
    stack: ["PHP", "fullpage.js", "그누보드"],
    period: "1개월",
    role: "1인 프로젝트 (디자인, 퍼블리싱)",
    thumb: img("scisp.png"),
    url: "http://scisp.co.kr",
  },
];