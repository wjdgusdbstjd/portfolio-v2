import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CoteWebDesign.css";

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

function CoteWebDesign() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cote-webdesign-image",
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
        ".cote-webdesign-reveal",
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
            trigger: ".cote-webdesign-content",
            start: "top 90%",
            end: "bottom top",
            toggleActions: "restart none restart none",
          },
        }
      );

      ScrollTrigger.create({
        trigger: ".cote-webdesign-grid",
        start: "top bottom",
        end: "bottom top",
        toggleClass: {
          targets: ".cote-webdesign-grid",
          className: "is-visible",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="cote-webdesign-section"
      ref={sectionRef}
    >
      <div className="cote-webdesign-frame">
        <img
          className="cote-webdesign-image"
          src={`${BASE}images/cote/cote-web-design.png`}
          alt="꼬떼아꼬떼 브랜드 웹사이트 디자인"
        />

        <div className="cote-webdesign-overlay" />

        <div className="cote-webdesign-content">
          <div className="cote-webdesign-label cote-webdesign-reveal">
            WEB DESIGN
          </div>

          <div className="cote-webdesign-grid">

            {/* BRAND COLOR */}

            <article className="cote-webdesign-item cote-webdesign-reveal">

              <div className="cote-webdesign-visual">
                <svg
                  viewBox="0 0 220 90"
                  aria-hidden="true"
                >
                  <circle
                    className="cote-color-left"
                    cx="42"
                    cy="45"
                    r="40"
                    fill="#ff650b"
                  />

                  <circle
                    cx="107"
                    cy="45"
                    r="40"
                    fill="#fffbe8"
                  />

                  <circle
                    className="cote-color-right"
                    cx="172"
                    cy="45"
                    r="40"
                    fill="#ffc0be"
                  />
                </svg>
              </div>

              <div className="cote-webdesign-info">
                <h3>Brand Color</h3>

                <p>
                  브랜드 개성을 강조하는 컬러
                </p>
              </div>

            </article>

            {/* VISUAL STORYTELLING */}

            <article className="cote-webdesign-item cote-webdesign-reveal">

              <div className="cote-webdesign-visual">
                <svg
                  viewBox="0 0 220 90"
                  aria-hidden="true"
                >
                  <g className="cote-face">

                    <rect
                      x="0"
                      y="3"
                      width="83"
                      height="83"
                      rx="18"
                      fill="#ff650b"
                    />

                    <circle
                      className="cote-eye"
                      cx="24"
                      cy="33"
                      r="3.7"
                      fill="#fffbe8"
                    />

                    <circle
                      className="cote-eye"
                      cx="59"
                      cy="33"
                      r="3.7"
                      fill="#fffbe8"
                    />

                    <path
                      d="M20 51 C30 69, 53 69, 64 51"
                      fill="none"
                      stroke="#fffbe8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                  </g>
                </svg>
              </div>

              <div className="cote-webdesign-info">
                <h3>Visual Storytelling</h3>

                <p>
                  일상을 담은 친근한 이미지
                </p>
              </div>

            </article>

            {/* GRAPHIC IDENTITY */}

            <article className="cote-webdesign-item cote-webdesign-reveal">

              <div className="cote-webdesign-visual">
                <svg
                  viewBox="0 0 220 90"
                  aria-hidden="true"
                >
                  <text
                    className="cote-letter"
                    x="0"
                    y="70"
                    fontSize="68"
                    fontWeight="500"
                    fill="#fffbe8"
                  >
                    Aa
                  </text>

                  <circle
                    className="cote-shape-circle"
                    cx="114"
                    cy="28"
                    r="12"
                    fill="#ffc0be"
                  />

                  <rect
                    className="cote-shape-square"
                    x="102"
                    y="47"
                    width="24"
                    height="24"
                    rx="5"
                    fill="#ff650b"
                  />
                </svg>
              </div>

              <div className="cote-webdesign-info">
                <h3>Graphic Identity</h3>

                <p>
                  일관된 그래픽과 타이포그래피
                </p>
              </div>

            </article>

          </div>
        </div>
      </div>
    </section>
  );
}

export default CoteWebDesign;