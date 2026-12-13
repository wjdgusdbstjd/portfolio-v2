import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ProjectLinks from "../../components/ProjectLinks";
import { PROJECT_LINKS } from "../../data/projectLinks";


import "./MyunghwarangClosing.css";

gsap.registerPlugin(ScrollTrigger);

function MyunghwarangClosing() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mhclosing-reveal",
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".mhclosing-main",
            start: "top 85%",
            toggleActions: "restart reset restart reset",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="mhclosing-section"
      ref={sectionRef}
    >
      {/* PROJECT CLOSING */}

      <div className="mhclosing-main">
        <div className="mhclosing-label">
          <span>PROJECT CLOSING</span>
          <span>MYUNGHWARANG — 2026</span>
        </div>

        <div className="mhclosing-message">
          <h2 className="mhclosing-reveal">
            보는 미술에서,
            <br />
            <em>경험하는 미술로.</em>
          </h2>

          <div className="mhclosing-description mhclosing-reveal">
            <p>
              명화 감상을 일방적인 정보 전달이 아닌
              관찰과 이야기, 표현이 연결되는
              경험으로 재구성했습니다.
            </p>

            <p>
              아동과 부모의 서로 다른 사용자 특성을
              고려하고, 디지털과 오프라인 콘텐츠를
              연결하여 하나의 미술교육 서비스로
              설계했습니다.
            </p>
          </div>
        </div>

        {/* PROJECT INFORMATION */}

        <div className="mhclosing-info mhclosing-reveal">
          <div className="mhclosing-info-item">
            <span>PROJECT TYPE</span>

            <p>Personal Project</p>
          </div>

          <div className="mhclosing-info-item">
            <span>MY CONTRIBUTION</span>

            <p>Service Planning</p>
            <p>Content Design</p>
            <p>UX/UI Design</p>
            <p>Visual Design</p>
          </div>

          <div className="mhclosing-info-item">
            <span>CONTRIBUTION</span>

            <div className="mhclosing-percent">
              100%
            </div>
          </div>
              </div>
              
              <ProjectLinks
  links={PROJECT_LINKS.myunghwarang}
  color="#8F55FA"
  hoverColor="#FFFFFF"
/>
      </div>

      {/* NEXT PROJECT */}

      <div className="mhclosing-next">
        <Link
          to="/work/cote"
          className="mhclosing-next-link"
        >
          <span className="mhclosing-next-label">
            NEXT PROJECT
          </span>

          <div className="mhclosing-next-row">
            <div>
              <h2>CÔTE À CÔTE.</h2>
              <p>Brand Website Design</p>
            </div>

            <span className="mhclosing-next-arrow">
              ↗
            </span>
          </div>
        </Link>

        <div className="mhclosing-footer">
          <Link to="/work">
            ← Back to Works
          </Link>

          <span>
            KIM JUNGHYUN — PORTFOLIO
          </span>
        </div>
      </div>
    </section>
  );
}

export default MyunghwarangClosing;