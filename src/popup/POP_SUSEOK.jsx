import DongaProject from "./DongaProject";

import Img01 from "@/assets/img/popup/donga_002.webp";

export default function POP_SUSEOK() {
  return (
    <DongaProject
      title="수석문화재단"
      id="pop_suseok"
      href="https://foundation.donga.co.kr/main/main"
      image={{ src: Img01, alt: "수석문화재단 메인 화면" }}
      stats={[
        { tit: "퍼블리싱 참여도", value: "100%", unit: "단독 수행" },
        { tit: "작업 분량", value: "29p" },
      ]}
      awards={["2024 웹어워드 수석문화재단 사회공헌분야 대상"]}
    />
  );
}
