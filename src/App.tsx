import { useHead } from "@unhead/react"
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { ArrowUpRight, Mail , FileText} from "lucide-react";

import { MangaBackground } from "./components/MangaBackground";
import { ChapterIndicator } from "./components/ChapterIndicator";
import { MangaCursor } from "./components/MangaCursor";
import { Intro } from "./components/Intro";

import {
  experience,
  projects,
  skillGroups,
} from "./data/content";

import {
  createSmoothScroll,
  mountScrollAnimations,
} from "./animations/scroll";

import JourneySection from "./components/jurney/JurneySection";
import TechSection from "./components/techstack/TechstackSection";


function SpeechBubble({
  kicker,
  children,
  className = "",
}: {
  kicker: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`manga-bubble ${className}`}>
      <span className="bubble-kicker">
        {kicker}
      </span>

      <strong>{children}</strong>

      <span className="bubble-sfx">
        …
      </span>
    </div>
  );
}

type MangaDividerVariant =
  | "left"
  | "right"
  | "center"
  | "tilt"
  | "wide";

function MangaDivider({
  src,
  alt = "",
  variant = "center",
  className = "",
  panelClassName = "",
  imageClassName = "",
}: {
  src: string;
  alt?: string;
  variant?: MangaDividerVariant;
  className?: string;
  panelClassName?: string;
  imageClassName?: string;
}) {
  const positionClass: Record<
    MangaDividerVariant,
    string
  > = {
    left: `
      left-[5%]
      -rotate-[3deg]
    `,

    right: `
      right-[5%]
      rotate-[3deg]
    `,

    center: `
      left-1/2
      -translate-x-1/2
      -rotate-[1deg]
    `,

    tilt: `
      left-1/2
      -translate-x-1/2
      rotate-[2deg]
    `,

    wide: `
      left-1/2
      -translate-x-1/2
    `,
  };

  return (
    <div
      className={`
        relative
        h-[300px]
        w-full
        overflow-visible
        bg-transparent
        pointer-events-none
        md:h-[380px]
        lg:h-[430px]
        ${className}
      `}
      aria-hidden="true"
    >
      <div
        className={`
          manga-divider-panel
          absolute
          top-1/2
          z-10
          w-[min(58vw,760px)]
          -translate-y-1/2
          ${positionClass[variant]}
          ${panelClassName}
        `}
      >
        <div
          className="
            relative
            bg-black
            p-1
            shadow-[20px_22px_0_rgba(0,0,0,0.14)]
          "
        >
          <div
            className="
              bg-white
              p-1
              [clip-path:polygon(
                2%_4%,
                13%_1%,
                28%_3%,
                42%_0,
                57%_2%,
                72%_0,
                87%_3%,
                98%_1%,
                100%_93%,
                94%_100%,
                81%_97%,
                68%_100%,
                54%_98%,
                41%_100%,
                28%_97%,
                15%_100%,
                3%_96%,
                0_9%
              )]
            "
          >
            <div
              className="
                relative
                overflow-hidden
                bg-white
              "
            >
              <img
                src={src}
                alt={alt}
                className={`
                  block
                  w-full
                  object-cover
                  ${imageClassName}
                `}
              />

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  opacity-[0.10]
                  mix-blend-multiply
                  [background-image:radial-gradient(circle,rgba(0,0,0,0.65)_0.7px,transparent_0.7px)]
                  [background-size:5px_5px]
                "
              />

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/10
                  via-transparent
                  to-transparent
                "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
   useHead({
    title: "Jhon Doe — AI Engineer & Game Developer",

    meta: [
      {
        name: "description",
        content:
          "Jhon Doe — AI Engineer and Game Developer building AI-powered systems, intelligent NPCs, gameplay systems, and interactive experiences.",
      },
      {
        name: "author",
        content: "Jhon Doe",
      },
      {
        name: "robots",
        content: "index, follow",
      },

      // Open Graph
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:title",
        content: "Jhon Doe — AI Engineer & Game Developer",
      },
      {
        property: "og:description",
        content:
          "Portfolio of Jhon Doe, an AI Engineer and Game Developer focused on AI systems, gameplay programming, intelligent NPCs, and interactive experiences.",
      },
      {
        property: "og:url",
        content: "https://www.jhondoe.my.id/",
      },
      {
        property: "og:site_name",
        content: "Jhon Doe Portfolio",
      },
      {
        property: "og:image",
        content: "https://www.jhondoe.my.id/og-image.png",
      },

      // Twitter / X
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: "Jhon Doe — AI Engineer & Game Developer",
      },
      {
        name: "twitter:description",
        content:
          "AI Engineer and Game Developer building intelligent systems, AI-driven gameplay, and interactive experiences.",
      },
      {
        name: "twitter:image",
        content: "https://www.jhondoe.my.id/og-image.png",
      },
    ],

    link: [
      {
        rel: "canonical",
        href: "https://www.jhondoe.my.id/",
      },
    ],
  })
  const [introDone, setIntroDone] = useState(false);
  const [assetsReady, setAssetsReady] = useState(false);

  useEffect(() => {
    if (!introDone) return;

    let cancelled = false;

    const preload = async () => {
      const images = Array.from(document.images);

      await Promise.all(
        images.map(async (image) => {
          if (!image.complete) {
            await new Promise<void>((resolve) => {
              image.addEventListener(
                "load",
                () => resolve(),
                { once: true },
              );

              image.addEventListener(
                "error",
                () => resolve(),
                { once: true },
              );
            });
          }

          if (image.decode) {
            try {
              await image.decode();
            } catch {
            }
          }
        }),
      );

      await document.fonts?.ready;

      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            resolve();
          });
        });
      });

      if (!cancelled) {
        setAssetsReady(true);
      }
    };

    preload();

    return () => {
      cancelled = true;
    };
  }, [introDone]);

  useEffect(() => {
    if (!assetsReady) return;

    const cleanupSmooth = createSmoothScroll();
    const cleanupAnimations =
      mountScrollAnimations(document.body);

    return () => {
      cleanupAnimations();
      cleanupSmooth();
    };
  }, [assetsReady]);

  return (
    <div className="site-shell">
      {!introDone && (
        <Intro
          onDone={() => setIntroDone(true)}
        />
      )}

      <MangaBackground />

      <MangaCursor />

      <ChapterIndicator />

      <div className="scroll-progress">
        <div data-progress />
      </div>

      <header className="nav">
        <a
          href="#home"
          className="brand"
        >
          J.D.
        </a>

        <nav>
          <a href="#profile">PROFILE</a>
          <a href="#journey">JOURNEY</a>
          <a href="#skills">SKILL</a>
          <a href="#tech">TECH</a>
          <a href="#experience">EXPERIENCE</a>
          <a href="#work">WORK</a>
        </nav>

        <span className="nav-tag">
          VOL. 01 / 2026
        </span>
      </header>

      <main>

        <section
          id="home"
          className="hero"
          data-hero
          data-chapter
          data-chapter-title="THE ARRIVAL"
        >
          <div
            className="hero-panel"
            data-hero-panel
          >
            <div
              className="hero-glow"
              data-hero-glow
            />

            <div
              className="speed-lines"
              data-speed-lines
            />

            <div className="hero-grid" />

            <div
              className="hero-meta"
              data-hero-meta
            >
              <span>SCENE 001</span>

              <span>
                35.6762° N / 139.6503° E
              </span>

              <span>
                FRAME / OPEN
              </span>
            </div>

            <div className="hero-copy">
              <div
                className="eyebrow"
                data-hero-role
              >
                AI ENGINEER
                <span> / </span>
                GAME DEVELOPER
              </div>

              <h1 data-hero-title>
                JHON
                <br />
                <span>DOE</span>
              </h1>

              <SpeechBubble
                kicker="INNER MONOLOGUE"
                className="hero-bubble"
              >
                I BUILD INTELLIGENT SYSTEMS AND
                <br />
                GAME WORLDS THAT FEEL ALIVE.
              </SpeechBubble>

              <div className="flex flex-col gap-5 md:flex-row">
                <a
                className="comic-cta"
                href="#work"
                data-cursor
              >
                VIEW PROJECTS
                <ArrowUpRight size={17} />
              </a>
              <a
                className="comic-cta"
                href="/file/jhondoe.pdf"
                download
              >
                ViEW RESUME
                <FileText size={17} />
              </a>
              </div>
            </div>

            <div
              className="hero-figure"
              data-character
              aria-hidden="true"
            >
              <img
                className="hero-character-image"
                data-hero-img-1
                src="/hero.png"
                alt=""
              />

              <img
                className="
                  hero-character-image-2
                  hero-character-image--alt
                  md:pl-32
                  z-50
                  md:w-full
                "
                data-hero-img-2
                src="/hero(2).png"
                alt=""
              />

              <div className="figure-caption">
                MAIN CHARACTER // AI ENGINEER × GAME DEV
              </div>
            </div>

            <div className="hero-vertical">
              SCROLL
              <br />
              <span>↓</span>
              <br />
              続く
            </div>

            <div className="hero-sfx">
              SHHH!
            </div>
          </div>
        </section>

        {/* =================================================
            02 — PROFILE
        ================================================= */}

        <section
          id="profile"
          className="section about-section"
          data-reveal-section
          data-chapter
          data-chapter-title="THE PROFILE"
        >
          <div
            className="section-number"
            data-reveal
          >
            02
          </div>

          <div
            className="section-kicker"
            data-reveal
          >
            CHARACTER PROFILE / 001
          </div>

          <div className="about-grid">
            <div
              className="manga-card character-card"
              data-reveal
            >
              <div className="panel-corner">
                FRAME 02-A
              </div>

              <div
                className="portrait-orbit"
                data-parallax="18"
              />

              <img
                className="profile-portrait"
                src="/character-profile.png"
                alt="Character illustration of J.D."
              />

              <div className="profile-stamp">
                J.D.
              </div>

              <div className="caption">
                AI ENGINEERING / GAME DEVELOPMENT
              </div>
            </div>

            <div
              className="about-copy"
              data-reveal
            >
              <span className="vertical-note">
                WHO AM I?
              </span>

              <h2>
                SYSTEMS THAT
                <br />
                <span>THINK & PLAY.</span>
              </h2>

              <p>
                I care about the model behind the
                intelligence, the architecture underneath
                the gameplay, and the moment a system feels
                alive to interact with.
              </p>

              <SpeechBubble
                kicker="THOUGHT / 002"
                className="quote-bubble"
              >
                “A MODEL IS NOT THE PRODUCT.
                <br />
                THE EXPERIENCE IT POWERS IS.”
              </SpeechBubble>

              <div className="profile-grid mb-32">
                <div>
                  <small>CLASS</small>
                  <strong>
                    AI ENGINEER
                  </strong>
                </div>

                <div>
                  <small>FOCUS</small>
                  <strong>
                    GAME DEV / AI
                  </strong>
                </div>

                <div>
                  <small>STYLE</small>
                  <strong>
                    PRECISE
                  </strong>
                </div>

                <div>
                  <small>MISSION</small>
                  <strong>
                    BUILD INTELLIGENT WORLDS
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </section>

<div className="relative manga-transition manga-transition--speech-right manga-transition--panel2">
  <MangaDivider
    src="/panel2.jpg"
    alt="Manga transition panel between profile and journey"
    variant="right"
    className="
      h-[220px]
      md:h-[270px]
      lg:h-[300px]
    "
    panelClassName="
      !w-[min(42vw,540px)]
      md:!w-[min(46vw,600px)]
    "
    imageClassName="
      h-[170px]
      md:h-[210px]
      lg:h-[230px]
    "
  />

  <div
    className="manga-speech-overlay manga-speech-overlay--panel2 absolute right-4 top-4 z-20 w-[160px] md:w-[200px] lg:w-[240px]"
  >
    <svg 
      viewBox="0 0 240 360" 
      className="w-full h-auto"
      fill="white" 
      stroke="black" 
      strokeWidth="2" 
      strokeLinejoin="round" 
      strokeLinecap="round"
    >
      <path d="M 110,15 
               C 30,15 10,80 15,180 
               C 20,290 40,345 110,345 
               C 170,345 200,280 195,190 
               L 235,160 
               L 193,145 
               C 190,70 180,15 110,15 Z" />
    </svg>

    <div
      className="
        absolute
        inset-0
        flex
        flex-col
        items-center
        justify-center
        text-center
        font-bold
        text-2xl
        md:text-3xl
        lg:text-4xl
        uppercase
        text-black
        leading-tight
        pr-4 /* Padding kanan agar teks tidak menabrak ekor balon */
      "
      style={{ fontFamily: "'Comic Sans MS', 'Chalkboard SE', 'Marker Felt', sans-serif" }}
    >
      <span>ITU</span>
      <span>SUDAH</span>
      <span>SANGAT</span>
      <span>LAMBAT</span>
    </div>
  </div>
</div>

        <JourneySection />

<div className="relative manga-transition manga-transition--speech-right manga-transition--panel3">
  <MangaDivider
    src="/panel3.png"
    alt="Manga transition panel between profile and journey"
    variant="right"
    className="
    "
    panelClassName="
    "
    imageClassName="
    "
  />

  <div
    className="manga-speech-overlay manga-speech-overlay--panel3 absolute right-4 -top-50
      z-20
      w-[220px]
      md:w-[280px]
      lg:w-[340px]
    "
  >
    <svg 
      viewBox="0 0 360 240" 
      className="w-full h-auto"
      fill="white" 
      stroke="black" 
      strokeWidth="2"
      strokeLinejoin="round" 
      strokeLinecap="round"
    >
      <path d="M 180,20 
               C 320,20 340,70 340,120 
               C 340,170 320,220 180,220 
               C 80,220 40,180 30,140 
               L 5,145 
               L 35,110 
               C 45,50 100,20 180,20 Z" />
    </svg>

    <div
      className="
        absolute
        inset-0
        flex
        items-center
        justify-center
        text-center
        font-bold
        text-3xl
        md:text-4xl
        lg:text-5xl
        uppercase
        text-black
        pl-6 /* Padding kiri (pl) agar teks tidak menabrak area ekor balon */
      "
      style={{ fontFamily: "'Comic Sans MS', 'Chalkboard SE', 'Marker Felt', sans-serif" }}
    >
      <span className="italic">SHINGGG</span>
    </div>
  </div>
</div>

        <section
          id="skills"
          className="skills-section"
          data-skills
          data-chapter
          data-chapter-title="THE ARSENAL"
        >
          <div className="skills-head">
            <div>
              <span>04</span>

              <small>
                THE ARSENAL
              </small>
            </div>

            <p>
              MODELS AND ENGINES ARE ONLY WEAPONS
              WHEN YOU KNOW WHY YOU ARE USING THEM.
            </p>
          </div>

          <div
            className="skill-track"
            data-skill-track
          >
            {skillGroups.map(
              (group, i) => (
                <article
                  className="skill-panel"
                  key={group.title}
                >
                  <div className="panel-top">
                    <span>
                      ARSENAL{" "}
                      {String(i + 1).padStart(
                        2,
                        "0",
                      )}
                    </span>

                    <span>
                      TYPE_0{i + 1}
                    </span>
                  </div>

                  <h3>
                    {group.title}
                  </h3>

                  <div className="skill-list">
                    {group.items.map(
                      (item) => (
                        <span
                          key={item}
                          data-cursor
                        >
                          {item}
                        </span>
                      ),
                    )}
                  </div>

                  <div className="panel-diagram">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>

                  <p className="panel-note">
                    SYSTEM READY / BUILD MODE
                  </p>
                </article>
              ),
            )}
          </div>
        </section>

        <MangaDivider
          src="/panel4.png"
          alt="Manga transition panel between skills and tech"
          variant="center"
          className="
            h-[230px]
            md:h-[290px]
            lg:h-[320px]
          "
          panelClassName="
            !w-[min(44vw,560px)]
          "
          imageClassName="
            h-[175px]
            md:h-[220px]
            lg:h-[250px]
          "
        />

        <TechSection />
       <div className="relative manga-transition manga-transition--speech-right manga-transition--panel5">

  <MangaDivider
    src="/panel5.png"
    alt="Manga transition panel between tech and experience"
    variant="right"
    className="
      h-[260px]
      md:h-[320px]
      lg:h-[350px]
    "
    panelClassName="
      !w-[min(52vw,660px)]
    "
    imageClassName="
      h-[200px]
      md:h-[250px]
      lg:h-[280px]
    "
  />

  <div className="manga-speech-overlay manga-speech-overlay--panel5 absolute right-[5%]
    top-[5%]
    z-10
    rotate-[-8deg]
  ">
    <svg
      viewBox="0 0 260 120"
      className="w-[150px] md:w-[190px] lg:w-[220px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M35 72C15 55 20 25 55 15C95 3 180 8 220 28C250 43 245 75 215 91C185 108 105 112 65 98L38 112L43 91C36 86 32 80 35 72Z"
        fill="white"
        stroke="black"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      <path
        d="M65 96L42 112L48 88"
        fill="white"
        stroke="black"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      <text
        x="135"
        y="67"
        textAnchor="middle"
        fill="black"
        fontSize="25"
        fontWeight="900"
        fontStyle="italic"
        fontFamily="Arial, sans-serif"
      >
        Huhhhhh...
      </text>
    </svg>
  </div>

</div>

        <section
          id="experience"
          className="experience-section"
          data-chapter
          data-chapter-title="EXPERIENCE"
        >
          <div className="experience-head">
            <div className="section-number">
              06
            </div>

            <div>
              <div className="section-kicker">
                EXPERIENCE / SCENES FROM THE FIELD
              </div>

              <h2>
                WHAT I
                <br />
                <em>ACTUALLY BUILD.</em>
              </h2>
            </div>
          </div>

          <div
            className="experience-track"
            data-experience-track
          >
            {experience.map(
              (item, index) => (
                <article
                  className="experience-panel"
                  data-experience-panel
                  key={item.role}
                >
                  <div className="experience-frame">
                    <span className="experience-period">
                      {item.period}
                    </span>

                    <span className="experience-scene">
                      SCENE 0{index + 1}
                    </span>

                    <h3>
                      {item.role}
                    </h3>

                    <p className="experience-place">
                      {item.place}
                    </p>

                    <p>
                      {item.text}
                    </p>

                    <div className="experience-lines" />
                  </div>
                </article>
              ),
            )}
          </div>
        </section>

        <MangaDivider
          src="/panel6.png"
          alt="Manga transition panel between experience and work"
          variant="tilt"
          className="
            h-[240px]
            md:h-[300px]
            lg:h-[340px]
          "
          panelClassName="
            !w-[min(48vw,620px)]
          "
          imageClassName="
            h-[185px]
            md:h-[230px]
            lg:h-[260px]
          "
        />

        <section
          id="work"
          className="projects-wrap"
          data-chapter
          data-chapter-title="THE WORK"
        >
          <div className="projects-intro">
            <div className="section-number">
              07
            </div>

            <div>
              <div className="section-kicker">
                THE WORK / FULL PAGE SPREAD
              </div>

              <h2>
                PROJECTS THAT
                <br />
                <em>THINK & MOVE.</em>
              </h2>
            </div>

            <span className="side-note">
              SCROLL TO PAN / CAMERA LOCKED
            </span>
          </div>

          <div
            className="project-stage"
            data-project-stage
          >
            <div
              className="project-track"
              data-project-track
            >
              {projects.map(
                (project, index) => (
                  <article
                    className="project-panel"
                    data-project-panel
                    key={project.number}
                  >
                    <div className="project-art">
                      <img
                        className="project-art-image"
                        src={project.image}
                        alt={
                          project.title
                        }
                      />

                      <span className="project-art-sfx">
                        {index === 0
                          ? "BOOM"
                          : index === 1
                            ? "SWOOSH"
                            : "ZAP!"}
                      </span>

                      <div className="project-art-label">
                        {project.scene}
                      </div>
                    </div>

                    <div className="project-info">
                      <span className="project-num">
                        {
                          project.number
                        }{" "}
                        / {String(projects.length).padStart(2, '0')}
                      </span>

                      <h3>
                        {
                          project.title
                        }
                      </h3>

                      <p className="project-sub">
                        {
                          project.subtitle
                        }
                      </p>

                      <p>
                        {
                          project.description
                        }
                      </p>

                      <div className="tech-row">
                        {project.stack.map(
                          (tech) => (
                            <span
                              key={tech}
                            >
                              {tech}
                            </span>
                          ),
                        )}
                      </div>

                      <a
                        href={project.link ?? '#work'}
                        className="project-link"
                        data-cursor
                        target={project.link ? '_blank' : undefined}
                        rel={project.link ? 'noopener noreferrer' : undefined}
                      >
                        VIEW PROJECT

                        <ArrowUpRight
                          size={17}
                        />
                      </a>
                    </div>
                  </article>
                ),
              )}
            </div>
          </div>
        </section>

        <MangaDivider
          src="/panel7.png"
          alt="Manga transition panel between work and contact"
          variant="left"
          className="
            h-[260px]
            md:h-[330px]
            lg:h-[360px]
          "
          panelClassName="
            !w-[min(54vw,700px)]
          "
          imageClassName="
            h-[200px]
            md:h-[255px]
            lg:h-[285px]
          "
        />

        <section
          className="contact-section"
          id="contact"
          data-chapter
          data-chapter-title="THE FINAL FRAME"
          data-reveal-section
        >
          <div className="contact-frame">
            <span
              className="contact-chapter"
              data-reveal
            >
              08 / THE FINAL FRAME
            </span>

            <h2 data-reveal>
              SEE YOU
              <br />
              <em>IN THE NEXT</em>
              <br />
              CHAPTER.
            </h2>

            <div
              className="contact-links"
              data-reveal
            >
              <a
                href="https://github.com/JhonDoeTheUnkown"
                target="_blank"
                rel="noreferrer"
                data-cursor
              >
                GITHUB
              </a>

              <a
                href="https://www.linkedin.com/in/muhammad-prastyo-01028b261/"
                target="_blank"
                rel="noreferrer"
                data-cursor
              >
                LINKEDIN
              </a>

              <a
                href="mailto:muhammad.w.prastyo@gmail.com"
                data-cursor
              >
                <Mail size={18} />
                EMAIL
              </a>
            </div>

            <div
              className="end-stamp"
              data-reveal
            >
              END.
            </div>

            <div
              className="contact-footer"
              data-reveal
            >
              <span>
                CHAPTER COMPLETE
              </span>

              <span>
                PAGE 08 / 08
              </span>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}

export default App;