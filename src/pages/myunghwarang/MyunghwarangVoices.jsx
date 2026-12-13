import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./MyunghwarangVoices.css";

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

function MyunghwarangVoices() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const ctx = gsap.context(() => {

      /* 상단 타이틀 등장 */

      gsap.from(".mhv-intro-reveal", {
        y: 35,
        opacity: 0,

        duration: 1,
        stagger: 0.15,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".mhv-intro",
          start: "top 85%",
          end: "bottom top",
          toggleActions: "restart reset restart reset",
        },
      });

      /* 사용자별 이미지와 텍스트 등장 */

      gsap.utils.toArray(".mhv-user").forEach((item) => {

        const image = item.querySelector(".mhv-image");
        const contents = item.querySelectorAll(".mhv-reveal");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            end: "bottom top",
            toggleActions: "restart reset restart reset",
          },
        });

        tl.fromTo(
          image,
          {
            clipPath: "inset(0% 0% 100% 0% round 20px)",
            opacity: 0,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 20px)",
            opacity: 1,
            duration: 1.2,
            ease: "power3.inOut",
          }
        )

        .from(contents, {
          y: 25,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        }, 0.65);

      });

      /* 이미지 내부 패럴랙스 */

      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {

        gsap.fromTo(
          ".mhv-parent .mhv-image img",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",

            scrollTrigger: {
              trigger: ".mhv-parent",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          ".mhv-kids .mhv-image img",
          { yPercent: 5 },
          {
            yPercent: -5,
            ease: "none",

            scrollTrigger: {
              trigger: ".mhv-kids",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );

      });

      return () => mm.revert();

    }, sectionRef);

    return () => ctx.revert();

  }, []);

  return (
    <section className="mhv-section" ref={sectionRef}>

      {/* SECTION LABEL */}

      <div className="mhv-section-label">
        <span>04 / UX DESIGN STRATEGY</span>
        <span>MYUNGHWARANG — 2026</span>
      </div>

      {/* INTRO */}

      <div className="mhv-intro">

        <h2 className="mhv-intro-reveal">
          Two Different
          <br />
          <em>Voices.</em>
        </h2>

        <div className="mhv-intro-description mhv-intro-reveal">

          <h3>같은 콘텐츠, 서로 다른 시각적 경험.</h3>

          <p>
            동일한 미술 콘텐츠라도 아동에게는 생동감 있는 경험을,
            부모에게는 활동과 성장을 확인할 수 있는 정돈된 경험을
            제공하도록 정보 구조와 시각적 표현을 구분했습니다.
          </p>

        </div>

      </div>

      {/* USER EXPERIENCE */}

      <div className="mhv-layout">

        {/* PARENTS */}

        <article className="mhv-user mhv-parent">

          <div className="mhv-image">

            <img
              src={`${BASE}images/myunghwarang/myunghwarang-parent-person.png`}
              alt="아이의 미술 활동과 작품을 살펴보는 부모"
              loading="lazy"
            />

          </div>

          <div className="mhv-user-info">

            <h3 className="mhv-reveal">
              Parents
            </h3>

            <span className="mhv-user-subtitle mhv-reveal">
              이해와 확인
            </span>

            <p className="mhv-reveal">
              아이의 작품과 활동 과정을 확인하고,
              성장의 변화를 이해할 수 있도록 설계했습니다.
              명확한 정보 위계와 절제된 시각 요소를 통해
              가독성과 신뢰감을 높였습니다.
            </p>

            <div className="mhv-detail mhv-reveal">

              <div>
                <span>CONTENT</span>
                <p>
                  활동 기록 · 성장 리포트 · 학습 정보
                </p>
              </div>

              <div>
                <span>DESIGN</span>
                <p>
                  명확한 정보 위계 · 절제된 컬러 · 정돈된 레이아웃
                </p>
              </div>

            </div>

          </div>

        </article>

        {/* KIDS */}

        <article className="mhv-user mhv-kids">

          <div className="mhv-image">

            <img
              src={`${BASE}images/myunghwarang/myunghwarang-kids-person.png`}
              alt="미술 활동을 즐기며 그림을 그리는 아동"
              loading="lazy"
            />

          </div>

          <div className="mhv-user-info">

            <h3 className="mhv-reveal">
              Kids
            </h3>

            <span className="mhv-user-subtitle mhv-reveal">
              발견과 참여
            </span>

            <p className="mhv-reveal">
              이미지와 캐릭터 안내를 중심으로 콘텐츠를 구성하고,
              큰 시각 요소와 생동감 있는 컬러를 활용해
              아동이 활동에 집중하고 스스로 참여하도록
              설계했습니다.
            </p>

            <div className="mhv-detail mhv-reveal">

              <div>
                <span>CONTENT</span>
                <p>
                  명화 관찰 · 이야기 · 워크북 연계 활동
                </p>
              </div>

              <div>
                <span>DESIGN</span>
                <p>
                  큰 시각 요소 · 생동감 있는 컬러 · 단계별 안내
                </p>
              </div>

            </div>

          </div>

        </article>

      </div>

    </section>
  );
}

export default MyunghwarangVoices;