import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./HaraExplore.css";

gsap.registerPlugin(ScrollTrigger);

const WORKS = [
  {
    title: "HAPTIC",
    image: "haptic.png",
    keyword: "Sensation",
    description:
      "시각을 넘어 촉각과 다양한 감각을 통해 디자인의 가능성을 탐색합니다.",
  },
  {
    title: "Umeda Signage",
    image: "umeda.png",
    keyword: "Communication",
    description:
      "소재와 정보의 관계를 통해 공간과 사용자 사이의 자연스러운 소통을 이끌어냅니다.",
  },
  {
    title: "MUJI AD",
    image: "muji.png",
    keyword: "Emptiness",
    description:
      "절제된 시각적 표현과 여백을 통해 사용자의 자유로운 해석을 유도합니다.",
  },
  {
    title: "Re-Design",
    image: "redesign.png",
    keyword: "Rediscovery",
    description:
      "익숙한 일상의 사물을 새로운 관점에서 바라보며 디자인의 가능성을 재발견합니다.",
  },
];

function HaraExplore() {
  const sectionRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(null);

  const base = import.meta.env.BASE_URL;

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".hep-intro > *", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".hep-intro",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".hep-work", {
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".hep-gallery",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".hep-approach-item", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".hep-approach",
          start: "top 90%",
          once: true,
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="hep-section"
      ref={sectionRef}
    >

      {/* SECTION LABEL */}

      <div className="hep-section-label">
        <span>06 / EXPLORE</span>
        <span>HARA KENYA — 2026</span>
      </div>

      {/* INTRO */}

      <div className="hep-intro">

        <h2>
          Philosophy
          <br />
          into practice.
        </h2>

        <p>
          하라 켄야의 대표적인 디자인 사례를 통해
          앞서 발견하고 경험한 디자인 철학이
          실제 작업에서 어떻게 표현되는지
          탐색할 수 있도록 구성했습니다.
        </p>

      </div>

      {/* INTERACTIVE GALLERY */}

      <div
        className="hep-gallery"
        onMouseLeave={() => setActiveIndex(null)}
      >

        {WORKS.map((work, index) => (
          <button
            className={`hep-work ${
              activeIndex === index
                ? "is-active"
                : ""
            }`}
            key={work.title}
            type="button"

            aria-expanded={activeIndex === index}

            onMouseEnter={() => setActiveIndex(index)}

            onFocus={() => setActiveIndex(index)}

            onBlur={() => setActiveIndex(null)}

            onClick={() => setActiveIndex((prev) =>
              prev === index ? null : index
            )}
          >

            <div className="hep-work-image">

              <img
                src={`${base}images/hara/${work.image}`}
                alt={`${work.title} 디자인 사례`}
                loading="lazy"
              />

              <div className="hep-work-overlay" />

              <div className="hep-work-detail">

                <span>{work.keyword}</span>

                <p>{work.description}</p>

              </div>

            </div>

            <div className="hep-work-footer">

              <h3>{work.title}</h3>

              <span aria-hidden="true">
                {activeIndex === index ? "−" : "+"}
              </span>

            </div>

          </button>
        ))}

      </div>

      {/* DESIGN APPROACH */}

      <div className="hep-approach">

        <div className="hep-approach-item">

          <h3>Content Curation</h3>

          <p>
            대표적인 디자인 사례를 선별하고
            각각의 작업에 담긴 디자인 철학을 연결하여
            추상적인 개념에 대한 이해를 확장했습니다.
          </p>

        </div>

        <div className="hep-approach-item">

          <h3>Intuitive Exploration</h3>

          <p>
            시각적 요소를 중심으로 콘텐츠를 구성하고
            사용자의 관심에 반응하는 인터랙션을 통해
            자연스러운 탐색 경험을 유도했습니다.
          </p>

        </div>

      </div>

    </section>
  );
}

export default HaraExplore;