import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";

function WorkTransition({ onEnter }) {
  const sectionRef = useRef(null);
  const circleRef = useRef(null);
  const arrowRef = useRef(null);

  const isTransitioning = useRef(false);
  const transitionRef = useRef(null);
  const overlayRef = useRef(null);

  useLayoutEffect(() => {
    const area = sectionRef.current;
    const circle = circleRef.current;
    const arrow = arrowRef.current;

    if (!area || !circle || !arrow) return;

    const ctx = gsap.context(() => {
      gsap.set(circle, {
        xPercent: -50,
        yPercent: -50,
        scale: 0,
      });
    }, area);

    const moveX = gsap.quickTo(circle, "x", {
      duration: 0.45,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(circle, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    const handleMove = (e) => {
      if (isTransitioning.current) return;

      const rect = area.getBoundingClientRect();

      moveX(e.clientX - rect.left);
      moveY(e.clientY - rect.top);
    };

    const handleEnter = (e) => {
      if (isTransitioning.current) return;

      const rect = area.getBoundingClientRect();

      moveX(e.clientX - rect.left, e.clientX - rect.left);
      moveY(e.clientY - rect.top, e.clientY - rect.top);

      gsap.to(circle, {
        scale: 1,
        duration: 0.65,
        ease: "expo.out",
        overwrite: "auto",
      });

      gsap.to(arrow, {
        x: 6,
        y: -6,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const handleLeave = () => {
      if (isTransitioning.current) return;

      gsap.to(circle, {
        scale: 0,
        duration: 0.55,
        ease: "power3.out",
        overwrite: "auto",
      });

      gsap.to(arrow, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    area.addEventListener("pointermove", handleMove);
    area.addEventListener("pointerenter", handleEnter);
    area.addEventListener("pointerleave", handleLeave);

    return () => {
      area.removeEventListener("pointermove", handleMove);
      area.removeEventListener("pointerenter", handleEnter);
      area.removeEventListener("pointerleave", handleLeave);

      moveX.tween.kill();
      moveY.tween.kill();

      gsap.killTweensOf([circle, arrow]);

      transitionRef.current?.kill();
      overlayRef.current?.remove();

      ctx.revert();
    };
  }, []);

  // 화면 전체를 덮는 페이지 전환
  const handleClick = (e) => {
    if (isTransitioning.current) return;

    isTransitioning.current = true;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      onEnter?.();
      return;
    }

    const rect = sectionRef.current.getBoundingClientRect();

    const x = e.detail === 0
      ? rect.left + rect.width / 2
      : e.clientX;

    const y = e.detail === 0
      ? rect.top + rect.height / 2
      : e.clientY;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // 클릭 위치에서 화면 네 모서리까지의 거리
    const radius = Math.max(
      Math.hypot(x, y),
      Math.hypot(width - x, y),
      Math.hypot(x, height - y),
      Math.hypot(width - x, height - y)
    ) + 10;

    // 전체 화면 전환용 원 생성
    const overlay = document.createElement("div");

    overlay.className = "work-transition-overlay";
    overlay.setAttribute("aria-hidden", "true");

    document.body.appendChild(overlay);

    overlayRef.current = overlay;

    const startRadius = circleRef.current.offsetWidth / 2;

    gsap.set(overlay, {
      width: startRadius * 2,
      height: startRadius * 2,
      left: x,
      top: y,
      xPercent: -50,
      yPercent: -50,
      scale: 1,
    });

    const tl = gsap.timeline();

    transitionRef.current = tl;

    // 01. 기존 호버 원 숨기기
    tl.set(circleRef.current, {
      opacity: 0,
    });

    // 02. 원이 브라우저 전체를 덮도록 확장
    tl.to(overlay, {
      scale: radius / startRadius,
      duration: 1.2,
      ease: "power3.inOut",
    });

    // 03. Work Index로 이동
    tl.call(() => {
      onEnter?.();
    });
  };

  return (
    <button
      className="work-transition"
      ref={sectionRef}
      onClick={handleClick}
      type="button"
    >

      <div
        className="work-transition-circle"
        ref={circleRef}
      />

      <div className="work-transition-content">

        <div className="work-transition-mask">
          <span className="work-transition-title">
            Selected
          </span>
        </div>

        <div className="work-transition-mask">
          <span className="work-transition-serif">
            Works.
          </span>

          <sup>(04)</sup>
        </div>

        <div className="work-transition-bottom">
          <span>EXPLORE MY PROJECTS</span>

          <span ref={arrowRef}>↗</span>
        </div>

      </div>

    </button>
  );
}

export default WorkTransition;