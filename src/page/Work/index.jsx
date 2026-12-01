import { useState } from "react";

import { Header, Card } from "@/component";
import { useLayerPopup } from "@/hook/useLayerPopup";
import {
  POP_HANSUNG,
  POP_SPEEDFLOOR,
  POP_XCONE,
  POP_ISD,
  POP_ARKWORLD,
  POP_ALICECAR,
  POP_ALICECAMPING,
  POP_RICHGOLP,
  POP_DAINRMC,
  POP_BCCARD,
  POP_LOTTE,
  POP_YONSEI,
  POP_DONGA,
  POP_SUSEOK,
  POP_POSCO,
} from "@/popup";

import Hansung from "@/assets/img/thumb_001.webp";
import SpeedFloor from "@/assets/img/thumb_002.webp";
import Xcone from "@/assets/img/thumb_003.webp";
import Isd from "@/assets/img/thumb_004.webp";
import Arkworld from "@/assets/img/thumb_005.webp";
import Repai from "@/assets/img/thumb_006.webp";
import AliceCar from "@/assets/img/thumb_007.webp";
import AliceCamping from "@/assets/img/thumb_008.webp";
import Thelogy from "@/assets/img/thumb_009.webp";
import RichGolp from "@/assets/img/thumb_010.webp";
import DainRmc from "@/assets/img/thumb_011.webp";
import Sodam from "@/assets/img/thumb_012.webp";
import NowEat from "@/assets/img/thumb_013.webp";
import KRating from "@/assets/img/thumb_014.webp";
import Posco from "@/assets/img/thumb_016.webp";
import Suseok from "@/assets/img/thumb_015.webp";
import DongaSocio from "@/assets/img/thumb_017.webp";
import Chammed from "@/assets/img/thumb_018.webp";
import JB from "@/assets/img/thumb_019.webp";
import DongaHr from "@/assets/img/thumb_020.webp";
import Mirae from "@/assets/img/thumb_021.webp";
import BGSS from "@/assets/img/thumb_022.webp";
import Lotte from "@/assets/img/thumb_023.webp";
import Yonsei from "@/assets/img/thumb_024.webp";
import ReactGuide from "@/assets/img/thumb_025.webp";
import Ibk from "@/assets/img/thumb_026.webp";
import Bccard from "@/assets/img/thumb_027.webp";
import Skb from "@/assets/img/thumb_028.webp";
import Decimone from "@/assets/img/thumb_029.webp";
import Claude from "@/assets/img/thumb_030.webp";

// 헤더 리스트
const headerData = [
  { txt: "All" },
  { txt: "Pc / Mo" },
  { txt: "Responsive" },
  { txt: "Design" },
  { txt: "Proposal / Study" },
];

