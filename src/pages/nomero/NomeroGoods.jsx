import { useState, useRef, useEffect } from "react";
import NomeroTote3D from "./NomeroTote3D";
import NomeroBottle3D from "./NomeroBottle3D";
import "./NomeroGoods.css";

const COLORS = [
  {
    name: "Navy / Red",
    fabric: "#191938",
    graphic: "#d70d20",
  },
  {
    name: "Lime / Red",
    fabric: "#c8e35f",
    graphic: "#d70d20",
  },
  {
    name: "Lime / White",
    fabric: "#c8e35f",
    graphic: "#ffffff",
  },
  {
    name: "Red / White",
    fabric: "#d70d20",
    graphic: "#ffffff",
  },
  {
    name: "Red / Lime",
    fabric: "#d70d20",
    graphic: "#c8e35f",
  },
];

function NomeroGoods() {
  const [selected, setSelected] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const viewerRef = useRef(null);

  const currentColor = COLORS[selected];

  useEffect(() => {
    const element = viewerRef.current;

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
    <section className="ng-section">

      {/* 01. 챕터 제목 */}

      <div className="nomero-v2-section-label">
        <span>06 / BRAND GOODS</span>
        <span>NOMERO — 2026</span>
      </div>

      <div className="ng-intro">

  <h2 className="ng-intro-title">
    Carry Your
    <br />
    <em>Choice.</em>
  </h2>

  <div className="ng-intro-description">

    <p>
      노메로가 추구하는 자유로운 선택의 가치를
      일상에서도 경험할 수 있도록
      에코백을 기획했습니다.
    </p>

    <p>
      세 가지 브랜드 컬러와 다섯 가지 그래픽 조합을 통해
      브랜드의 일관성을 유지하면서도
      개인의 취향에 따라 선택할 수 있도록 디자인했습니다.
    </p>

  </div>

</div>

      {/* 02. 3D SHOWCASE */}

      <div className="ng-showcase">

        <div className="ng-showcase-header">
          <span>01 / TOTE BAG</span>
          <span>360° INTERACTIVE VIEW</span>
        </div>

        <div className="ng-showcase-layout">

          {/* 배경 타이포그래피 */}

          <div
  className="ng-background-type"
  style={{
    color: currentColor.fabric,
    opacity:
      currentColor.fabric === "#c8e35f"
        ? 0.4
        : 0.12,
  }}
  aria-hidden="true"
>
  nomero
</div>

          {/* 3D 에코백 */}

          <div
            className="ng-3d-viewer"
            ref={viewerRef}
          >
            {isVisible && (
              <NomeroTote3D
                color={currentColor.fabric}
                graphicColor={currentColor.graphic}
                autoRotate={
                  !window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches
                }
              />
            )}

            <span className="ng-viewer-guide">
              ↔ Drag to rotate
            </span>
          </div>

          {/* 왼쪽 하단 컬러 선택 */}

          <div className="ng-product-info">

            <div className="ng-color-info">

              <span>COLOR VARIATION</span>

              <div
                className="ng-color-name"
                aria-live="polite"
              >
                <strong key={currentColor.name}>
                  {currentColor.name}
                </strong>
              </div>

            </div>

            <div className="ng-color-options">

              {COLORS.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  className={`ng-color-option ${
                    selected === index
                      ? "is-active"
                      : ""
                  }`}
                  aria-label={item.name}
                  aria-pressed={selected === index}
                  onClick={() => setSelected(index)}
                >

                  <span
                    className="ng-color-circle"
                    style={{
                      backgroundColor: item.fabric,
                    }}
                  >
                    <span
                      className="ng-color-dot"
                      style={{
                        backgroundColor: item.graphic,
                      }}
                    />
                  </span>

                </button>
              ))}

            </div>

          </div>

          {/* 오른쪽 하단 컬러 번호 */}

          <div
            className="ng-color-counter"
            aria-hidden="true"
          >

            <div className="ng-counter-window">

              <div
                className="ng-counter-track"
                style={{
                  transform: `translateY(-${selected * 20}%)`,
                }}
              >

                {COLORS.map((item, index) => (
                  <span key={item.name}>
                    0{index + 1}
                  </span>
                ))}

              </div>

            </div>

            <span className="ng-counter-total">
              / 05
            </span>

          </div>

        </div>

        {/* 03. 하단 정보 */}

        <div className="ng-showcase-footer">
          <span>EVERYDAY COLLECTION.</span>
          <span>3 COLORS / 5 VARIATIONS</span>
        </div>

          </div>
          

          {/* 02. BOTTLE SHOWCASE */}

<div className="ng-bottle-showcase">

  <div className="ng-showcase-header">

    <span>02 / BOTTLE</span>

    <span>360° INTERACTIVE VIEW</span>

  </div>

  <div className="ng-bottle-viewer">

    <NomeroBottle3D />

  </div>

</div>

    </section>
  );
}

export default NomeroGoods;