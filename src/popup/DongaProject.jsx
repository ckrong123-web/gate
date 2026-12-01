import { LayerPopup, ProjectDetail } from "@/component";

// 동아쏘시오홀딩스 · 수석문화재단 공통 상세 내용
const projectData = {
  period: "2023.10 – 2024.01",
  type: "반응형 웹",
  stack: ["HTML", "SCSS", "jQuery", "Swiper", "GSAP", "Git", "SVN", "Figma"],
  sections: [
    {
      tit: "ROLE",
      txt: [
        "동아쏘시오홀딩스와 수석문화재단의 공식 웹사이트를 동시 구축한 프로젝트입니다.",
        <strong key="role">
          수석문화재단의 퍼블리싱 가이드 수립부터 마크업 전 과정을 단독으로
          수행하였으며, 동아쏘시오홀딩스의 서브페이지 퍼블리싱을 병행하였습니다.
        </strong>,
      ],
    },
    {
      tit: "CHALLENGE & SOLUTION",
      subTit: "주요 과제 및 해결 과정",
      txt: [
        <>
          수석문화재단 메인의 사업소개 영역은 Swiper 두 개를 연동하여, 현재
          번호와 다음 슬라이드 미리보기를 함께 보여 주는 무한 루프 형식의
          슬라이드였습니다. 반응형 환경에서 무한 루프 동작에 오류가 반복되어
          직접 스크립트를 작성하거나 여러 옵션을 변경하며 테스트를
          진행하였습니다. 이후 기획·디자인팀에 대안을 제시하고{" "}
          <strong>
            마지막 슬라이드에서 처음으로 돌아가는 방식으로 협의하여
          </strong>{" "}
          안정적으로 구현하였습니다.
        </>,
        <>
          재단 소개 페이지는 스크롤에 따른 애니메이션이 요구되었으며,{" "}
          <strong>GSAP을 활용하여 인터랙션을 구현</strong>하였습니다. (현재는
          축약된 버전으로 운영 중입니다.)
        </>,
        <>
          동아쏘시오홀딩스는 개발 파트와 직접 소통하며{" "}
          <strong>영문 페이지의 다국어 코드 매칭 작업</strong>을 수행하였습니다.
        </>,
      ],
    },
    {
      tit: "AFTER",
      list: [
        "이후 동아그룹 계열 사이트인 동아참메드 영문 사이트 및 동아HR 퍼블리싱 업무 연계 수행",
      ],
    },
    {
      tit: "SCOPE",
      list: [
        "수석문화재단: 사이트 전체 퍼블리싱",
        "동아쏘시오홀딩스: 정도경영 등 서브페이지",
        "영문 페이지 다국어 코드 매칭 작업 참여",
      ],
    },
  ],
};

// 사이트마다 다른 값(화면, 담당 비율, 수상, 링크)은 props로 받음
export default function DongaProject({
  id,
  title,
  href,
  image,
  stats,
  awards,
}) {
  return (
    <LayerPopup title={title} id={id} className="popup--project" href={href}>
      <ProjectDetail
        {...projectData}
        images={[image]}
        stats={stats}
        awards={awards}
      />
    </LayerPopup>
  );
}
