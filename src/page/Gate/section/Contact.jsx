import { forwardRef } from "react";
import { SparkleIco, ArrowIco } from "@/icon";
import Line from "@/assets/img/line.svg?react";
import cn from "classnames";

const Contact = forwardRef((props, ref) => {
  return (
    <section
      className={cn("contact", props.className)}
      ref={ref}
      aria-labelledby="contact-title"
    >
      <div className="contact__wrap">
        <h2 id="contact-title" className="hidden">
          Contact
        </h2>
        <div className="contact__tit">
          <span className="contact__line">
            <Line style={{ color: "#ffffff" }} />
          </span>
          <span className="contact__tit-txt" aria-hidden="true">
            CONTACT
            <SparkleIco color="#ffffff" className="contact__tit-ico" />
          </span>
        </div>
        <button
          className="contact__button"
          onClick={() => {
            props.clickEvt();
          }}
        >
          <ArrowIco className="contact__button-ico" />
          <span className="hidden">go top</span>
        </button>
        <div className="contact__info">
          <span className="contact__name">Kim Yebin</span>
          <ul className="contact__list">
            <li className="contact__item">
              <a href="tel:01097323205">010-9732-3205</a>
            </li>
            <li className="contact__item">
              <a href="mailto:ckrong123@naver.com">ckrong123@naver.com</a>
            </li>
            <li className="contact__item">
              <a
                href="https://ckrong123-web.github.io/next-component/"
                target="_blank"
                rel="noopener noreferrer"
              >
                React 가이드
                <span className="hidden">새 창 열림</span>
              </a>
            </li>
            <li className="contact__item">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://github.com/ckrong123-web?tab=repositories"
              >
                GitHub
                <span className="hidden">새 창 열림</span>
              </a>
            </li>
            <li className="contact__item">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={import.meta.env.BASE_URL + "kimyebin_portfolio.pdf"}
              >
                PDF 포트폴리오
                <span className="hidden">새 창 열림</span>
              </a>
            </li>
          </ul>
          <span className="contact__copy">
            Copyright©{new Date().getFullYear()} kimyebin. All rights reserved.
          </span>
        </div>
      </div>
    </section>
  );
});

export default Contact;
