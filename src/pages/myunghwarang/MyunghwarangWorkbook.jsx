import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./MyunghwarangWorkbook.css";

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

function MyunghwarangWorkbook() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mhworkbook-reveal",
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
            trigger: ".mhworkbook-layout",
            start: "top 85%",
            toggleActions: "restart reset restart reset",
          },
        }
      );

      gsap.fromTo(
        ".mhworkbook-image",
        {
          clipPath: "inset(0 100% 0 0 round 28px)",
          opacity: 0,
        },
        {
          clipPath: "inset(0 0% 0 0 round 28px)",
          opacity: 1,
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".mhworkbook-layout",
            start: "top 85%",
            toggleActions: "restart reset restart reset",
          },
        }
      );

      gsap.fromTo(
        ".mhworkbook-image img",
        {
          scale: 1.06,
        },
        {
          scale: 1,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".mhworkbook-layout",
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
      className="mhworkbook-section"
      ref={sectionRef}
    >
      <div className="mhworkbook-section-label">
        <span>08 / WORKBOOK</span>
        <span>MYUNGHWARANG — 2026</span>
      </div>

      <div className="mhworkbook-layout">

        {/* LEFT CONTENT */}

        <div className="mhworkbook-content">
          <h2 className="mhworkbook-reveal">
  화면 속 감상을 넘어,
  <br />
  <em>손끝에서 완성되는 경험.</em>
</h2>

          <p className="mhworkbook-description mhworkbook-reveal">
            디지털에서 발견한 명화의 색과 형태를
            종이 워크북에서 직접 표현하며,
            감상과 이해가 아동만의 창작 경험으로
            이어질 수 있도록 구성했습니다.
          </p>

          <div className="mhworkbook-features">

            <div className="mhworkbook-feature mhworkbook-reveal">
              <span>GUIDED ACTIVITY</span>

              <h3>단계별 활동 안내</h3>

              <p>
                일러스트와 단계별 시각적 가이드를 통해
                아동이 스스로 미술 활동을 진행할 수
                있도록 설계했습니다.
              </p>
            </div>

            <div className="mhworkbook-feature mhworkbook-reveal">
              <span>CREATIVE EXPRESSION</span>

              <h3>자유로운 창작 활동</h3>

              <p>
                정해진 결과를 따라가는 방식에서 벗어나
                작품을 자신만의 색과 형태로
                재해석할 수 있도록 구성했습니다.
              </p>
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}

        <div className="mhworkbook-image">
          <img
            src={`${BASE}images/myunghwarang/myunghwarang-workbook-main.png`}
            alt="명화랑 아동 미술교육 워크북"
          />
        </div>

      </div>
    </section>
  );
}

export default MyunghwarangWorkbook;