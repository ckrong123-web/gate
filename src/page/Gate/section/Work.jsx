import { forwardRef, useCallback, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import cn from "classnames";
import { ArrowIco } from "@/icon";

import { useMediaQuery } from "react-responsive";

import { Card } from "@/component";
import { useLayerPopup } from "@/hook/useLayerPopup";
import { usePopupContext } from "@/context/PopupContext";

gsap.registerPlugin(ScrollTrigger);

const Work = forwardRef((props, ref) => {
  const isReduceMotion = useMediaQuery({
    query: "(prefers-reduced-motion: reduce)",
  });
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);
  const { onOpen } = useLayerPopup();
  const { popupList } = usePopupContext();
  const isPopupOpen = popupList.length > 0;
  const keyMoveRef = useRef({ progress: 0, time: 0 });
  const isTabRef = useRef(false);

  // 섹션 안의 진행도(0 ~ 1) 위치로 스크롤
  const scrollToProgress = useCallback(
    (progress) => {
      const rect = sectionRef.current.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      window.scrollTo({
        top: window.scrollY + rect.top + distance * progress,
        behavior: isReduceMotion ? "auto" : "smooth",
      });
    },
    [isReduceMotion],
  );

  //슬라이드 개수(카드 + More Project) - 1 만큼의 단계
  const steps = props.data.length;

  // 섹션이 고정(sticky)된 동안 스크롤 진행도에 맞춰 Swiper 슬라이드를 넘김
  useGSAP(
    () => {
      const moveSlide = (progress) => {
        const swiper = swiperRef.current;
        if (!swiper || swiper.destroyed) return;
        // 스크롤 진행도에 맞춰 트랙을 연속 이동 (뚝뚝 끊기지 않게)
        swiper.setTransition(0);
        swiper.setTranslate(swiper.maxTranslate() * progress);
        swiper.updateActiveIndex();
        swiper.updateSlidesClasses();
      };

      const mm = gsap.matchMedia();
      mm.add(
        {
          reduce: "(prefers-reduced-motion: reduce)",
          normal: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { reduce } = context.conditions;
          // Skill처럼 스크롤을 살짝 늦게 따라가며 부드럽게 이동
          const current = { progress: 0 };
          const smoothTo =
            !reduce &&
            gsap.quickTo(current, "progress", {
              duration: 0.3,
              ease: "power2.out",
              onUpdate: () => moveSlide(current.progress),
            });

          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) =>
              smoothTo ? smoothTo(self.progress) : moveSlide(self.progress),
          });
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [steps] },
  );

  // 페이지 높이가 자리 잡거나 바뀌면 스크롤 기준 위치를 다시 계산
  // (어긋나면 스크롤만 되고 카드는 따라오지 않음)
  useEffect(() => {
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(document.body);
    return () => observer.disconnect();
  }, []);

  // 좌우 방향키: 카드 위치만큼 세로 스크롤을 이동하면 슬라이드가 따라옴
  useEffect(() => {
    const keydownEvt = (e) => {
      const direction = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      const swiper = swiperRef.current;
      if (!direction || isPopupOpen || !swiper || swiper.destroyed) return;
      // 조합키(Alt+← 뒤로 가기 등)와 입력 중에는 무시
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) {
        return;
      }

      // 섹션이 고정(sticky)된 동안에만 동작
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top > 1 || rect.bottom < window.innerHeight - 1) return;

      // 카드에 포커스가 있으면 포커스도 함께 옮김
      // (화면 밖 카드에 포커스가 남아 Enter로 열리지 않게)
      const focused = swiper.slides.findIndex((slide) =>
        slide.contains(e.target),
      );
      if (focused !== -1) {
        const index = focused + direction;
        const target = swiper.slides[index]?.querySelector("button, a");
        if (!target) return;

        e.preventDefault();
        target.focus({ preventScroll: true });
        const progress = swiper.slidesGrid[index] / -swiper.maxTranslate();
        scrollToProgress(Math.min(progress, 1));
        return;
      }

      const distance = rect.height - window.innerHeight;
      // 키를 연달아 누르면 이동 중인 목표 위치를 기준으로 계산
      const isMoving = Date.now() - keyMoveRef.current.time < 500;
      const current = isMoving
        ? keyMoveRef.current.progress
        : -rect.top / distance;

      // 카드별 스크롤 진행도 (0 ~ 1)
      const points = swiper.snapGrid.map(
        (point) => point / -swiper.maxTranslate(),
      );
      const next =
        direction > 0
          ? points.find((point) => point > current + 0.01)
          : points.findLast((point) => point < current - 0.01);
      if (next === undefined) return;

      e.preventDefault();
      keyMoveRef.current = { progress: next, time: Date.now() };
      scrollToProgress(Math.min(next, 1));
    };

    window.addEventListener("keydown", keydownEvt);
    return () => window.removeEventListener("keydown", keydownEvt);
  }, [isPopupOpen, scrollToProgress]);

  // Tab으로 이동했는지 구분 (마우스 클릭, 팝업 닫기 후 포커스 복귀는 제외)
  useEffect(() => {
    const keydownEvt = (e) => (isTabRef.current = e.key === "Tab");
    const pointerEvt = () => (isTabRef.current = false);

    window.addEventListener("keydown", keydownEvt, true);
    window.addEventListener("pointerdown", pointerEvt, true);
    return () => {
      window.removeEventListener("keydown", keydownEvt, true);
      window.removeEventListener("pointerdown", pointerEvt, true);
    };
  }, []);

  // 포커스된 슬라이드 위치만큼 세로 스크롤을 이동
  const focusSlide = (e, index) => {
    if (!isTabRef.current) return;
    const target = e.target;

    // 브라우저의 포커스 자동 스크롤이 끝난 뒤에 위치를 맞춤
    requestAnimationFrame(() => {
      const swiper = swiperRef.current;
      if (!swiper || swiper.destroyed) return;

      // 자동 스크롤로 밀린 슬라이드 영역을 원위치
      let node = target.parentElement;
      while (node && node !== sectionRef.current) {
        node.scrollLeft = 0;
        node.scrollTop = 0;
        node = node.parentElement;
      }

      const progress = swiper.slidesGrid[index] / -swiper.maxTranslate();
      scrollToProgress(Math.min(progress, 1));
    });
  };

  const setRefs = (node) => {
    sectionRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };

  return (
    <section
      className={cn("work", props.className)}
      ref={setRefs}
      aria-labelledby="work-title"
      style={{ "--work-steps": steps }}
    >
      <div className="work__sticky">
        <div className="work__wrap">
          <h2 id="work-title" className="hidden">
            Works
          </h2>
          <Swiper
            className="work-slide"
            slidesPerView={"auto"}
            spaceBetween={40}
            direction={"horizontal"}
            allowTouchMove={false}
            onSwiper={(s) => (swiperRef.current = s)}
            {...(isReduceMotion && { speed: 0 })}
          >
            {props.data.map((item, num) => {
              return (
                <SwiperSlide
                  className="work-slide__item"
                  key={num}
                  onFocus={(e) => focusSlide(e, num)}
                >
                  <Card
                    className="work-slide__card"
                    num={num + 1}
                    tit={item.tit}
                    tag={item.tag}
                    year={item.year}
                    img={item.img}
                    href={item.href}
                    {...(item.openId && {
                      onClick: () => onOpen(item.openId),
                    })}
                  >
                    {item.desc}
                  </Card>
                </SwiperSlide>
              );
            })}

            <SwiperSlide
              className="work-slide__item"
              onFocus={(e) => focusSlide(e, props.data.length)}
            >
              <div className="work-slide__link">
                <Link to="/gate/work" className="work-slide__link-wrap">
                  More Project
                  <ArrowIco className="work-slide__ico" />
                </Link>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
});

export default Work;
