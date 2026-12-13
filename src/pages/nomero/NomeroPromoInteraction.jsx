import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./NomeroPromoInteraction.css";

gsap.registerPlugin(ScrollTrigger);

function NomeroPromoInteraction() {
  const sectionRef = useRef(null);

  const bars = [35, 65, 47, 92, 112, 82, 125, 100];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timelines = [];

        // 01. Sequential Data Visualization
        const dataTl = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.5,
          paused: true,
        });

        dataTl
          .fromTo(
            ".npi-bar",
            { scaleY: 0.04, opacity: 0.3 },
            {
              scaleY: 1,
              opacity: 1,
              duration: 0.8,
              stagger: 0.13,
              ease: "power3.out",
            }
          )
          .to(
            ".npi-bar",
            {
              scaleY: 0.04,
              opacity: 0.3,
              duration: 0.6,
              stagger: 0.06,
              ease: "power2.inOut",
            },
            "+=1.8"
          );

        timelines.push(dataTl);

        // 02. Visual Hierarchy
        const textTl = gsap.timeline({
          repeat: -1,
          paused: true,
        });

        textTl
          .set(".npi-message-first", { opacity: 0.2 })
          .set(".npi-message-second", { opacity: 0.2 })
          .to(".npi-message-first", {
            opacity: 1,
            duration: 0.8,
          })
          .to(
            ".npi-message-first",
            { opacity: 0.25, duration: 0.8 },
            "+=0.8"
          )
          .to(
            ".npi-message-second",
            { opacity: 1, duration: 0.8 },
            "<"
          )
          .to(
            ".npi-message-second",
            { opacity: 0.2, duration: 0.6 },
            "+=1.8"
          );

        timelines.push(textTl);

        // 03. Content Flow
        const flowTl = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.5,
          paused: true,
        });

        const nodes = gsap.utils.toArray(".npi-flow-node");

        nodes.forEach((node) => {
          const circle = node.querySelector("circle");
          const number = node.querySelector("text");

          flowTl
            .to(circle, {
              fill: "#c8e35f",
              duration: 0.45,
            })
            .to(
              number,
              {
                fill: "#191938",
                duration: 0.45,
              },
              "<"
            );
        });

        flowTl
          .to(
            ".npi-flow-node circle",
            {
              fill: "#191938",
              duration: 0.6,
            },
            "+=1.8"
          )
          .to(
            ".npi-flow-node text",
            {
              fill: "#ffffff",
              duration: 0.6,
            },
            "<"
          );

        timelines.push(flowTl);

        // 화면에 보이는 동안에만 실행
        timelines.forEach((tl, index) => {
          const cards = gsap.utils.toArray(".npi-item");

          ScrollTrigger.create({
            trigger: cards[index],
            start: "top 95%",
            end: "bottom 5%",
            onEnter: () => tl.play(),
            onEnterBack: () => tl.play(),
            onLeave: () => tl.pause(),
            onLeaveBack: () => tl.pause(),
          });
        });
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="npi-section" ref={sectionRef}>

      <h3 className="npi-section-title">
        INTERACTION DESIGN
      </h3>

      <div className="npi-grid">

        {/* 01. DATA VISUALIZATION */}
        <article className="npi-item">

          <div className="npi-visual">
            <span className="npi-visual-label">
              DATA VISUALIZATION
            </span>

            <svg
              viewBox="0 0 340 160"
              aria-hidden="true"
            >
              {[30, 65, 100, 135].map((y) => (
                <line
                  key={y}
                  x1="8"
                  y1={y}
                  x2="332"
                  y2={y}
                  stroke="#ffffff"
                  strokeOpacity="0.1"
                  strokeDasharray="3 5"
                />
              ))}

              {bars.map((height, index) => (
                <rect
                  key={index}
                  className="npi-bar"
                  x={15 + index * 40}
                  y={135 - height}
                  width="25"
                  height={height}
                  fill="#c8e35f"
                />
              ))}
            </svg>
          </div>

          <div className="npi-description">
            <span className="npi-number">01</span>

            <h4>
              데이터를 읽는 것에서,
              <br />
              따라가며 이해하는 것으로.
            </h4>

            <p>
              그래프와 데이터를 순차적으로 노출해
              브랜드의 문제를 쉽게 이해하도록 했습니다.
            </p>
          </div>

        </article>

        {/* 02. VISUAL HIERARCHY */}
        <article className="npi-item">

          <div className="npi-visual">
            <span className="npi-visual-label">
              VISUAL HIERARCHY
            </span>

            <div className="npi-message">
              <span className="npi-message-first">
                Stop counting.
              </span>

              <span className="npi-message-second">
                Start choosing.
              </span>
            </div>
          </div>

          <div className="npi-description">
            <span className="npi-number">02</span>

            <h4>
              핵심 메시지를
              <br />
              순서대로 강조하다.
            </h4>

            <p>
              문장을 순차적으로 노출해 브랜드의 핵심
              메시지와 가치를 단계적으로 전달했습니다.
            </p>
          </div>

        </article>

        {/* 03. CONTENT FLOW */}
        <article className="npi-item">

          <div className="npi-visual">

            <span className="npi-visual-label">
              CONTENT FLOW
            </span>

            <svg
              viewBox="0 0 340 160"
              aria-hidden="true"
            >
              <path
                d="M100 80 H125 M215 80 H240"
                stroke="#c8e35f"
                strokeWidth="1"
                strokeDasharray="3 4"
                fill="none"
              />

              {[55, 170, 285].map((x, index) => (
                <g className="npi-flow-node" key={index}>
                  <circle
                    cx={x}
                    cy="80"
                    r="44"
                    fill="#191938"
                    stroke="#c8e35f"
                    strokeWidth="1"
                  />

                  <text
                    x={x}
                    y="80"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#ffffff"
                    fontSize="24"
                    fontWeight="600"
                  >
                    0{index + 1}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="npi-description">
            <span className="npi-number">03</span>

            <h4>
              서비스의 단계적
              <br />
              구조를 시각화하다.
            </h4>

            <p>
              이미지와 정보를 순차적으로 노출해 서비스의
              기능과 흐름을 쉽게 이해하도록 설계했습니다.
            </p>
          </div>

        </article>

      </div>
    </div>
  );
}

export default NomeroPromoInteraction;