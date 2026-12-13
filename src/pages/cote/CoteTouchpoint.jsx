import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CoteTouchpoint.css";

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

const KEYWORDS = [
  { text: "Spatial Application", active: true },
  { text: "Spatial Experience", active: false },
  { text: "Emotional Bond", active: false },
  { text: "Visual Recognition", active: true },
  { text: "Brand Connection", active: true },
  { text: "Visual Identity", active: false },
  { text: "Familiarity", active: false },
  { text: "Brand Immersion", active: false },
];

function CoteTouchpoint() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cote-touchpoint-image",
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

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".cote-touchpoint-content",
          start: "top 95%",
          end: "bottom top",
          toggleActions: "restart none restart none",
        },
      });

      tl.fromTo(
        ".cote-touchpoint-reveal",
        {
          y: 25,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        }
      )

        .fromTo(
          ".cote-touchpoint-keyword",
          {
            y: 20,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.09,
            ease: "power3.out",
          },
          "-=0.3"
        )

        .fromTo(
          ".cote-touchpoint-keyword.is-active",
          {
            backgroundColor: "rgba(255, 101, 11, 0)",
            borderColor: "#fffcea",
          },
          {
            backgroundColor: "#ff650b",
            borderColor: "#ff650b",
            duration: 0.65,
            stagger: 0.22,
            ease: "power2.inOut",
          }
        )

        .fromTo(
          ".cote-touchpoint-vertical",
          {
            scaleY: 0,
          },
          {
            scaleY: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.inOut",
          }
        )

        .fromTo(
          ".cote-touchpoint-horizontal",
          {
            scaleX: 0,
          },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power2.inOut",
          }
        )

        .fromTo(
          ".cote-touchpoint-key-label",
          {
            opacity: 0,
            y: 8,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
          }
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="cote-touchpoint-section"
      ref={sectionRef}
    >
      <div className="cote-touchpoint-frame">
        <img
          className="cote-touchpoint-image"
          src={`${BASE}images/cote/cote-popup.png`}
          alt="꼬떼아꼬떼 가상 팝업 공간"
        />

        <div className="cote-touchpoint-overlay" />

        <div className="cote-touchpoint-content">
          <span className="cote-touchpoint-label cote-touchpoint-reveal">
            BRAND TOUCHPOINT
          </span>

          <h2 className="cote-touchpoint-reveal">
            Beyond the Graphic.
          </h2>

          <p className="cote-touchpoint-reveal">
            브랜드의 시각 언어를 가상의 팝업 공간으로
            확장하여 오프라인에서도 일관된 브랜드 경험이
            이어지도록 구성했습니다.
          </p>

          <div className="cote-touchpoint-keywords">
            {KEYWORDS.map((item) => (
              <div
                className={`cote-touchpoint-keyword ${
                  item.active ? "is-active" : ""
                }`}
                key={item.text}
              >
                {item.text}

                {item.active && (
                  <span className="cote-touchpoint-vertical" />
                )}
              </div>
            ))}

            <div className="cote-touchpoint-horizontal" />

            <div className="cote-touchpoint-key-label">
              <span />
              Key Approach
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CoteTouchpoint;