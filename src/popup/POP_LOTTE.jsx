import { LayerPopup, ProjectDetail } from "@/component";

import Img01 from "@/assets/img/popup/lotte_001.webp";

const projectData = {
  period: "2024.11 – 2025.09",
  type: "반응형 웹 / 앱",
  stack: ["React", "SCSS", "Git", "Figma"],
  images: [{ src: Img01, alt: "롯데월드 어드벤처 메인 화면" }],
  stats: [
    { tit: "퍼블리싱 참여도", value: "25%", unit: "M/M 기준" },
    { tit: "퍼블리셔 구성", value: "7명", unit: "중 PA 최장 투입" },
  ],
  awards: ["2025 웹어워드 레저/스포츠분야 대상 · 문화/레포츠분야 대상"],
  sections: [
    {
      tit: "ROLE",
      txt: [
        "롯데월드 국내 5개 사업장의 UI/UX를 통합하고, 웹·앱을 구축한 다국어 반응형 차세대 프로젝트입니다.",
        <strong key="role">
          퍼블리싱 파트 PA 중 최장 기간 투입되었으며, 서울스카이·아이스링크
          사업장의 메인 퍼블리셔로 구축을 담당하였습니다.
        </strong>,
      ],
    },
    {
      tit: "CHALLENGE & SOLUTION",
      subTit: "주요 과제 및 해결 과정",
      txt: [
        "다수의 작업자가 참여하였고 각자의 투입 기간이 달랐던 만큼 구현 방식에 대한 의견 차이가 있었습니다. 이에 기존 방식을 그대로 따르기보다는 제 경험을 바탕으로 구상한 구현 방식을 팀 내에 공유하였으며, 매일 짧은 회의를 하며 의견을 조율하고 작업 방식을 맞추어 나갔습니다.",
        <>
          여러 사업장을 통합하는 과정에서 공통 컴포넌트를 사용하면서도 사업장별
          디자인과 요구사항에 차이가 있었습니다. 퍼블리싱 팀 내에서는{" "}
          <strong>
            공통 컴포넌트 사용을 우선으로 하되, 스타일 변수로 사업장별 차이를
            분기하고 구조적 차이가 필요한 경우 각 사업장 내에서 재정의하는 방식
          </strong>
          으로 작업 기준을 정하였습니다. 또한 디자인·기획팀과의 소통을 통해 공통
          디자인 규칙을 함께 수립하였습니다.
        </>,
        "컴포넌트 제작 중 Range Slider는 적용 화면과 상세 기획이 확정되기 전에 제작이 필요하였기에, 다양한 사용 상황을 미리 고려하여 옵션을 구성하고 사전 테스트를 진행하였습니다. 그 결과 실제 화면에 빠르게 적용할 수 있었습니다.",
      ],
    },
    {
      tit: "POINT",
      list: [
        "공통·사업장 전용 컴포넌트 제작",
        "PA 중 최장 기간 투입, 오픈 후 QA 대응까지 수행",
      ],
    },
    {
      tit: "SCOPE",
      list: [
        "메인 담당: 서울스카이·아이스링크 사업장 및 단체 예매 메인 페이지 제작",
        "사업장 및 예매 사이트 서브페이지 퍼블리싱 참여",
        "공통 컴포넌트 제작 (Range Slider 등)",
        "오픈 이후 QA 기간 내 수정 대응",
      ],
    },
  ],
};

export default function POP_LOTTE() {
  return (
    <LayerPopup
      title="롯데월드 차세대"
      id="pop_lotte"
      className="popup--project"
      href="https://www.lotteworld.com/"
    >
      <ProjectDetail {...projectData} />
    </LayerPopup>
  );
}
