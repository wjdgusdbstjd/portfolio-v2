import { useMemo, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";

import {
  OrbitControls,
  ContactShadows,
  Environment,
  Lightformer,
  Html,
} from "@react-three/drei";

import * as THREE from "three";


/* ==============================
   TRANSPARENT BOTTLE BODY
============================== */

function BottleBody() {

  const geometry = useMemo(() => {

    const profile = [

      // 바닥 중심
      [0, 0.03],
      [0.49, 0.03],
      [0.55, 0.04],

      // 하단 모서리
      [0.59, 0.07],
      [0.61, 0.12],
      [0.62, 0.20],

      // 외부 몸체
      [0.62, 2.55],

      // 상단 어깨 부분
      [0.615, 2.65],
      [0.59, 2.72],
      [0.54, 2.78],

      // 입구
      [0.49, 2.82],
      [0.49, 2.99],

      // 입구 두께
      [0.455, 2.99],

      // 내부 표면
      [0.455, 2.82],
      [0.515, 2.75],
      [0.56, 2.69],
      [0.585, 2.60],
      [0.585, 0.20],

      // 내부 바닥
      [0.57, 0.15],
      [0.52, 0.11],
      [0, 0.11],

    ];

    const points = profile.map(
      ([x, y]) => new THREE.Vector2(x, y)
    );

    return new THREE.LatheGeometry(
      points,
      128
    );

  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  return (

    <mesh geometry={geometry}>

      <meshPhysicalMaterial
  color="#ffffff"
  metalness={0}
  roughness={0.015}

  transmission={0}
  transparent
  opacity={0.09}

  ior={1.49}

  clearcoat={1}
  clearcoatRoughness={0.01}

  specularIntensity={1}
  envMapIntensity={3.5}

  depthWrite={false}
  side={THREE.FrontSide}
/>
    </mesh>

  );

}



/* ==============================
   WATER VOLUME
============================== */

/* ==============================
   REALISTIC WATER SURFACE
============================== */

function BottleWater({ level = 0.65 }) {
  const waterGroupRef = useRef(null);
  const bodyRef = useRef(null);
  const surfaceRef = useRef(null);
  const edgeRef = useRef(null);

  const currentLevel = useRef(level);
  const waveStrength = useRef(0);

  const radius = 0.573;
  const maxHeight = 2.4;
  const bottom = 0.15;

  // 원형 수면 모델링

  const surfaceGeometry = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(
      radius * 2,
      radius * 2,
      48,
      48
    );

    const position = geometry.attributes.position;

    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);

      const u = x / radius;
      const v = y / radius;

      const px =
        u * Math.sqrt(1 - v * v * 0.5);

      const py =
        v * Math.sqrt(1 - u * u * 0.5);

      position.setXYZ(
        i,
        px * radius,
        py * radius,
        0
      );
    }

    position.needsUpdate = true;

    geometry.computeVertexNormals();

    return geometry;
  }, []);

  useEffect(() => {
    return () => surfaceGeometry.dispose();
  }, [surfaceGeometry]);

  // 수위와 물결 애니메이션

  useFrame(({ clock }, delta) => {
    if (
      !waterGroupRef.current ||
      !bodyRef.current ||
      !surfaceRef.current ||
      !edgeRef.current
    ) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const target = THREE.MathUtils.clamp(
      level,
      0,
      1
    );

    const previous = currentLevel.current;

    currentLevel.current = reducedMotion
      ? target
      : THREE.MathUtils.damp(
          currentLevel.current,
          target,
          4.5,
          delta
        );

    const movement = Math.abs(
      currentLevel.current - previous
    );

    const height =
      maxHeight * currentLevel.current;

    // 물이 없으면 숨기기

    waterGroupRef.current.visible =
      height > 0.005;

    // 액체 몸체 높이 조절

    bodyRef.current.scale.y =
      Math.max(height, 0.001);

    bodyRef.current.position.y =
      bottom + height / 2;

    // 수면 위치 조절

    surfaceRef.current.position.y =
      bottom + height;

    edgeRef.current.position.y =
      bottom + height;

    // 수위 변화에 따른 물결 강도

    const targetWave = Math.min(
      movement / Math.max(delta, 0.001) * 0.04,
      0.045
    );

    waveStrength.current = THREE.MathUtils.damp(
      waveStrength.current,
      targetWave,
      4,
      delta
    );

    const time = clock.getElapsedTime();

    const geometry = surfaceRef.current.geometry;
    const position = geometry.attributes.position;

    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);

      const distance = Math.sqrt(
        x * x + y * y
      );

      const edgeFade =
        1 - THREE.MathUtils.smoothstep(
          distance,
          radius * 0.7,
          radius
        );

      const amplitude = Math.min(
        0.004 + waveStrength.current,
        height * 0.5
      );

      const wave1 =
        Math.sin(
          x * 9 + y * 4 + time * 2.5
        ) * amplitude;

      const wave2 =
        Math.cos(
          y * 11 - x * 5 + time * 1.8
        ) * amplitude * 0.4;

      const wave = reducedMotion
        ? 0
        : (wave1 + wave2) * edgeFade;

      position.setZ(i, wave);
    }

    position.needsUpdate = true;

    geometry.computeVertexNormals();
  });

  return (
    <group ref={waterGroupRef}>

      {/* 액체 몸체 */}

      <mesh
        ref={bodyRef}
        position={[0, bottom, 0]}
      >
        <cylinderGeometry
          args={[
            radius,
            radius,
            1,
            128,
            1,
            true
          ]}
        />

        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0}
          roughness={0.015}

          transmission={0.96}
          thickness={0.45}
          ior={1.333}

          transparent
          opacity={0.18}

          attenuationColor="#f2f9fc"
          attenuationDistance={10}

          clearcoat={0}

          side={THREE.FrontSide}
          depthWrite={false}
        />
      </mesh>

      {/* 움직이는 수면 */}

      <mesh
        ref={surfaceRef}
        geometry={surfaceGeometry}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0}
          roughness={0.015}

          transmission={0.98}
          thickness={0.08}
          ior={1.333}

          transparent
          opacity={0.45}

          envMapIntensity={1.5}

          clearcoat={1}
          clearcoatRoughness={0.015}

          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* 수면 가장자리 */}

      <mesh
        ref={edgeRef}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry
          args={[radius, 0.004, 8, 128]}
        />

        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0}
          roughness={0.08}

          transparent
          opacity={0.25}

          envMapIntensity={1.5}
          depthWrite={false}
        />
      </mesh>

    </group>
  );
}

