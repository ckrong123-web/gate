import { LayerPopup } from "@/component";

import Img01 from "@/assets/img/popup/dainrmc_001.webp";
import Img02 from "@/assets/img/popup/dainrmc_002.webp";

export default function POP_DAINRMC() {
  return (
    <LayerPopup
      title="다인 RMC"
      id="pop_dainrmc"
      href="https://dain-rmc.co.kr/"
    >
      제작기간 : 1.5개월
      <br />
      콘텐츠 구성 기획 참여
      <br />
      UI/UX 디자인, 퍼블리싱 단독 수행
      <br />
      <em>최종 채택 메인 시안</em>
      <img src={Img01} alt="다인 RMC 최종 채택 메인 시안" />
      <br />
      <em>서브 페이지 시안</em>
      <img src={Img02} alt="다인 RMC 서브 페이지 시안" />
    </LayerPopup>
  );
}
