import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ProjectLinks from "../../components/ProjectLinks";
import { PROJECT_LINKS } from "../../data/projectLinks";


import "./MyunghwarangOverview.css";

gsap.registerPlugin(ScrollTrigger);

const FRAMEWORK = [
  {
    title: "SEE",
    subtitle: "관찰하기",
    description: "작품 속 색과 형태, 사물을 직접 발견합니다.",
  },
  {
    title: "TALK",
    subtitle: "이야기하기",
    description: "화가 캐릭터와 소통하며 작품을 이해합니다.",
  },
  {
    title: "DRAW",
    subtitle: "표현하기",
    description: "작품에서 발견한 요소를 자신의 방식으로 표현합니다.",
  },
  {
    title: "KEEP",
    subtitle: "기록하기",
    description: "완성된 작품과 활동 과정을 기록하고 부모와 공유합니다.",
  },
];

function MyunghwarangOverview() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const ctx = gsap.context(() => {
      gsap.from(".mho-reveal", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".mho-intro",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".mho-step", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.18,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".mho-framework",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="mho-section" ref={sectionRef}>

      <div className="mho-section-label">
        <span>02 / PROJECT OVERVIEW</span>
        <span>MYUNGHWARANG — 2026</span>
      </div>

      {/* PROBLEM & GOAL */}

      <div className="mho-intro">

        <div className="mho-heading mho-reveal">

          <span className="mho-label">
            PROBLEM & GOAL
          </span>

          <h2>
            명화를 배우는 것에서,
            <br />
            <em>
              발견하고 표현하는
              <br />
              경험으로.
            </em>
          </h2>

        </div>

        <div className="mho-description mho-reveal">
  <p>
    작품의 배경과 화가에 대한 설명 중심의 명화 감상에서 벗어나,
    5–7세 아동이 작품 속 색과 형태를 스스로 발견하고 자신의 생각을
    표현할 수 있는 콘텐츠를 기획했습니다.
  </p>
</div>

      </div>

      {/* CONTENT FRAMEWORK */}

      <div className="mho-framework">

        <div className="mho-framework-header">
          <span className="mho-label">
            CONTENT FRAMEWORK
          </span>

          <span>명화랑의 콘텐츠 경험 구조</span>
        </div>

        <div className="mho-flow">

          {FRAMEWORK.map((item, index) => (
            <article
              className="mho-step"
              key={item.title}
              style={{
                "--step-delay": `${index * 2}s`,
              }}
            >

              <div className="mho-circle">

                <span>{item.title}</span>

              </div>

              <div className="mho-step-info">

                <h3>{item.subtitle}</h3>

                <p>{item.description}</p>

              </div>

            </article>
          ))}

        </div>

          </div>
          
          <ProjectLinks
  links={PROJECT_LINKS.myunghwarang}
  color="#8F55FA"
  hoverColor="#FFFFFF"
/>

    </section>
  );
}

export default MyunghwarangOverview;