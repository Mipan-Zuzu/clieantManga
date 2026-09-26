import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";

type TechStackItem = [string, string, string];

const techStack: TechStackItem[] = [
  [
    "Python",
    "Core AI Language",
    "https://cdn.simpleicons.org/python",
  ],
  [
    "PyTorch",
    "Deep Learning Framework",
    "https://cdn.simpleicons.org/pytorch",
  ],
  [
    "Unity",
    "Game Engine",
    "https://cdn.simpleicons.org/unity",
  ],
  [
    "Unreal Engine",
    "Game Engine (C++)",
    "https://cdn.simpleicons.org/unrealengine",
  ],
  [
    "Hugging Face",
    "Model Hub & LLMs",
    "https://cdn.simpleicons.org/huggingface",
  ],
  [
    "Docker",
    "Model Deployment",
    "https://cdn.simpleicons.org/docker",
  ],
  [
    "C#",
    "Gameplay Scripting",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
  ],
  [
    "Blender",
    "3D Asset Pipeline",
    "https://cdn.simpleicons.org/blender",
  ],
];

type TechCardProps = {
  item: TechStackItem;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
};

function TechCard({
  item,
  index,
  total,
  scrollYProgress,
}: TechCardProps) {
  const [name, role, url] = item;

  const segment = 1 / total;

  const start = index * segment;
  const center = start + segment * 0.5;
  const end = start + segment;

  const rangeStart = Math.max(
    0,
    start - segment * 0.35
  );

  const rangeEnd = Math.min(
    1,
    end + segment * 0.35
  );

  const opacity = useTransform(
    scrollYProgress,
    [rangeStart, center, rangeEnd],
    [0, 1, 0]
  );

  const x = useTransform(
    scrollYProgress,
    [rangeStart, center, rangeEnd],
    [140, 0, -100]
  );

  const y = useTransform(
    scrollYProgress,
    [rangeStart, center, rangeEnd],
    [60, 0, -35]
  );

  const scale = useTransform(
    scrollYProgress,
    [rangeStart, center, rangeEnd],
    [0.82, 1, 0.94]
  );

  const rotate = useTransform(
    scrollYProgress,
    [rangeStart, center, rangeEnd],
    [5, 0, -2]
  );

  return (
    <motion.article
      className="
        absolute
        w-[min(680px,90%)]
        min-h-[280px]
        border
        border-black/15
        bg-white/80
        p-6
        md:p-8
        shadow-[12px_12px_0_rgba(0,0,0,0.08)]
        backdrop-blur-sm
      "
      style={{
        opacity,
        x,
        y,
        scale,
        rotate,
        zIndex: total - index,
      }}
    >
      <span
        className="
          absolute
          left-5
          top-5
          font-mono
          text-xs
          tracking-[0.2em]
          opacity-50
        "
      >
        0{index + 1}
      </span>

      <div className="flex h-full flex-col justify-between gap-10">
        <div className="flex items-start justify-between gap-6">
          {/* ICON */}
          <div
            className="
              mt-1
              flex
              h-14
              w-14
              shrink-0
              items-center
              justify-center
              border
              border-black/10
              bg-white
            "
          >
            <img
              src={url}
              alt={name}
              className="
                h-9
                w-9
                max-h-9
                max-w-9
                object-contain
              "
            />
          </div>

          {/* ARROW */}
          <span
            className="
              text-3xl
              font-light
              opacity-50
            "
          >
            ↗
          </span>
        </div>

        <div>
          <span
            className="
              font-mono
              text-xs
              uppercase
              tracking-[0.18em]
              opacity-50
            "
          >
            SYSTEM / LOADOUT
          </span>

          <h3
            className="
              mt-2
              text-4xl
              font-black
              uppercase
              leading-none
              tracking-tight
              md:text-5xl
            "
          >
            {name}
          </h3>

          <p
            className="
              mt-3
              text-sm
              uppercase
              tracking-[0.12em]
              opacity-60
            "
          >
            {role}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function TechSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={sectionRef}
      id="tech"
      className="tech-section relative"
      data-chapter
      data-chapter-title="TECH SYSTEM"
      style={{
        minHeight: `${Math.max(
          techStack.length * 100,
          100
        )}vh`,
      }}
    >
      <div
        className="
          sticky
          top-0
          h-screen
          overflow-hidden
        "
      >
        <div
          className="
            grid
            h-full
            grid-cols-1
            gap-8
            px-6
            py-10
            md:grid-cols-[0.7fr_1.3fr]
            md:px-12
            lg:px-20
          "
        >
          {/* HEADER */}
          <div
            className="
              relative
              z-10
              flex
              flex-col
              justify-center
            "
          >
            <div className="section-number">
              05
            </div>

            <div className="mt-3">
              <div
                className="
                  section-kicker
                  font-mono
                  text-xs
                  uppercase
                  tracking-[0.2em]
                  opacity-60
                "
              >
                TECH SYSTEM / WEAPON LOADOUT
              </div>

              <h2
                className="
                  mt-4
                  text-5xl
                  font-black
                  uppercase
                  leading-[0.85]
                  tracking-tight
                  md:text-6xl
                  lg:text-7xl
                "
              >
                STACK
                <br />

                <em
                  className="
                    not-italic
                    text-transparent
                    [-webkit-text-stroke:1.5px_currentColor]
                  "
                >
                  BY PURPOSE.
                </em>
              </h2>
            </div>
          </div>

          {/* STAGE */}
          <div
            className="
              relative
              flex
              h-full
              items-center
              justify-center
            "
            data-tech-stage
          >
            {/* INK LINE */}
            <div
              className="
                absolute
                left-1/2
                top-[12%]
                h-[76%]
                w-px
                -translate-x-1/2
                bg-black/15
              "
            />

            {techStack.map((item, index) => (
              <TechCard
                key={item[0]}
                item={item}
                index={index}
                total={techStack.length}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}