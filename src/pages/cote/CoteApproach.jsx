import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CoteApproach.css";

gsap.registerPlugin(ScrollTrigger);

const APPROACHES = [
  {
    keyword: "Brand Experience",
    title: "브랜드 경험의 확장",
    description:
      "반려견과 보호자가 함께하는 일상을 친근한 이미지와 그래픽으로 표현해 브랜드의 따뜻한 감성과 유대감을 전달합니다.",
  },
  {
    keyword: "Visual Balance",
    title: "감성과 질서의 균형",
    description:
      "브랜드 특유의 키치하고 귀여운 감성을 유지하면서, 정돈된 타이포그래피와 레이아웃으로 세련된 시각적 균형을 구현합니다.",
  },
  {
    keyword: "Intuitive Navigation",
    title: "직관적인 탐색 경험",
    description:
      "일관된 컬러와 타이포그래피, 직관적인 UI를 통해 브랜드 개성을 유지하면서 편리한 탐색 경험을 제공합니다.",
  },
];

function CoteApproach() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cote-approach-reveal",
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "restart none restart none",
          },
        }
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".cote-approach-grid",
          start: "top 85%",
          end: "bottom top",
          toggleActions: "restart none restart none",
        },
      });

      tl.fromTo(
        ".cote-approach-line",
        {
          scaleX: 0,
        },
        {
          scaleX: 1,
          duration: 1.2,
          stagger: 0.18,
          ease: "power3.inOut",
        }
      ).fromTo(
        ".cote-approach-info",
        {
          y: 25,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.18,
          ease: "power3.out",
        },
        "-=0.8"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="cote-approach-section"
      ref={sectionRef}
    >
      <div className="cote-approach-label cote-approach-reveal">
        KEY APPROACH
      </div>

      <h2 className="cote-approach-heading cote-approach-reveal">
        브랜드의 개성을 유지하며,
        <br />
        새로운 경험을 설계하다.
      </h2>

      <div className="cote-approach-grid">
        {APPROACHES.map((item) => (
          <article
            className="cote-approach-item"
            key={item.keyword}
          >
            <div className="cote-approach-line" />

            <div className="cote-approach-info">
              <h3>{item.keyword}</h3>

              <h4>{item.title}</h4>

              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CoteApproach;