function BottleThread() {
  const geometry = useMemo(() => {
    const points = [];

    const radius = 0.49;
    const turns = 1.8;
    const height = 0.13;
    const segments = 200;

    for (let i = 0; i <= segments; i++) {
      const progress = i / segments;
      const angle =
        progress * Math.PI * 2 * turns;

      points.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          2.83 + progress * height,
          Math.sin(angle) * radius
        )
      );
    }

    const curve =
      new THREE.CatmullRomCurve3(points);

    return new THREE.TubeGeometry(
      curve,
      256,
      0.009,
      12,
      false
    );
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  return (
    <group>

      {/* 나선형 나사선 */}

      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0}
          roughness={0.025}

          transmission={0}
          transparent
          opacity={0.22}

          clearcoat={1}
          clearcoatRoughness={0.02}

          envMapIntensity={2.5}
          depthWrite={false}
        />
      </mesh>

      {/* 텀블러 입구의 둥근 테두리 */}

      <mesh
        position={[0, 2.99, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry
          args={[0.4725, 0.0175, 16, 128]}
        />

        <meshPhysicalMaterial
          color="#ffffff"

          metalness={0}
          roughness={0.025}

          transparent
          opacity={0.35}

          clearcoat={1}
          envMapIntensity={2.5}

          depthWrite={false}
        />
      </mesh>

    </group>
  );
}



function BottlePrint() {
  const texture = useLoader(
    THREE.TextureLoader,
    `${import.meta.env.BASE_URL}images/nomero/nomero-bottle-print.png`
  );

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);

  const radius = 0.624;
  const arc = Math.PI * 1.12;
  const printHeight = 0.61;

  return (
    <mesh
      position={[0, 0.62, 0]}
      renderOrder={3}
    >
      <cylinderGeometry
        args={[
          radius,
          radius,
          printHeight,
          128,
          1,
          true,
          -arc / 2,
          arc,
        ]}
      />

      <meshBasicMaterial
  map={texture}
  color="#ffffff"
  transparent
  opacity={1}
  alphaTest={0.05}
  depthWrite={false}
  toneMapped={false}
  side={THREE.FrontSide}
/>
    </mesh>
  );
}


