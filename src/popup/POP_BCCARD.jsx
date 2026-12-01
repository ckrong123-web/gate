import { LayerPopup, ProjectDetail } from "@/component";

import Img01 from "@/assets/img/popup/bccard_001.webp";

const projectData = {
  period: "2025.12 – 2026.03",
  type: "반응형 웹",
  stack: ["Nunjucks", "SCSS", "Vanilla JS", "Git", "Figma"],
  images: [{ src: Img01, alt: "비씨카드 법인 메인 화면" }],
  stats: [
    { tit: "퍼블리싱 참여도", value: "46%", unit: "M/M 기준" },
    { tit: "작업 분량", value: "130p", unit: "/ 306p" },
  ],
  sections: [
    {
      tit: "ROLE",
      txt: [
        "비씨카드 법인카드 서비스를 안내하는 웹사이트입니다.",
        <strong key="role">
          전체 6.5M/M 중 3.0M/M 투입하여 306p 중 130p를 담당하였습니다. 공통
          컴포넌트 구축 및 개발 대응을 수행하였으며 웹 접근성 대응을 통해
          품질인증 마크 획득에 기여하였습니다.
        </strong>,
      ],
    },
    {
      tit: "CHALLENGE & SOLUTION",
      subTit: "주요 과제 및 해결 과정",
      txt: [
        <>
          포스코FLOW에서 겪은 반복 수정 문제를 줄이기 위해{" "}
          <strong>Nunjucks를 도입하여 공통 레이아웃과 컴포넌트를 구조화</strong>
          하였습니다.
        </>,
        <>
          프로젝트 초기에는 퍼블리싱 파트 인력이 2명으로 구성되었으며, PL의 관리
          업무 병행으로 인하여 작업량 대비 진척이 더딘 상황이었습니다. 이에{" "}
          <strong>PA로서 담당 업무 수행에 그치지 않고</strong> 작업자별 최대
          작업 가능 페이지 수를 근거로 인력 보강을 건의하였으며, 1M/M의 추가
          인력을 확보하여 일정에 맞춰 오픈할 수 있었습니다.
        </>,
        <>
          웹 접근성 심사 과정에서는 데이터시트 영역이 일반 테이블로 기획
          변경되면서 발생한 caption 누락을 보완하였고, 개발 반영에서 누락된
          접근성 속성을 목록화하여 수정을 요청하였으며, 이를 통해{" "}
          <strong>웹 접근성 품질인증 마크를 획득</strong>할 수 있었습니다.
        </>,
      ],
    },
    {
      tit: "ACCESSIBLE COMPONENTS",
      list: [
        <>
          탭: <code>tablist</code>·<code>tab</code>·<code>tabpanel</code> 역할
          부여, 방향키·Home·End 키보드 탐색, 중첩 탭 대응
        </>,
        <>
          아코디언: <code>aria-expanded</code>를 통한 상태 전달, 열기/닫기
          상태에 따른 숨김 텍스트 자동 전환
        </>,
        "라디오 버튼: 방향키를 통한 포커스 및 선택 상태 전환",
      ],
    },
    {
      tit: "SCOPE",
      list: [
        "회원가입·카드관리·이용조회·회원정보변경 카테고리 퍼블리싱 (본인인증·약관 동의, 조회 화면, 입력·수정 폼)",
        "공통 컴포넌트 제작: 탭, 아코디언, 라디오 버튼 등",
        "웹 접근성 심사 대응 (품질인증 마크 획득)",
      ],
    },
  ],
};

export default function POP_BCCARD() {
  return (
    <LayerPopup
      title="비씨카드 법인"
      id="pop_bccard"
      className="popup--project"
      href="https://corp.bccard.com/app/wisebiz/"
    >
      <ProjectDetail {...projectData} />
    </LayerPopup>
  );
}
