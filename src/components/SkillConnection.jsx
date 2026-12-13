import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    number: "01",
    title: "Planning",
    subtitle: "CONTENT",
    label: "Content Planning",
    description: [
      "Content Planning",
      "Storytelling",
      "Information Architecture",
    ],
    x: 240,
  },
  {
    number: "02",
    title: "Design",
    subtitle: "VISUAL",
    label: "Visual Design",
    description: [
      "Brand / Graphic",
      "UI / Content",
    ],
    x: 600,
  },
  {
    number: "03",
    title: "Development",
    subtitle: "INTERACTION",
    label: "Implementation",
    description: [
      "Web / Motion",
      "Interactive",
    ],
    x: 960,
  },
];

function SkillConnection() {
  const sectionRef = useRef(null);
  const svgRef = useRef(null);
  const circleRefs = useRef([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const svg = svgRef.current;

    if (!section || !svg) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    // 01. 인터랙션 데이터

    const reveal = {
      progress: 0,
    };

    const mouse = {
      x: 0,
      y: 0,
      active: false,
    };

    const circles = skills.map((skill, index) => ({
      element: circleRefs.current[index],

      x: skill.x,
      y: 250,

      offsetX: 0,
      offsetY: 0,

      velocityX: 0,
      velocityY: 0,

      startX: (index - 1) * 100,
    }));

    // 02. 스크롤에 따른 도식화 재구성

    const ctx = gsap.context(() => {
      gsap.to(reveal, {
        progress: 1,

        ease: "none",

        scrollTrigger: {
          trigger: svg,

          start: "top 90%",
          end: "center 50%",

          scrub: 1,
        },
      });

      gsap.fromTo(
        ".skill-detail",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,

          duration: 0.9,
          stagger: 0.15,

          ease: "power3.out",

          scrollTrigger: {
            trigger: ".skill-details",
            start: "top 85%",

            toggleActions:
              "play none none reverse",
          },
        }
      );
    }, section);

    // 03. 마우스 위치 계산

    const handleMove = (event) => {
      if (event.pointerType === "touch") return;

      const matrix = svg.getScreenCTM();

      if (!matrix) return;

      const point = svg.createSVGPoint();

      point.x = event.clientX;
      point.y = event.clientY;

      const position = point.matrixTransform(
        matrix.inverse()
      );

      mouse.x = position.x;
      mouse.y = position.y;
      mouse.active = true;
    };

    const handleLeave = () => {
      mouse.active = false;
    };

    svg.addEventListener(
      "pointermove",
      handleMove
    );

    svg.addEventListener(
      "pointerleave",
      handleLeave
    );

    // 04. Spring Physics

    const animate = () => {
      circles.forEach((circle) => {
        const dx = mouse.x - circle.x;
        const dy = mouse.y - circle.y;

        const distance = Math.hypot(dx, dy);

        const radius = 400;

        let force = 0;

        if (mouse.active) {
          force =
            Math.max(
              0,
              1 - distance / radius
            ) * 0.65;
        }

        const targetX = dx * force;
        const targetY = dy * force;

        // 탄성

        circle.velocityX +=
          (targetX - circle.offsetX) * 0.065;

        circle.velocityY +=
          (targetY - circle.offsetY) * 0.065;

        // 움직임 감쇠

        circle.velocityX *= 0.82;
        circle.velocityY *= 0.82;

        circle.offsetX += circle.velocityX;
        circle.offsetY += circle.velocityY;

        // 스크롤 등장 위치

        const entranceX =
          circle.startX *
          (1 - reveal.progress);

        const entranceY =
          65 * (1 - reveal.progress);

        circle.element.setAttribute(
          "transform",
          `translate(
            ${entranceX + circle.offsetX}
            ${entranceY + circle.offsetY}
          )`
        );

        circle.element.style.opacity =
          0.25 + reveal.progress * 0.75;
      });
    };

    gsap.ticker.add(animate);

    return () => {
      gsap.ticker.remove(animate);

      svg.removeEventListener(
        "pointermove",
        handleMove
      );

      svg.removeEventListener(
        "pointerleave",
        handleLeave
      );

      circles.forEach(({ element }) => {
        element.removeAttribute("transform");
        element.style.removeProperty("opacity");
      });

      ctx.revert();
    };

  }, []);

  return (
    <section
      className="about-skills"
      ref={sectionRef}
    >

      {/* 상단 정보 */}

      <div className="about-section-header">
        <span>03 — WHAT I DO</span>
        <span>CONNECTED DESIGN PROCESS</span>
      </div>

      {/* 핵심 역량 타이틀 */}

      <div className="skills-heading">
        <span>MY CAPABILITIES</span>

        <h2>
          Connected
          <br />
          <em>by Design.</em>
        </h2>
      </div>

      {/* 마그네틱 도식화 */}

      <svg
        ref={svgRef}
        className="skill-diagram"
        viewBox="0 0 1200 500"
        role="img"
        aria-label="기획, 디자인, 구현을 연결하는 디자인 역량"
      >

        {skills.map((skill, index) => (

          <g
            key={skill.number}
            ref={(element) => {
              circleRefs.current[index] = element;
            }}
            className="skill-circle"
          >

            <circle
              cx={skill.x}
              cy="250"
              r="220"
              className="skill-circle-outline"
            />

            <text
              x={skill.x}
              y="192"
              className="skill-circle-number"
            >
              {skill.number}
            </text>

            <text
              x={skill.x}
              y="270"
              className={
                index === 2
                  ? "skill-circle-title is-small"
                  : "skill-circle-title"
              }
            >
              {skill.title}
            </text>

            <text
              x={skill.x}
              y="315"
              className="skill-circle-subtitle"
            >
              {skill.subtitle}
            </text>

          </g>

        ))}

      </svg>

      {/* 세부 역량 */}

      <div className="skill-details">

        {skills.map((skill) => (

          <div
            className="skill-detail"
            key={skill.number}
          >

            <span className="skill-detail-number">
              {skill.number} /
            </span>

            <h3>{skill.label}</h3>

            {skill.description.map((item) => (
              <p key={item}>{item}</p>
            ))}

          </div>

        ))}

      </div>

      <div className="about-section-footer">

        <span>
          PLANNING · DESIGN · DEVELOPMENT
        </span>

        <span>
          MOVE TO INTERACT ↗
        </span>

      </div>

    </section>
  );
}

export default SkillConnection;