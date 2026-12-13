import { useState, useEffect, useRef } from "react";
import "./HaraConcept.css";


/* ==============================
   WHITE — AUTOMATIC MOTION
============================== */

function WhiteVisual() {
  return (
    <div
      className="hco-visual hco-white"
      aria-hidden="true"
    >

      <div className="hco-paper-stack">

        <div className="hco-paper hco-paper-back" />

        <div className="hco-paper hco-paper-front" />

      </div>

    </div>
  );
}


/* ==============================
   EMPTINESS — AUTOMATIC MOTION
============================== */

const DOTS = Array.from(
  { length: 81 },
  (_, index) => {

    const x = 80 + (index % 9) * 30;
    const y = 80 + Math.floor(index / 9) * 30;

    return {
      x,
      y,
      distance: Math.hypot(x - 200, y - 200),
    };

  }
);

function EmptinessVisual() {
  return (
    <svg
      className="hco-visual hco-emptiness"
      viewBox="0 0 400 400"
      aria-hidden="true"
    >

      {DOTS.map((dot, index) => (
        <circle
          key={index}
          cx={dot.x}
          cy={dot.y}
          r="2.5"
          fill="#171717"
          className="hco-dot"
          style={{
            "--delay": `${dot.distance * 0.002}s`,
          }}
        />
      ))}

    </svg>
  );
}


/* ==============================
   SENSE — AUTOMATIC MOTION
============================== */

function SenseVisual() {
  return (
    <svg
      className="hco-visual hco-sense"
      viewBox="0 0 400 400"
      aria-hidden="true"
    >

      {Array.from({ length: 24 }, (_, index) => {

        const radius = 12 + index * 6;

        return (
          <ellipse
            key={index}
            cx="200"
            cy="200"
            rx={radius}
            ry={radius}
            fill="none"
            stroke="#171717"
            strokeWidth="0.8"
            opacity={1 - (index / 23) * 0.4}
            className="hco-wave"
            style={{
              "--delay": `${index * -0.16}s`,
            }}
          />
        );

      })}

    </svg>
  );
}
/* ==============================
   DESIGN CONCEPT
============================== */

function HaraConcept() {

    const sectionRef = useRef(null);

const [isVisible, setIsVisible] = useState(false);


useEffect(() => {

  const section = sectionRef.current;

  if (!section) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      setIsVisible(entry.isIntersecting);
    },
    {
      threshold: 0.1,
    }
  );

  observer.observe(section);

  return () => observer.disconnect();

}, []);
    
    
  return (
    <section
  ref={sectionRef}
  className={`hco-section ${
    isVisible ? "is-playing" : ""
  }`}
>

      {/* 섹션 라벨 */}

      <div className="hco-section-label">
        <span>02 / DESIGN CONCEPT</span>
        <span>HARA KENYA — 2026</span>
      </div>


      {/* 메인 타이틀 */}

      <div className="hco-heading">

        <h2>
          Three perspectives.
          <br />
          One experience.
        </h2>

      </div>


      {/* 3가지 디자인 컨셉 */}

      <div className="hco-grid">


        {/* WHITE */}

        <article className="hco-item">

          <WhiteVisual />

          <div className="hco-item-description">

            <h3>White</h3>

            <span>가능성을 담는 색</span>

            <p>
              화이트 중심의 시각적 구성과 절제된 색채를
              통해 콘텐츠 자체에 집중할 수 있도록
              설계했습니다.
            </p>

                  </div>
                  


                  {/* <button
  type="button"
  className="hco-motion-control"
  aria-pressed={isPaused}
  onClick={() => setIsPaused((prev) => !prev)}
>
  {isPaused ? "Play motion" : "Pause motion"}
</button> */}

        </article>


        {/* EMPTINESS */}

        <article className="hco-item">

          <EmptinessVisual />

          <div className="hco-item-description">

            <h3>Emptiness</h3>

            <span>해석을 위한 여백</span>

            <p>
              충분한 여백과 정보의 밀도 조절을 통해
              사용자가 스스로 해석할 수 있는 공간을
              마련했습니다.
            </p>

          </div>

        </article>


        {/* SENSE */}

        <article className="hco-item">

          <SenseVisual />

          <div className="hco-item-description">

            <h3>Sense</h3>

            <span>감각을 통한 발견</span>

            <p>
              사용자의 행동에 반응하는 인터랙션을 통해
              정보를 감각적으로 발견하고 경험하도록
              구성했습니다.
            </p>

          </div>

        </article>

      </div>

    </section>
  );
}

export default HaraConcept;