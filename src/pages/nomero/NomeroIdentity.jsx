import {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
} from "react";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const base = import.meta.env.BASE_URL;

const colors = [
  {
    hex: "#191938",
    text: "#FFFFFF",
  },
  {
    hex: "#C8E35F",
    text: "#191938",
  },
  {
    hex: "#D70D20",
    text: "#FFFFFF",
  },
  {
    hex: "#7D7D93",
    text: "#FFFFFF",
  },
  {
    hex: "#F5F5F5",
    text: "#191938",
  },
  {
    hex: "#FFFFFF",
    text: "#191938",
  },
];

const keywords = [
  {
    title: "MINIMAL",
    type: "minimal",
    description:
      "불필요한 요소를 덜어내고 타이포그래피와 정돈된 레이아웃으로 메시지를 전달합니다.",
  },
  {
    title: "VIBRANT",
    type: "vibrant",
    description:
      "깊이 있는 네이비와 선명한 포인트 컬러로 브랜드의 에너지를 표현합니다.",
  },
  {
    title: "FLEXIBLE",
    type: "flexible",
    description:
      "일관된 디자인 규칙 안에서 다양한 컬러와 그래픽으로 유연하게 확장합니다.",
  },
];

function NomeroIdentity() {
  const [copied, setCopied] = useState(null);
  const [copyError, setCopyError] = useState(false);

  const timerRef = useRef(null);

    
    const identityRef = useRef(null);

useLayoutEffect(() => {

  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) return;

  const ctx = gsap.context(() => {

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".nomero-logo-construction",
        start: "top 85%",
        toggleActions: "play none none reset",
      },
    });

    // 가이드라인 드로잉 느낌의 마스킹

    tl.fromTo(
      ".nomero-logo-guide-image",
      {
        clipPath: "inset(0% 100% 0% 0%)",
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.5,
        ease: "power2.inOut",
      },
      0
    );

    // 로고 등장

    tl.fromTo(
      ".nomero-logo-symbol",
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
      },
      0.8
    );

  }, identityRef);

  return () => ctx.revert();

}, []);
    
    
  // 컬러 코드 복사

  const handleCopy = async (hex) => {
    clearTimeout(timerRef.current);

    try {
      await navigator.clipboard.writeText(hex);

      setCopied(hex);
      setCopyError(false);

    } catch {
      setCopied(null);
      setCopyError(true);
    }

    timerRef.current = setTimeout(() => {
      setCopied(null);
      setCopyError(false);
    }, 1800);
  };

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <section
  className="nomero-v2-identity"
  ref={identityRef}
>

      {/* 챕터 정보 */}

      <div className="nomero-v2-section-label">
        <span>03 / VISUAL IDENTITY</span>
        <span>NOMERO — 2026</span>
      </div>


      {/* 타이틀 및 설명 */}

      <div className="nomero-identity-heading">

        <h2>Visual Identity.</h2>

        <p>
          컬러, 타이포그래피, 그래픽 요소의 사용 원칙을 구축하고,
          Navy를 중심으로 제품별 포인트 컬러를 조합해
          브랜드의 일관성과 개성을 유지했습니다.
        </p>

      </div>


      {/* 로고 및 타이포그래피 */}

      <div className="nomero-identity-grid">

        {/* LOGO */}

        <div className="nomero-identity-logo">

  <span className="nomero-identity-label">
    LOGO
  </span>

  <div className="nomero-logo-construction">

    <img
      className="nomero-logo-guide-image"
      src={`${base}images/nomero/nomero-logo-guide.png`}
      alt=""
      aria-hidden="true"
    />

    <img
      className="nomero-logo-symbol"
      src={`${base}images/nomero/nomero-logo-construction.png`}
      alt="NOMERO 브랜드 로고"
    />

  </div>

</div>


        {/* TYPOGRAPHY */}

        <div className="nomero-identity-type">

          <span className="nomero-identity-label">
            TYPOGRAPHY
          </span>

          <div className="nomero-type-en">

            <span>EN / Montserrat</span>

            <strong>Montserrat</strong>

            <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>

            <p>abcdefghijklmnopqrstuvwxyz</p>

          </div>

          <div className="nomero-type-kr">

            <span>KR / Paperlogy</span>

            <strong>Paperlogy</strong>

            <p>가나다라마바사아자차카타파하</p>

          </div>

        </div>

      </div>


      {/* COLOR SYSTEM */}

      <div className="nomero-identity-color">

        <div className="nomero-color-heading">

          <span className="nomero-identity-label">
            COLOR SYSTEM
          </span>

          <span>Click to copy HEX code</span>

        </div>

        {[colors.slice(0, 3), colors.slice(3)].map(
          (row, index) => (

            <div
              className={`nomero-color-row color-row-${index + 1}`}
              key={index}
            >

              {row.map((color) => (

                <button
                  type="button"
                  key={color.hex}
                  className="nomero-color-item"
                  onClick={() => handleCopy(color.hex)}
                  aria-label={`${color.hex} 컬러 코드 복사`}
                  style={{
                    backgroundColor: color.hex,
                    color: color.text,
                  }}
                >

                  <span>{color.hex}</span>

                  <span className="nomero-color-copy">
                    {copied === color.hex
                      ? "Copied!"
                      : copyError
                      ? "Copy unavailable"
                      : "Copy ↗"}
                  </span>

                </button>

              ))}

            </div>

          )
        )}

        <span
          className="nomero-copy-status"
          role="status"
        >
          {copied
            ? `${copied} 복사 완료`
            : copyError
            ? "컬러 코드를 복사할 수 없습니다."
            : ""}
        </span>

      </div>


      {/* DESIGN KEYWORDS */}

      <div className="nomero-identity-keywords">

        <span className="nomero-identity-label">
          DESIGN KEYWORDS
        </span>

        <div className="nomero-keyword-grid">

          {keywords.map((keyword) => (

            <article
              className="nomero-keyword-circle"
              key={keyword.type}
            >

              {/* 움직이는 그래픽 */}

              <div
                className={`nomero-keyword-motion motion-${keyword.type}`}
                aria-hidden="true"
              >

                {Array.from({
                  length:
                    keyword.type === "minimal"
                      ? 4
                      : keyword.type === "vibrant"
                      ? 3
                      : 1,
                }).map((_, index) => (

                  <span key={index} />

                ))}

              </div>

              <h3>{keyword.title}</h3>

              <p>{keyword.description}</p>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}

export default NomeroIdentity;