// TypeScript 인터페이스 (JSON 템플릿의 규격)
export interface Project {
  id: number;
  title: string;
  icon: string;
  imageUrl: string; // 이미지 URL 필드 추가
  description: {
    ko: string;
    en: string;
  };
  techStack: string[];
  link?: string;
  highlight?: boolean; // true면 화면에서 크게 보입니다.
}

export const projects: Project[] = [
  {
    id: 1,
    title: "NEO-NEXUS BOT",
    icon: "🤖",
    imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop", // AI/로봇 느낌의 이미지
    description: {
      ko: "트레이딩 아이디어 및 주식 지식 저장 홀로그램 봇. 초고속 데이터 스트림 연동 완료.",
      en: "Hologram bot for storing trading ideas and stock knowledge. Ultra-fast data stream integrated."
    },
    techStack: ["NEXT.JS", "VERCEL", "CLOUDFLARE"],
    link: "https://stockmemo.vercel.app/",
    highlight: true, 
  },
  {
    id: 2,
    title: "DATA-STREAM VIZ",
    icon: "📊",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop", // 데이터/네트워크 느낌
    description: {
      ko: "부동산 매물 및 중개인 정보 자동 수집 파이프라인. 실시간 데이터 시각화 모듈 탑재.",
      en: "Automated pipeline for collecting real estate and agent info. Equipped with real-time data visualization module."
    },
    techStack: ["PYTHON", "DOCKER", "EXTRACTION"],
  },
  {
    id: 3,
    title: "CYBER-ECHO WEB",
    icon: "🌐",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop", // 매트릭스/코드 느낌
    description: {
      ko: "구글 시트 코어와 연동된 모바일 친화적 감정/기억 보관소 (긍정 일기장).",
      en: "Mobile-friendly emotion and memory vault (Gratitude Journal) synced with Google Sheets core."
    },
    techStack: ["STREAMLIT", "PYTHON", "G-FORMS"],
  },
  {
    id: 4,
    title: "HOLO-SCRIPT",
    icon: "⚡",
    imageUrl: "https://images.unsplash.com/photo-1614729939124-03290b8ede76?q=80&w=800&auto=format&fit=crop", // 차트/트레이딩 느낌
    description: {
      ko: "나스닥 및 코스피 데이트레이딩 로직 자동화. TR 코드 기반의 무중단 시스템.",
      en: "Nasdaq & KOSPI day-trading logic automation. Zero-downtime system based on TR codes."
    },
    techStack: ["PYTHON", "API", "ALGO-TRADING"],
  },
  {
    id: 5,
    title: "KINETIC FORGE",
    icon: "⚙️",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop", // 서버/인프라 느낌
    description: {
      ko: "강력한 연산 처리를 위한 분산 클러스터 매니저. 서버 과부하 제어 및 자원 분배.",
      en: "Distributed cluster manager for heavy computational processing. Server overload control and resource distribution."
    },
    techStack: ["RUST", "KUBERNETES", "GCP"],
  }
];