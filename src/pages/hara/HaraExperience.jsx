import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./HaraExperience.css";

gsap.registerPlugin(ScrollTrigger);

const FLOW = [
  {
    type: "read",
    title: "Read",
    description: "콘텐츠를 읽고 이해하다.",
  },
  {
    type: "interact",
    title: "Interact",
    description: "정보를 직접 이동하고 삭제하다.",
  },
  {
    type: "reinterpret",
    title: "Reinterpret",
    description: "자신만의 여백을 발견하다.",
  },
];

function HaraExperience() {
  const sectionRef = useRef(null);
  const flowRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);

  const experienceUrl =
    "https://wjdgusdbstjd.github.io/HARA-kenya/value.html";

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".hex-content > *", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".hex-layout",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".hex-web-area", {
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".hex-layout",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".hex-flow-item", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.18,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".hex-flow",
          start: "top 85%",
          once: true,
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const element = flowRef.current;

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
      className="hex-section"
      ref={sectionRef}
    >

      {/* SECTION LABEL */}

      <div className="hex-section-label">
        <span>05 / EXPERIENCE</span>
        <span>HARA KENYA — 2026</span>
      </div>

      {/* MAIN LAYOUT */}

      <div className="hex-layout">

        {/* 왼쪽 디자인 기획 */}

        <div className="hex-content">

          <h2>
            Experiencing
            <br />
            the emptiness.
          </h2>

          <p className="hex-description">
            여백이라는 추상적인 개념을 단순히
            시각적으로 전달하는 것에서 벗어나,
            사용자의 행동을 통해 직접 경험할 수 있는
            콘텐츠로 재해석했습니다.
          </p>

          <div className="hex-approach-item">

            <h3>Active Participation</h3>

            <p>
              텍스트를 직접 이동하고 삭제하는
              인터랙션을 통해 사용자가 콘텐츠의
              구성 과정에 능동적으로 참여하도록
              설계했습니다.
            </p>

          </div>

          <div className="hex-approach-item">

            <h3>Personal Interpretation</h3>

            <p>
              정해진 결과를 제시하는 대신,
              사용자의 선택에 따라 서로 다른 여백이
              만들어지도록 하여 개인적인 해석과
              발견의 가능성을 열어두었습니다.
            </p>

          </div>

        </div>

        {/* 오른쪽 실제 웹사이트 */}

        <div className="hex-web-area">

          <div className="hex-web-preview">

            <iframe
              src={experienceUrl}
              title="Hara Kenya Experience Website"
              loading="lazy"
            />

          </div>

          <div className="hex-web-footer">

            <span>LIVE WEBSITE</span>

            <a
              href={experienceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Website ↗
            </a>

          </div>

        </div>

      </div>

      {/* 사용자 경험 도식화 */}

      <div
        ref={flowRef}
        className={`hex-flow-section ${
          isVisible ? "is-playing" : ""
        }`}
      >

        <div className="hex-flow-heading">

          <h3>From reading to creating.</h3>

          <p>
            정보를 받아들이는 수동적인 경험에서
            벗어나, 직접 편집하고 해석하는
            능동적인 경험으로 확장했습니다.
          </p>

        </div>

        <div className="hex-flow">

          {FLOW.map((item) => (
            <div
              className="hex-flow-item"
              key={item.type}
            >

              <div
                className={`hex-diagram hex-${item.type}`}
                aria-hidden="true"
              >

                <span className="hex-word hex-word-1">
                  Emptiness
                </span>

                <span className="hex-word hex-word-2">
                  is not nothing.
                </span>

                <span className="hex-word hex-word-3">
                  A space for
                </span>

                <span className="hex-word hex-word-4">
                  possibilities.
                </span>

                <span className="hex-word hex-word-5">
                  Design begins
                </span>

                <span className="hex-word hex-word-6">
                  with sense.
                </span>

              </div>

              <div className="hex-flow-caption">

                <h4>{item.title}</h4>

                <p>{item.description}</p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default HaraExperience;