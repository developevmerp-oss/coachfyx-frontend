import { Fragment } from "react";
import Icon from "./icon";
import { heroBadges, keywords } from "./content";

export default function HeroStripSection() {
  return (
    <>
      <ul className="badges hero-strip">
        {heroBadges.map((badge) => (
          <li key={badge}>
            <Icon name="check" /> {badge}
          </li>
        ))}
      </ul>

      <div
        className="ticker"
        aria-label="Admissions, automation, payments, communication, and teaching tools"
      >
        <div className="ticker-inner" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="ticker-set" key={copy}>
              {keywords.map((word) => (
                <Fragment key={word}>
                  <span>{word}</span>
                  <Icon name="spark" />
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

