import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./MyunghwarangStrategy.css";

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

function MyunghwarangStrategy() {
  const sectionRef = useRef(null);

  useEffect(() => {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  const ctx = gsap.context(() => {

    /* 상단 타이틀 및 설명 등장 */

    gsap.from(".mhs-reveal", {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out",

      scrollTrigger: {
  trigger: ".mhs-intro",
  start: "top 85%",
  end: "bottom top",
  toggleActions: "restart reset restart reset",
},
    });

    /* 이미지 및 콘텐츠 등장 */

    const tl = gsap.timeline({
      scrollTrigger: {
  trigger: ".mhs-layout",
  start: "top 85%",
  end: "bottom top",
  toggleActions: "restart reset restart reset",
},
    });

      tl.from(".mhs-image", {
          clipPath: "inset(0% 100% 0% 0% round 20px)",
          duration: 1.25,
          stagger: 0.25,
          ease: "power3.inOut",
      })

          .from(".mhs-image img", {
              scale: 1.12,
              duration: 1.6,
              stagger: 0.25,
              ease: "power3.out",
          }, 0)

          .from(".mhs-image-title", {
              y: 18,
              opacity: 0,
              duration: 0.8,
              stagger: 0.2,
              ease: "power3.out",
          }, 0.8)

          .from(".mhs-connection", {
              opacity: 0,
              duration: 0.7,
              ease: "power2.out",
          }, 1)

          .from(".mhs-media-description", {
              y: 25,
              opacity: 0,
              duration: 0.9,
              stagger: 0.2,
              ease: "power3.out",
          }, 1.1);

    

  }, sectionRef);

  return () => ctx.revert();

}, []);

  return (
    <section className="mhs-section" ref={sectionRef}>

      {/* SECTION LABEL */}

      <div className="mhs-section-label">
        <span>03 / MEDIA STRATEGY</span>
        <span>MYUNGHWARANG — 2026</span>
      </div>

      {/* INTRO */}

      <div className="mhs-intro">

        <h2 className="mhs-reveal">
  디지털은 관찰을 돕고,
  <br />
  <em>종이는 표현을 완성합니다.</em>
</h2>

        <p className="mhs-reveal">
          디지털과 종이 매체의 역할을 구분하고 연결하여, <br />
          명화 감상이 실제 창작 활동으로 이어지는
          미술교육 경험을 설계했습니다.
        </p>

      </div>

      {/* MEDIA STRATEGY */}

      <div className="mhs-layout">

        {/* DIGITAL */}

        <article className="mhs-media">

          <div className="mhs-image">

  <img
    src={`${BASE}images/myunghwarang/myunghwarang-digital.png`}
    alt="명화랑 아동용 태블릿 콘텐츠"
    loading="lazy"
  />

  <span className="mhs-image-title">
    DIGITAL
  </span>

</div>

          <div className="mhs-media-description">

            <h3>관찰과 안내</h3>

            <p>
              명화를 관찰하고 화가 캐릭터와 소통하며,
              작품 속 요소를 발견하고 활동에 흥미를
              느낄 수 있도록 안내합니다.
            </p>

            <span>
              명화 감상 · 캐릭터와의 대화 · 활동 안내
            </span>

          </div>

        </article>

        {/* CONNECTION */}

        <div className="mhs-connection" aria-hidden="true">

  <span className="mhs-arrow">→</span>

</div>

        {/* PHYSICAL */}

        <article className="mhs-media">

          <div className="mhs-image">

  <img
    src={`${BASE}images/myunghwarang/myunghwarang-workbook.png`}
    alt="명화랑 오프라인 미술활동 워크북"
    loading="lazy"
  />

  <span className="mhs-image-title">
    PHYSICAL
  </span>

</div>

          <div className="mhs-media-description">

            <h3>표현과 창작</h3>

            <p>
              디지털에서 발견한 요소를 종이 워크북에서
              직접 그려보고, 자신의 생각과 감각을 담은
              작품으로 자유롭게 완성합니다.
            </p>

            <span>
              종이 워크북 · 자유로운 그리기 · 작품 완성
            </span>

          </div>

        </article>

      </div>

    </section>
  );
}

export default MyunghwarangStrategy;