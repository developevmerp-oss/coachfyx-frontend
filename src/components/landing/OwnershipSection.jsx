import Link from "next/link";
import Icon from "./icon";
import { Card, SectionHead } from "./ui";
import { compare, ownershipInfo, priceBreakdown } from "./content";

export default function OwnershipSection() {
  return (
    <section className="section alt" id="ownership">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="You own the software"
          title={
            <>
              The <em>ownership advantage.</em>
            </>
          }
          text="Most platforms rent you access. If you stop paying, you lose everything. With Coachfyx you purchase the complete software — yours to run, brand and grow."
        />
        <div className="own-grid">
          <div className="table-wrap reveal">
            <table className="stack">
              <thead>
                <tr>
                  <th scope="col">What matters</th>
                  <th scope="col">Typical subscription</th>
                  <th scope="col" className="us">
                    Coachfyx
                  </th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([title, subscription, owned]) => (
                  <tr key={title}>
                    <th scope="row">{title}</th>
                    <td data-label="Typical subscription">{subscription}</td>
                    <td className="us" data-label="Coachfyx">
                      {owned}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="breakdown reveal" style={{ "--d": ".1s" }}>
            <h3>What you pay for</h3>
            <ul>
              {priceBreakdown.map(([name, badge]) => (
                <li key={name}>
                  <span>{name}</span>
                  <em className={`bdg ${badge === "One-time" ? "on" : ""}`}>
                    {badge}
                  </em>
                </li>
              ))}
            </ul>
            <Link className="text-link" href="/pricing">
              Full pricing details <Icon name="arrow" />
            </Link>
          </div>
        </div>
        <div className="cards four own-info">
          {ownershipInfo.map((item, i) => (
            <Card key={item[1]} item={item} delay={i * 0.07} />
          ))}
        </div>
        <p className="table-note">
          Subscription terms vary by vendor. This is a general comparison, not a
          comparison with any specific company.
        </p>
      </div>
    </section>
  );
}

