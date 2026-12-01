import DongaProject from "./DongaProject";

import Img01 from "@/assets/img/popup/donga_001.webp";

export default function POP_DONGA() {
  return (
    <DongaProject
      title="동아쏘시오홀딩스"
      id="pop_donga"
      href="https://www.donga.co.kr/main/main?lang=ko"
      image={{ src: Img01, alt: "동아쏘시오홀딩스 메인 화면" }}
      stats={[
        { tit: "퍼블리싱 참여도", value: "30%", unit: "서브페이지" },
        { tit: "작업 분량", value: "15p" },
      ]}
      awards={["2024 웹어워드 동아쏘시오홀딩스 중견기업-제조분야 최우수상"]}
    />
  );
}
