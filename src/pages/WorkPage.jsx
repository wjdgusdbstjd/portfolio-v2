import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import FluidImage from "../components/FluidImage";
import useSpatialGallery from "../hooks/useSpatialGallery";
import useProjectTransition from "../hooks/useProjectTransition";
import "./WorkPage.css";

const base = import.meta.env.BASE_URL;

const projects = [
  {
    id: "nomero",
    number: "01",
    title: "NOMERO",
    category: "Brand Content",
    image: `${base}images/nomero.png`,
  },
  {
    id: "hara",
    number: "02",
    title: "HARA KENYA",
    category: "Interactive Content",
    image: `${base}images/hara.png`,
  },
  {
    id: "myunghwarang",
    number: "03",
    title: "명화랑",
    category: "Educational Content",
    image: `${base}images/myunghwarang.png`,
  },
  {
    id: "cote",
    number: "04",
    title: "Cote a Cote",
    category: "Rebranding",
    image: `${base}images/cote.png`,
  },
];

function WorkPage() {
  const pageRef = useRef(null);
  const gridRef = useRef(null);

  useSpatialGallery(gridRef);

  const handleProjectClick =
    useProjectTransition(pageRef);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) return;

      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      // 01. 상단 헤더 등장
      tl.fromTo(
        ".work-index-header",
        { y: -20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
        },
        0
      );

      // 02. 메인 타이틀 등장
      tl.fromTo(
        ".work-index-title",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.2,
        },
        0.1
      );

      // 03. 네 개의 프로젝트 그리드 조립
      tl.fromTo(
        ".work-card",
        {
          x: (index) => (index % 2 === 0 ? -80 : 80),
          y: (index) => (index < 2 ? -45 : 45),
          scale: 0.92,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 1.4,
          stagger: 0.1,
          ease: "expo.out",
        },
        0.35
      );

      // 04. 이미지 마스킹
      tl.fromTo(
        ".work-card-image",
        {
          clipPath: "inset(15% 15% 15% 15%)",
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          stagger: 0.1,
          ease: "expo.out",
        },
        0.4
      );

      // 05. 프로젝트 정보 등장
      tl.fromTo(
        ".work-card-info",
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
        },
        0.9
      );

      // 06. 하단 정보 등장
      tl.fromTo(
        ".work-index-footer",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
        },
        1.2
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="work-index" ref={pageRef}>

      {/* 01. HEADER */}
      {/* 01. HEADER */}
<header className="work-index-header">
  <a href="#/" className="work-index-logo">
    KIM JUNGHYUN
  </a>

  <nav className="work-index-nav">
    <a href="#/">Home</a>
    <span>Work (04)</span>
  </nav>
</header>

      {/* 02. TITLE */}
      <div className="work-index-heading">

        <div>
          <p className="work-index-label">
            PORTFOLIO — 2025/2026
          </p>

          <div className="work-index-title-mask">
            <h1 className="work-index-title">
              Selected <em>Works.</em>
            </h1>
          </div>
        </div>

        <span className="work-index-count">
          01 — 04
        </span>

      </div>

      {/* 03. PROJECT GRID */}
      <section
  className="work-index-grid"
  ref={gridRef}
>

{projects.map((project) => (
  <button
  type="button"
  className="work-card"
  key={project.id}
  onClick={(e) => handleProjectClick(e, project)}
>

    <div className="work-card-surface">

      {/* 프로젝트 이미지 */}

      <div className="work-card-image">
        <FluidImage
          src={project.image}
          alt={project.title}
        />
      </div>

      {/* 프로젝트 정보 */}

      <div className="work-card-info">

        <div className="work-card-name">

          <span className="work-card-number">
            {project.number}
          </span>

          <h2>{project.title}</h2>

        </div>

        <span className="work-card-category">
          {project.category}
        </span>

        <span className="work-card-arrow">
          ↗
        </span>

      </div>

    </div>

  </button>
))}

      </section>

      {/* 04. FOOTER */}
      <footer className="work-index-footer">

        <span>DESIGN & INTERACTION</span>

        {/* <span>SELECT A PROJECT ↗</span> */}

      </footer>

    </main>
  );
}

export default WorkPage;