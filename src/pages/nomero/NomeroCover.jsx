import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const base = import.meta.env.BASE_URL;

function NomeroCover() {
  const coverRef = useRef(null);

  useLayoutEffect(() => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      // 01. 배경 어둡게 전환

      tl.fromTo(
        ".nomero-v2-cover-shade",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.2,
        },
        0
      );

      // 02. 프로젝트 분류 등장

      tl.fromTo(
        ".nomero-v2-cover-label",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        0.2
      );

      // 03. 로고 마스킹 등장

      tl.fromTo(
        ".nomero-v2-cover-logo img",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.4,
        },
        0.25
      );

      // 04. 브랜드 슬로건 등장

      tl.fromTo(
        ".nomero-v2-cover-slogan",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
        },
        0.9
      );

      // 05. 하단 정보 등장

      tl.fromTo(
        ".nomero-v2-cover-meta-item",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
        },
        1.1
      );

    }, coverRef);

    return () => ctx.revert();

  }, []);

  return (
    <section
      className="nomero-v2-cover"
      ref={coverRef}
    >

      {/* 배경 이미지 */}

      <div className="nomero-v2-cover-bg">
        <img
          src={`${base}images/nomero.png`}
          alt=""
        />
      </div>

      <div className="nomero-v2-cover-shade" />


      {/* 중앙 브랜드 로고 */}

      <div className="nomero-v2-cover-main">

        <span className="nomero-v2-cover-label">
          01 / BRAND CONTENT
        </span>

        <div className="nomero-v2-cover-logo">
          <img
            src={`${base}images/nomero/nomero-cover-logo.png`}
            alt="NOMERO"
          />
        </div>

        <p className="nomero-v2-cover-slogan">
          Stop counting. Start choosing.
        </p>

      </div>


      {/* 하단 프로젝트 정보 */}

      <div className="nomero-v2-cover-meta">

        <div className="nomero-v2-cover-meta-item">
          <span>PROJECT</span>
          <p>Team Project</p>
        </div>

        <div className="nomero-v2-cover-meta-item">
          <span>PERIOD</span>
          <p>March — November, 2026</p>
        </div>

        <div className="nomero-v2-cover-meta-item">
          <span>CONTRIBUTION</span>
          <p>40%</p>
        </div>

        <div className="nomero-v2-cover-meta-item">
          <span>SCROLL TO EXPLORE</span>
          <p>↓</p>
        </div>

      </div>

    </section>
  );
}

export default NomeroCover;