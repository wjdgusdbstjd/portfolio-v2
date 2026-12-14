import { useEffect, useRef } from "react";
import * as THREE from "three";

function ProfileReconstruction({ src }) {
    const containerRef = useRef(null);
    const imageRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    // 01. THREE.JS 기본 환경

    const scene = new THREE.Scene();

    scene.background = new THREE.Color("#ededed");

    const camera = new THREE.OrthographicCamera(
      -1.5, 1.5, 2, -2, 0.1, 100
    );

    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    container.appendChild(renderer.domElement);

    // 02. 이미지 데이터 생성

    const imageCanvas =
      document.createElement("canvas");

    imageCanvas.width = 120;
    imageCanvas.height = 160;

    const ctx = imageCanvas.getContext("2d", {
  willReadFrequently: true,
})

    const drawPlaceholder = () => {
      ctx.fillStyle = "#dedede";
      ctx.fillRect(0, 0, 120, 160);

      // 테스트용 추상 그래픽

      ctx.fillStyle = "#b5b5b5";

      ctx.beginPath();
      ctx.ellipse(
        60, 55, 28, 37,
        0, 0, Math.PI * 2
      );
      ctx.fill();

      ctx.fillStyle = "#777777";

      ctx.beginPath();
      ctx.ellipse(
        60, 160, 53, 65,
        0, 0, Math.PI * 2
      );
      ctx.fill();
    };

    drawPlaceholder();

    // 03. 이미지 조각 설정

    const columns = 75;
    const rows = 100;

    const count = columns * rows;

    const cellWidth = 3 / columns;
    const cellHeight = 4 / rows;

    const geometry = new THREE.PlaneGeometry(
      cellWidth * 1.0,
      cellHeight * 1.0
    );

    const material = new THREE.MeshBasicMaterial();

    const mesh = new THREE.InstancedMesh(
      geometry,
      material,
      count
    );

    mesh.instanceMatrix.setUsage(
      THREE.DynamicDrawUsage
    );

    mesh.frustumCulled = false;

    scene.add(mesh);

    const dummy = new THREE.Object3D();

    const color = new THREE.Color();

    const particles = [];

    // 04. 이미지 색상 추출

    const updateColors = () => {
      const data = ctx.getImageData(
        0, 0, 120, 160
      ).data;

      for (let row = 0; row < rows; row++) {
        for (
          let column = 0;
          column < columns;
          column++
        ) {
          const i = row * columns + column;

          const imageX = Math.min(
            119,
            Math.floor(
              (column + 0.5) / columns * 120
            )
          );

          const imageY = Math.min(
            159,
            Math.floor(
              (row + 0.5) / rows * 160
            )
          );

          const index =
            (imageY * 120 + imageX) * 4;

          color.setRGB(
            data[index] / 255,
            data[index + 1] / 255,
            data[index + 2] / 255,
            THREE.SRGBColorSpace
          );

          mesh.setColorAt(i, color);
        }
      }

      mesh.instanceColor.needsUpdate = true;
    };

    updateColors();

    // 05. 입자별 위치 및 물리 변수

    for (let row = 0; row < rows; row++) {
      for (
        let column = 0;
        column < columns;
        column++
      ) {
        const x =
          -1.5 + (column + 0.5) * cellWidth;

        const y =
          2 - (row + 0.5) * cellHeight;

        particles.push({
          x,
          y,

          scatterX:
            (Math.random() - 0.5) * 6,

          scatterY:
            (Math.random() - 0.5) * 8,

          px: x,
          py: y,
          pz: 0,

          vx: 0,
          vy: 0,
          vz: 0,

          rotation: 0,
        });
      }
    }

    // 06. 실제 프로필 이미지 불러오기

    let disposed = false;

    const image = new Image();

    image.onload = () => {
      if (disposed) return;

      const scale = Math.max(
        120 / image.width,
        160 / image.height
      );

      const width = image.width * scale;
      const height = image.height * scale;

      ctx.clearRect(0, 0, 120, 160);

      ctx.drawImage(
        image,
        (120 - width) / 2,
        (160 - height) / 2,
        width,
        height
      );

      updateColors();
    };

    if (src) {
      image.src = src;
    }

    // 07. 마우스 위치

    const mouse = new THREE.Vector2(
      -100, -100
    );

    let isHovering = false;

    const handleMove = (event) => {
      const rect =
        container.getBoundingClientRect();

      mouse.x =
        camera.left +
        ((event.clientX - rect.left) /
          rect.width) *
          (camera.right - camera.left);

      mouse.y =
        camera.top -
        ((event.clientY - rect.top) /
          rect.height) *
          (camera.top - camera.bottom);

      isHovering = true;
    };

    const handleLeave = () => {
      isHovering = false;
    };

    container.addEventListener(
      "pointermove",
      handleMove
    );

    container.addEventListener(
      "pointerleave",
      handleLeave
    );

    // 08. 화면 진입 감지

    let revealTarget = 0;
let revealProgress = 0;
let isVisible = false;

let imageOpacity = 0;
let restoreDelay = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;

        revealTarget =
          entry.isIntersecting ? 1 : 0;
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(container);

    // 09. 실시간 물리 애니메이션

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId;

    const animate = () => {
      animationId =
        requestAnimationFrame(animate);

      if (!isVisible) return;

      revealProgress +=
        (revealTarget - revealProgress) *
        0.035;

      particles.forEach((p, i) => {
        // 이미지 조각 재구성

        let tx = THREE.MathUtils.lerp(
          p.scatterX,
          p.x,
          revealProgress
        );

        let ty = THREE.MathUtils.lerp(
          p.scatterY,
          p.y,
          revealProgress
        );

        let tz = 0;
        let rotation = 0;

        if (reducedMotion) {
          tx = p.x;
          ty = p.y;
        }

        // 마우스 주변 조각 분리

        if (
  false &&
  !reducedMotion
) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;

          const distance = Math.hypot(dx, dy);

          const radius = 0.65;

          if (
            distance < radius &&
            distance > 0.001
          ) {
            const force =
              Math.pow(
                1 - distance / radius,
                2
              );

            tx += dx / distance * force * 0.5;
            ty += dy / distance * force * 0.5;

            tz = force * 0.4;

            rotation = force * 1.2;
          }
        }

        // Spring Physics — 탄성과 관성

        p.vx =
          (p.vx + (tx - p.px) * 0.085) *
          0.82;

        p.vy =
          (p.vy + (ty - p.py) * 0.085) *
          0.82;

        p.vz =
          (p.vz + (tz - p.pz) * 0.085) *
          0.82;

        p.px += p.vx;
        p.py += p.vy;
        p.pz += p.vz;

        p.rotation +=
          (rotation - p.rotation) * 0.1;

        dummy.position.set(
          p.px,
          p.py,
          p.pz
        );

        dummy.rotation.set(
          p.rotation,
          p.rotation * 0.5,
          p.rotation * 0.2
        );

        dummy.updateMatrix();

        mesh.setMatrixAt(
          i,
          dummy.matrix
        );
      });

      mesh.instanceMatrix.needsUpdate = true;

// 원본 이미지로 자연스럽게 전환

if (revealProgress < 0.995) {
  restoreDelay = 0;
} else {
  restoreDelay++;
}

const imageTarget =
  restoreDelay > 25 ? 1 : 0;

imageOpacity +=
  (imageTarget - imageOpacity) * 0.08;

if (Math.abs(imageTarget - imageOpacity) < 0.001) {
  imageOpacity = imageTarget;
}

if (imageRef.current) {
  imageRef.current.style.opacity = imageOpacity;
}

renderer.render(scene, camera);
    };

    // 10. 화면 사이즈 대응

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      const aspect = width / height;

      camera.left = -2 * aspect;
      camera.right = 2 * aspect;

      camera.updateProjectionMatrix();

      renderer.setSize(width, height);

      renderer.render(scene, camera);
    };

    const resizeObserver =
      new ResizeObserver(handleResize);

    resizeObserver.observe(container);

    handleResize();

    animate();

    // 11. 리소스 정리

    return () => {
      disposed = true;

      cancelAnimationFrame(animationId);

      observer.disconnect();
      resizeObserver.disconnect();

      image.onload = null;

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
      mesh.dispose();
      renderer.dispose();

      renderer.domElement.remove();
    };
  }, [src]);

  return (
  <div
    className="profile-reconstruction"
    ref={containerRef}
    role="img"
    aria-label="인터랙티브 프로필 이미지"
  >
    {src && (
      <img
        ref={imageRef}
        className="profile-original-image"
        src={src}
        alt=""
        aria-hidden="true"
      />
    )}
  </div>
);
}

export default ProfileReconstruction;