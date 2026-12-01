import { useState, useEffect, useRef, useId } from "react";
import cn from "classnames";
import { createPortal } from "react-dom";
import { usePopupContext } from "@/context/PopupContext";
import { useLayerPopup } from "@/hook/useLayerPopup";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CloseIco, ArrowIco } from "@/icon";

export default function LayerPopup({
  id,
  img,
  title,
  className,
  children,
  href,
}) {
  const { popupList } = usePopupContext();
  const [isOpen, setOpen] = useState(false);

  const [popRoot, setPopRoot] = useState(null);
  const { onClose } = useLayerPopup();
  const isReduceMotion = useReducedMotion();

  const titleId = useId();
  const popupRef = useRef(null);
  const closeBtnRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const inPopup = popupList.includes(id);

    setOpen(inPopup);
  }, [popupList, id]);

  useEffect(() => {
    if (!isOpen) return;

    // 열기 전 포커스 위치 저장
    const prevFocus = document.activeElement;

    const focusFrame = requestAnimationFrame(() => {
      (closeBtnRef.current || popupRef.current)?.focus();
    });

    const keydownEvt = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current(id);
        return;
      }
      if (e.key !== "Tab" || !popupRef.current) return;

      const focusable = popupRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) {
        e.preventDefault();
        popupRef.current.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (!popupRef.current.contains(current)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && current === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", keydownEvt);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", keydownEvt);
      // 닫힐 때 포커스 복귀
      if (prevFocus instanceof HTMLElement && prevFocus.isConnected) {
        prevFocus.focus();
      }
    };
  }, [isOpen, id]);

  useEffect(() => {
    setPopRoot(document.getElementById("popup-root"));
  }, []);
  return (
    <>
      {popRoot
        ? createPortal(
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  ref={popupRef}
                  role="dialog"
                  aria-modal="true"
                  {...(title
                    ? { "aria-labelledby": titleId }
                    : { "aria-label": "상세 팝업" })}
                  tabIndex={-1}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={cn(`popup`, className)}
                  transition={{
                    duration: isReduceMotion ? 0 : 0.2,
                  }}
                >
                  <div className={cn(`popup__wrap`)}>
                    <div className={cn(`popup__head`)}>
                      <button
                        type="button"
                        ref={closeBtnRef}
                        className={cn(`popup__btn`)}
                        onClick={() => {
                          onClose(id);
                        }}
                      >
                        <CloseIco />
                        <span className="hidden">
                          {title ? `${title} 팝업 닫기` : "닫기"}
                        </span>
                      </button>
                    </div>
                    <div
                      className={cn(
                        `popup__body`,
                        img && !title && !children && `popup__body--onlyImg`,
                      )}
                    >
                      <div
                        className="popup__body-wrap"
                        // 키보드로 본문을 스크롤할 수 있게 포커스 허용
                        tabIndex={0}
                      >
                        {title && (
                          <h2 className="popup__title" id={titleId}>
                            {title}
                          </h2>
                        )}
                        {img && (
                          <img
                            className="popup__img"
                            src={img}
                            alt={title ?? ""}
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                        {children && children}
                      </div>
                      {href && (
                        <div className="popup__link-wrap">
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="popup__link"
                          >
                            Go Site
                            <ArrowIco className="popup__link-ico" />
                            <span className="hidden">
                              {title && `${title} 사이트 `}새 창 열림
                            </span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>,
            popRoot,
          )
        : null}
    </>
  );
}
