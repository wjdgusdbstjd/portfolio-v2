import { useEffect, useRef, useState } from "react";
import "./HaraStructure.css";

const STEPS = [
  {
    title: "Discover",
    subtitle: "철학의 발견",
    description:
      "디자이너의 배경과 디자인 철학을 살펴보며 콘텐츠에 대한 이해를 형성합니다.",
  },
  {
    title: "Experience",
    subtitle: "직접적인 경험",
    description:
      "사용자의 능동적인 행동을 통해 여백과 감각이라는 추상적인 개념을 직접 경험합니다.",
  },
  {
    title: "Explore",
    subtitle: "이해의 확장",
    description:
      "실제 디자인 사례를 탐색하며 하라 켄야의 디자인 철학에 대한 이해를 확장합니다.",
  },
];

function HaraStructure() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`hst-section ${
        isVisible ? "is-playing" : ""
      }`}
    >
      {/* 섹션 라벨 */}

      <div className="hst-section-label">
        <span>03 / EXPERIENCE STRUCTURE</span>
        <span>HARA KENYA — 2026</span>
      </div>

      {/* 섹션 소개 */}

      <div className="hst-intro">
        <h2>
          From discovery
          <br />
          to experience.
        </h2>

        <p>
          하라 켄야의 디자인 철학을 발견하고,
          직접 경험하며, 실제 디자인 사례를 통해
          이해를 확장할 수 있도록 콘텐츠를 구성했습니다.
        </p>
      </div>

      {/* 사용자 경험 구조 */}

      <div className="hst-flow">

        {STEPS.map((step, index) => (
          <div
            className="hst-step"
            key={step.title}
            style={{
              "--step-delay": `${index * 0.2}s`,
              "--active-delay": `${index * 2}s`,
            }}
          >
            <div className="hst-circle-area">

              <div className="hst-circle">

                <div className="hst-circle-inner" />

                <div className="hst-circle-content">
                  <h3>{step.title}</h3>
                </div>

                <div className="hst-circle-dot" />

              </div>

            </div>

            {index < STEPS.length - 1 && (
              <div
                className="hst-connector"
                aria-hidden="true"
              >
                <div className="hst-connector-line" />
                <div className="hst-connector-dot" />
              </div>
            )}

            <div className="hst-step-description">
              <h4>{step.subtitle}</h4>
              <p>{step.description}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default HaraStructure;