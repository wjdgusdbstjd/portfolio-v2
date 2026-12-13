import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CoteDigital.css";

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

function CoteDigital() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cote-digital-image",
        {
          scale: 1.08,
        },
        {
          scale: 1,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "restart none restart none",
          },
        }
      );

      gsap.fromTo(
        ".cote-digital-reveal",
        {
          y: 25,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".cote-digital-content",
            start: "top 90%",
            end: "bottom top",
            toggleActions: "restart none restart none",
          },
        }
      );

      ScrollTrigger.create({
        trigger: ".cote-digital-flow",
        start: "top bottom",
        end: "bottom top",
        toggleClass: {
          targets: ".cote-digital-flow",
          className: "is-visible",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="cote-digital-section"
      ref={sectionRef}
    >
      <div className="cote-digital-frame">
        <img
          className="cote-digital-image"
          src={`${BASE}images/cote/cote-digital.png`}
          alt="꼬떼아꼬떼 상품 탐색 웹사이트 디자인"
        />

        <div className="cote-digital-overlay" />

        <div className="cote-digital-content">
          <span className="cote-digital-label cote-digital-reveal">
            DIGITAL EXPERIENCE
          </span>

          <h2 className="cote-digital-reveal">
            Playful Identity, Clear Experience.
          </h2>

          <p className="cote-digital-reveal">
            브랜드만의 개성을 유지하면서 명확한 정보 위계와
            직관적인 상품 탐색 구조를 통해 사용 편의성을
            고려했습니다.
          </p>

          <div className="cote-digital-flow cote-digital-reveal">

            {/* BROWSE */}

            <div className="cote-flow-item">
              <div
                className="cote-flow-circle"
                style={{ "--step": 0 }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="7" height="7" rx="2" />
                  <rect x="14" y="3" width="7" height="7" rx="2" />
                  <rect x="3" y="14" width="7" height="7" rx="2" />
                  <rect x="14" y="14" width="7" height="7" rx="2" />
                </svg>
              </div>

              <h4>Browse</h4>
            </div>

            <span className="cote-flow-arrow" aria-hidden="true">
              →
            </span>

            {/* FILTER */}

            <div className="cote-flow-item">
              <div
                className="cote-flow-circle"
                style={{ "--step": 1 }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 4 H20 L14 12 V20 L10 18 V12 Z" />
                </svg>
              </div>

              <h4>Filter</h4>
            </div>

            <span className="cote-flow-arrow" aria-hidden="true">
              →
            </span>

            {/* IDENTIFY */}

            <div className="cote-flow-item">
              <div
                className="cote-flow-circle"
                style={{ "--step": 2 }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M2 12 Q12 -1 22 12 Q12 25 2 12 Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>

              <h4>Identify</h4>
            </div>

            <span className="cote-flow-arrow" aria-hidden="true">
              →
            </span>

            {/* ACT */}

            <div className="cote-flow-item">
              <div
                className="cote-flow-circle"
                style={{ "--step": 3 }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="8"
                    width="18"
                    height="12"
                    rx="4"
                  />

                  <path d="M8 8 V6 A4 4 0 0 1 16 6 V8" />
                </svg>
              </div>

              <h4>Act</h4>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default CoteDigital;