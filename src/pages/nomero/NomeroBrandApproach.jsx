import { useRef, useState, useEffect } from "react";
import "./NomeroBrandApproach.css";

function NomeroBrandApproach() {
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
    <div
      ref={sectionRef}
      className={`nba-section ${
        isVisible ? "is-visible" : ""
      }`}
    >

      <h3 className="nba-section-title">
        KEY APPROACH
      </h3>

      <div className="nba-grid">

        {/* 01. Content Architecture */}

        <article className="nba-item">

          <div className="nba-visual">

            <svg
              viewBox="0 0 240 180"
              aria-hidden="true"
            >

              <rect
                className="nba-root"
                x="90"
                y="15"
                width="60"
                height="35"
                rx="2"
                fill="#c8e35f"
              />

              <path
                className="nba-architecture-line"
                d="
                  M120 50 V80
                  M30 80 H210
                  M30 80 V120
                  M120 80 V120
                  M210 80 V120
                "
                fill="none"
                stroke="#c8e35f"
                strokeWidth="1"
                pathLength="1"
              />

              {[5, 95, 185].map((x, index) => (
                <rect
                  key={index}
                  className="nba-child"
                  x={x}
                  y="120"
                  width="50"
                  height="35"
                  rx="2"
                  stroke="#c8e35f"
                  fill="#c8e35f"
                  fillOpacity="0.1"
                  style={{
                    "--index": index,
                  }}
                />
              ))}

            </svg>

          </div>

          <div className="nba-description">

            <h4>Content Architecture</h4>

            <p>
              브랜드 콘텐츠를 목적에 따라 구조화하고,
              직관적인 탐색 경험을 설계했습니다.
            </p>

          </div>

        </article>

        {/* 02. Seamless Navigation */}

        <article className="nba-item">

          <div className="nba-visual">

            <svg
              viewBox="0 0 240 180"
              aria-hidden="true"
            >

              {[0, 1, 2].map((index) => (
                <g
                  key={index}
                  className={`nba-window nba-window-${index}`}
                >

                  <rect
                    x="20"
                    y="10"
                    width="110"
                    height="80"
                    rx="3"
                    fill={
                      index === 2
                        ? "#c8e35f"
                        : "#191938"
                    }
                    stroke="#c8e35f"
                    strokeWidth="1"
                  />

                  <line
                    x1="20"
                    y1="27"
                    x2="130"
                    y2="27"
                    stroke={
                      index === 2
                        ? "#191938"
                        : "#c8e35f"
                    }
                  />

                  {[29, 36, 43].map((x) => (
                    <circle
                      key={x}
                      cx={x}
                      cy="19"
                      r="2"
                      fill={
                        index === 2
                          ? "#191938"
                          : "#c8e35f"
                      }
                    />
                  ))}

                </g>
              ))}

            </svg>

          </div>

          <div className="nba-description">

            <h4>Seamless Navigation</h4>

            <p>
              페이지를 유기적으로 연결해 콘텐츠 간
              자연스러운 이동 경험을 제공했습니다.
            </p>

          </div>

        </article>

        {/* 03. Immersive Interaction */}

        <article className="nba-item">

          <div className="nba-visual">

            <svg
              viewBox="0 0 240 180"
              aria-hidden="true"
            >

              {[20, 38, 56, 74].map((radius, index) => (
                <circle
                  key={index}
                  className="nba-ripple"
                  cx="120"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#c8e35f"
                  strokeWidth="1"
                  strokeOpacity={1 - index * 0.2}
                  style={{
                    "--index": index,
                  }}
                />
              ))}

              <circle
                className="nba-ripple-center"
                cx="120"
                cy="90"
                r="7"
                fill="#c8e35f"
              />

            </svg>

          </div>

          <div className="nba-description">

            <h4>Immersive Interaction</h4>

            <p>
              스크롤과 콘텐츠 전환에 따른 움직임으로
              몰입감 있는 브랜드 경험을 구현했습니다.
            </p>

          </div>

        </article>

      </div>

    </div>
  );
}

export default NomeroBrandApproach;