import { SparkleIco } from "@/icon";
import cn from "classnames";

export default function ProjectDetail({
  period,
  type,
  note,
  stack,
  images,
  stats,
  awards,
  sections,
}) {
  return (
    <div className="project">
      <div className="project__head">
        <ul className="project__meta">
          <li className="project__meta-item">{period}</li>
          <li className="project__meta-item">{type}</li>
          {note && <li className="project__meta-item">{note}</li>}
        </ul>
        <ul className="project__stack" aria-label="사용 기술">
          {stack.map((item, num) => {
            return (
              <li className="project__chip" key={num}>
                {item}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="project__body">
        <div className="project__side">
          <div
            className={cn("project__visual", {
              "project__visual--overlap": images.length > 1,
            })}
          >
            {images.map((item, num) => {
              return (
                <img
                  className={cn("project__img", {
                    "project__img--left": item.isLeft,
                  })}
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  key={num}
                />
              );
            })}
          </div>
          <dl className="project__stats">
            {stats.map((item, num) => {
              return (
                <div className="project__stat" key={num}>
                  <dt className="project__stat-tit">{item.tit}</dt>
                  <dd className="project__stat-cont">
                    <strong className="project__stat-value">
                      {item.value}
                    </strong>{" "}
                    {item.unit}
                  </dd>
                </div>
              );
            })}
          </dl>
          {awards && (
            <ul className="project__awards">
              {awards.map((item, num) => {
                return (
                  <li className="project__award" key={num}>
                    <SparkleIco
                      color="#0980e3"
                      className="project__award-ico"
                    />
                    {item}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <div className="project__cont">
          {sections.map((item, num) => {
            return (
              <div className="project__section" key={num}>
                <h3 className="project__label">{item.tit}</h3>
                {item.subTit && (
                  <h4 className="project__subtit">{item.subTit}</h4>
                )}
                {item.txt?.map((txtItem, txtNum) => {
                  return (
                    <p className="project__txt" key={txtNum}>
                      {txtItem}
                    </p>
                  );
                })}
                {item.list && (
                  <ul className="project__list">
                    {item.list.map((listItem, listNum) => {
                      return (
                        <li className="project__item" key={listNum}>
                          {listItem}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
