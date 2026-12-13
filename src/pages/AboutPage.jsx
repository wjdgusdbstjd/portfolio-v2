import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProfileReconstruction from "../components/ProfileReconstruction";
import AboutInformation from "../components/AboutInformation";
import "./AboutPage.css";

gsap.registerPlugin(ScrollTrigger);

const INTRO_TEXT =
  "디지털 미디어 환경에서 구현을 고려하여 인터랙션을 직접 설계하는 콘텐츠 디자이너.";

const INTRO_WORDS = INTRO_TEXT.split(" ");

function AboutPage({ onEnterWork }) {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) return;

      // 01. 스크롤에 따른 텍스트 활성화

      const words =
        textRef.current.querySelectorAll(
          ".about-word"
        );

      gsap.fromTo(
        words,
        {
          color: "#c4c4be",
        },
        {
          color: "#111111",

          stagger: 0.08,

          ease: "none",

          scrollTrigger: {
            trigger: textRef.current,

            start: "top 85%",
            end: "bottom 35%",

            scrub: 0.8,
          },
        }
      );

      // 02. 프로필 이미지 영역 등장

      gsap.fromTo(
        ".about-profile-visual",
        {
          clipPath: "inset(100% 0% 0% 0%)",
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",

          duration: 1.5,
          ease: "power3.inOut",

          scrollTrigger: {
            trigger: ".about-perspective-grid",
            start: "top 80%",
            toggleActions:
              "restart none none reverse",
          },
        }
      );

      // 03. 하단 설명 등장

      gsap.fromTo(
        ".about-description p",
        {
          y: 25,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,

          duration: 1,
          stagger: 0.2,

          ease: "power3.out",

          scrollTrigger: {
            trigger: ".about-description",
            start: "top 85%",

            toggleActions:
              "restart none none reverse",
          },
        }
      );

    }, sectionRef.current);

    return () => ctx.revert();

  }, []);

  return (
    <section
      className="about-page"
      ref={sectionRef}
      id="about"
    >

      {/* 01. MY PERSPECTIVE */}

      <section className="about-perspective">

        {/* 상단 정보 */}

        <div className="about-section-header">

          <span>02 — MY PERSPECTIVE</span>

          <span>CONTENT & INTERACTION</span>

        </div>

        {/* 자기소개 및 프로필 */}

        <div className="about-perspective-grid">

          {/* 왼쪽 자기소개 */}

          <div className="about-perspective-text">

            <span className="about-small-label">
              WHO I AM
            </span>

            <h2
              className="about-perspective-title"
              ref={textRef}
              aria-label={INTRO_TEXT}
            >

              {INTRO_WORDS.map((word, index) => (

                <span
                  className="about-word"
                  key={index}
                  aria-hidden="true"
                >
                  {word}{" "}
                </span>

              ))}

            </h2>

            <div className="about-description">

              <p>
                콘텐츠의 목적과 메시지를 시각적으로 해석하고, 
이를 디지털 환경에서 실제 경험으로 연결하는 디자인을 지향합니다. 
디자인과 퍼블리싱 경험을 바탕으로 시각적 완성도뿐 아니라 실제 구현 가능성까지 함께 고려합니다.
              </p>

            </div>

          </div>

          {/* 오른쪽 프로필 이미지 */}

          <figure className="about-profile">

            <div className="about-profile-visual">

              <div className="about-profile-visual">
  <ProfileReconstruction
    src={`${import.meta.env.BASE_URL}images/profile.png`}
  />
</div>

            </div>

            <figcaption>

              <span>FIG. 01</span>

              <span>KIM JUNGHYUN</span>

            </figcaption>

          </figure>

        </div>

        {/* 하단 정보 */}

        <div className="about-section-footer">

          <span>KIM JUNGHYUN</span>

          <span>
            DESIGN / DEVELOPMENT / EXPERIENCE
          </span>

        </div>

      </section>


          <AboutInformation onEnterWork={onEnterWork} />



    </section>
  );
}

export default AboutPage;