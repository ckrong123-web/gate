import { LayerPopup, ProjectDetail } from "@/component";

import Img01 from "@/assets/img/popup/posco_001.webp";

const projectData = {
  period: "2023.03 – 2023.08",
  type: "PC 웹",
  note: "내부 시스템 · 비공개",
  stack: ["HTML", "SCSS", "jQuery", "IBSheet", "Git", "Figma"],
  images: [
    {
      src: Img01,
      alt: "포스코FLOW 스마트물류전문포털 로그인 화면",
      isLeft: true,
    },
  ],
  stats: [
    { tit: "작업 분량", value: "107p", unit: "/ 212p" },
    { tit: "투입", value: "9.0M/M", unit: "/ 35.0M/M" },
  ],
  sections: [
    {
      tit: "ROLE",
      txt: [
        "포스코FLOW의 물류 업무를 지원하는 스마트 물류 전문 포털입니다.",
        <strong key="role">
          퍼블리셔 6명이 투입된 프로젝트로, 전체 212p 중 107p를 담당하였으며,
          최장 기간 투입되어 오픈 후 후속 개발 대응까지 수행하였습니다.
        </strong>,
      ],
    },
    {
      tit: "CHALLENGE & SOLUTION",
      subTit: "주요 과제 및 해결 과정",
      txt: [
        <>
          IBSheet 그리드를 디자인 및 현업 요구사항에 맞추어 구현하는 과정에서
          기본 옵션만으로 대응하기 어려운 데이터 표현 방식이 있었습니다. 이에{" "}
          <strong>기술 문서를 분석하고 요구사항에 맞게 직접 커스텀</strong>하여
          적용하였습니다.
        </>,
        <>
          정적 HTML 기반의 작업 환경에서는 공통 컴포넌트 수정 시 관련 페이지를
          개별적으로 수정해야 했으며, 수정 범위에 따라 2~3일의 작업 시간이
          소요되기도 하였습니다.{" "}
          <strong>이때 템플릿 기반 퍼블리싱 환경의 필요성을 인식</strong>
          하였으며, 이후 연세소식과 비씨카드 법인 프로젝트에서 템플릿 엔진을
          도입하는 계기가 되었습니다.
        </>,
        <>
          오픈 후 후속 개발 대응 기간에는 디자인 인력이 먼저 철수한 상황으로,{" "}
          <strong>
            기존 디자인 실무 경험을 바탕으로 디자인 가이드를 벗어나지 않는 범위
            내에서 아이콘 추가 및 일부 UI 디자인 수정에도 대응하였습니다.
          </strong>
        </>,
      ],
    },
    {
      tit: "POINT",
      list: [
        "IBSheet 데이터 노출 영역 커스텀으로 현업 요구사항 해결",
        "최장 기간 투입을 통한 프로젝트 이슈 및 히스토리 파악 대응",
      ],
    },
    {
      tit: "SCOPE",
      list: ["조회·등록 업무 화면", "대시보드 화면", "IBSheet 그리드 커스텀"],
    },
  ],
};

export default function POP_POSCO() {
  return (
    <LayerPopup
      title="포스코FLOW 스마트물류전문포털"
      id="pop_posco"
      className="popup--project"
    >
      <ProjectDetail {...projectData} />
    </LayerPopup>
  );
}
