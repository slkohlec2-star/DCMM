import type { Metadata } from "next";
import Link from "next/link";
import { ArticleSection } from "@/components/article/ArticleSection";
import { InsightBox } from "@/components/article/InsightBox";

export const metadata: Metadata = {
  title: "What Is a Data Centre?",
  description:
    "An introduction to data-centre infrastructure, scale, impacts, and Malaysia's role in the global digital economy.",
};

const keyTakeaways = [
  "A data centre is a physical facility that stores and operates the computing systems behind modern digital services such as cloud platforms, banking systems, streaming services, and artificial intelligence.",
  "Although digital services appear virtual, they are processed in large-scale physical buildings that consume significant electricity, cooling, and network infrastructure.",
  "Modern hyperscale data centres can operate at 50–300 MW of continuous power demand, comparable to the electricity use of a small city or large industrial zone.",
  "As digital services have grown in complexity and scale, data centres have evolved from small corporate IT rooms into critical industrial infrastructure systems.",
  "Malaysia is increasingly becoming part of this global infrastructure network, particularly through rapid development in Johor and the Klang Valley.",
];

const insightSummary = [
  "Global data centres are estimated to account for approximately 1–1.5% of global electricity consumption, a share comparable to major transport infrastructure sectors.",
  "A hyperscale data centre can require 50–300 MW of continuous power, with emerging AI campuses exceeding this scale in planning stages.",
  "Large AI model training can consume hundreds of megawatt-hours of electricity, comparable to the annual electricity use of hundreds of households.",
  "Modern data centres target 99.999% uptime (“five nines”), meaning less than ~5 minutes of downtime per year.",
  "Malaysia is emerging as a regional expansion hub, driven partly by spillover demand from highly constrained markets such as Singapore.",
];

const glossary = [
  {
    term: "Data Centre",
    definition:
      "A facility housing computing infrastructure for digital services",
  },
  {
    term: "Server",
    definition: "A computer that processes digital requests",
  },
  {
    term: "Cloud Computing",
    definition: "Delivery of computing services via the internet",
  },
  {
    term: "Hyperscale",
    definition:
      "Extremely large data centres supporting global-scale workloads",
  },
  {
    term: "MW (Megawatt)",
    definition: "Unit of electrical power equal to one million watts",
  },
  {
    term: "Uptime",
    definition: "Measure of system operational reliability",
  },
];

