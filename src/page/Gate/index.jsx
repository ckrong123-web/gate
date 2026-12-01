import { useRef, useEffect, useState } from "react";
import { Header } from "@/component";
import { Main, About, Skill, Work, Contact } from "./section";
import {
  POP_BCCARD,
  POP_LOTTE,
  POP_YONSEI,
  POP_DONGA,
  POP_SUSEOK,
  POP_POSCO,
} from "@/popup";

// 이미지 리스트
import LogoHtml from "@/assets/img/html5.svg";
import LogoCss from "@/assets/img/css.svg";
import LogoJs from "@/assets/img/javascript.svg";
import LogoPug from "@/assets/img/pug.svg";
import LogoReact from "@/assets/img/react.svg";

import Posco from "@/assets/img/thumb_016.webp";
import Suseok from "@/assets/img/thumb_015.webp";
import DongaSocio from "@/assets/img/thumb_017.webp";
import Yonsei from "@/assets/img/thumb_024.webp";
import Lotte from "@/assets/img/thumb_023.webp";
import Bccard from "@/assets/img/thumb_027.webp";

// 헤더 리스트
const headerData = [
  { txt: "HOME" },
  { txt: "ABOUT" },
  { txt: "SKILL" },
  { txt: "WORKS" },
  { txt: "CONTACT" },
];

// about 리스트
const aboutData = [
  {
    tit: "EDUCATION & CERTIFICATIONS",
    child: [
      { year: "2018.02", txt: "해송 고등학교 졸업" },
      { year: "2020.02", txt: "신안산 대학교 졸업" },
      { year: "2020.02", txt: "GTQ 포토샵 1급 취득" },
      { year: "2021.09", txt: "웹디자인기능사 취득" },
      { year: "2021.10", txt: "그린 컴퓨터 아카데미 디지털디자인 과정 수료" },
    ],
  },
  {
    tit: "EXPERIENCE",
    child: [
      {
        year: "2022.08 ~ 2026.10",
        txt: "프레임아웃 | 선임",
        subTxt: "UX Development Office Publishing Part",
      },
      {
        year: "2021.10 ~ 2022.08",
        txt: "이즈디 | 사원",
        subTxt: "Web Design & Publishing",
      },
      {
        year: "2020.05 ~ 2020.11",
        txt: "SN그래픽스 | 사원",
        subTxt: "Editorial Design",
      },
    ],
    during: true,
  },
  {
    tit: "AWARD-WINNING PROJECTS",
    child: [
      {
        year: "2025",
        txt: "롯데월드 어드벤처",
        subTxt: "레저/스포츠분야 대상 · 문화/레포츠분야 대상",
      },
      {
        year: "2025",
        txt: "연세소식",
        subTxt: "웹진분야 대상",
      },
      {
        year: "2024",
        txt: "동아쏘시오홀딩스",
        subTxt: "중견기업-제조분야 최우수상",
      },
      {
        year: "2024",
        txt: "수석문화재단",
        subTxt: "사회공헌분야 대상",
      },
      {
        year: "2023",
        txt: "KRating",
        subTxt: "금융연계서비스분야 대상",
      },
    ],
    colSpan: true,
  },
];

// skill 리스트
const skillData = [
  {
    name: "HTML5",
    sub: "Markup",
    img: LogoHtml,
  },
  {
    name: "CSS(SCSS)",
    sub: "Styling",
    img: LogoCss,
  },
  {
    name: "JavaScript",
    sub: "Logic",
    img: LogoJs,
  },
  {
    name: "Pug",
    sub: "Templating",
    img: LogoPug,
  },
  {
    name: "React",
    sub: "Components",
    img: LogoReact,
  },
];

const workData = [
  {
    tit: "비씨카드 법인",
    tag: "Responsive Web",
    year: "2026",
    img: Bccard,
    openId: "pop_bccard",
  },
  {
    tit: "롯데월드 차세대",
    tag: "Responsive Web / App",
    year: "2025",
    img: Lotte,
    openId: "pop_lotte",
  },
  {
    tit: "연세소식",
    tag: "Responsive Web",
    year: "2024",
    img: Yonsei,
    openId: "pop_yonsei",
  },
  {
    tit: "동아쏘시오홀딩스",
    tag: "Responsive Web",
    year: "2024",
    img: DongaSocio,
    openId: "pop_donga",
  },
  {
    tit: "수석문화재단",
    tag: "Responsive Web",
    year: "2024",
    img: Suseok,
    openId: "pop_suseok",
  },
  {
    tit: "포스코FLOW 스마트물류전문포털",
    tag: "PC",
    year: "2023",
    img: Posco,
    openId: "pop_posco",
  },
];

function Gate() {
  const sectionRefs = useRef([]);

  const setRef = (sec, index) => {
    sectionRefs.current[index] = sec;
  };

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const watchSection = () => {
      const secs = sectionRefs.current;
      const lastIndex = secs.length - 1;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        setActiveIndex(lastIndex);
        return;
      }

      // 화면 높이 40% 지점을 지난 마지막 섹션을 활성으로 지정
      const line = window.innerHeight * 0.4;
      let current = 0;
      secs.forEach((sec, index) => {
        if (sec && sec.getBoundingClientRect().top <= line) current = index;
      });
      setActiveIndex(current);
    };

    watchSection();
    window.addEventListener("scroll", watchSection, { passive: true });
    window.addEventListener("resize", watchSection);

    return () => {
      window.removeEventListener("scroll", watchSection);
      window.removeEventListener("resize", watchSection);
    };
  }, []);

  const scrTo = (index) => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";
    const lastSec = index === sectionRefs.current.length - 1;
    if (lastSec) {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior,
      });
      return;
    }

    const sectionTop = sectionRefs.current[index]?.offsetTop;

    window.scrollTo({
      top: sectionTop,
      behavior,
    });
  };

  return (
    <>
      <Header
        data={headerData}
        activeIndex={activeIndex}
        clickEvt={scrTo}
        scrollHeader
      />
      <Main
        ref={(sec) => setRef(sec, 0)}
        className={activeIndex === 0 && "active"}
      />
      <About
        data={aboutData}
        ref={(sec) => setRef(sec, 1)}
        className={activeIndex === 1 && "active"}
      />
      <Skill
        data={skillData}
        ref={(sec) => setRef(sec, 2)}
        className={activeIndex === 2 && "active"}
      />
      <Work
        data={workData}
        ref={(sec) => setRef(sec, 3)}
        className={activeIndex === 3 && "active"}
      />
      <Contact
        ref={(sec) => setRef(sec, 4)}
        clickEvt={() => scrTo(0)}
        className={activeIndex === 4 && "active"}
      />
      <POP_BCCARD />
      <POP_LOTTE />
      <POP_YONSEI />
      <POP_DONGA />
      <POP_SUSEOK />
      <POP_POSCO />
    </>
  );
}

export default Gate;
