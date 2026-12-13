import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const keywords = [
  "CALORIES",
  "NUMBERS",
  "RESTRICTIONS",
  "FIXED STANDARDS",
  "PRESSURE",
  "COUNTING",
];

const backgrounds = [
  {
    label: "01 / BACKGROUND",
    title: "식사의 필요성은 알지만, 실천은 쉽지 않습니다.",
    description:
      "사용자 조사에서 식사 준비의 번거로움과 시간 부족, 불규칙한 식습관이 주요 어려움으로 나타났습니다. 이를 바탕으로 사용자가 자신에게 맞는 한 끼를 쉽게 선택할 수 있는 경험을 기획했습니다.",
  },
  {
    label: "02 / RESEARCH INSIGHT",
    title: "좋은 기능만큼, 선택하고 싶은 모습도 중요합니다.",
    description:
      "제품의 심미성과 시각적 표현이 소비자의 선택에 영향을 줄 수 있다는 점에 주목했습니다. 이에 대체식을 기능 중심의 보충제가 아닌, 취향과 감각을 담은 라이프스타일 제품으로 재해석했습니다.",
  },
];

const values = [
  {
    number: "01",
    title: "SITUATION",
    description:
      "사용자의 시간과 상황에 따라 달라지는 필요에 주목했습니다.",
  },
  {
    number: "02",
    title: "PRODUCT",
    description:
      "상황별 기능과 원료를 구분하고, 감각적인 제품 경험으로 확장합니다.",
  },
  {
    number: "03",
    title: "EXPERIENCE",
    description:
      "제품 선택부터 패키지와 굿즈까지 하나의 브랜드 경험으로 연결했습니다.",
  },
];
function NomeroStrategy() {
  const sectionRef = useRef(null);
  const diagramRef = useRef(null);

  useLayoutEffect(() => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const ctx = gsap.context(() => {



        gsap.fromTo(
  ".nomero-design-step",
  {
    opacity: 0,
    y: 25,
  },
  {
    opacity: 1,
    y: 0,

    duration: 0.9,
    stagger: 0.2,

    ease: "power3.out",

    scrollTrigger: {
      trigger: ".nomero-design-strategy-flow",
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  }
        );
        
        
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: diagramRef.current,
          start: "top 85%",
          end: "center 45%",
          scrub: 0.8,
        },
      });

      // 01. 기존 키워드 취소선

      tl.fromTo(
        ".nomero-strategy-keyword-line",
        {
          scaleX: 0,
        },
        {
          scaleX: 1,
          stagger: 0.08,
          duration: 0.6,
          transformOrigin: "left center",
          ease: "power2.inOut",
        },
        0
      );

      // 02. 기존 키워드 흐려짐

      tl.fromTo(
        ".nomero-strategy-keyword",
        {
          opacity: 1,
          x: 0,
        },
        {
          opacity: 0.35,
          x: 15,
          stagger: 0.06,
          duration: 0.8,
        },
        0.2
      );

      // 03. 화살표 등장

      tl.fromTo(
        ".nomero-strategy-arrow",
        {
          opacity: 0,
          x: -25,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
        },
        0.4
      );

      // 04. 핵심 브랜드 가치 확장

      tl.fromTo(
        ".nomero-strategy-choice",
        {
          scale: 0.5,
          opacity: 0.4,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
        },
        0.3
      );

      // 05. 외곽 원형 라인 확장

      tl.fromTo(
        ".nomero-strategy-choice-ring",
        {
          scale: 0.8,
          opacity: 0,
        },
        {
          scale: 1.15,
          opacity: 1,
          duration: 0.8,
        },
        0.7
      );

    }, sectionRef);

    return () => ctx.revert();

  }, []);

  return (
    <section
      className="nomero-v2-strategy"
      ref={sectionRef}
    >

      {/* 01. 챕터 정보 */}

      <div className="nomero-v2-section-label">
        <span>02 / BRAND STRATEGY</span>
        <span>NOMERO — 2026</span>
      </div>

          


          {/* BACKGROUND & RESEARCH INSIGHT */}

<div className="nomero-strategy-research">

  {backgrounds.map((item) => (
    <article
      className="nomero-research-item"
      key={item.label}
    >
      <span>{item.label}</span>

      <h3>{item.title}</h3>

      <p>{item.description}</p>
    </article>
  ))}

</div>


{/* DESIGN STRATEGY */}

<div className="nomero-design-strategy">

  <span className="nomero-strategy-sub-label">
    03 / DESIGN STRATEGY
  </span>

  <div className="nomero-design-strategy-flow">

    {values.map((value) => (
      <div
        className="nomero-design-step"
        key={value.number}
      >

        <div className="nomero-design-circle">

          <span>{value.number}</span>

          <h3>{value.title}</h3>

        </div>

        <p>{value.description}</p>

      </div>
    ))}

  </div>

</div>


{/* BRAND CONCEPT */}

<span className="nomero-strategy-sub-label">
  04 / BRAND CONCEPT
          </span>
          


      {/* 02. 메인 타이틀 */}

      <div className="nomero-strategy-heading">

        <h2>
  Stop counting.
  <br />
  <em>Start choosing.</em>
</h2>

        <p>
  정해진 기준에 맞추는 식사에서
  나만의 기준으로 선택하는 식사로.
</p>

      </div>


      {/* 03. 인터랙티브 도식화 */}

      <div
        className="nomero-strategy-diagram"
        ref={diagramRef}
      >

        {/* 기존 식사에 대한 인식 */}

        <div className="nomero-strategy-before">

          <div className="nomero-strategy-keywords">

            {keywords.map((keyword, index) => (

              <span
                key={keyword}
                className={`nomero-strategy-keyword keyword-${index + 1}`}
              >

                {keyword}

                <span
                  className="nomero-strategy-keyword-line"
                />

              </span>

            ))}

          </div>

          <p className="nomero-strategy-caption">
            EXISTING PERCEPTION
          </p>

        </div>


        {/* 중앙 화살표 */}

        <div className="nomero-strategy-arrow">
          <svg
            viewBox="0 0 100 40"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 20 H95 M78 3 L95 20 L78 37"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </div>


        {/* 새로운 브랜드 가치 */}

        <div className="nomero-strategy-after">

          <div className="nomero-strategy-choice">

            <div className="nomero-strategy-choice-ring" />

            <strong>CHOICE.</strong>

            <span>Your own lifestyle.</span>

          </div>

          <p className="nomero-strategy-caption">
            NEW BRAND VALUE
          </p>

        </div>

      </div>


      

    </section>
  );
}

export default NomeroStrategy;