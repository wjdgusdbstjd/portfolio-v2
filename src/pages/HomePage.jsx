import {
  useRef,
  useLayoutEffect,
  useState,
} from "react";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import FluidTypography from "../components/FluidTypography";
import ParticleTypography from "../components/ParticleTypography";

import "./HomePage.css";

gsap.registerPlugin(ScrollTrigger);

const FIRST_TEXT = ["KIM", "JUNGHYUN"];
const FINAL_TEXT = ["DESIGNING", "EXPERIENCES"];

const clamp = (value) =>
  Math.max(0, Math.min(1, value));

const smooth = (value) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

function HomePage() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useLayoutEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,

      start: "top top",
      end: "bottom bottom",

      onUpdate: (self) => {
        setProgress(self.progress);
      },

      onRefresh: (self) => {
        setProgress(self.progress);
      },
    });

    return () => trigger.kill();
  }, []);

  // 01. 기존 타이포그래피 인터랙션

  const typographyProgress =
    clamp(progress / 0.65);

  const fluidOpacity =
    1 -
    clamp(
      (typographyProgress - 0.05) / 0.12
    );

  const particleOpacity =
    clamp(
      (typographyProgress - 0.05) / 0.12
    ) *
    (1 -
      clamp(
        (typographyProgress - 0.85) / 0.12
      ));

  const particleProgress =
    clamp(
      (typographyProgress - 0.17) / 0.65
    );

  const finalOpacity =
    clamp(
      (typographyProgress - 0.85) / 0.12
    );

  // 02. 타이포그래피 확대

  const zoomProgress =
    clamp((progress - 0.7) / 0.18);

  const zoomScale =
    Math.pow(65, smooth(zoomProgress));

  // 03. 아이보리 화면 전환

  const whiteOpacity =
    smooth((zoomProgress - 0.65) / 0.35);

  // 04. 기존 UI 사라짐

  const uiOpacity =
    1 - smooth((progress - 0.7) / 0.1);

  // 05. ABOUT 장면 등장

  const aboutOpacity =
    smooth((progress - 0.86) / 0.04);

  // 06. 첫 번째 타이포그래피 펼침

  const firstUnfold =
    smooth((progress - 0.87) / 0.065);

  // 07. 두 번째 타이포그래피 펼침

  const secondUnfold =
    smooth((progress - 0.9) / 0.065);

  // 08. 하단 정보 등장

  const detailReveal =
    smooth((progress - 0.95) / 0.05);

  return (
    <section
      className="home-scroll-section"
      ref={sectionRef}
    >
      <div className="home-hero">

        {/* SCENE 01 — FLUID TYPOGRAPHY */}

        <div
          className="cinematic-layer"
          style={{
            opacity: fluidOpacity,
            pointerEvents:
              typographyProgress < 0.11
                ? "auto"
                : "none",
          }}
        >
          <FluidTypography
            text={FIRST_TEXT}
          />
        </div>

        {/* SCENE 02 — PARTICLE TYPOGRAPHY */}

        <div
          className="cinematic-layer"
          style={{
            opacity: particleOpacity,
            pointerEvents:
              typographyProgress >= 0.11 &&
              typographyProgress < 0.91
                ? "auto"
                : "none",
          }}
        >
          <ParticleTypography
            progress={particleProgress}
          />
        </div>

        {/* SCENE 03 — FINAL TYPOGRAPHY */}

        <div
          className="cinematic-layer zoom-layer"
          style={{
            opacity: finalOpacity,
            transform: `scale(${zoomScale})`,

            pointerEvents:
              typographyProgress >= 0.91 &&
              progress < 0.7
                ? "auto"
                : "none",
          }}
        >
          <FluidTypography
            text={FINAL_TEXT}
          />
        </div>

        {/* SCENE 04 — IVORY TRANSITION */}

        <div
          className="zoom-white-layer"
          style={{
            opacity: whiteOpacity,
          }}
        />

        <h1 className="sr-only">
          Kim Junghyun — Content Designer
        </h1>

        {/* 상단 정보 */}

        <div
          className="home-top"
          style={{
            opacity: uiOpacity,
          }}
        >
          <span>INDEPENDENT PORTFOLIO</span>
          <span>2025 — 2026</span>
        </div>

        {/* 하단 정보 */}

        <div
          className="home-bottom"
          style={{
            opacity: uiOpacity,
          }}
        >
          <div className="home-intro">
            <p>CONTENT DESIGNER</p>
            <p>DESIGN & INTERACTION</p>
          </div>

          <span
            className="home-guide"
            style={{
              opacity: 1 - clamp(progress * 5),
            }}
          >
            MOVE YOUR CURSOR TO INTERACT
          </span>

          <div className="home-scroll">
            SCROLL TO EXPLORE ↓
          </div>
        </div>

        {/* 현재 장면 번호 */}

        <div
          className="home-scene-number"
          style={{
            opacity: uiOpacity,
          }}
        >
          {typographyProgress < 0.17
            ? "01"
            : typographyProgress < 0.5
            ? "02"
            : typographyProgress < 0.85
            ? "03"
            : "04"}

          <span> / 04</span>
        </div>

        {/* SCENE 05 — ABOUT INTRO */}

        <div
          className="about-intro-scene"
          aria-hidden={progress < 0.86}
          style={{
            opacity: aboutOpacity,
          }}
        >

          {/* 상단 레이블 */}

          <div className="about-intro-top">
            <span>01 — ABOUT ME</span>
            <span>KIM JUNGHYUN © 2026</span>
          </div>

          {/* 타이포그래피 */}

          <div className="about-intro-title">

            <div className="about-unfold-row">

              <div
                className="about-unfold-first"
                style={{
                  opacity: firstUnfold,

                  transform: `
                    rotateX(${
                      -85 * (1 - firstUnfold)
                    }deg)
                    translateY(${
                      60 * (1 - firstUnfold)
                    }px)
                  `,
                }}
              >
                Beyond
              </div>

            </div>

            <div className="about-unfold-row">

              <div
                className="about-unfold-second"
                style={{
                  opacity: secondUnfold,

                  transform: `
                    rotateX(${
                      85 * (1 - secondUnfold)
                    }deg)
                    translateY(${
                      -60 * (1 - secondUnfold)
                    }px)
                  `,
                }}
              >
                the Visual.
              </div>

            </div>

          </div>

          {/* 하단 구분선 */}

          <div
            className="about-intro-line"
            style={{
              transform: `scaleX(${detailReveal})`,
            }}
          />

          {/* 하단 정보 */}

          <div
            className="about-intro-bottom"
            style={{
              opacity: detailReveal,

              transform: `translateY(${
                20 * (1 - detailReveal)
              }px)`,
            }}
          >
            <span>
              CONTENT · DESIGN · INTERACTION
            </span>

            <span>
              SCROLL TO DISCOVER ↓
            </span>
          </div>

        </div>

        {/* 스크롤 진행 바 */}

        <div
          className="home-progress"
          style={{
            opacity: uiOpacity,
          }}
        >
          <div
            className="home-progress-bar"
            style={{
              transform: `scaleX(${progress})`,
            }}
          />
        </div>

      </div>
    </section>
  );
}

export default HomePage;