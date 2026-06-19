import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "About",
  description: `Institutional purpose, mission and governance of the ${siteConfig.name}.`,
};

function Section({ title, children, className = "" }) {
  return (
    <section className={`border-t border-neutral-300 pt-12 ${className}`}>
      <h2 className="font-serif text-2xl tracking-tight text-black sm:text-3xl">
        {title}
      </h2>
      <div className="mt-6 space-y-5 text-lg leading-relaxed text-neutral-800">
        {children}
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-20">
      <p className="mb-4 text-xs tracking-[0.25em] text-neutral-500 uppercase">
        About
      </p>
      <h1 className="font-serif text-4xl leading-tight tracking-tight text-black sm:text-5xl">
        About {siteConfig.name}
      </h1>

      <Section title="Our Purpose" className="mt-12 border-t-0 pt-0">
        <p>
          Malaysia Data Centre Observatory (MDCO) is an independent research,
          monitoring and knowledge-sharing initiative dedicated to supporting
          the sustainable development of Malaysia&apos;s data-centre ecosystem.
        </p>
        <p>
          As data centres become increasingly important to Malaysia&apos;s
          digital and AI-driven future, they are also becoming an increasingly
          significant part of the country&apos;s physical, economic and social
          landscape. Their development influences communities, infrastructure,
          energy systems, water resources, land use, investment, public policy
          and environmental outcomes.
        </p>
        <p>
          The long-term success of the sector depends not only on technology
          and investment, but also on the ability of industry, government,
          communities and researchers to develop a shared understanding of its
          opportunities, challenges and impacts.
        </p>
        <p className="font-medium text-black">MDCO exists to help build that shared understanding.</p>
        <p>
          Through independent observation, research, analysis and knowledge
          sharing, MDCO seeks to contribute to a data-centre ecosystem that is
          better informed, more transparent, more trusted and continuously
          improving.
        </p>
      </Section>

      <Section title="Our Vision">
        <p>
          A trusted, sustainable and continuously improving data-centre
          ecosystem that supports Malaysia&apos;s digital future while creating
          positive outcomes for communities, infrastructure, the environment and
          the economy.
        </p>
      </Section>

      <Section title="Our Mission">
        <p>
          To support the continuous improvement of Malaysia&apos;s data-centre
          ecosystem through independent observation, research, analysis,
          monitoring and knowledge sharing.
        </p>
        <p>
          By fostering informed dialogue, shared understanding and
          evidence-based decision-making, MDCO seeks to help improve outcomes,
          strengthen public trust and contribute to the responsible development
          of digital infrastructure in Malaysia.
        </p>
      </Section>

      <Section title="Why MDCO Exists">
        <p>
          MDCO exists to help Malaysia&apos;s data-centre ecosystem continuously
          learn, improve and earn public trust through independent observation,
          shared knowledge and informed dialogue.
        </p>
        <p>
          Data centres are rapidly becoming a foundational component of modern
          society.
        </p>
        <p>
          They enable cloud computing, artificial intelligence, digital
          services, communications, finance, research, education and countless
          other activities that increasingly underpin economic and social
          development.
        </p>
        <p>
          Yet data-centre development also raises important questions relating
          to:
        </p>
        <ul className="space-y-2 pl-0">
          {[
            "energy demand and power systems",
            "water resources and cooling technologies",
            "land use planning and infrastructure capacity",
            "environmental and community impacts",
            "governance, regulation and public accountability",
            "economic development and shared benefits",
          ].map((item, index, items) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="text-neutral-400">
                •
              </span>
              <span>
                {item}
                {index < items.length - 1 ? ";" : "."}
              </span>
            </li>
          ))}
        </ul>
        <p>Different stakeholders often see only part of the picture.</p>
        <ul className="space-y-2">
          <li>Developers focus on investment and operations.</li>
          <li>Communities experience local impacts.</li>
          <li>Regulators oversee compliance and planning.</li>
          <li>Utilities manage infrastructure requirements.</li>
          <li>Researchers analyse broader trends and implications.</li>
        </ul>
        <p>
          Each perspective is important, but no single stakeholder possesses a
          complete view.
        </p>
        <p>
          MDCO seeks to bridge these perspectives by providing a common
          platform for information, analysis and understanding.
        </p>
        <p>
          Our role is not to advocate for or against data-centre development.
        </p>
        <p>
          Our role is to help Malaysia develop and live with data centres better
          by supporting informed decisions, constructive dialogue and
          continuous learning across the ecosystem.
        </p>
      </Section>

      <Section title="What We Do">
        <p>MDCO performs four core functions.</p>
        <dl className="space-y-8">
          {[
            {
              term: "Monitor",
              description:
                "We track data-centre projects, policy developments, planning decisions, regulatory changes and emerging trends across Malaysia.",
            },
            {
              term: "Explain",
              description:
                "We translate complex technical, environmental, planning and governance issues into accessible information for the public, journalists, policymakers, industry participants and researchers.",
            },
            {
              term: "Analyse",
              description:
                "We publish independent research, case studies and evidence-based analysis using publicly available information and verifiable sources.",
            },
            {
              term: "Archive",
              description:
                "We maintain a growing repository of information, documents, case studies and reference materials relating to Malaysia's data-centre ecosystem.",
            },
          ].map(({ term, description }) => (
            <div key={term}>
              <dt className="font-serif text-xl text-black">{term}</dt>
              <dd className="mt-2 text-neutral-800">{description}</dd>
            </div>
          ))}
        </dl>
        <p>
          Together, these functions support a continuous cycle of:
        </p>
        <p className="text-center font-serif text-xl tracking-wide text-black sm:text-2xl">
          Observe &rarr; Understand &rarr; Share &rarr; Improve
        </p>
        <p>
          By documenting developments, analysing evidence and sharing knowledge,
          MDCO seeks to help stakeholders learn from experience and make better
          decisions over time.
        </p>
      </Section>

      <Section title="Editorial Principles">
        <p>MDCO is guided by the following principles:</p>
        <ol className="list-decimal space-y-3 pl-6">
          {[
            "Evidence before opinion.",
            "Source transparency wherever possible.",
            "Clear distinction between facts, analysis and opinion.",
            "Respect for privacy and confidentiality.",
            "No publication of unverified allegations.",
            "Right of reply for parties subject to criticism.",
            "Transparency of methodology and analytical assumptions.",
            "Independence from political, commercial and advocacy interests.",
          ].map((principle) => (
            <li key={principle}>{principle}</li>
          ))}
        </ol>
        <p>Our objective is not to persuade readers what to think.</p>
        <p>
          Our objective is to provide information, analysis and context that
          enable readers to form informed conclusions of their own.
        </p>
      </Section>

      <Section title="Independence">
        <p>
          MDCO is an independent initiative and is not affiliated with any
          government agency, political party, developer, operator, consultant,
          contractor, industry association or advocacy organisation.
        </p>
        <p>
          We publish positive, neutral and critical findings where warranted by
          the available evidence.
        </p>
        <p>
          Our credibility depends upon independence, transparency, intellectual
          honesty and professional integrity.
        </p>
      </Section>

      <Section title="Governance">
        <p>
          Malaysia Data Centre Observatory (MDCO) is an independent research,
          monitoring and knowledge-sharing initiative. Editorial and research
          activities are overseen by its Director of Research, Ir Dr Koh Siong
          Lee.
        </p>
        <p>
          Ir Dr Koh is a Professional Engineer whose academic and professional
          interests include energy systems, infrastructure development,
          sustainability, governance, urban development and the long-term
          societal implications of emerging technologies.
        </p>
        <p>
          He holds a Doctor of Philosophy (PhD) from Universiti Tunku Abdul
          Rahman, where his research focused on sustainable power systems for
          developing economies.
        </p>
        <p>
          Drawing upon engineering, sustainability and public-policy
          perspectives, Ir Dr Koh established MDCO in response to the rapid
          growth of Malaysia&apos;s data-centre industry and the need for an
          independent, evidence-based platform that supports understanding,
          transparency and continuous improvement across the sector.
        </p>
        <p>
          Editorial content published by MDCO is developed in accordance with
          the observatory&apos;s editorial principles, including evidence-based
          analysis, source transparency, methodological rigour and respect for
          differing perspectives.
        </p>
      </Section>

      <Section title="Disclaimer">
        <p>
          Information published by MDCO is provided for general informational
          and educational purposes only.
        </p>
        <p>
          Nothing on this website constitutes legal, engineering, planning,
          environmental, financial, investment or other professional advice.
        </p>
        <p>
          Readers should seek appropriate professional advice before acting on
          any information published by MDCO.
        </p>
      </Section>
    </div>
  );
}
