import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ProjectLinks from "../../components/ProjectLinks";
import { PROJECT_LINKS } from "../../data/projectLinks";


import "./CoteOverview.css";

gsap.registerPlugin(ScrollTrigger);

function CoteOverview() {
  const sectionRef = useRef(null);

  useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.fromTo(
      ".cote-overview-reveal",
      {
        y: 40,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.1,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "bottom top",
          toggleActions: "restart none restart none",
        },
      }
    );
  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
    <section
      className="cote-overview-section"
      ref={sectionRef}
    >
      <div className="cote-overview-label cote-overview-reveal">
        PROJECT OVERVIEW
      </div>

      <h2 className="cote-overview-title cote-overview-reveal">
        나란히 걷는 일상,
        <br />
        함께하는 브랜드 경험.
      </h2>

      <div className="cote-overview-description cote-overview-reveal">
        <p>
          기존 브랜드가 추구해 온 ‘나란히 걷는 일상’이라는
          가치를 반려견과 보호자의 관계에만 한정하지 않고,
          브랜드와 사용자 사이의 경험으로 확장하고자 했습니다.
        </p>

        <p>
          브랜드 특유의 친근하고 키치한 감성을 유지하면서
          정돈된 시각적 표현과 직관적인 콘텐츠 구조를 통해
          새로운 웹사이트 경험을 제안합니다.
        </p>
      </div>

      <div className="cote-overview-meta cote-overview-reveal">
        <div className="cote-overview-meta-item">
          <span>PROJECT TYPE</span>
          <p>Personal Project</p>
        </div>

        <div className="cote-overview-meta-item">
          <span>CONTRIBUTION</span>
          <p>100%</p>
        </div>

        <div className="cote-overview-meta-item">
          <span>ROLE</span>
          <p>Brand Website Design</p>
          <p>Visual Design</p>
        </div>
          </div>
          

           <ProjectLinks
  links={PROJECT_LINKS.cote}
  color="#FF650B"
  hoverColor="#FFFCEA"
/>
    </section>
  );
}

export default CoteOverview;