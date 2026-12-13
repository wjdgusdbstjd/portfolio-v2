import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CoteGraphic.css";

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

const COLORS = [
  { name: "Orange", hex: "#FF650B" },
  { name: "Cream", hex: "#FFFBE8" },
  { name: "Pink", hex: "#FFC0BE" },
  { name: "Blue", hex: "#C8DEFA" },
  { name: "Yellow", hex: "#FFF1AF" },
];

const POSTERS = [
  "cote-poster-01.png",
  "cote-poster-02.png",
  "cote-poster-03.png",
];

function CoteGraphic() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cote-graphic-reveal",
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "restart none restart none",
          },
        }
      );

      gsap.fromTo(
        ".cote-graphic-color",
        {
          y: 30,
          opacity: 0,
          scale: 0.92,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".cote-graphic-palette",
            start: "top 85%",
            toggleActions: "restart none restart none",
          },
        }
      );

      gsap.fromTo(
        ".cote-graphic-poster-image",
        {
          clipPath: "inset(100% 0 0 0)",
        },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 1.4,
          stagger: 0.18,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".cote-graphic-posters",
            start: "top 85%",
            toggleActions: "restart none restart none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="cote-graphic-section"
      ref={sectionRef}
    >
      <div className="cote-graphic-label cote-graphic-reveal">
        GRAPHIC IDENTITY
      </div>

      <div className="cote-graphic-intro">
        <h2 className="cote-graphic-reveal">
          Playful but
          <br />
          Consistent.
        </h2>

        <p className="cote-graphic-reveal">
          제품마다 다른 컬러와 그래픽을 적용하면서도
          일관된 타이포그래피와 레이아웃을 통해
          하나의 브랜드로 인식되도록 설계했습니다.
        </p>
      </div>

      <div className="cote-graphic-palette">
        {COLORS.map((color) => (
          <div
            className="cote-graphic-color"
            key={color.name}
          >
            <div
              className="cote-graphic-color-box"
              style={{ backgroundColor: color.hex }}
            >
              <div className="cote-graphic-color-info">
                <span>{color.name}</span>
                <span>{color.hex}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cote-graphic-posters">
        {POSTERS.map((poster, index) => (
          <div
            className="cote-graphic-poster"
            key={poster}
          >
            <img
              className="cote-graphic-poster-image"
              src={`${BASE}images/cote/${poster}`}
              alt={`꼬떼아꼬떼 팝업 포스터 ${index + 1}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default CoteGraphic;