const workData = [
  {
    tit: "비씨카드 법인",
    tag: "Responsive Web",
    role: "퍼블리싱",
    year: "2025.12 ~ 2026.03",
    img: Bccard,
    desc: "법인카드 서비스 안내 웹사이트 / 306p 중 130p (M/M 46%) / 웹 접근성 품질인증 마크 획득",
    openId: "pop_bccard",
    type: [1, 2],
  },
  {
    tit: "롯데월드 차세대",
    tag: "Responsive Web / App",
    role: "퍼블리싱",
    year: "2024.11 ~ 2025.09",
    img: Lotte,
    desc: "다국어 프로젝트 / AWARD-WINNING - 레저/스포츠분야 대상 · 문화/레포츠분야 대상",
    openId: "pop_lotte",
    type: [1, 2],
  },
  {
    tit: "연세소식",
    tag: "Responsive Web",
    role: "퍼블리싱 단독 수행",
    year: "2024.09 ~ 11",
    img: Yonsei,
    desc: "AWARD-WINNING - 웹진분야 대상",
    openId: "pop_yonsei",
    type: [2],
  },
  {
    tit: "동아쏘시오홀딩스",
    tag: "Responsive Web",
    role: "퍼블리싱",
    year: "2023.10 ~ 2024.01",
    img: DongaSocio,
    desc: "기업 소개 웹 사이트 / AWARD-WINNING - 중견기업-제조분야 최우수상",
    openId: "pop_donga",
    type: [2],
  },
  {
    tit: "수석문화재단",
    tag: "Responsive Web",
    role: "퍼블리싱 단독 수행",
    year: "2023.10 ~ 2024.01",
    img: Suseok,
    desc: "재단 소개 웹 사이트 / AWARD-WINNING - 사회공헌분야 대상",
    openId: "pop_suseok",
    type: [2],
  },
  {
    tit: "포스코FLOW 스마트물류전문포털",
    tag: "PC",
    role: "퍼블리싱",
    year: "2023.03 ~ 08",
    img: Posco,
    desc: "IBSheet 사용(그리드 시스템) / 전체 212p 중 107p",
    openId: "pop_posco",
    type: [1],
  },
  {
    tit: "한화시스템 ESG 대시보드",
    tag: "Dashboard",
    role: "퍼블리싱",
    year: "2026.08 ~ 2026.10",
    desc: "Vue 기반 대시보드 / AI 자동화 워크플로우 활용",
    isInternal: true,
    type: [1, 2],
  },
  {
    tit: "드시모네몰 리뉴얼 2차",
    tag: "Mo Web",
    role: "퍼블리싱",
    year: "2026.06 ~ 2026.07",
    img: Decimone,
    desc: "Vue 및 Claude Code 환경",
    type: [1, 2],
  },
  {
    tit: "SKB 통합진단툴 UI/UX 개선 및 고도화",
    tag: "Dashboard",
    role: "퍼블리싱",
    year: "2026.04 ~ 2026.05",
    img: Skb,
    desc: "React 기반 대시보드 화면 개발 / 차트 커스텀",
    isInternal: true,
    type: [1, 2],
  },
  {
    tit: "IBK 자동화 솔루션 개발",
    tag: "Dashboard",
    role: "퍼블리싱 단독 수행",
    year: "2025.11 ~ 2025.12",
    img: Ibk,
    desc: "AI 기반 자동화 솔루션 개발 / 대시보드형",
    href: "https://frameout.co.kr/works/ai-ibk",
    type: [1, 2],
  },
  {
    tit: "밝은세상안과 리뉴얼",
    tag: "PC & MO",
    role: "퍼블리싱",
    year: "2024.07 ~ 09",
    img: BGSS,
    desc: "다국어 프로젝트",
    href: "https://iloveeye.com/index.do",
    type: [1],
  },
  {
    tit: "미래엔 중고등 가상실험실",
    tag: "교과서",
    role: "퍼블리싱",
    year: "2024.04",
    img: Mirae,
    desc: "중고등 과학 가상실험 콘텐츠",
    href: "https://m.m-teacher.co.kr/pages/high/bbs/list.mrn/TBM-m5qjheyn-46G0J1g8Uj",
    type: [1],
  },
  {
    tit: "동아HR",
    tag: "Responsive Web",
    role: "퍼블리싱",
    year: "2024.03 ~ 04",
    img: DongaHr,
    desc: "채용 사이트",
    href: "https://talent.dongasocio.com/kr/main",
    type: [2],
  },
  {
    tit: "전북은행 쏙 뱅크",
    tag: "App",
    role: "퍼블리싱",
    year: "2024.02",
    img: JB,
    type: [1],
  },
  {
    tit: "동아 참메드 (영문)",
    tag: "Responsive Web",
    role: "퍼블리싱",
    year: "2024.01 ~ 02",
    img: Chammed,
    desc: "영문 다국어 작업",
    href: "https://www.donga-chammed.com/en/main",
    type: [2],
  },
  {
    tit: "KRating",
    tag: "PC & Mo / Web Accessibility Project",
    role: "퍼블리싱",
    year: "2022.11 ~ 12",
    img: KRating,
    desc: "웹 접근성 프로젝트 / AWARD-WINNING - 금융연계서비스분야 대상",
    href: "https://www.krating.co.kr/main.do",
    type: [1],
  },
  {
    tit: "나우잇뮤직컴퍼니",
    tag: "Responsive Web",
    role: "퍼블리싱 단독 수행",
    year: "2022.10 ~ 11",
    img: NowEat,
    desc: "음악 교육 플랫폼 웹사이트",
    href: "https://www.noweatmusic.com/",
    type: [2],
  },
  {
    tit: "다인RMC",
    tag: "Responsive Web",
    role: "UI 디자인 / 퍼블리싱 단독 수행",
    year: "2022.06 ~ 07",
    img: DainRmc,
    desc: "건설 및 부동산 기업 브랜드 웹사이트",
    openId: "pop_dainrmc",
    type: [2, 3],
  },
  {
    tit: "소담목재",
    tag: "Responsive Web",
    role: "퍼블리싱 단독 수행",
    year: "2022.05 ~ 06",
    img: Sodam,
    desc: "목재 쇼핑몰",
    href: "https://sodamdiy.co.kr/",
    type: [2],
  },
  {
    tit: "리치골프 아카데미",
    tag: "Responsive Web",
    role: "UI 디자인 / 퍼블리싱 단독 수행",
    year: "2022.04 ~ 06",
    img: RichGolp,
    desc: "골프 학원 웹사이트",
    isClose: true,
    openId: "pop_richgolp",
    type: [2, 3],
  },
  {
    tit: "신학과 사상",
    tag: "Responsive Web",
    role: "퍼블리싱",
    year: "2022.04 ~ 06",
    img: Thelogy,
    desc: "학회 웹사이트",
    href: "https://xn--vb0bj78a2b13ju10b.kr/",
    type: [2, 3],
  },
  {
    tit: "앨리스 카라반 캠핑",
    tag: "Responsive Web",
    role: "UI 디자인 / 퍼블리싱 단독 수행",
    year: "2022.03 ~ 06",
    img: AliceCamping,
    desc: "캠핑장 안내 웹사이트",
    isClose: true,
    openId: "pop_alicecamping",
    type: [2, 3],
  },
  {
    tit: "앨리스 렌터카",
    tag: "Responsive Web",
    role: "UI 디자인 / 퍼블리싱 단독 수행",
    year: "2022.03 ~ 06",
    img: AliceCar,
    desc: "렌터카 기업 웹사이트",
    openId: "pop_alicecar",
    type: [2, 3],
  },
  {
    tit: "Repai",
    tag: "PC & Mo",
    role: "퍼블리싱 단독 수행",
    year: "2022.01 ~ 07",
    img: Repai,
    desc: "쇼핑몰",
    isClose: true,
    type: [1],
  },
  {
    tit: "ARK WORLD",
    tag: "Responsive Web / Full page",
    role: "UI 디자인 / 퍼블리싱 단독 수행",
    year: "2022.01 ~ 02",
    img: Arkworld,
    desc: "홍보 웹사이트",
    openId: "pop_arkworld",
    isClose: true,
    type: [2, 3],
  },
  {
    tit: "ISD",
    tag: "Responsive Web",
    role: "UI 디자인 / 퍼블리싱 단독 수행",
    year: "2022.01 / 2022.02 / 2022.03",
    img: Isd,
    desc: "자사 홈페이지 메인 리뉴얼",
    openId: "pop_isd",
    isClose: true,
    type: [2, 3],
  },
  {
    tit: "XCONE",
    tag: "Responsive Web",
    role: "UI 디자인 / 퍼블리싱 단독 수행",
    year: "2021.11 ~ 2022.01",
    img: Xcone,
    desc: "미디어 제작 자회사 브랜드 웹사이트",
    openId: "pop_xcone",
    isClose: true,
    type: [2, 3],
  },
  {
    tit: "SPEED FLOOR",
    tag: "Responsive Web",
    role: "UI 디자인 / 퍼블리싱 단독 수행",
    year: "2021.11 ~ 12",
    img: SpeedFloor,
    desc: "화물 차량 판매 기업 브랜드 웹사이트",
    openId: "pop_speedfloor",
    isClose: true,
    type: [2, 3],
  },
  {
    tit: "한성기업",
    tag: "Responsive Web",
    role: "UI 디자인 / 퍼블리싱 단독 수행",
    year: "2021.10 ~ 12",
    img: Hansung,
    desc: "건설 기업 브랜드 웹사이트",
    openId: "pop_hansung",
    type: [2, 3],
  },
  {
    tit: "AI 활용 스터디",
    tag: "Study / Vibe coding",
    img: Claude,
    desc: "디자인 - Stitch / 기획·퍼블리싱 - Claude 활용",
    href: "https://ckrong123-web.github.io/mywork/",
    type: [4],
  },
  {
    tit: "리액트 컴포넌트",
    tag: "Study",
    img: ReactGuide,
    desc: "리액트(Next.js & TypeScript) 기반 컴포넌트 가이드",
    href: "https://ckrong123-web.github.io/next-component/",
    type: [4],
  },
];

