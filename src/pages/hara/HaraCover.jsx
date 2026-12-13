import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import "./HaraCover.css";

const WORDS = [
  {
    text: "INFORMATION",
    x: 15,
    y: 22,
    size: 6,
  },
  {
    text: "DESIGN",
    x: 70,
    y: 18,
    size: 8,
  },
  {
    text: "WHITE",
    x: 30,
    y: 40,
    size: 10,
  },
  {
    text: "SENSE",
    x: 80,
    y: 52,
    size: 5,
  },
  {
    text: "FORM",
    x: 12,
    y: 68,
    size: 9,
  },
  {
    text: "SPACE",
    x: 65,
    y: 75,
    size: 7,
  },
  {
    text: "COMMUNICATION",
    x: 32,
    y: 86,
    size: 4,
  },
  {
    text: "EMPTINESS",
    x: 50,
    y: 30,
    size: 4,
  },
];

function HaraCover() {
    const coverRef = useRef(null);
    

    const lightRef = useRef(null);

useLayoutEffect(() => {
  const cover = coverRef.current;
  const light = lightRef.current;

  if (!cover || !light) return;

  const mm = gsap.matchMedia();

  mm.add(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    () => {
      const moveX = gsap.quickTo(light, "--light-x", {
        duration: 0.8,
        ease: "power3.out",
        unit: "px",
      });

      const moveY = gsap.quickTo(light, "--light-y", {
        duration: 0.8,
        ease: "power3.out",
        unit: "px",
      });

      const fade = gsap.quickTo(light, "opacity", {
        duration: 0.6,
        ease: "power2.out",
      });

      function handleMove(e) {
        const rect = light.getBoundingClientRect();

        moveX(e.clientX - rect.left);
        moveY(e.clientY - rect.top);

        fade(1);
      }

      function handleLeave() {
        fade(0);
      }

      cover.addEventListener("pointermove", handleMove);
      cover.addEventListener("pointerleave", handleLeave);

      return () => {
        cover.removeEventListener(
          "pointermove",
          handleMove
        );

        cover.removeEventListener(
          "pointerleave",
          handleLeave
        );
      };
    }
  );

  return () => mm.revert();
}, []);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline();

        tl.fromTo(
          ".hc-word",
          {
            opacity: 0,
            filter: "blur(8px)",
          },
          {
            opacity: 0.25,
            filter: "blur(0px)",
            duration: 0.7,
            stagger: 0.045,
            ease: "power2.out",
          }
        );

        tl.to(
          ".hc-word",
          {
            opacity: 0,
            filter: "blur(6px)",
            scale: 0.96,
            duration: 1,
            stagger: {
              each: 0.075,
              from: "random",
            },
            ease: "power2.inOut",
          },
          "+=0.15"
        );

        tl.fromTo(
          ".hc-title-line",
          {
            yPercent: 105,
            opacity: 0,
          },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.16,
            ease: "power3.out",
          },
          "<0.3"
        );

        tl.fromTo(
          ".hc-name",
          {
            opacity: 0,
            y: 12,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          "-=0.4"
        );

        tl.fromTo(
          ".hc-meta",
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.7,
          },
          "-=0.45"
        );
      },
      coverRef
    );

    return () => media.revert();
  }, []);

  return (
    <section
      className="hc-cover"
      ref={coverRef}
    >

      {/* 화면에 흩어진 정보 */}

      <div
        className="hc-information"
        aria-hidden="true"
      >

        {WORDS.map((word) => (
          <span
            key={word.text}
            className="hc-word"
            style={{
              left: `${word.x}%`,
              top: `${word.y}%`,
              fontSize: `${word.size}vw`,
            }}
          >
            {word.text}
          </span>
        ))}

      </div>

      {/* 상단 프로젝트 정보 */}

      <div className="hc-top hc-meta">

        <span>02 / INTERACTIVE CONTENT</span>

        <span>2026</span>

      </div>

      {/* 중앙 타이틀 */}

      <div className="hc-main">

        <h1 className="hc-title">

  <span className="hc-title-mask">
    <span className="hc-title-line">
      What Emptiness
    </span>
  </span>

  <span className="hc-title-mask">
    <span className="hc-title-line">
      Left Behind.
    </span>
  </span>

  {/* 움직이는 빛 효과 */}

  <span
    className="hc-title-light"
    ref={lightRef}
    aria-hidden="true"
  >
    What Emptiness
    <br />
    Left Behind.
  </span>

</h1>

        <div className="hc-name">

          <span>HARA KENYA</span>

          <span className="hc-japanese">
            原 研哉
          </span>

        </div>

      </div>

      {/* 하단 정보 */}

      <div className="hc-bottom hc-meta">

        <span>
          WHITE / EMPTINESS / SENSE
        </span>

        <span className="hc-scroll">
          SCROLL ↓
        </span>

      </div>

    </section>
  );
}

export default HaraCover;