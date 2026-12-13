import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./MyunghwarangCover.css";

function MyunghwarangCover() {
  const sectionRef = useRef(null);

  const base = import.meta.env.BASE_URL;

  useEffect(() => {
    const ctx = gsap.context(() => {

      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      const tl = gsap.timeline();

      tl.fromTo(
        ".mhc-background",
        { scale: 1.06 },
        {
          scale: 1,
          duration: 2.2,
          ease: "power3.out",
        }
      )

      .from(
        ".mhc-overlay",
        {
          opacity: 0,
          duration: 1.2,
        },
        0
      )

      .from(
        ".mhc-title-inner",
        {
          yPercent: 110,
          duration: 1.2,
          ease: "power4.out",
        },
        0.25
      )

      .from(
        ".mhc-subtitle",
        {
          y: 25,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        },
        0.7
      )

      .from(
        ".mhc-description",
        {
          y: 20,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        },
        0.9
      )

      .from(
        ".mhc-info-item",
        {
          y: 15,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        },
        1.1
      )

      .from(
        ".mhc-scroll",
        {
          opacity: 0,
          duration: 0.8,
        },
        1.4
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="mhc-section"
      ref={sectionRef}
    >

      {/* 배경 이미지 */}

      <div className="mhc-background">

        <img
          src={`${base}images/myunghwarang/myunghwarang-cover-bg.png`}
          alt="명화랑 미술교육 서비스를 이용하는 어린이"
          fetchPriority="high"
        />

      </div>

      {/* 왼쪽 그라데이션 */}

      <div
        className="mhc-overlay"
        aria-hidden="true"
      />

      {/* 메인 타이틀 */}

      <div className="mhc-content">

        <div className="mhc-content-inner">

          <h1 className="mhc-title">

            <span className="mhc-title-inner">
              명화랑
            </span>

          </h1>

          <h2 className="mhc-subtitle">
  명화 감상에서 나만의 표현까지.
</h2>

          <p className="mhc-description">
            5–7세 아동의 눈높이에 맞춰 명화를
            재해석하고, 디지털 감상과 오프라인
            미술 활동, 작품 기록 및 성장 콘텐츠를
            연결하는 아동 미술교육 서비스입니다.
          </p>

        </div>

      </div>

      {/* 하단 프로젝트 정보 */}

      <div className="mhc-project-info">

        <div className="mhc-info-item">

          <span>PERIOD</span>
          <p>April – June, 2026</p>

        </div>

        <div className="mhc-info-item">

          <span>PROJECT TYPE</span>
          <p>Personal Project</p>

        </div>

        <div className="mhc-info-item">

          <span>CONTRIBUTION</span>
          <p>100%</p>

        </div>

        <div className="mhc-info-item">

          <span>ROLE</span>

          <p>
            Service Planning · Content Design
            <br />
            UX/UI Design · Visual Design
          </p>

        </div>

      </div>

      {/* 스크롤 안내 */}

      <div className="mhc-scroll">

        <span>SCROLL TO EXPLORE</span>

        <span className="mhc-scroll-line" />

      </div>

    </section>
  );
}

export default MyunghwarangCover;