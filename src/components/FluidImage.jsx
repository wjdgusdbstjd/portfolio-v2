import { useEffect, useRef } from "react";
import * as THREE from "three";

import {
  vertexShader,
  fragmentShader,
} from "../shaders/imageShader";

function FluidImage({ src, alt }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    // 모바일 및 모션 감소 설정 대응
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ||
      window.matchMedia(
        "(hover: none)"
      ).matches
    ) return;


    // 01. THREE.JS 기본 환경

    const scene = new THREE.Scene();

    const camera =
      new THREE.OrthographicCamera(
        -1, 1, 1, -1, 0.1, 10
      );

    camera.position.z = 1;

    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.5)
    );

    renderer.domElement.className =
      "fluid-image-canvas";

    container.appendChild(
      renderer.domElement
    );


    // 02. 마우스 데이터

    const mouse = new THREE.Vector2(
      0.5, 0.5
    );

    const smoothMouse = mouse.clone();
    const previousMouse = mouse.clone();

    const velocity = new THREE.Vector2(
      0, 0
    );

    let strength = 0;
    let targetStrength = 0;

    let isInside = false;
    let disposed = false;
    let isReady = false;


    // 03. 이미지 텍스처

    const loader = new THREE.TextureLoader();

    const texture = loader.load(
      src,
      () => {
        if (disposed) return;

        isReady = true;

        resize();

        renderer.render(scene, camera);

        renderer.domElement.style.opacity = "1";
      },
      undefined,
      () => {
        renderer.domElement.style.opacity = "0";
      }
    );

    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;


    // 04. 셰이더 데이터

    const uniforms = {
      uTexture: { value: texture },
      uMouse: { value: smoothMouse },
      uVelocity: { value: velocity },
      uTime: { value: 0 },
      uStrength: { value: 0 },
      uAspect: { value: 16 / 9 },
    };

    const material =
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms,
      });

    const geometry =
      new THREE.PlaneGeometry(2, 2);

    const mesh = new THREE.Mesh(
      geometry,
      material
    );

    scene.add(mesh);


    // 05. 반응형 크기 설정

    function resize() {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      renderer.setSize(width, height);

      uniforms.uAspect.value =
        width / height;
    }

    const resizeObserver =
      new ResizeObserver(resize);

    resizeObserver.observe(container);

    resize();


    // 06. 마우스 움직임 계산

    const handleMove = (e) => {
      const rect =
        container.getBoundingClientRect();

      const x =
        (e.clientX - rect.left) /
        rect.width;

      const y =
        1 - (e.clientY - rect.top) /
        rect.height;

      mouse.set(x, y);

      if (!isInside) {
        smoothMouse.copy(mouse);
        previousMouse.copy(mouse);
        velocity.set(0, 0);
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


    // 07. 실시간 렌더링

    let animationId;

    const startTime = performance.now();

    const animate = () => {
      animationId =
        requestAnimationFrame(animate);

      uniforms.uTime.value =
        (performance.now() - startTime)
        / 1000;

      smoothMouse.lerp(mouse, 0.1);

      const dx =
        smoothMouse.x - previousMouse.x;

      const dy =
        smoothMouse.y - previousMouse.y;

      velocity.x +=
        (dx - velocity.x) * 0.1;

      velocity.y +=
        (dy - velocity.y) * 0.1;

      previousMouse.copy(smoothMouse);

      strength +=
        (targetStrength - strength)
        * 0.06;

      uniforms.uStrength.value =
        strength;

      if (isReady) {
        renderer.render(scene, camera);
      }
    };

    animate();


    // 08. 페이지 이동 시 리소스 정리

    return () => {
      disposed = true;

      cancelAnimationFrame(animationId);

      resizeObserver.disconnect();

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
  }, [src]);

  return (
    <div
      className="fluid-image"
      ref={containerRef}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
      />
    </div>
  );
}

export default FluidImage;