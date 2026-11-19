import { LayerPopup } from "@/component";

import Img01 from "@/assets/img/popup/isd_001.webp";
import Img02 from "@/assets/img/popup/isd_002.webp";
import Img03 from "@/assets/img/popup/isd_003.webp";
import Img04 from "@/assets/img/popup/isd_004.webp";

export default function POP_ISD() {
  return (
    <LayerPopup title="이즈디" id="pop_isd">
      UI/UX 디자인, 퍼블리싱 단독 수행
      <br />
      <em>3차 리뉴얼 시안</em>
      <img src={Img01} alt="이즈디 3차 리뉴얼 시안" />
      <br />
      <em>3차 리뉴얼 시안 - 메인 슬라이드</em>
      <img src={Img02} alt="이즈디 3차 리뉴얼 시안 - 메인 슬라이드" />
      <br />
      <em>2차 리뉴얼 시안</em>
      <img src={Img03} alt="이즈디 2차 리뉴얼 시안" />
      <br />
      <em>1차 리뉴얼 시안</em>
      <img src={Img04} alt="이즈디 1차 리뉴얼 시안" />
    </LayerPopup>
  );
}
