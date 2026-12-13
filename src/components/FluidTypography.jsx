import { useEffect, useRef } from "react";
import * as THREE from "three";

import {
  vertexShader,
  fragmentShader,
} from "../shaders/fluidShader";

import {
  drawTypography,
  loadTypographyFonts,
} from "../utils/typography";

const DEFAULT_TEXT = ["KIM", "JUNGHYUN"];

function FluidTypography({
  text = DEFAULT_TEXT,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    // 01. THREE.JS 기본 환경

    const scene = new THREE.Scene();

    const camera = new THREE.OrthographicCamera(
      -1, 1, 1, -1, 0.1, 10
    );

    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    container.appendChild(renderer.domElement);

    // 02. CANVAS TEXTURE

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const texture = new THREE.CanvasTexture(canvas);

    // 03. 마우스 및 움직임 데이터

    const mouse = new THREE.Vector2(-1, -1);
    const smoothMouse = new THREE.Vector2(-1, -1);

    const velocity = new THREE.Vector2(0, 0);
    const previousMouse = new THREE.Vector2(-1, -1);

    let strength = 0;
    let targetStrength = 0;
    let isInside = false;

    // 04. 셰이더 데이터

    const uniforms = {
      uTexture: { value: texture },
      uMouse: { value: smoothMouse },
      uVelocity: { value: velocity },
      uTime: { value: 0 },
      uStrength: { value: 0 },
      uAspect: { value: 1 },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);

    const mesh = new THREE.Mesh(
      geometry,
      material
    );

    scene.add(mesh);

    // 05. 타이포그래피 그리기

    const drawText = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      const dpr = Math.min(
        window.devicePixelRatio,
        2
      );

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.fillStyle = "#111111";
      ctx.fillRect(0, 0, width, height);

      // 공통 타이포그래피 디자인 적용

      drawTypography(
        ctx,
        width,
        height,
        text
      );

      texture.needsUpdate = true;

      uniforms.uAspect.value = width / height;

      renderer.setSize(width, height);
    };

    drawText();

    let disposed = false;

    // 폰트 로딩 완료 후 다시 그리기

    loadTypographyFonts().then(() => {
      if (!disposed) drawText();
    });

    // 06. 마우스 좌표 계산

    const handleMove = (event) => {
      const rect =
        container.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) /
        rect.width;

      const y =
        1 -
        (event.clientY - rect.top) /
          rect.height;

      mouse.set(x, y);

      if (!isInside) {
        smoothMouse.copy(mouse);
        previousMouse.copy(mouse);
      }

      isInside = true;
      targetStrength = 1;
    };

    const handleLeave = () => {
      isInside = false;
      targetStrength = 0;
    };

    container.addEventListener(
      "pointermove",
      handleMove
    );

    container.addEventListener(
      "pointerleave",
      handleLeave
    );

    window.addEventListener(
      "resize",
      drawText
    );

    // 07. 실시간 유체 애니메이션

    let animationId;

    const startTime = performance.now();

    const animate = () => {
      animationId =
        requestAnimationFrame(animate);

      uniforms.uTime.value =
        (performance.now() - startTime) / 1000;

      smoothMouse.lerp(mouse, 0.08);

      const dx =
        smoothMouse.x - previousMouse.x;

      const dy =
        smoothMouse.y - previousMouse.y;

      velocity.x +=
        (dx - velocity.x) * 0.1;

      velocity.y +=
        (dy - velocity.y)  * 0.1;

      previousMouse.copy(smoothMouse);

      strength +=
        (targetStrength - strength) * 0.04;

      uniforms.uStrength.value = strength;

      renderer.render(scene, camera);
    };

    animate();

    // 08. 리소스 정리

    return () => {
      disposed = true;

      cancelAnimationFrame(animationId);

      window.removeEventListener(
        "resize",
        drawText
      );

      container.removeEventListener(
        "pointermove",
        handleMove
      );

      container.removeEventListener(
        "pointerleave",
        handleLeave
      );

      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();

      renderer.domElement.remove();
    };
  }, [text]);

  return (
    <div
      ref={containerRef}
      className="fluid-typography"
      aria-hidden="true"
    />
  );
}

export default FluidTypography;