export default function WorkPage() {
  const [filter, setFilter] = useState(0);

  const clickHeader = (index) => {
    setFilter(index);
  };
  const { onOpen } = useLayerPopup();

  return (
    <>
      <Header
        data={headerData}
        className="header-work"
        clickEvt={clickHeader}
        pressedIndex={filter}
      />
      <div className="workpage">
        <h2 className="hidden">Works</h2>
        <ul className="workpage__list">
          {workData.map((item, num) => {
            if (filter !== 0 && !item.type.includes(filter)) return null;

            return (
              <li className="workpage__item" key={item.tit}>
                <Card
                  className="workpage__card"
                  num={workData.length - num}
                  tit={item.tit}
                  tag={item.tag}
                  role={item.role}
                  year={item.year}
                  img={item.img}
                  href={item.href ? item.href : false}
                  {...(item.href ||
                  (!item.onClick && !item.href && !item.openId)
                    ? {}
                    : {
                        onClick: () => {
                          item.openId && onOpen(item.openId);
                          item.onClick && item.onClick();
                        },
                      })}
                  isClose={item.isClose}
                  isInternal={item.isInternal}
                  isSubPage
                >
                  {item.desc}
                </Card>
              </li>
            );
          })}
        </ul>
      </div>
      <POP_HANSUNG />
      <POP_SPEEDFLOOR />
      <POP_XCONE />
      <POP_ISD />
      <POP_ARKWORLD />
      <POP_ALICECAR />
      <POP_ALICECAMPING />
      <POP_RICHGOLP />
      <POP_DAINRMC />
      <POP_BCCARD />
      <POP_LOTTE />
      <POP_YONSEI />
      <POP_DONGA />
      <POP_SUSEOK />
      <POP_POSCO />
    </>
  );
}
