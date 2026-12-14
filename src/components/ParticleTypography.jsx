import { useEffect, useRef } from "react";
import * as THREE from "three";

import {
  drawTypography,
  loadTypographyFonts,
} from "../utils/typography";

function ParticleTypography({ progress = 0 }) {
  const containerRef = useRef(null);
  const progressRef = useRef(progress);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    // 01. THREE.JS 기본 환경

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    camera.position.z =
      18 * Math.max(1, 1.5 / camera.aspect);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    container.appendChild(renderer.domElement);

    // 02. 커스텀 타이포그래피를 입자로 변환

    const createTextPoints = (lines) => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      const canvas = document.createElement("canvas");

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");

      // FluidTypography와 동일한 디자인 사용

      drawTypography(
        ctx,
        width,
        height,
        lines
      );

      const imageData = ctx.getImageData(
        0,
        0,
        width,
        height
      );

      const points = [];

      const visibleHeight =
        2 *
        Math.tan(
          THREE.MathUtils.degToRad(camera.fov / 2)
        ) *
        camera.position.z;

      const scale = visibleHeight / height;

      const gap = Math.max(
        3,
        Math.round(width / 420)
      );

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const index = (y * width + x) * 4;

          if (imageData.data[index + 3] > 128) {
            points.push({
              x: (x - width / 2) * scale,
              y: -(y - height / 2) * scale,
              z: 0,
            });
          }
        }
      }

      return points;
    };

    // 03. 파티클 변수

    let geometry;
    let material;
    let particles;

    let count = 0;

    let positions;
    let startPositions;
    let endPositions;
    let scatterPositions;

    let disposed = false;
    let animationId;

    let currentProgress = progressRef.current;

    // 04. 파티클 생성

    const buildParticles = () => {
      if (disposed) return;

      const startPoints = createTextPoints([
        "KIM",
        "JUNGHYUN",
      ]);

      const endPoints = createTextPoints([
        "DESIGNING",
        "EXPERIENCES",
      ]);

      if (
        !startPoints.length ||
        !endPoints.length
      ) return;

      if (particles) {
        scene.remove(particles);
        geometry.dispose();
        material.dispose();
      }

      count = Math.max(
        startPoints.length,
        endPoints.length
      );

      positions = new Float32Array(count * 3);
      startPositions = new Float32Array(count * 3);
      endPositions = new Float32Array(count * 3);
      scatterPositions = new Float32Array(count * 3);

      for (let i = 0; i < count; i++) {
        const start =
          startPoints[i % startPoints.length];

        const end =
          endPoints[i % endPoints.length];

        const index = i * 3;

        // 시작 타이포그래피 좌표

        startPositions[index] = start.x;
        startPositions[index + 1] = start.y;
        startPositions[index + 2] = 0;

        // 최종 타이포그래피 좌표

        endPositions[index] = end.x;
        endPositions[index + 1] = end.y;
        endPositions[index + 2] = 0;

        // 흩어지는 입자 좌표

        scatterPositions[index] =
          (Math.random() - 0.5) * 24;

        scatterPositions[index + 1] =
          (Math.random() - 0.5) * 14;

        scatterPositions[index + 2] =
          (Math.random() - 0.5) * 9;

        positions[index] = start.x;
        positions[index + 1] = start.y;
        positions[index + 2] = 0;
      }

        geometry = new THREE.BufferGeometry();
        
        const seeds = new Float32Array(count);

for (let i = 0; i < count; i++) {
  seeds[i] = Math.random();
}

geometry.setAttribute(
  "aSeed",
  new THREE.BufferAttribute(seeds, 1)
);
        
        

      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
          positions,
          3
        )
      );

      material = new THREE.ShaderMaterial({
  uniforms: {
    uTime: { value: 0 },
    uScatter: { value: 0 },
    uPixelRatio: { value: renderer.getPixelRatio() },
  },

  vertexShader: `
    attribute float aSeed;

    uniform float uTime;
    uniform float uScatter;
    uniform float uPixelRatio;

    varying float vBrightness;
    varying float vStar;

    void main() {
      vec4 mvPosition =
        modelViewMatrix * vec4(position, 1.0);

      float star = step(0.92, aSeed);

      float twinkle =
        0.5 + 0.5 * sin(
          uTime * (0.8 + aSeed * 1.5)
          + aSeed * 100.0
        );

      float pointSize = mix(2.5, 3.8, aSeed);

      pointSize += star * 2.5 * uScatter;
      pointSize += star * twinkle * uScatter;

      gl_PointSize =
        pointSize * uPixelRatio;

      gl_Position =
        projectionMatrix * mvPosition;

      vBrightness = mix(0.50, 0.85, aSeed);
      vBrightness *= mix(
        1.0,
        0.65 + twinkle * 0.35,
        star * uScatter
      );

      vStar = star * uScatter;
    }
  `,

  fragmentShader: `
    varying float vBrightness;
    varying float vStar;

    void main() {
      float distanceToCenter =
        length(gl_PointCoord - vec2(0.5));

      float core =
        1.0 - smoothstep(
          0.08,
          0.35,
          distanceToCenter
        );

      float glow =
        1.0 - smoothstep(
          0.12,
          0.5,
          distanceToCenter
        );

      float alpha = clamp(
        core * vBrightness
        + glow * (0.05 + vStar * 0.18),
        0.0,
        1.0
      );

      vec3 color = mix(
        vec3(0.78, 0.82, 0.88),
        vec3(1.0, 1.0, 1.0),
        vBrightness
      );

      gl_FragColor = vec4(color, alpha);
    }
  `,

  transparent: true,
  depthWrite: false,
  blending: THREE.NormalBlending,
});

      particles = new THREE.Points(
        geometry,
        material
      );

      particles.frustumCulled = false;

      scene.add(particles);
    };

    buildParticles();

    // 커스텀 폰트 로딩 완료 후 입자 재생성

    loadTypographyFonts().then(() => {
      if (!disposed) buildParticles();
    });

    // 05. 마우스 반응

    const mouse = new THREE.Vector2(-100, -100);

    const raycaster = new THREE.Raycaster();

    const plane = new THREE.Plane(
      new THREE.Vector3(0, 0, 1),
      0
    );

    const hit = new THREE.Vector3();

    const handleMove = (event) => {
      const rect =
        container.getBoundingClientRect();

      mouse.x =
        ((event.clientX - rect.left) /
          rect.width) * 2 - 1;

      mouse.y =
        -((event.clientY - rect.top) /
          rect.height) * 2 + 1;
    };

    const handleLeave = () => {
      mouse.set(-100, -100);
    };

    container.addEventListener(
      "pointermove",
      handleMove
    );

    container.addEventListener(
      "pointerleave",
      handleLeave
    );

    // 06. 파티클 애니메이션

    const ease = (value) => {
      const t = Math.max(
        0,
        Math.min(1, value)
      );

      return t * t * (3 - 2 * t);
    };

    const animate = () => {
      animationId =
        requestAnimationFrame(animate);

      if (!particles) return;

      const time = performance.now() * 0.001;

      currentProgress +=
        (progressRef.current - currentProgress) *
        0.075;

      const p = Math.max(
        0,
        Math.min(1, currentProgress)
      );

      const scatterAmount =
          Math.sin(p * Math.PI);
        material.uniforms.uTime.value = time;
material.uniforms.uScatter.value = scatterAmount;

      raycaster.setFromCamera(mouse, camera);

      raycaster.ray.intersectPlane(
        plane,
        hit
      );

      for (let i = 0; i < count; i++) {
        const index = i * 3;

        let tx;
        let ty;
        let tz;

        // SCENE 01 — 타이포그래피 해체

        if (p < 0.5) {
          const t = ease(p * 2);

          tx = THREE.MathUtils.lerp(
            startPositions[index],
            scatterPositions[index],
            t
          );

          ty = THREE.MathUtils.lerp(
            startPositions[index + 1],
            scatterPositions[index + 1],
            t
          );

          tz = THREE.MathUtils.lerp(
            0,
            scatterPositions[index + 2],
            t
          );
        }

        // SCENE 02 — 타이포그래피 재구성

        else {
          const t = ease((p - 0.5) * 2);

          tx = THREE.MathUtils.lerp(
            scatterPositions[index],
            endPositions[index],
            t
          );

          ty = THREE.MathUtils.lerp(
            scatterPositions[index + 1],
            endPositions[index + 1],
            t
          );

          tz = THREE.MathUtils.lerp(
            scatterPositions[index + 2],
            0,
            t
          );
        }

        // 유기적인 움직임

        tx +=
          Math.sin(time * 0.8 + i * 0.04) *
          scatterAmount * 0.2;

        ty +=
          Math.cos(time * 0.6 + i * 0.03) *
          scatterAmount * 0.2;

        // 마우스 주변 입자 밀어내기

        const dx = tx - hit.x;
        const dy = ty - hit.y;

        const distance = Math.sqrt(
          dx * dx + dy * dy
        );

        const radius = 1.1;

        if (
          mouse.x > -2 &&
          distance < radius &&
          distance > 0.001
        ) {
          const force =
            (1 - distance / radius) * 0.65;

          tx += (dx / distance) * force;
          ty += (dy / distance) * force;
        }

        // 부드러운 관성 적용

        positions[index] +=
          (tx - positions[index]) * 0.09;

        positions[index + 1] +=
          (ty - positions[index + 1]) * 0.09;

        positions[index + 2] +=
          (tz - positions[index + 2]) * 0.09;
      }

      geometry.attributes.position.needsUpdate =
        true;

      renderer.render(scene, camera);
    };

    animate();

    // 07. 화면 크기 대응

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;

      camera.position.z =
        18 * Math.max(1, 1.5 / camera.aspect);

      camera.updateProjectionMatrix();

      renderer.setSize(width, height);

      buildParticles();
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    // 08. 리소스 정리

    return () => {
      disposed = true;

      cancelAnimationFrame(animationId);

      window.removeEventListener(
        "resize",
        handleResize
      );

      container.removeEventListener(
        "pointermove",
        handleMove
      );

      container.removeEventListener(
        "pointerleave",
        handleLeave
      );

      geometry?.dispose();
      material?.dispose();

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="particle-typography"
      aria-hidden="true"
    />
  );
}

export default ParticleTypography;