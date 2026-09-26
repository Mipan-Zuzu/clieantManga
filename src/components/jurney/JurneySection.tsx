import { useRef } from "react";

type JourneyItem = {
  year: string;
  title: string;
  text: string;
};

const journey: JourneyItem[] = [
  {
    year: "2021",
    title: "THE BEGINNING",
    text: "First lines of code and experiments.",
  },
  {
    year: "2022",
    title: "THE BUILDER",
    text: "Building interactive systems and experiences.",
  },
  {
    year: "2024",
    title: "THE AI ERA",
    text: "Exploring AI-driven systems and intelligent experiences.",
  },
  {
    year: "2026",
    title: "NEXT CHAPTER",
    text: "Shipping ambitious digital worlds.",
  },
];

function JourneySection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="journey-section"
      data-chapter
      data-chapter-title="THE JOURNEY"
    >
      <div className="journey-layout">
        <div className="journey-copy">
          <div className="section-number">03</div>

          <div className="section-kicker">
            JOURNEY / ORIGIN → NEXT
          </div>

          <h2>
            Jurney
            <br />
            <em>STORY.</em>
          </h2>

          <p>
            Scroll to travel through the chapters from first lines of
            code to shipping AI-driven systems and games.
          </p>
        </div>

        <div className="journey-stage" data-journey-stage>
          <div className="journey-ink-line" />

          {journey.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className="journey-panel"
              data-journey-panel
            >
              <span className="journey-num">
                {item.year}
              </span>

              <div className="journey-copy-panel">
                <span>
                  CHAPTER {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{item.title}</h3>

                <p>{item.text}</p>
              </div>

              <div className="journey-stamp">
                PAGE
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default JourneySection;
