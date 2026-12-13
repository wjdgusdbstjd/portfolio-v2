import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ProjectLinks from "../../components/ProjectLinks";
import { PROJECT_LINKS } from "../../data/projectLinks";


import "./HaraClosing.css";

gsap.registerPlugin(ScrollTrigger);

function HaraClosing() {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);

  const websiteUrl =
  "https://wjdgusdbstjd.github.io/HARA-kenya/index.html";

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".hcl-title-line > span", {
        yPercent: 110,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",

        scrollTrigger: {
          trigger: ".hcl-visual",
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(".hcl-website-link", {
        y: 25,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".hcl-visual",
          start: "top 65%",
          once: true,
        },
      });

      gsap.from(".hcl-summary > *", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".hcl-summary",
          start: "top 85%",
          once: true,
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const element = visualRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="hcl-section"
      ref={sectionRef}
    >

      {/* SECTION LABEL */}

      <div className="hcl-section-label">
        <span>07 / FINAL WEBSITE</span>
        <span>HARA KENYA — 2026</span>
      </div>

      {/* FINAL VISUAL */}

      <div
        ref={visualRef}
        className={`hcl-visual ${
          isVisible ? "is-playing" : ""
        }`}
      >

        <div className="hcl-visual-top">

          <span>HARA KENYA</span>

          <span>INTERACTIVE WEB CONTENT</span>

        </div>

        <div className="hcl-visual-center">

          <h2 className="hcl-title">

            <span className="hcl-title-line">

              <span>
                What{" "}
                <span className="hcl-fading-word">
                  Emptiness
                </span>
              </span>

            </span>

            <span className="hcl-title-line">

              <span>
                Left Behind.
              </span>

            </span>

          </h2>

          <a
            className="hcl-website-link"
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="하라 켄야 웹사이트 새 탭에서 열기"
          >

            <span className="hcl-link-arrow">
              ↗
            </span>

            <span className="hcl-link-text">
              Visit Website
            </span>

          </a>

        </div>

        <div className="hcl-visual-bottom">

          <span>WHITE · EMPTINESS · SENSE</span>

          <span>2026</span>

        </div>

      </div>

      {/* PROJECT SUMMARY */}

      <div className="hcl-summary">

        <h3>
          From philosophy
          <br />
          to experience.
        </h3>

        <p>
          추상적인 디자인 철학을 콘텐츠의 구조와
          시각적 표현, 사용자 참여형 인터랙션으로
          구체화했습니다.
          <br />
          <br />
          정보를 전달하는 웹사이트를 넘어
          사용자가 직접 발견하고 해석할 수 있는
          콘텐츠 경험을 설계했습니다.
        </p>

      </div>

      {/* PROJECT INFORMATION */}

      <div className="hcl-project-info">

        <div className="hcl-info-item">

          <span>PROJECT TYPE</span>

          <p>Personal Project</p>

        </div>

        <div className="hcl-info-item">

          <span>MY CONTRIBUTION</span>

          <p>Content Planning</p>
          <p>Visual Design</p>
          <p>Web Development</p>

        </div>

        <div className="hcl-info-item">

          <span>TOOLS</span>

          <p>HTML / CSS / JavaScript</p>
          <p>GSAP</p>

              </div>
              
              

          </div>
          
          <ProjectLinks
        links={PROJECT_LINKS.hara}
        color="#202020"
        hoverColor="#FFFFFF"
      />

      {/* NEXT PROJECT */}

      <Link
        className="hcl-next-project"
        to="/work/myunghwarang"
      >

        <div className="hcl-next-content">

          <span>NEXT PROJECT</span>

          <h3>MYUNGHWARANG.</h3>

          <p>Children's Art & Content Design</p>

        </div>

        <span
          className="hcl-next-arrow"
          aria-hidden="true"
        >
          ↗
        </span>

      </Link>

    </section>
  );
}

export default HaraClosing;