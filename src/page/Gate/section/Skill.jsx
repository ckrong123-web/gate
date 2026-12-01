import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { forwardRef } from "react";
import { SparkleIco } from "@/icon";
import cn from "classnames";

gsap.registerPlugin(ScrollTrigger);

const Skill = forwardRef((props, ref) => {
  const listRef = useRef(null);
  const wrapRef = useRef(null);
  const [active, setActive] = useState(0);

  // const tl = useRef(null);

  useGSAP(() => {
    const steps = props.data.length - 1; // 예: 5
    const stepDeg = 10; // 단계별 회전각

    const mm = gsap.matchMedia();
    mm.add(
      {
        reduce: "(prefers-reduced-motion: reduce)",
        normal: "(prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 900px)",
      },
      (context) => {
        const { reduce, mobile } = context.conditions;
        // 모바일은 한 칸씩 끊기지 않고 스크롤을 따라 회전
        const isFollow = mobile && !reduce;
        const rotateTo =
          isFollow &&
          gsap.quickTo(listRef.current, "rotation", {
            duration: 0.3,
            ease: "power2.out",
          });

        let lastStep = -1;

        ScrollTrigger.create({
          trigger: wrapRef.current,
          start: "top top",
          end: "bottom-=10% bottom",
          onUpdate: (self) => {
            const position = self.progress * steps;
            if (isFollow) rotateTo(-stepDeg * position);

            const currentStep = isFollow
              ? Math.round(position)
              : Math.floor(position);
            // 단계가 바뀔 때만 트윈/상태 갱신 (스크롤마다 트윈이 쌓이는 문제 방지)
            if (currentStep === lastStep) return;
            lastStep = currentStep;

            if (!isFollow) {
              gsap.to(listRef.current, {
                rotate: -stepDeg * currentStep,
                duration: reduce ? 0 : 0.4,
                ease: "power2.out",
                overwrite: true,
              });
            }

            setActive(currentStep);
          },
        });

        if (!isFollow) return;

        // 멈추면 항목이 기울지 않게 원만 가까운 칸에 맞춤
        // (페이지 스크롤은 움직이지 않아야 휴대폰 관성 스크롤이 끊기지 않음)
        const settle = () => {
          if (lastStep !== -1) rotateTo(-stepDeg * lastStep);
        };
        ScrollTrigger.addEventListener("scrollEnd", settle);
        return () => ScrollTrigger.removeEventListener("scrollEnd", settle);
      },
    );

    return () => mm.revert();
  });

  return (
    <section
      className={cn("skill", props.className)}
      ref={ref}
      aria-labelledby="skill-title"
    >
      <h2 id="skill-title" className="hidden">
        Skill
      </h2>
      <div className="skill__wrap" ref={wrapRef}>
        <div className="skill__sticky">
          <div className="skill-list">
            <strong className="skill-list__tit" aria-hidden="true">
              Skill
            </strong>
            <ul className="skill-list__list" ref={listRef}>
              {props.data.map((item, num) => {
                return (
                  <li className="skill-list__item" key={num}>
                    <div
                      className={cn("skill-item", {
                        "skill-item--active": num === active,
                      })}
                    >
                      <SparkleIco
                        className="skill-item__ico"
                        color={num == active ? "0980e3" : "222222"}
                      />
                      <span className="skill-item__num">
                        {num + 1 < 10 && 0}
                        {num + 1}
                      </span>
                      <div className="skill-item__box">
                        <div className="skill-item__img-cont">
                          <img
                            src={item.img}
                            alt={`${item.name} 로고`}
                            className="skill-item__img"
                          />
                        </div>
                        <div className="skill-item__txt">
                          {item.sub && (
                            <span className="skill-item__sub">{item.sub}</span>
                          )}
                          <span className="skill-item__tit">{item.name}</span>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
});

export default Skill;
