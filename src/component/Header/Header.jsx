import { useRef, useEffect, useState, useId } from "react";
import { motion, AnimatePresence } from "motion/react";
import cn from "classnames";
import { Link } from "react-router-dom";

import useDeviceBreakpoint from "@/hook/useDeviceBreakpoint";

export default function Header({
  data,
  activeIndex,
  clickEvt,
  pressedIndex,
  scrollHeader,
  className,
}) {
  const menuId = useId();
  const itemRefs = useRef([]);
  const lineRef = useRef();

  const { isMobile, isTablet } = useDeviceBreakpoint();

  const [lineX, setLineX] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!scrollHeader) return;
    const activeItem = itemRefs.current[activeIndex];
    if (!isMobile) {
      setLineX(activeItem.offsetLeft);
    }
  }, [activeIndex, isMobile, isTablet, scrollHeader]);

  useEffect(() => {
    if (!isMobile) {
      setOpen(false);
    }
  }, [isMobile]);

  const toggleEvt = () => {
    setOpen((prev) => !prev);
  };

  return (
    <header className={cn("header", className)}>
      <div className="header__wrap">
        <h1 className="header__txt">
          <Link to="/gate/">PORTFOLIO</Link>
        </h1>
        <div className="header__list">
          {isMobile && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls={open ? menuId : undefined}
              className={cn("header-list__hamburger", {
                "header-list__hamburger--open": open,
              })}
              onClick={() => toggleEvt()}
            >
              <span className="header-list__hamburger-line" />
              <span className="hidden">메뉴</span>
            </button>
          )}
          <AnimatePresence>
            {(!isMobile || open) && (
              <motion.ul
                id={menuId}
                className={cn("header-list", {
                  "header-list--open": isMobile && open,
                })}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {data.map((item, index) => {
                  return (
                    <li
                      className={cn("header-list__item", {
                        "header-list__item--active": activeIndex === index,
                      })}
                      key={index}
                      ref={(item) => {
                        itemRefs.current[index] = item;
                      }}
                    >
                      <button
                        type="button"
                        className="header-list__btn"
                        {...(typeof pressedIndex === "number" && {
                          "aria-pressed": pressedIndex === index,
                        })}
                        {...(scrollHeader &&
                          activeIndex === index && {
                            "aria-current": "true",
                          })}
                        onClick={() => {
                          clickEvt?.(index);
                          setOpen(false);
                        }}
                      >
                        {item.txt}
                      </button>
                    </li>
                  );
                })}
              </motion.ul>
            )}
          </AnimatePresence>
          {!isMobile && scrollHeader && (
            <motion.span
              className="header-list__line"
              style={{ left: `${lineX}px` }}
              ref={lineRef}
            />
          )}
        </div>
      </div>
    </header>
  );
}
