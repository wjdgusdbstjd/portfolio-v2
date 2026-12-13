import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./MyunghwarangKids.css";

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

const CONTENTS = [
  {
    image: "myunghwarang-kids-01.png",
    keyword: "VISUAL FOCUS",
    title: "직관적인 시각 표현",
    description:
      "큰 이미지와 생동감 있는 컬러, 짧고 명확한 문장을 활용해 아동이 콘텐츠를 쉽게 이해하고 탐색할 수 있도록 설계했습니다.",
  },
  {
    image: "myunghwarang-kids-02.png",
    keyword: "CHARACTER STORYTELLING",
    title: "캐릭터 중심의 이야기",
    description:
      "화가를 친근한 캐릭터로 재해석하고 대화 중심의 콘텐츠를 구성하여, 아동이 작품과 자연스럽게 상호작용하며 흥미를 느끼도록 설계했습니다.",
  },
  {
    image: "myunghwarang-kids-03.png",
    keyword: "ONE SCREEN, ONE ACTION",
    title: "하나의 활동에 집중하는 경험",
    description:
      "한 화면에 하나의 주요 활동을 배치하고 단계별 안내를 제공하여, 아동이 복잡한 조작 없이 스스로 활동을 이어갈 수 있도록 구성했습니다.",
  },
];

function MyunghwarangKids() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!reducedMotion) {

        gsap.from(".mhk-reveal", {
          y: 35,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",

          scrollTrigger: {
            trigger: ".mhk-intro",
            start: "top 85%",
            end: "bottom top",
            toggleActions: "restart reset restart reset",
          },
        });

        gsap.from(".mhk-tablet", {
          y: 40,
          opacity: 0,
          scale: 0.96,
          duration: 1.2,
          ease: "power3.out",

          scrollTrigger: {
            trigger: ".mhk-showcase",
            start: "top 85%",
            end: "bottom top",
            toggleActions: "restart reset restart reset",
          },
        });

      }

      const steps = gsap.utils.toArray(".mhk-step");

      steps.forEach((step, index) => {

        ScrollTrigger.create({
          trigger: step,
          start: "top 55%",
          end: "bottom 55%",

          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });

      });

    }, sectionRef);

    return () => ctx.revert();

  }, []);

  return (
    <section className="mhk-section" ref={sectionRef}>

      {/* SECTION LABEL */}

      <div className="mhk-section-label">
        <span>05 / FOR KIDS</span>
        <span>MYUNGHWARANG — 2026</span>
      </div>

      {/* INTRO */}

      <div className="mhk-intro">

        <h2 className="mhk-reveal">
          쉽게 보고, 발견하고,
          <br />
          <em>표현하는 콘텐츠.</em>
        </h2>

        <p className="mhk-reveal">
          큰 이미지와 짧은 문장, 캐릭터 대화로
          작품 속 요소를 스스로 발견하고,
          한 화면에서는 하나의 활동에만 집중할 수 있도록
          구성했습니다.
        </p>

      </div>

      {/* STICKY SHOWCASE */}

      <div className="mhk-showcase">

        {/* TABLET */}

        <div className="mhk-sticky">

          <div className="mhk-tablet">

            <div className="mhk-camera" />

            <div className="mhk-screen">

              {CONTENTS.map((item, index) => (

                <img
                  key={item.image}
                  src={`${BASE}images/myunghwarang/${item.image}`}
                  alt={item.title}
                  className={
                    activeIndex === index
                      ? "is-active"
                      : ""
                  }
                  aria-hidden={activeIndex !== index}
                />

              ))}

            </div>

          </div>

          {/* PROGRESS */}

          <div className="mhk-progress" aria-hidden="true">

            {CONTENTS.map((item, index) => (

              <span
                key={item.keyword}
                className={
                  activeIndex === index
                    ? "is-active"
                    : ""
                }
              />

            ))}

          </div>

        </div>

        {/* DESIGN APPROACH */}

        <div className="mhk-steps">

          {CONTENTS.map((item, index) => (

            <article
              key={item.keyword}
              className={`mhk-step ${
                activeIndex === index
                  ? "is-active"
                  : ""
              }`}
            >

              {/* 모바일 전용 UI 이미지 */}

              <div className="mhk-mobile-tablet">
                <img
                  src={`${BASE}images/myunghwarang/${item.image}`}
                  alt={item.title}
                  loading="lazy"
                />
              </div>

              <span className="mhk-keyword">
                {item.keyword}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}

export default MyunghwarangKids;