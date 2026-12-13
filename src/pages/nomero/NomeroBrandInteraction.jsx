import { useState, useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./NomeroBrandInteraction.css";

gsap.registerPlugin(ScrollTrigger);

const CONTENT = {
  home: {
    number: "01",
    label: "BRAND EXPERIENCE",
    title: "브랜드의 첫인상을 시각적으로 전달하다.",
    description:
      "대형 이미지와 타이포그래피, 자연스러운 전환 효과로 NOMERO의 브랜드 아이덴티티를 강조했습니다.",
  },

  shop: {
    number: "02",
    label: "PRODUCT EXPERIENCE",
    title: "제품의 개성을 직관적으로 탐색하다.",
    description:
      "제품별 비주얼과 컬러를 반영하고, 목록과 상세 페이지를 연결해 일관된 제품 탐색 경험을 구현했습니다.",
  },

  magazine: {
    number: "03",
    label: "EDITORIAL EXPERIENCE",
    title: "브랜드의 이야기를 콘텐츠로 확장하다.",
    description:
      "화보 이미지와 타이포그래피를 활용해 매거진을 구성하고, 기사로 이어지는 탐색 구조를 구현했습니다.",
  },
};

function NomeroBrandInteraction() {
  const sectionRef = useRef(null);
  const descriptionRef = useRef(null);

  const [active, setActive] = useState("home");

  const content = CONTENT[active];

  // 도식화 연결선 순차 등장
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".nbi-line",
            {
              scaleY: 0,
              opacity: 0,
            },
            {
              scaleY: 1,
              opacity: 1,
              duration: 0.8,
              stagger: 0.15,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ".nbi-diagram",
                start: "top 85%",
                once: true,
              },
            }
          );
        }
      );

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 탐색 노드 변경 시 설명 전환
  useLayoutEffect(() => {
    if (!descriptionRef.current) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const animation = gsap.fromTo(
      descriptionRef.current,
      {
        opacity: 0,
        y: 12,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
      }
    );

    return () => animation.kill();
  }, [active]);

  return (
    <div
      className="nbi-section"
      ref={sectionRef}
    >

      <h3 className="nbi-section-title">
        INTERACTION DESIGN
      </h3>

      <div className="nbi-layout">

        {/* 웹사이트 탐색 구조 */}

        <div
          className={`nbi-diagram active-${active}`}
        >

          {/* HOME */}

          <div className="nbi-home-row">

            <button
              type="button"
              className={`nbi-node nbi-home ${
                active === "home" ? "is-active" : ""
              }`}
              onClick={() => setActive("home")}
              aria-pressed={active === "home"}
            >
              HOME
            </button>

          </div>

          {/* HOME 연결선 */}

          <div className="nbi-root-connector nbi-line">

            <span className="nbi-connect-left" />
            <span className="nbi-connect-right" />

          </div>

          {/* SHOP / MAGAZINE */}

          <div className="nbi-branches">

            <div className="nbi-branch">

              <button
                type="button"
                className={`nbi-node ${
                  active === "shop" ? "is-active" : ""
                }`}
                onClick={() => setActive("shop")}
                aria-pressed={active === "shop"}
              >
                SHOP
              </button>

              <div
                className="nbi-branch-line nbi-line"
              />

              <button
                type="button"
                className={`nbi-node nbi-child ${
                  active === "shop" ? "is-active" : ""
                }`}
                onClick={() => setActive("shop")}
                aria-pressed={active === "shop"}
              >
                PRODUCT DETAIL
              </button>

            </div>

            <div className="nbi-branch">

              <button
                type="button"
                className={`nbi-node ${
                  active === "magazine" ? "is-active" : ""
                }`}
                onClick={() => setActive("magazine")}
                aria-pressed={active === "magazine"}
              >
                MAGAZINE
              </button>

              <div
                className="nbi-branch-line nbi-line"
              />

              <button
                type="button"
                className={`nbi-node nbi-child ${
                  active === "magazine"
                    ? "is-active"
                    : ""
                }`}
                onClick={() => setActive("magazine")}
                aria-pressed={active === "magazine"}
              >
                ARTICLE
              </button>

            </div>

          </div>

          <span className="nbi-guide">
            Select a node to explore the design approach.
          </span>

        </div>

        {/* 선택한 콘텐츠에 따른 설명 */}

        <div
          className="nbi-description-area"
          aria-live="polite"
        >

          <div
            className="nbi-description"
            ref={descriptionRef}
          >

            <span className="nbi-number">
              {content.number} / 03
            </span>

            <span className="nbi-label">
              {content.label}
            </span>

            <h4>{content.title}</h4>

            <p>{content.description}</p>

          </div>

          {/* 콘텐츠 이동 버튼 */}

          <div className="nbi-pagination">

            {Object.keys(CONTENT).map((key) => (
              <button
                key={key}
                type="button"
                className={
                  active === key ? "is-active" : ""
                }
                aria-label={CONTENT[key].label}
                aria-pressed={active === key}
                onClick={() => setActive(key)}
              >
                {CONTENT[key].number}
              </button>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default NomeroBrandInteraction;