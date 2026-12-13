import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectLinks from "../../components/ProjectLinks";
import { PROJECT_LINKS } from "../../data/projectLinks";

gsap.registerPlugin(ScrollTrigger);

const roles = [
  "Goods Design",
  "Web Development",
  "Interaction Design",
  "App UI Design",
];

const tools = [
  "Figma",
  "Illustrator",
  "Photoshop",
  "React",
  "JavaScript",
  "GSAP",
  "HTML / CSS",
];

function NomeroOverview() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const ctx = gsap.context(() => {

      gsap.fromTo(
        ".nomero-v2-overview-title span",
        {
          yPercent: 110,
        },
        {
          yPercent: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: "power3.out",

          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "restart none none reset",
          },
        }
      );

    }, sectionRef);

    return () => ctx.revert();

  }, []);

  return (
    <section
      className="nomero-v2-overview"
      ref={sectionRef}
    >

      {/* 챕터 정보 */}

      <div className="nomero-v2-section-label">
        <span>01 / PROJECT OVERVIEW</span>
        <span>NOMERO — 2026</span>
      </div>


      {/* 프로젝트 소개 */}

      <div className="nomero-v2-overview-main">

        <div className="nomero-v2-overview-title">

          <div>
  <span>Stop counting.</span>
</div>

<div>
  <span>Start choosing.</span>
</div>

          <div className="nomero-v2-overview-dot" />

        </div>

        <div className="nomero-v2-overview-description">

  <h3>
    개인의 일상과 상황에 맞는
    새로운 푸드 경험을 제안하다.
  </h3>

  <p>
    NOMERO는 사용자 개인의 일상과 상황에 맞는
    제품을 통해 새로운 푸드 경험을 제안하는
    브랜드입니다. 제품 하나의 디자인에 그치지 않고
    패키지, 제품 비주얼, 굿즈 등 다양한 접점에서도
    하나의 브랜드로 인식될 수 있도록 일관된
    시각 언어를 구축했습니다.
  </p>

</div>

      </div>


      {/* 담당 역할 및 활용 기술 */}

      <div className="nomero-v2-overview-detail">

        <div className="nomero-v2-role">

          <h4>MY ROLE</h4>

          <ul>
            {roles.map((role, index) => (
              <li key={role}>
                <span>0{index + 1}</span>
                <p>{role}</p>
              </li>
            ))}
          </ul>

        </div>

        <div className="nomero-v2-tools">

          <h4>TOOLS & TECHNOLOGIES</h4>

          <div className="nomero-v2-tool-list">

            {tools.map((tool) => (
              <span key={tool}>
                {tool}
              </span>
            ))}

          </div>

        </div>

          </div>
          
          <ProjectLinks
  links={PROJECT_LINKS.nomero}
  color="#191938"
  hoverColor="#FFFFFF"
/>

    </section>
  );
}

export default NomeroOverview;