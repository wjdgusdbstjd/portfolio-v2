import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./MyunghwarangParents.css";

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

const CONTENTS = [
  {
    image: "myunghwarang-parents-01.png",
    keyword: "ACTIVITY RECORD",
    title: "활동 기록",
    description:
      "아이의 작품과 미술 활동 과정을 한눈에 확인할 수 있도록 정보를 구조화했습니다.",
  },
  {
    image: "myunghwarang-parents-02.png",
    keyword: "AI ART APPRECIATION",
    title: "AI 작품 감상",
    description:
      "아이의 작품에 담긴 표현과 특징을 살펴보며 아이의 생각을 이해할 수 있도록 구성했습니다.",
  },
  {
    image: "myunghwarang-parents-03.png",
    keyword: "GROWTH REPORT",
    title: "성장 리포트",
    description:
      "누적된 활동 기록을 시각화하여 아이의 변화와 성장 과정을 직관적으로 확인할 수 있도록 설계했습니다.",
  },
];

function MyunghwarangParents() {
  const sectionRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mhp-reveal",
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
            trigger: ".mhp-intro",
            start: "top 90%",
            toggleActions: "restart reset restart reset",
          },
        }
      );

      gsap.fromTo(
        ".mhp-tablet",
        {
          y: 50,
          opacity: 0,
          scale: 0.97,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".mhp-showcase",
            start: "top 85%",
            toggleActions: "restart reset restart reset",
          },
        }
      );

      const visibilityTrigger = ScrollTrigger.create({
        trigger: ".mhp-showcase",
        start: "top 90%",
        end: "bottom 10%",
        onToggle: (self) => {
          setIsVisible(self.isActive);
        },
      });

      setIsVisible(visibilityTrigger.isActive);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* 자동 화면 전환 */

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      setActiveIndex(
        (prev) => (prev + 1) % CONTENTS.length
      );

      setCycle((prev) => prev + 1);
    }, 5000);

    return () => clearTimeout(timer);
  }, [activeIndex, isVisible, cycle]);

  /* 직접 화면 선택 */

  const handleSelect = (index) => {
    setActiveIndex(index);
    setCycle((prev) => prev + 1);
  };

  return (
    <section className="mhp-section" ref={sectionRef}>
      <div className="mhp-section-label">
        <span>06 / FOR PARENTS</span>
        <span>MYUNGHWARANG — 2026</span>
      </div>

      <div className="mhp-intro">
        <h2 className="mhp-reveal">
          아이의 표현을 기록하고,
          <br />
          <em>성장의 변화를 발견하다.</em>
        </h2>

        <p className="mhp-reveal">
          활동 기록과 AI 작품 감상, 성장 리포트를
          중심으로 정보를 구조화하고, 정돈된
          레이아웃과 명확한 시각적 위계를 통해
          부모가 아이의 활동과 성장 과정을
          쉽게 이해할 수 있도록 설계했습니다.
        </p>
      </div>

      <div className="mhp-showcase">
        <div className="mhp-tablet">
          <div className="mhp-camera" />

          <div className="mhp-screen">
            {CONTENTS.map((item, index) => (
              <img
                key={item.image}
                src={`${BASE}images/myunghwarang/${item.image}`}
                alt={item.title}
                className={
                  index === activeIndex ? "active" : ""
                }
                aria-hidden={index !== activeIndex}
              />
            ))}
          </div>
        </div>

        <div className="mhp-controls">
          {CONTENTS.map((item, index) => (
            <button
              type="button"
              key={item.title}
              className={`mhp-control ${
                index === activeIndex ? "active" : ""
              }`}
              onClick={() => handleSelect(index)}
              aria-pressed={index === activeIndex}
            >
              <div className="mhp-progress">
                {index === activeIndex && isVisible && (
                  <span
                    className="mhp-progress-fill"
                    key={`${activeIndex}-${cycle}`}
                  />
                )}
              </div>

              <span className="mhp-keyword">
                {item.keyword}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MyunghwarangParents;