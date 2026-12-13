import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ProjectLinks from "../../components/ProjectLinks";
import { PROJECT_LINKS } from "../../data/projectLinks";


import "./HaraOverview.css";

gsap.registerPlugin(ScrollTrigger);

function HaraOverview() {

    const sectionRef = useRef(null);

useLayoutEffect(() => {
  const mm = gsap.matchMedia();

  mm.add(
    "(prefers-reduced-motion: no-preference)",
    () => {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      // 상단 라벨 등장

      tl.fromTo(
        ".ho-section-label",
        {
          opacity: 0,
          y: 15,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
        }
      );

      // 이미지 등장

      tl.fromTo(
        ".ho-background",
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 1.6,
          ease: "power2.out",
        },
        "-=0.3"
      );

      tl.fromTo(
        ".ho-background img",
        {
          scale: 1.06,
        },
        {
          scale: 1,
          duration: 2,
          ease: "power2.out",
        },
        "<"
      );

      // 타이틀 등장

      tl.fromTo(
        ".ho-title-line",
        {
          yPercent: 110,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
        },
        "<0.2"
      );

      // 한글 설명 등장

      tl.fromTo(
        ".ho-description p",
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
        },
        "-=0.4"
      );

      // 하단 프로젝트 정보

      gsap.fromTo(
        ".ho-info-group",
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",

          scrollTrigger: {
            trigger: ".ho-information",
            start: "top 90%",
            once: true,
          },
        }
      );

    },
    sectionRef
  );

  return () => mm.revert();

}, []);
    
    
  return (
    <section
  className="ho-section"
  ref={sectionRef}
>

      {/* 상단 섹션 라벨 */}

      <div className="ho-section-label">
        <span>01 / PROJECT OVERVIEW</span>
        <span>HARA KENYA — 2026</span>
      </div>

      {/* 메인 콘텐츠 */}

      <div className="ho-main">

        {/* 배경 이미지 */}

        <div className="ho-background">
          <img
            src={`${import.meta.env.BASE_URL}images/hara/hara-overview.png`}
            alt="하라 켄야"
          />
        </div>

        {/* 프로젝트 기획 의도 */}

        <div className="ho-content">

          <div className="ho-heading">

  <h2>

    <span className="ho-title-mask">
      <span className="ho-title-line">
        From philosophy
      </span>
    </span>

    <span className="ho-title-mask">
      <span className="ho-title-line">
        to experience.
      </span>
    </span>

  </h2>

</div>

          <div className="ho-description">

            <p>
              하라 켄야의 디자인 철학을
              단순히 읽고 이해하는 정보에서 벗어나,
              사용자가 직접 발견하고 경험할 수 있는
              인터랙티브 웹 콘텐츠로 재해석했습니다.
            </p>

            <p>
              여백과 감각, 정보의 절제라는 추상적인 개념을
              콘텐츠의 구조와 시각적 표현,
              인터랙션에 반영했습니다.
            </p>

          </div>

        </div>

      </div>

      {/* 프로젝트 정보 */}

      <div className="ho-information">

        <div className="ho-info-group">
          <span>PROJECT TYPE</span>
          <p>Personal Project</p>
        </div>

        <div className="ho-info-group">
          <span>ROLE</span>
          <p>Planning</p>
          <p>Design & Development</p>
        </div>

        <div className="ho-info-group">
          <span>OUTPUT</span>
          <p>Interactive Website</p>
        </div>

          </div>
          
          <ProjectLinks
  links={PROJECT_LINKS.hara}
  color="#202020"
  hoverColor="#FFFFFF"
          />
          

    </section>
  );
}

export default HaraOverview;