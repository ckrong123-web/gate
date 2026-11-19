import { LayerPopup } from "@/component";

import Img01 from "@/assets/img/popup/hansung_001.webp";
import Img02 from "@/assets/img/popup/hansung_002.webp";
import Img03 from "@/assets/img/popup/hansung_003.webp";
import Img04 from "@/assets/img/popup/hansung_004.webp";

export default function POP_HANSUNG() {
  return (
    <LayerPopup title="한성기업" id="pop_hansung" href="https://hseco.co.kr/">
      제작기간 : 2개월
      <br />
      콘텐츠 구성 기획 참여
      <br />
      UI/UX 디자인, 퍼블리싱 단독 수행
      <br />
      <em>최종 채택 메인 시안</em>
      <img src={Img01} alt="한성기업 최종 채택 메인 시안" />
      <br />
      <em>서브 페이지 시안</em>
      <img src={Img02} alt="한성기업 서브 페이지 시안" />
      <br />
      <em>컨셉 제안 시안</em>
      <img src={Img03} alt="한성기업 컨셉 제안 시안" />
      <img src={Img04} alt="한성기업 컨셉 제안 시안 (추가)" />
    </LayerPopup>
  );
}
