import { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";

export default function useProjectTransition(pageRef) {
  const navigate = useNavigate();

  const isTransitioning = useRef(false);
  const timelineRef = useRef(null);
  const overlayRef = useRef(null);

  const handleProjectClick = (e, project) => {
    if (isTransitioning.current) return;

    const page = pageRef.current;
    const card = e.currentTarget;

    const image = card.querySelector(
      ".work-card-image"
    );

    if (!page || !image) return;

    const path = `/work/${project.id}`;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      navigate(path);
      return;
    }

    isTransitioning.current = true;

    // 01. 현재 이미지 위치와 크기 계산

    const rect = image.getBoundingClientRect();

    // 02. 전환 전용 이미지 생성

    const overlay = document.createElement("div");

    overlay.className = "project-transition-overlay";
    overlay.setAttribute("aria-hidden", "true");

    const transitionImage = document.createElement("img");

    transitionImage.src = project.image;
    transitionImage.alt = "";

    overlay.appendChild(transitionImage);
    document.body.appendChild(overlay);

    overlayRef.current = overlay;

    // 03. 기존 이미지와 동일한 위치에 배치

    gsap.set(overlay, {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    });

    // 04. 주변 콘텐츠 선택

    const cards = Array.from(
      page.querySelectorAll(".work-card")
    );

    const otherCards = cards.filter(
      (item) => item !== card
    );

    const tl = gsap.timeline();

    timelineRef.current = tl;

    // 05. 선택한 기존 카드 숨기기

    tl.set(card, {
      opacity: 0,
    });

    // 06. 주변 프로젝트 사라짐

    tl.to(
      otherCards,
      {
        opacity: 0,
        scale: 0.96,
        duration: 0.6,
        ease: "power3.inOut",
      },
      0
    );

    // 07. 헤더 및 타이틀 사라짐

    tl.to(
      page.querySelectorAll(
        ".work-index-header, .work-index-heading, .work-index-footer"
      ),
      {
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
      },
      0
    );

    // 08. 선택 이미지 전체 화면으로 확장

    tl.to(
      overlay,
      {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,

        duration: 1.25,
        ease: "power4.inOut",
      },
      0.1
    );

    // 09. 상세페이지로 이동

    tl.call(() => {
      navigate(path);
    });
  };

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
      overlayRef.current?.remove();
    };
  }, []);

  return handleProjectClick;
}