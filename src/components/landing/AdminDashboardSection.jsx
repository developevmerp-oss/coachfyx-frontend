import { Checks, SectionHead } from "./ui";
import { DashboardFull } from "./visuals";
import { admin } from "./content";

export default function AdminDashboardSection() {
  return (
    <section className="section alt">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="Admin & management"
          title={
            <>
              A dashboard that <em>works for you.</em>
            </>
          }
          text="Know what’s happening across your institute, without opening five different tools."
        />
        <div className="reveal zoom">
          <DashboardFull />
        </div>
        <div className="dash-list reveal">
          <Checks items={admin} />
        </div>
      </div>
    </section>
  );
}

