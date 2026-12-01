import { LayerPopup, ProjectDetail } from "@/component";

import Img01 from "@/assets/img/popup/yonsei_001.webp";

const projectData = {
  period: "2024.09 – 2024.11",
  type: "반응형 웹",
  stack: ["Pug", "SCSS", "jQuery", "Swiper", "Git", "Figma"],
  images: [{ src: Img01, alt: "연세소식 아카데미아 화면" }],
  stats: [
    { tit: "퍼블리싱", value: "단독 수행", unit: "100%" },
    { tit: "작업 분량", value: "28p", unit: "국문 · 영문 · 메일" },
  ],
  awards: ["2025 웹어워드 웹진분야 대상"],
  sections: [
    {
      tit: "ROLE",
      txt: [
        "연세대학교의 교내 소식과 콘텐츠를 전하는 공식 웹진입니다.",
        <strong key="role">
          별도의 퍼블리싱 PL 없이 PM과 직접 소통하며, 퍼블리싱 전 과정을
          단독으로 수행하였습니다.
        </strong>,
      ],
    },
    {
      tit: "CHALLENGE & SOLUTION",
      subTit: "주요 과제 및 해결 과정",
      txt: [
        <>
          포스코FLOW에서 겪은 반복 수정 문제를 줄이기 위해{" "}
          <strong>
            Pug·Gulp를 도입하고 직접 세팅하여 공통 레이아웃과 컴포넌트를 구조화
          </strong>
          하였습니다.
        </>,
        <>
          고객사는 잡지 형태의 다양한 레이아웃을 요구하였으며, 카테고리별로
          상이한 레이아웃과 인터랙션 구현이 필요하였습니다. 이에 대응하기 위해{" "}
          <strong>Masonry 레이아웃 등 여러 구현 방식을 사전에 테스트</strong>
          하고 공유하여 각 화면의 특성에 적합한 방식을 적용하였습니다.
        </>,
        <>
          레이아웃 종류가 많았던 만큼 화면이 무거워지지 않도록{" "}
          <strong>CSS 기반의 인터랙션 구현을 중점적으로 고려</strong>
          하였습니다. 대표적으로 인터뷰 카테고리의 상세 페이지는 position:
          sticky를 활용하여 복잡한 스크립트 없이도 기존 상세 페이지와 차별화된
          레이아웃을 구현하였습니다.
        </>,
        <>
          퍼블리셔로서 디자인·기획팀과 직접 소통하는 과정에서 각 파트의 의견이
          엇갈리는 경우도 있었습니다. 이때{" "}
          <strong>
            테스트 화면을 준비하여 직접 시연하고, 사용자의 관점에서 대안을 제시
          </strong>
          하는 등 의견을 조율하였습니다.
        </>,
      ],
    },
    {
      tit: "INTERACTION",
      list: [
        <>
          인터뷰 상세: CSS <code>position: sticky</code>를 활용한 스크롤 연동
          레이아웃
        </>,
        "리스트 페이지 메인 비주얼: 두 개의 Swiper를 연동한 슬라이드 구현",
      ],
    },
    {
      tit: "SCOPE",
      list: [
        "메인 및 이슈포커스 서브메인",
        "카테고리별 리스트·상세: 이슈포커스, 뉴스, 아카데미아, 사람들, 뉴스레터",
        "공통 영역: 헤더, 푸터, 검색·이벤트 팝업, 검색 결과",
        "뉴스레터 메일 HTML (국문·영문), 영문 페이지",
        "Pug·Gulp 기반 퍼블리싱 환경 구축 및 공통 영역 컴포넌트화",
      ],
    },
  ],
};

export default function POP_YONSEI() {
  return (
    <LayerPopup
      title="연세소식"
      id="pop_yonsei"
      className="popup--project"
      href="https://news.yonsei.ac.kr/"
    >
      <ProjectDetail {...projectData} />
    </LayerPopup>
  );
}