function createBrushedMetalTexture() {
  const canvas = document.createElement("canvas");

  canvas.width = 1024;
  canvas.height = 512;

  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#b5b5b5";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < canvas.height; y++) {
    const brightness = 155 + Math.random() * 65;

    ctx.strokeStyle = `rgba(
      ${brightness},
      ${brightness},
      ${brightness},
      ${0.15 + Math.random() * 0.3}
    )`;

    ctx.lineWidth = 0.5 + Math.random() * 0.8;

    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);

  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;

  texture.anisotropy = 8;

  return texture;
}



function BottleCapInterior() {
  const threadGeometry = useMemo(() => {
    const points = [];

    const radius = 0.52;
    const turns = 1.8;

    for (let i = 0; i <= 200; i++) {
      const progress = i / 200;
      const angle =
        progress * Math.PI * 2 * turns;

      points.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          0.06 + progress * 0.13,
          Math.sin(angle) * radius
        )
      );
    }

    return new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(points),
      256,
      0.016,
      12,
      false
    );
  }, []);

  useEffect(() => {
    return () => threadGeometry.dispose();
  }, [threadGeometry]);

  return (
    <group>

      {/* 뚜껑 내부 벽 */}

      <mesh position={[0, 0.19, 0]}>
        <cylinderGeometry
          args={[0.53, 0.53, 0.34, 128, 1, true]}
        />

        <meshPhysicalMaterial
          color="#a8a8a8"
          metalness={0.8}
          roughness={0.45}
          side={THREE.BackSide}
        />
      </mesh>

      {/* 뚜껑 안쪽 상단 원형 판 */}

      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry
          args={[0.53, 0.53, 0.04, 128]}
        />

        <meshPhysicalMaterial
          color="#b8b8b8"
          metalness={0.8}
          roughness={0.4}
        />
      </mesh>

      {/* 실리콘 패킹 */}

      <mesh
        position={[0, 0.303, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry
          args={[0.465, 0.038, 24, 128]}
        />

        <meshStandardMaterial
          color="#e1e1df"
          metalness={0}
          roughness={0.85}
        />
      </mesh>

      {/* 내부 나선형 나사선 */}

      <mesh geometry={threadGeometry}>
        <meshPhysicalMaterial
          color="#b5b5b5"
          metalness={0.65}
          roughness={0.38}
        />
      </mesh>

    </group>
  );
}



function BottleDetailPoint({ position, name }) {
  return (
    <Html
      position={position}
      center
      style={{
        pointerEvents: "none",
      }}
    >
      <span
        className="ng-bottle-marker"
        data-bottle-point={name}
      />
    </Html>
  );
}




function BottleCap({ isOpen, onToggleCap }) {
  const capRef = useRef(null);
  const progressRef = useRef(1);


  // 금속 텍스처

  const metalTexture = useMemo(
    () => createBrushedMetalTexture(),
    []
  );

  useEffect(() => {
    return () => metalTexture.dispose();
  }, [metalTexture]);

  // 뚜껑 모델링

  const geometry = useMemo(() => {
    const profile = [
      [0.48, 0],
      [0.57, 0],
      [0.60, 0.015],
      [0.615, 0.04],
      [0.615, 0.38],
      [0.605, 0.405],
      [0.58, 0.42],
      [0, 0.42],
    ];

    const points = profile.map(
      ([x, y]) => new THREE.Vector2(x, y)
    );

    return new THREE.LatheGeometry(
      points,
      128
    );
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  // 뚜껑 열기 및 닫기 애니메이션

  useFrame((_, delta) => {
    if (!capRef.current) return;

    const target = isOpen ? 1 : 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    progressRef.current = reducedMotion
      ? target
      : THREE.MathUtils.damp(
          progressRef.current,
          target,
          3.5,
          delta
        );

    const progress = progressRef.current;

    const screwProgress = THREE.MathUtils.clamp(
      progress / 0.55,
      0,
      1
    );

    const liftProgress = THREE.MathUtils.smoothstep(
      progress,
      0.55,
      1
    );

    capRef.current.rotation.y =
      Math.PI * 3 * screwProgress;

    capRef.current.position.y =
      2.76 +
      screwProgress * 0.24 +
      liftProgress * 0.18;
  });

  useEffect(() => {
    return () => {
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <group
      ref={capRef}
      position={[0, 2.76, 0]}

      onClick={(e) => {
        e.stopPropagation();
       onToggleCap();
      }}

      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
      }}

      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      <mesh
        geometry={geometry}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#d5d5d5"

          metalness={0.92}
          roughness={0.32}

          bumpMap={metalTexture}
          bumpScale={0.0005}

          anisotropy={0.08}
          anisotropyRotation={Math.PI / 2}

          envMapIntensity={1.4}

          clearcoat={0}

          side={THREE.DoubleSide}
        />
          </mesh>
          
          <BottleCapInterior />


          <BottleDetailPoint
  name="steel"
  position={[0.63, 0.21, 0]}
/>


    </group>
  );
}

function Bottle({
  waterLevel = 0.65,
  isOpen,
  onToggleCap,
}) {
  return (
    <group position={[0, -1.6, 0]}>

      <BottleWater level={waterLevel} />

      <BottleBody />

      <BottleThread />

      <BottleCap
        isOpen={isOpen}
        onToggleCap={onToggleCap}
      />

      <BottlePrint />

      <BottleDetailPoint
        name="body"
        position={[0.62, 1.85, 0]}
      />

      <BottleDetailPoint
        name="typography"
        position={[0.62, 0.62, 0]}
      />

    </group>
  );
}

/* ==============================
   STUDIO LIGHTING
============================== */

function BottleLighting() {

  return (

    <>

      <ambientLight intensity={0.7} />

      <directionalLight
        position={[-4, 6, 5]}
        intensity={2}
        color="#ffffff"
      />

      <directionalLight
        position={[4, 2, -3]}
        intensity={1.2}
        color="#ffffff"
      />

      {/* 금속과 투명 소재에 반사되는 환경 조명 */}

      <Environment resolution={512}>

        <Lightformer
  form="rect"
  intensity={1.5}
  color="#dddddd"
  position={[0, 1, -5]}
  scale={[8, 8, 1]}
/>

        <Lightformer
          form="rect"
          intensity={1.5}
          color="#ffffff"
          position={[4, 2, -3]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[2, 6, 1]}
        />

        <Lightformer
          form="rect"
          intensity={2}
          color="#ffffff"
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[5, 5, 1]}
        />

        <Lightformer
          form="rect"
          intensity={0.3}
          color="#808080"
          position={[0, 1, -5]}
          scale={[8, 8, 1]}
              />
              

              <Lightformer
  form="rect"
  intensity={1}
  color="#ffffff"
  position={[0, 0, 5]}
  rotation={[0, Math.PI, 0]}
  scale={[7, 7, 1]}
/>

              
              {/* 왼쪽의 어두운 반사면 */}

<Lightformer
  form="rect"
  intensity={1}
  color="#343434"
  position={[-3, 1, 1]}
  rotation={[0, Math.PI / 2, 0]}
  scale={[0.8, 5, 1]}
/>

{/* 오른쪽의 어두운 반사면 */}

<Lightformer
  form="rect"
  intensity={1}
  color="#555555"
  position={[3, 1, 1]}
  rotation={[0, -Math.PI / 2, 0]}
  scale={[0.6, 5, 1]}
              />
              


              {/* 왼쪽 세로 반사광 */}

<Lightformer
  form="rect"
  intensity={4}
  color="#ffffff"
  position={[-4, 1, 3]}
  rotation={[0, Math.PI / 4, 0]}
  scale={[0.65, 7, 1]}
/>

{/* 오른쪽 세로 반사광 */}

<Lightformer
  form="rect"
  intensity={2.5}
  color="#ffffff"
  position={[4, 1, 2]}
  rotation={[0, -Math.PI / 3, 0]}
  scale={[0.35, 6, 1]}
/>

      </Environment>

    </>

  );

}



function BottleDetailLines() {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;

    if (!svg) return;

    const container = svg.parentElement;

    const names = [
      "steel",
      "body",
      "typography",
    ];

    let frameId;

    function updateLines() {
      const bounds =
        container.getBoundingClientRect();

      svg.setAttribute(
        "viewBox",
        `0 0 ${bounds.width} ${bounds.height}`
      );

      names.forEach((name) => {
        const point = container.querySelector(
          `[data-bottle-point="${name}"]`
        );

        const label = container.querySelector(
          `[data-bottle-label="${name}"]`
        );

        const line = svg.querySelector(
          `[data-bottle-line="${name}"]`
        );

        if (!point || !label || !line) return;

        if (
          window.innerWidth <= 1024 ||
          !point.getClientRects().length
        ) {
          line.setAttribute("d", "");
          return;
        }

        const pointRect =
          point.getBoundingClientRect();

        const labelRect =
          label.getBoundingClientRect();

        const startX =
          pointRect.left +
          pointRect.width / 2 -
          bounds.left;

        const startY =
          pointRect.top +
          pointRect.height / 2 -
          bounds.top;

        const endX =
          labelRect.left -
          bounds.left;

        const endY =
          labelRect.top -
          bounds.top;

        const distance = endX - startX;

        const middleX =
          startX + distance * 0.45;

        const bendX =
          startX + distance * 0.75;

        line.setAttribute(
          "d",
          `
            M ${startX} ${startY}
            L ${middleX} ${startY}
            L ${bendX} ${endY}
            L ${endX} ${endY}
          `
        );
      });

      frameId =
        requestAnimationFrame(updateLines);
    }

    updateLines();

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className="ng-bottle-detail-lines"
      aria-hidden="true"
    >
      <path data-bottle-line="steel" />
      <path data-bottle-line="body" />
      <path data-bottle-line="typography" />
    </svg>
  );
}



function NomeroBottle3D() {
    const [waterLevel, setWaterLevel] = useState(65);
    

    const [isOpen, setIsOpen] = useState(true);

const toggleCap = () => {
  setIsOpen((prev) => !prev);
};

  return (
      <div className="nomero-bottle-canvas">
          
          <BottleDetailLines />

      {/* 왼쪽 — 디자인 기획 의도 */}

      <div className="ng-bottle-story">

        <span className="ng-bottle-category">
          BRAND GOODS / 650ML
        </span>

        <h3>
          Beyond<br />
          the <em>Meal.</em>
        </h3>

        <p>
          식사의 순간에 머무르지 않고, 사용자의 일상 속에서도 노메로의 브랜드 경험이 이어질 수 있도록 굿즈를 기획했습니다.
        </p>

        <p>
          투명한 소재와 절제된 형태, 브랜드 타이포그래피를 통해 노메로가 추구하는 자유롭고 감각적인 라이프스타일을 표현했습니다.
        </p>

      </div>

      {/* 중앙 — 3D 텀블러 */}

      <div className="ng-bottle-stage">

        <Canvas
          dpr={[1, 1.5]}
          camera={{
            position: [3.2, 1.8, 7.5],
            fov: 33,
          }}
          gl={{
            alpha: true,
            antialias: true,
          }}
          shadows
        >

          <color
            attach="background"
            args={["#191938"]}
          />

          <BottleLighting />

          <Bottle
  waterLevel={waterLevel / 100}
  isOpen={isOpen}
  onToggleCap={toggleCap}
/>

          <ContactShadows
            position={[0, -1.58, 0]}
            opacity={0.15}
            scale={4}
            blur={2.8}
            far={3}
            resolution={512}
          />

          <OrbitControls
            makeDefault
            target={[0, 0.25, 0]}
            enablePan={false}
            enableZoom={false}
            enableDamping
            dampingFactor={0.07}
            autoRotate={false}
            minPolarAngle={Math.PI * 0.15}
            maxPolarAngle={Math.PI * 0.85}
          />

        </Canvas>

        <div className="ng-bottle-guide">
          <span>↔ Drag to rotate</span>
          <span>Click lid to open / close</span>
        </div>

      </div>

      {/* 오른쪽 — 디자인 특징 */}

      <div className="ng-bottle-details">

  <div
    className="ng-bottle-detail"
    data-bottle-label="steel"
  >
    <h4>Stainless Steel</h4>
    <p>정제된 금속 질감</p>
  </div>

  <div
    className="ng-bottle-detail"
    data-bottle-label="body"
  >
    <h4>Clear Body</h4>
    <p>시각적으로 가볍고 투명한 소재감</p>
  </div>

  <div
    className="ng-bottle-detail"
    data-bottle-label="typography"
  >
    <h4>Brand Typography</h4>
    <p>간결한 타이포그래피를 통한 브랜드 표현</p>
  </div>

</div>

      {/* 물 조절 인터랙션 */}

      <div className="ng-water-control">

        <div className="ng-water-label">
          <span>WATER LEVEL</span>
          <strong>{waterLevel}%</strong>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={waterLevel}
          aria-label="Water level"
          onChange={(e) =>
            setWaterLevel(Number(e.target.value))
          }
          style={{
            "--water-level": `${waterLevel}%`,
          }}
        />

        <div className="ng-water-range">
          <span>EMPTY</span>
          <span>FULL</span>
              </div>
              

              <button
  type="button"
  className="ng-cap-toggle"
  onClick={toggleCap}
>
  <span>
    {isOpen ? "Close lid" : "Open lid"}
  </span>

  <span aria-hidden="true">
    {isOpen ? "↓" : "↑"}
  </span>
</button>

      </div>

    </div>
  );
}

export default NomeroBottle3D;