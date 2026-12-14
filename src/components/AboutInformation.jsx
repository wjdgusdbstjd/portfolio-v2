import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WorkTransition from "./WorkTransition";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "NOMERO",
    category: "Brand Content",
  },
  {
    title: "HARA KENYA",
    category: "Interactive Content",
  },
  {
    title: "명화랑",
    category: "Educational Content",
  },
  {
    title: "Cote a Cote",
    category: "Rebranding",
  },
];

function AboutInformation({ onEnterWork }) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) return;

      // 정보 영역 순차 등장

      gsap.utils.toArray(".about-info-row").forEach((row) => {

        gsap.fromTo(
          row.querySelectorAll(".info-reveal"),
          {
            y: 25,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",

            scrollTrigger: {
              trigger: row,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );

      });

      // 구분선 등장

      gsap.utils.toArray(".about-info-line").forEach((line) => {

        gsap.fromTo(
          line,
          {
            scaleX: 0,
          },
          {
            scaleX: 1,
            duration: 1.2,
            ease: "power3.inOut",

            scrollTrigger: {
              trigger: line,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );

      });

    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="about-information"
      ref={sectionRef}
    >

      {/* 상단 레이블 */}

      <div className="about-information-header">
        <span>03 — BACKGROUND & CAPABILITIES</span>
        <span>KIM JUNGHYUN</span>
      </div>


      {/* 01. EXPERIENCE */}

      <div className="about-info-line" />

      <div className="about-info-row">

        <h2 className="about-info-title info-reveal">
          Experience
        </h2>

        <div className="about-info-content">

          <div className="about-history-item info-reveal">

            <span>2022 — 2024</span>

            <p>
              디지털미디어디자인 전문학사 졸업
            </p>

          </div>

          <div className="about-history-item info-reveal">

            <span>2025 — 2027</span>

            <p>
              디지털미디어디자인 학사학위 전공심화 졸업
            </p>

          </div>

        </div>

      </div>


      {/* 02. WHAT I DO */}

      <div className="about-info-line" />

      <div className="about-info-row">

        <h2 className="about-info-title info-reveal">
          What I Do
        </h2>

        <div className="about-info-content">

          <div className="about-capability-item info-reveal">

            <h3>DESIGN</h3>

            <p>Brand / Graphic / UI / Content</p>

          </div>

          <div className="about-capability-item info-reveal">

            <h3>INTERACTION</h3>

            <p>Web / Motion / Interactive</p>

          </div>

          <div className="about-capability-item info-reveal">

            <h3>TOOLS</h3>

            <p>Figma / Photoshop / Illustrator</p>

            <p>HTML / CSS / JavaScript / GSAP / React</p>

          </div>

        </div>

      </div>

{/* 03. PROJECT MAP */}

<div className="about-info-line" />

<div className="about-info-row">

  <h2 className="about-info-title info-reveal">
    Project Map
  </h2>

  <div className="about-info-content">

    {projects.map((project, index) => (

      <div
        className="about-project-row info-reveal"
        key={project.title}
      >

        <span className="about-project-number">
          {String(index + 1).padStart(2, "0")}
        </span>

        <h3>{project.title}</h3>

        <span className="about-project-category">
          {project.category}
        </span>

      </div>

    ))}

    {/* WORK 이동 영역 */}

    <div className="about-work-link">
      <WorkTransition onEnter={onEnterWork} />
    </div>

  </div>

</div>

      {/* 04. DOWNLOAD */}

<div className="about-info-line" />

<div className="about-resume-area">

  {/* 이력서 다운로드 */}

  <a
    className="about-resume-button"
    href={`${import.meta.env.BASE_URL}documents/resume.pdf`}
    download="225160005_김정현_이력서.pdf"
  >
    Download Résumé
    <span>↓</span>
  </a>

  {/* 포트폴리오 다운로드 */}

  <a
    className="about-resume-button"
    href={`${import.meta.env.BASE_URL}documents/portfolio.pdf`}
    download="김정현_포트폴리오.pdf"
  >
    Download Portfolio
    <span>↓</span>
  </a>

</div>

    </section>
  );
}

export default AboutInformation;