const references = [
  "International Energy Agency (IEA), Data Centres and Data Transmission Networks, 2024",
  "Uptime Institute, Global Data Centre Survey, 2023",
  "Synergy Research Group, Hyperscale Data Centre Growth Trends, 2024",
  "Malaysia Digital Economy Corporation (MDEC), Digital Infrastructure Overview, 2024",
];

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="text-neutral-400">
            •
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function WhatIsADataCentrePage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-20">
      <p className="mb-4 text-xs tracking-[0.25em] text-neutral-500 uppercase">
        Explain Series
      </p>
      <h1 className="font-serif text-4xl leading-tight tracking-tight text-black sm:text-5xl">
        What Is a Data Centre?
      </h1>
      <p className="mt-4 text-sm text-neutral-500">June 2026</p>

      <section className="mt-12 border border-neutral-300 p-8 sm:p-10">
        <h2 className="font-serif text-xl text-black sm:text-2xl">
          Key Takeaways
        </h2>
        <ul className="mt-6 space-y-4 text-base leading-relaxed text-neutral-800">
          {keyTakeaways.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-black" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 border border-neutral-300 bg-neutral-50 p-8 sm:p-10">
        <h2 className="font-serif text-xl text-black sm:text-2xl">
          MDCO Insight Summary
        </h2>
        <ul className="mt-6 space-y-4 text-base leading-relaxed text-neutral-800">
          {insightSummary.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="text-neutral-400">
                •
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 space-y-0">
        <ArticleSection
          number={1}
          title="The Invisible Infrastructure Behind Everyday Digital Life"
          insight={
            <InsightBox>
              A single digital interaction may involve multiple data centres
              located in different geographic regions, as modern cloud systems
              distribute computing tasks globally for speed, redundancy, and
              reliability.
            </InsightBox>
          }
        >
          <p>
            Most people experience digital services as something abstract and
            instantaneous.
          </p>
          <p>
            A video loads. A payment is completed. A message is sent. An AI
            response appears.
          </p>
          <p>But behind each of these actions is a physical process.</p>
          <p>When you open a mobile app such as:</p>
          <BulletList
            items={[
              "banking applications (e.g. online transfers)",
              "ride-hailing platforms",
              "streaming services",
              "cloud storage systems",
              "or AI tools like ChatGPT-type systems",
            ]}
          />
          <p>your device is not doing all the work locally.</p>
          <p>
            Instead, your request is sent across a network to a remote facility
            where powerful computers process the request and return the result.
          </p>
          <p>That facility is a data centre.</p>
          <p>
            In simple terms, a data centre is where most digital services are
            actually executed.
          </p>
        </ArticleSection>

        <ArticleSection
          number={2}
          title='From "Server Rooms" to Industrial Infrastructure'
          insight={
            <InsightBox>
              Unlike traditional commercial office buildings that primarily
              support human workflows, modern data centres support continuous
              machine-to-machine computation at industrial scale, requiring
              uninterrupted operation 24/7.
            </InsightBox>
          }
        >
          <p>
            Early data centres were essentially extended computer rooms inside
            office buildings.
          </p>
          <p>They supported:</p>
          <BulletList
            items={[
              "corporate email systems",
              "internal databases",
              "basic enterprise software",
            ]}
          />
          <p>
            At that stage, they were closer to commercial office infrastructure
            than industrial facilities.
          </p>
          <p>
            However, as internet usage expanded, the nature of computing
            changed.
          </p>
          <p>Instead of serving one organisation, data centres began serving:</p>
          <BulletList
            items={[
              "millions of users simultaneously",
              "globally distributed applications",
              "always-on digital services",
            ]}
          />
          <p>
            This shift transformed data centres from internal IT infrastructure
            into public-facing digital utilities.
          </p>
        </ArticleSection>

        <ArticleSection
          number={3}
          title="Why Data Centres Exist: Computing as a Remote Service"
          insight={
            <InsightBox>
              A modern smartphone may perform billions of operations locally per
              second, but large AI data centres perform trillions to quadrillions
              of operations per second collectively, distributed across thousands
              of interconnected servers.
            </InsightBox>
          }
        >
          <p>
            A key misconception is that phones and computers perform all
            computing locally.
          </p>
          <p>In reality, most modern applications operate on a hybrid model.</p>
          <p>For example:</p>
          <BulletList
            items={[
              "when you search on Google, results are computed remotely",
              "when you use social media, content ranking is processed in data centres",
              "when you use cloud storage, files are stored remotely",
              "when you use AI tools, model inference occurs in remote GPU clusters",
            ]}
          />
          <p>Your device is primarily an interface.</p>
          <p>The computation happens elsewhere.</p>
          <p>This separation allows:</p>
          <BulletList
            items={[
              "higher computing power than local devices can provide",
              "centralized data management",
              "scalable global services",
            ]}
          />
        </ArticleSection>

        <ArticleSection
          number={4}
          title="Inside a Data Centre: A Scaled-Up Computer System"
          insight={
            <InsightBox>
              A hyperscale data centre can contain tens of thousands to hundreds
              of thousands of servers, making it functionally equivalent to a
              massively parallel computer system rather than a single machine.
            </InsightBox>
          }
        >
          <p>
            A useful way to understand a data centre is to imagine a
            computer—but expanded to industrial scale.
          </p>
          <p>A smartphone or PC contains:</p>
          <BulletList
            items={[
              "processor (CPU/GPU)",
              "memory (RAM)",
              "storage",
              "cooling (small fan or passive cooling)",
              "battery or power supply",
            ]}
          />
          <p>
            A data centre contains the same components—but multiplied thousands
            or millions of times.
          </p>
          <p>However, scaling introduces new engineering challenges:</p>
          <BulletList
            items={[
              "heat generation becomes extreme",
              "power demand becomes continuous and large-scale",
              "failure risk increases due to system complexity",
              "physical space becomes industrial in scale",
            ]}
          />
        </ArticleSection>

        <ArticleSection
          number={5}
          title="Why Data Centres Require Heavy Infrastructure Systems"
          insight={
            <InsightBox>
              Cooling and power systems together can account for a significant
              portion of total facility energy use, meaning not all electricity
              consumed by a data centre is used for computing—some is required
              just to keep the system operational.
            </InsightBox>
          }
        >
          <p>
            At scale, computing becomes an industrial process requiring
            supporting infrastructure systems.
          </p>
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl text-black">Power systems</h3>
              <p className="mt-2">
                Data centres require continuous electricity supply with no
                interruption tolerance.
              </p>
              <p className="mt-2">This includes:</p>
              <BulletList
                items={[
                  "grid connections",
                  "backup generators",
                  "battery systems (UPS)",
                ]}
              />
            </div>
            <div>
              <h3 className="font-serif text-xl text-black">Cooling systems</h3>
              <p className="mt-2">
                Because servers generate continuous heat, cooling becomes a core
                operational requirement.
              </p>
              <p className="mt-2">This includes:</p>
              <BulletList
                items={[
                  "air cooling systems",
                  "liquid cooling systems (in high-density environments)",
                  "heat rejection systems (chillers, cooling towers)",
                ]}
              />
            </div>
            <div>
              <h3 className="font-serif text-xl text-black">Control systems</h3>
              <p className="mt-2">
                Data centres require real-time monitoring systems to manage:
              </p>
              <BulletList
                items={[
                  "temperature",
                  "power load",
                  "network traffic",
                  "hardware health",
                ]}
              />
            </div>
            <div>
              <h3 className="font-serif text-xl text-black">Security systems</h3>
              <p className="mt-2">
                Because they host critical infrastructure, they require:
              </p>
              <BulletList
                items={[
                  "physical access control",
                  "surveillance systems",
                  "redundant facility design",
                ]}
              />
            </div>
          </div>
        </ArticleSection>

        <ArticleSection
          number={6}
          title="Reliability, Availability, and Engineering Standards"
          insight={
            <InsightBox>
              Achieving “five nines” reliability requires duplicating critical
              systems such as power supply and cooling infrastructure, which
              significantly increases both capital cost and physical resource
              requirements.
            </InsightBox>
          }
        >
          <p>
            Because data centres support essential digital services, they are
            designed for extremely high reliability.
          </p>
          <p>The industry uses concepts such as:</p>
          <BulletList
            items={[
              "availability (percentage of time systems are operational)",
              "redundancy (duplicate systems to prevent failure)",
              "fault tolerance (ability to continue operating despite failures)",
            ]}
          />
          <p>A widely referenced benchmark is:</p>
          <BulletList
            items={['“Five nines” availability = 99.999% uptime']}
          />
          <p>This equates to only a few minutes of downtime per year.</p>
          <p>
            To achieve this, data centres are engineered with multiple backup
            layers across power, cooling, and networking systems.
          </p>
        </ArticleSection>

        <ArticleSection
          number={7}
          title="Efficiency, Innovation, and Technical Challenges"
          insight={
            <InsightBox>
              Even as data centre efficiency improves, total energy demand
              continues to rise due to exponential growth in computing workloads,
              a phenomenon known as the “rebound effect” in infrastructure
              systems.
            </InsightBox>
          }
        >
          <p>As demand grows, data centre design is evolving rapidly.</p>
          <p>Key efficiency metrics include:</p>
          <BulletList
            items={[
              "PUE (Power Usage Effectiveness): measures total energy vs computing energy",
              "WUE (Water Usage Effectiveness): measures water consumption efficiency",
            ]}
          />
          <p>Key innovations include:</p>
          <BulletList
            items={[
              "liquid cooling systems for high-density computing",
              "AI-optimised workload distribution",
              "renewable energy integration",
              "advanced thermal management systems",
            ]}
          />
          <p>
            However, efficiency improvements are offset by rapidly increasing
            demand, particularly from AI workloads.
          </p>
        </ArticleSection>

        <ArticleSection
          number={8}
          title="Environmental and Social Impacts: A Systems Perspective"
          insight={
            <InsightBox>
              Most environmental impacts associated with data centres are not
              accidental—they are direct consequences of engineering
              requirements for high availability, redundancy, and continuous
              operation.
            </InsightBox>
          }
        >
          <p>Data centre impacts are not caused by a single factor.</p>
          <p>They arise from interacting systems:</p>
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl text-black">
                Electricity systems
              </h3>
              <p className="mt-2">High continuous demand affects:</p>
              <BulletList
                items={[
                  "grid capacity planning",
                  "peak load management",
                  "energy sourcing strategies",
                ]}
              />
            </div>
            <div>
              <h3 className="font-serif text-xl text-black">Cooling systems</h3>
              <p className="mt-2">Depending on design:</p>
              <BulletList
                items={[
                  "air cooling systems generate heat rejection impacts",
                  "liquid cooling systems may involve water usage",
                ]}
              />
            </div>
            <div>
              <h3 className="font-serif text-xl text-black">
                Backup power systems
              </h3>
              <p className="mt-2">Diesel or gas generators may:</p>
              <BulletList
                items={[
                  "produce emissions during testing or outages",
                  "contribute to local air quality concerns",
                ]}
              />
            </div>
            <div>
              <h3 className="font-serif text-xl text-black">Land use systems</h3>
              <p className="mt-2">Large campuses require:</p>
              <BulletList
                items={[
                  "significant land allocation",
                  "supporting infrastructure corridors",
                ]}
              />
            </div>
          </div>
        </ArticleSection>

        <ArticleSection
          number={9}
          title="Controversies and Global Resistance"
          insight={
            <InsightBox>
              International experience shows that data centre impacts are most
              visible not because of any single system, but due to the cumulative
              effect of scale and density when multiple facilities cluster within
              a single region.
            </InsightBox>
          }
        >
          <p>
            Globally, data centre development has faced increasing scrutiny in
            recent years.
          </p>
          <p>Concerns include:</p>
          <BulletList
            items={[
              "energy consumption and grid pressure",
              "water usage in cooling systems",
              "noise from cooling and generators",
              "land use in urban and peri-urban areas",
              "transparency of planning approvals",
            ]}
          />
          <p>
            These concerns tend to emerge most strongly in regions experiencing
            rapid clustering of hyperscale facilities.
          </p>
          <p>
            Importantly, these impacts are not uniform—they vary depending on:
          </p>
          <BulletList
            items={[
              "design efficiency",
              "location",
              "energy source",
              "regulatory standards",
            ]}
          />
        </ArticleSection>

        <ArticleSection
          number={10}
          title="Brief History and Malaysia Context"
          insight={
            <InsightBox>
              Malaysia&apos;s emergence as a data centre location is primarily
              driven by regional infrastructure rebalancing in Southeast Asia,
              rather than domestic demand alone.
            </InsightBox>
          }
        >
          <p>
            Early data centres emerged in the 1960s–1980s as centralised computing
            rooms for large organisations.
          </p>
          <p>
            From the 2000s onward, cloud computing transformed the industry into
            a globally distributed infrastructure system.
          </p>
          <p>
            In the 2010s–2020s, hyperscale cloud providers began driving most
            global data centre expansion.
          </p>
          <p>
            In Malaysia, development has accelerated significantly in recent
            years, particularly in:
          </p>
          <BulletList
            items={[
              "Johor (regional cluster growth)",
              "Klang Valley (enterprise and colocation hubs)",
              "Cyberjaya (early digital infrastructure base)",
            ]}
          />
          <p>This growth is linked to:</p>
          <BulletList
            items={[
              "regional demand from neighbouring markets",
              "availability of land and infrastructure",
              "government digital economy strategies",
              "global cloud expansion trends",
            ]}
          />
        </ArticleSection>

        <ArticleSection
          number={11}
          title="Why This Matters"
          insight={
            <InsightBox>
              Data centres represent a structural convergence between digital
              systems and physical infrastructure systems, meaning that future
              digital growth is increasingly constrained by real-world resources
              such as energy, land, and water.
            </InsightBox>
          }
        >
          <p>Data centres are no longer niche technical facilities.</p>
          <p>They are now:</p>
          <BulletList
            items={[
              "critical infrastructure for digital economies",
              "major electricity consumers in some regions",
              "key drivers of AI and cloud computing",
              "important planning considerations for governments",
            ]}
          />
          <p>
            Understanding them is essential for interpreting the modern digital
            economy.
          </p>
        </ArticleSection>
      </div>

      <section className="mt-12 border-t border-neutral-300 pt-12">
        <h2 className="font-serif text-2xl text-black sm:text-3xl">Glossary</h2>
        <dl className="mt-6 space-y-4">
          {glossary.map(({ term, definition }) => (
            <div key={term}>
              <dt className="font-medium text-black">{term}</dt>
              <dd className="mt-1 text-neutral-800">{definition}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12 border-t border-neutral-300 pt-12">
        <h2 className="font-serif text-2xl text-black sm:text-3xl">
          References
        </h2>
        <ol className="mt-6 list-decimal space-y-3 pl-6 text-neutral-800">
          {references.map((reference) => (
            <li key={reference}>{reference}</li>
          ))}
        </ol>
      </section>

      <aside className="mt-12 border border-neutral-300 p-8 sm:p-10">
        <p className="text-xs tracking-[0.2em] text-neutral-500 uppercase">
          MDCO Note
        </p>
        <p className="mt-4 text-base leading-relaxed text-neutral-800">
          This article is part of the Malaysia Data Centre Observatory (MDCO)
          Explain series. It is intended for public education, policy
          understanding, and research reference. It does not constitute
          technical, legal, or engineering advice.
        </p>
      </aside>

      <div className="mt-16 border-t border-neutral-300 pt-8">
        <Link
          href="/articles"
          className="text-sm tracking-wide uppercase transition-opacity hover:opacity-70"
        >
          &larr; All articles
        </Link>
      </div>
    </article>
  );
}
