import { useEffect } from "react";
import { gsap } from "gsap";

export default function useSpatialGallery(gridRef) {
  useEffect(() => {
    const grid = gridRef.current;

    if (!grid) return;

    if (
      window.matchMedia("(hover: none)").matches ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const cards = Array.from(
      grid.querySelectorAll(".work-card")
    );

    const cleanups = [];

    cards.forEach((card) => {

      const surface = card.querySelector(
        ".work-card-surface"
      );

      if (!surface) return;

      // 01. 부드러운 회전

      const rotateX = gsap.quickTo(
        surface,
        "rotationX",
        {
          duration: 0.8,
          ease: "power3.out",
        }
      );

      const rotateY = gsap.quickTo(
        surface,
        "rotationY",
        {
          duration: 0.8,
          ease: "power3.out",
        }
      );

      // 02. 입체적인 깊이감

      const moveZ = gsap.quickTo(
        surface,
        "z",
        {
          duration: 0.8,
          ease: "power3.out",
        }
      );

      // 03. 마우스 이동

      const handleMove = (e) => {
        const rect =
          card.getBoundingClientRect();

        const x =
          (e.clientX - rect.left) /
          rect.width - 0.5;

        const y =
          (e.clientY - rect.top) /
          rect.height - 0.5;

        rotateX(-y * 8);
        rotateY(x * 8);

        moveZ(20);
      };

      // 04. 마우스 진입

      const handleEnter = () => {

        grid.classList.add(
          "is-interacting"
        );

        card.classList.add(
          "is-active"
        );

        moveZ(20);
      };

      // 05. 마우스 벗어남

      const handleLeave = () => {

        card.classList.remove(
          "is-active"
        );

        grid.classList.remove(
          "is-interacting"
        );

        rotateX(0);
        rotateY(0);
        moveZ(0);
      };

      card.addEventListener(
        "pointermove",
        handleMove
      );

      card.addEventListener(
        "pointerenter",
        handleEnter
      );

      card.addEventListener(
        "pointerleave",
        handleLeave
      );

      cleanups.push(() => {

        card.removeEventListener(
          "pointermove",
          handleMove
        );

        card.removeEventListener(
          "pointerenter",
          handleEnter
        );

        card.removeEventListener(
          "pointerleave",
          handleLeave
        );

        rotateX.tween.kill();
        rotateY.tween.kill();
        moveZ.tween.kill();

        gsap.set(surface, {
          clearProps: "transform",
        });

        card.classList.remove(
          "is-active"
        );
      });
    });

    return () => {
      cleanups.forEach((cleanup) => {
        cleanup();
      });

      grid.classList.remove(
        "is-interacting"
      );
    };

  }, [gridRef]);
}