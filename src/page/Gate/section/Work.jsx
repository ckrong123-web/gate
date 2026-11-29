import { forwardRef, useRef } from "react";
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

gsap.registerPlugin(ScrollTrigger);

const Work = forwardRef((props, ref) => {
  const isReduceMotion = useMediaQuery({
    query: "(prefers-reduced-motion: reduce)",
  });
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);

  // 슬라이드 개수(카드 + More Project) - 1 만큼의 단계
  const steps = props.data.length;

  // 섹션이 고정(sticky)된 동안 스크롤 진행도에 맞춰 Swiper 슬라이드를 넘김
  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const swiper = swiperRef.current;
          if (!swiper || swiper.destroyed) return;
          // 스크롤 진행도에 맞춰 트랙을 연속 이동 (뚝뚝 끊기지 않게)
          swiper.setTransition(0);
          swiper.setTranslate(swiper.maxTranslate() * self.progress);
          swiper.updateActiveIndex();
          swiper.updateSlidesClasses();
        },
      });
    },
    { scope: sectionRef, dependencies: [steps] },
  );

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
                <SwiperSlide className="work-slide__item" key={num}>
                  <Card
                    className="work-slide__card"
                    num={num + 1}
                    tit={item.tit}
                    tag={item.tag}
                    year={item.year}
                    img={item.img}
                    href={item.href}
                  >
                    {item.desc}
                  </Card>
                </SwiperSlide>
              );
            })}

            <SwiperSlide className="work-slide__item">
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
