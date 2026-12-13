import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./MyunghwarangContent.css";

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

const CONTENTS = [
  {
    image: "myunghwarang-content-01.png",
    keyword: "Observation",
    title: "작품 속 요소 발견",
    description:
      "작품 속 색과 형태를 중심으로 관찰할 요소를 제시하여 아동이 명화를 스스로 탐색할 수 있도록 구성했습니다.",
  },
  {
    image: "myunghwarang-content-02.png",
    keyword: "Storytelling",
    title: "캐릭터와 이야기",
    description:
      "화가를 친근한 캐릭터로 재해석하고 작품의 배경을 아동의 눈높이에 맞춘 이야기로 전달합니다.",
  },
  {
    image: "myunghwarang-content-03.png",
    keyword: "Expression",
    title: "나만의 표현",
    description:
      "관찰한 작품의 특징을 직접 표현할 수 있는 활동을 제안하여 명화 감상이 창작 경험으로 이어지도록 설계했습니다.",
  },
];

function MyunghwarangContent() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mhcontent-reveal",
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
            trigger: ".mhcontent-intro",
            start: "top 90%",
            toggleActions: "restart reset restart reset",
          },
        }
      );

      gsap.fromTo(
        ".mhcontent-artwork",
        {
          clipPath: "inset(0 0 100% 0)",
        },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.4,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".mhcontent-artwork",
            start: "top 85%",
            toggleActions: "restart reset restart reset",
          },
        }
      );

      gsap.fromTo(
        ".mhcontent-artwork img",
        {
          scale: 1.08,
        },
        {
          scale: 1,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".mhcontent-artwork",
            start: "top 85%",
            toggleActions: "restart reset restart reset",
          },
        }
      );

      gsap.fromTo(
        ".mhcontent-card",
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".mhcontent-grid",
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
      className="mhcontent-section"
      ref={sectionRef}
    >
      <div className="mhcontent-section-label">
        <span>07 / CONTENT DESIGN</span>
        <span>MYUNGHWARANG — 2026</span>
      </div>

      <div className="mhcontent-intro">
        <h2 className="mhcontent-reveal">
          명화를 설명하는 대신,
          <br />
          <em>스스로 발견하도록 설계하다.</em>
        </h2>

        <p className="mhcontent-reveal">
          모네의 수련을 5–7세 아동의 눈높이에 맞춰
          재해석하고, <br />
          작품 속 요소를 관찰하는 과정부터
          이야기와 창작 활동까지 단계적으로
          연결했습니다.
        </p>
      </div>

      <div className="mhcontent-artwork">
        <img
          src={`${BASE}images/myunghwarang/myunghwarang-monet.png`}
          alt="모네의 수련을 활용한 명화랑 콘텐츠"
        />
      </div>

      <div className="mhcontent-grid">
        {CONTENTS.map((item) => (
          <article
            className="mhcontent-card"
            key={item.keyword}
          >
            <div className="mhcontent-card-image">
              <img
                src={`${BASE}images/myunghwarang/${item.image}`}
                alt={item.title}
              />
            </div>

            <div className="mhcontent-card-info">
              <span className="mhcontent-keyword">
                {item.keyword}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MyunghwarangContent;