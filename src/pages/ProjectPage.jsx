import { useLayoutEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { gsap } from "gsap";

import "./ProjectPage.css";

const base = import.meta.env.BASE_URL;

const projects = {
  nomero: {
    title: "NOMERO",
    category: "Brand Content",
    image: `${base}images/nomero.png`,
  },

  hara: {
    title: "HARA KENYA",
    category: "Interactive Content",
    image: `${base}images/hara.png`,
  },

  myunghwarang: {
    title: "명화랑",
    category: "Educational Content",
    image: `${base}images/myunghwarang.png`,
  },

  cote: {
    title: "Cote a Cote",
    category: "Rebranding",
    image: `${base}images/cote.png`,
  },
};

function ProjectPage() {
  const { projectId } = useParams();

  const pageRef = useRef(null);

  const project = projects[projectId];

  useLayoutEffect(() => {
    if (!pageRef.current) return;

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

      tl.fromTo(
        ".project-cover-shade",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
        },
        0
      );

      tl.fromTo(
        ".project-cover-title",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.2,
        },
        0.15
      );

      tl.fromTo(
        ".project-cover-category",
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
        },
        0.55
      );

      tl.fromTo(
        ".project-cover-header",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
        },
        0.65
      );

    }, pageRef);

    return () => ctx.revert();

  }, [projectId]);

  if (!project) {
    return (
      <main>
        <Link to="/work">Back to Works</Link>
      </main>
    );
  }

  return (
    <main
      className="project-page"
      ref={pageRef}
      >
          

          <header className="project-cover-header">

          <Link to="/">
            KIM JUNGHYUN
          </Link>

          <Link to="/work">
            ← Back to Works
          </Link>

          </header>
          
          

      <section className="project-cover">

        <img
          className="project-cover-image"
          src={project.image}
          alt={project.title}
        />

        <div className="project-cover-shade" />

        

        <div className="project-cover-content">

          <div className="project-cover-title-mask">

            <h1 className="project-cover-title">
              {project.title}
            </h1>

          </div>

          <p className="project-cover-category">
            {project.category}
          </p>

        </div>

      </section>

    </main>
  );
}

export default ProjectPage;