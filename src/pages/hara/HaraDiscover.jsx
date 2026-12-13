import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./HaraDiscover.css";

gsap.registerPlugin(ScrollTrigger);

function HaraDiscover() {
  const sectionRef = useRef(null);
  

  const discoverUrl =
    "https://wjdgusdbstjd.github.io/HARA-kenya/index.html";

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".hdi-web-area", {
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".hdi-layout",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".hdi-content > *", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".hdi-layout",
          start: "top 85%",
          once: true,
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="hdi-section"
      ref={sectionRef}
    >

      {/* SECTION LABEL */}

      <div className="hdi-section-label">
        <span>04 / DISCOVER</span>
        <span>HARA KENYA — 2026</span>
      </div>

      {/* MAIN LAYOUT */}

      <div className="hdi-layout">

        {/* 왼쪽 실제 웹사이트 */}

<div className="hdi-web-area">

  <div className="hdi-web-preview">

    <iframe
      src={discoverUrl}
      title="Hara Kenya Discover Website"
      loading="lazy"
    />

  </div>

  <div className="hdi-web-footer">

    <span>LIVE WEBSITE</span>

    <a
      href={discoverUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      Open Website ↗
    </a>

  </div>

</div>

        {/* 오른쪽 기획 설명 */}

        <div className="hdi-content">

          <h2>
            Discovering
            <br />
            the philosophy.
          </h2>

          <p className="hdi-description">
            디자이너의 배경과 디자인 철학을 단계적으로
            전달하여 사용자가 하라 켄야의 디자인 세계를
            자연스럽게 탐색할 수 있도록 구성했습니다.
          </p>

          <div className="hdi-approach-item">

            <h3>Information Structure</h3>

            <p>
              디자이너의 배경부터 주요 활동,
              디자인 철학까지 정보를 단계적으로 구성해
              자연스러운 이해의 흐름을 설계했습니다.
            </p>

          </div>

          <div className="hdi-approach-item">

            <h3>Visual Restraint</h3>

            <p>
              절제된 색채와 타이포그래피,
              충분한 여백을 활용하여 핵심 정보에
              집중할 수 있도록 구성했습니다.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HaraDiscover;