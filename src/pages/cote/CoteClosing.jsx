import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ProjectLinks from "../../components/ProjectLinks";
import { PROJECT_LINKS } from "../../data/projectLinks";


import "./CoteClosing.css";

gsap.registerPlugin(ScrollTrigger);

function CoteClosing() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cote-closing-reveal",
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.15,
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
      className="cote-closing-section"
      ref={sectionRef}
    >
      <div className="cote-closing-summary">

        <span className="cote-closing-label cote-closing-reveal">
          PROJECT SUMMARY
        </span>

        <h2 className="cote-closing-title cote-closing-reveal">
          Beyond companionship.
          <br />
          Side by side.
        </h2>

        <div className="cote-closing-description cote-closing-reveal">
          <p>
            브랜드가 지닌 따뜻함과 위트를 일관된
            시각적 언어로 재구성하고, 그래픽 디자인부터
            가상의 팝업 공간과 디지털 콘텐츠까지
            하나의 브랜드 경험으로 연결했습니다.
          </p>
        </div>

        <div className="cote-closing-meta cote-closing-reveal">

          <div className="cote-closing-meta-item">
            <span>PROJECT TYPE</span>
            <p>Personal Project</p>
          </div>

          <div className="cote-closing-meta-item">
            <span>CONTRIBUTION</span>
            <p>100%</p>
          </div>

          <div className="cote-closing-meta-item">
            <span>MY CONTRIBUTION</span>
            <p>Brand Rebranding</p>
            <p>Visual Direction</p>
            <p>Web Design</p>
            <p>Poster Design</p>
          </div>

              </div>
              
              <ProjectLinks
  links={PROJECT_LINKS.cote}
  color="#FF650B"
  hoverColor="#FFFCEA"
/>
      </div>

      {/* BACK TO WORKS */}

      <Link
        to="/work"
        className="cote-closing-back"
      >
        <span className="cote-closing-back-label">
          PORTFOLIO
        </span>

        <div className="cote-closing-back-main">
          <h2>Back to Works.</h2>

          <span
            className="cote-closing-arrow"
            aria-hidden="true"
          >
            ↗
          </span>
        </div>
      </Link>

      <footer className="cote-closing-footer">
        <Link to="/">
          KIM JUNGHYUN
        </Link>

        <span>
          © 2026 KIM JUNGHYUN
        </span>
      </footer>
    </section>
  );
}

export default CoteClosing;