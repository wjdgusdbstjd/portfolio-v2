import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./CoteCover.css";

const BASE = import.meta.env.BASE_URL;

function CoteCover() {
  const coverRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        ".cote-cover-category",
        {
          y: 15,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
        }
      )

        .fromTo(
          ".cote-cover-title-inner",
          {
            yPercent: 110,
          },
          {
            yPercent: 0,
            duration: 1.2,
            ease: "power4.out",
          },
          "-=0.4"
        )

        .fromTo(
          ".cote-cover-subtitle",
          {
            y: 20,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        )

        .fromTo(
          ".cote-cover-laptop",
          {
            y: 90,
            opacity: 0,
            scale: 0.96,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.4,
            ease: "power3.out",
          },
          "-=0.5"
        )

        .fromTo(
          ".cote-cover-meta-item",
          {
            y: 15,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.5"
        );
    }, coverRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="cote-cover-section"
      ref={coverRef}
    >
      {/* TITLE */}

      <div className="cote-cover-heading">

        <span className="cote-cover-category">
          BRAND WEBSITE REDESIGN
        </span>

        <div className="cote-cover-title-mask">
          <h1 className="cote-cover-title-inner">
            CÔTE À CÔTE.
          </h1>
        </div>

        <p className="cote-cover-subtitle">
          반려견과 보호자, 나란히 걷는 일상.
        </p>

      </div>

      {/* LAPTOP MOCKUP */}

      <div className="cote-cover-laptop">

        <div className="cote-cover-laptop-lid">

          <div className="cote-cover-laptop-camera" />

          <div className="cote-cover-laptop-screen">
            <img
              src={`${BASE}images/cote/cote-cover-screen.png`}
              alt="꼬떼아꼬떼 브랜드 웹사이트 메인 화면"
            />
          </div>

        </div>

        <div className="cote-cover-laptop-base">
          <div className="cote-cover-laptop-notch" />
        </div>

        <div className="cote-cover-laptop-bottom" />

      </div>

      {/* PROJECT INFORMATION */}

      <div className="cote-cover-meta">

        <div className="cote-cover-meta-item">
          <span>PROJECT TYPE</span>
          <p>Personal Project</p>
        </div>

        <div className="cote-cover-meta-item">
          <span>CONTRIBUTION</span>
          <p>100%</p>
        </div>

        <div className="cote-cover-meta-item">
          <span>ROLE</span>
          <p>Brand Website · Visual Design</p>
        </div>

        <div className="cote-cover-meta-item cote-cover-scroll">
          <span>SCROLL TO EXPLORE</span>
          <div className="cote-cover-scroll-line" />
        </div>

      </div>
    </section>
  );
}

export default CoteCover;