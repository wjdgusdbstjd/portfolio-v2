import { useMemo, useEffect } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";




/* ==============================
   PROCEDURAL CANVAS FABRIC
============================== */

function createFabricTextures(repeatX, repeatY) {
  const size = 512;
  const threadSize = 4;

  // 원단 색상 텍스처
  const colorCanvas = document.createElement("canvas");

  colorCanvas.width = size;
  colorCanvas.height = size;

  const colorCtx = colorCanvas.getContext("2d");

  const colorImage = colorCtx.createImageData(
    size,
    size
  );

  // 원단 높이 텍스처
  const bumpCanvas = document.createElement("canvas");

  bumpCanvas.width = size;
  bumpCanvas.height = size;

  const bumpCtx = bumpCanvas.getContext("2d");

  const bumpImage = bumpCtx.createImageData(
    size,
    size
  );

  // 직조 패턴 생성
  for (let y = 0; y < size; y++) {

    for (let x = 0; x < size; x++) {

      const index = (y * size + x) * 4;

      const u = (x % threadSize) / threadSize;
      const v = (y % threadSize) / threadSize;

      const cellX = Math.floor(
        x / threadSize
      );

      const cellY = Math.floor(
        y / threadSize
      );

      // 가로실과 세로실을 번갈아 교차
      const overUnder =
        (cellX + cellY) % 2 === 0;

      const warp =
        Math.pow(
          Math.sin(u * Math.PI),
          2
        );

      const weft =
        Math.pow(
          Math.sin(v * Math.PI),
          2
        );

      const weave = overUnder
        ? warp * 0.75 + weft * 0.25
        : weft * 0.75 + warp * 0.25;

      // 일정하지 않은 섬유의 미세한 질감
      const fiberNoise =
        (
          Math.sin(x * 12.9898 + y * 78.233) *
          43758.5453
        );

      const noise =
        fiberNoise - Math.floor(fiberNoise);

      const colorValue =
  238 + weave * 10 + noise * 7;

const bumpValue =
  105 + weave * 45 + noise * 25;

      // Color Map
      colorImage.data[index] = colorValue;
      colorImage.data[index + 1] = colorValue;
      colorImage.data[index + 2] = colorValue;
      colorImage.data[index + 3] = 255;

      // Bump Map
      bumpImage.data[index] = bumpValue;
      bumpImage.data[index + 1] = bumpValue;
      bumpImage.data[index + 2] = bumpValue;
      bumpImage.data[index + 3] = 255;
    }
  }

  colorCtx.putImageData(
    colorImage,
    0,
    0
  );

  bumpCtx.putImageData(
    bumpImage,
    0,
    0
  );

  const colorMap =
    new THREE.CanvasTexture(colorCanvas);

  const bumpMap =
    new THREE.CanvasTexture(bumpCanvas);

  [colorMap, bumpMap].forEach((texture) => {

    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;

    texture.repeat.set(
      repeatX,
      repeatY
    );

    texture.anisotropy = 8;

    texture.needsUpdate = true;

  });

  colorMap.colorSpace = THREE.SRGBColorSpace;

  bumpMap.colorSpace = THREE.NoColorSpace;

  return {
    colorMap,
    bumpMap,
  };
}

/* ==============================
   FABRIC MATERIAL COMPONENT
============================== */

function FabricMaterial({
  color,
  repeatX = 6,
  repeatY = 3,
  bumpScale = 0.012,
}) {

  const { colorMap, bumpMap } = useMemo(
    () => createFabricTextures(
      repeatX,
      repeatY
    ),
    [repeatX, repeatY]
  );

  useEffect(() => {
    return () => {
      colorMap.dispose();
      bumpMap.dispose();
    };
  }, [colorMap, bumpMap]);

  return (
    <meshPhysicalMaterial
      color={color}

      map={colorMap}
      bumpMap={bumpMap}
      bumpScale={bumpScale}

      roughness={1}
metalness={0}

sheen={0.18}
sheenRoughness={1}

specularIntensity={0.08}

clearcoat={0}

      side={THREE.DoubleSide}
    />
  );
}


/* ==============================
   OPEN FABRIC TOTE BODY
============================== */

function createToteGeometry() {
  const positions = [];
  const indices = [];
  const uvs = [];

  const WIDTH = 1.72;
const HEIGHT = 2.05;
const DEPTH = 0.38;

const THICKNESS = 0.012;

  const SEGMENTS = 128;
  const LEVELS = 64;

  /* ==============================
     FABRIC SURFACE
  ============================== */

  const getPoint = (angle, height, inner) => {
    const s = Math.sin(angle);
    const c = Math.cos(angle);

    // 둥근 모서리를 가진 직사각형 단면
    const boxX =
      Math.sign(c) * Math.pow(Math.abs(c), 0.35);

    const boxZ =
      Math.sign(s) * Math.pow(Math.abs(s), 0.35);

    // 위쪽이 넓고 아래쪽이 조금 좁아지는 형태
    const width =
      WIDTH * (0.91 + height * 0.09);

    // 몸체 중앙의 자연스러운 볼륨
    const depth =
      DEPTH +
      Math.sin(height * Math.PI) * 0.05;

   // 상단 원단을 접어 마감한 부분
const hem =
  THREE.MathUtils.smoothstep(
    height,
    0.94,
    0.99
  ) * 0.008;

const x =
  boxX *
  (
    width -
    (inner ? THICKNESS + hem : -hem)
  );

const z =
  boxZ *
  (
    depth -
    (inner ? THICKNESS + hem : -hem)
  );

    // 기본 세로 좌표
    let y =
      -HEIGHT / 2 +
      height * HEIGHT;

    // 상단 중앙 부분의 처짐
    const openingSag =
  Math.pow(height, 5) *
  (1 - Math.abs(boxX)) *
  0.22;

    y -= openingSag;

    // 상단 원단의 불규칙한 높이
    y +=
      Math.sin(angle * 5 + 0.7) *
      Math.pow(height, 4) *
      0.025;

    // 바닥 중앙의 자연스러운 처짐
    y -=
      Math.pow(1 - height, 5) *
      (1 - Math.abs(boxX)) *
      0.045;

    // 내부 바닥의 원단 두께
    if (inner) {
      y +=
        THICKNESS *
        Math.pow(1 - height, 8);
    }

    // 세로 방향의 원단 주름
    // 몸체 전체의 넓고 부드러운 굴곡
const broadFold =
  Math.sin(
    x * 3.5 +
    height * 4 +
    Math.sin(x * 2) * 1.8
  ) * 0.045;

// 불규칙한 작은 주름
const irregularFold =
  Math.sin(
    x * 10 +
    height * 7 +
    Math.sin(height * 5 + angle) * 2
  ) * 0.009;

// 바닥과 모서리 부분에 집중되는 주름
const cornerFold =
  Math.sin(
    angle * 6 +
    height * 13 +
    Math.sin(angle * 3) * 1.5
  ) *
  Math.pow(1 - height, 3) *
  0.05;

// 손잡이 부착 위치 주변의 원단 당김
const handlePull =
  Math.exp(
    -Math.pow((Math.abs(x) - 0.82) / 0.3, 2)
  ) *
  Math.pow(height, 4);

// 상단에서 아래로 이어지는 짧은 주름
const topFold =
  Math.sin(x * 14 + height * 8) *
  handlePull *
  0.035;

// 중앙보다 양쪽의 굴곡을 강조
const sideWeight =
  0.3 +
  Math.pow(
    Math.min(Math.abs(x) / width, 1),
    2
  ) * 0.7;

const wrinkle =
  broadFold * sideWeight +
  irregularFold +
  cornerFold +
  topFold;

    const finalX =
      x +
      boxX * wrinkle * 0.25;

    const finalZ =
      z +
      boxZ * wrinkle;

    return [
      finalX,
      y,
      finalZ,
    ];
  };

  const addVertex = (point, u, v) => {
    const index = positions.length / 3;

    positions.push(
      point[0],
      point[1],
      point[2]
    );

    uvs.push(u, v);

    return index;
  };

  /* ==============================
     OUTER SURFACE
  ============================== */

  const outerStart = positions.length / 3;

  for (let row = 0; row <= LEVELS; row++) {
    const height = row / LEVELS;

    for (
      let column = 0;
      column <= SEGMENTS;
      column++
    ) {
      const u = column / SEGMENTS;
      const angle = u * Math.PI * 2;

      addVertex(
        getPoint(angle, height, false),
        u,
        height
      );
    }
  }

  /* ==============================
     INNER SURFACE
  ============================== */

  const innerStart = positions.length / 3;

  for (let row = 0; row <= LEVELS; row++) {
    const height = row / LEVELS;

    for (
      let column = 0;
      column <= SEGMENTS;
      column++
    ) {
      const u = column / SEGMENTS;
      const angle = u * Math.PI * 2;

      addVertex(
        getPoint(angle, height, true),
        u,
        height
      );
    }
  }

  const stride = SEGMENTS + 1;

  const outer = (row, column) =>
    outerStart + row * stride + column;

  const inner = (row, column) =>
    innerStart + row * stride + column;

  /* ==============================
     CONNECT SURFACE TRIANGLES
  ============================== */

  for (let row = 0; row < LEVELS; row++) {
    for (
      let column = 0;
      column < SEGMENTS;
      column++
    ) {
      const a = outer(row, column);
      const b = outer(row, column + 1);
      const c = outer(row + 1, column);
      const d = outer(row + 1, column + 1);

      // 외부 표면
      indices.push(
        a, c, b,
        b, c, d
      );

      const ia = inner(row, column);
      const ib = inner(row, column + 1);
      const ic = inner(row + 1, column);
      const id = inner(row + 1, column + 1);

      // 내부 표면
      indices.push(
        ia, ib, ic,
        ib, id, ic
      );
    }
  }

  /* ==============================
     TOP OPENING RIM
  ============================== */

  // 외부와 내부 원단을 연결하여
  // 상단 입구에 실제 두께 생성

  for (
    let column = 0;
    column < SEGMENTS;
    column++
  ) {
    const a = outer(LEVELS, column);
    const b = outer(LEVELS, column + 1);
    const c = inner(LEVELS, column);
    const d = inner(LEVELS, column + 1);

    indices.push(
      a, c, b,
      b, c, d
    );
  }

  /* ==============================
     BOTTOM EDGE
  ============================== */

  for (
    let column = 0;
    column < SEGMENTS;
    column++
  ) {
    const a = outer(0, column);
    const b = outer(0, column + 1);
    const c = inner(0, column);
    const d = inner(0, column + 1);

    indices.push(
      a, b, c,
      b, d, c
    );
  }

  /* ==============================
     OUTER & INNER BOTTOM
  ============================== */

  const bottomCenter = addVertex(
    [0, -HEIGHT / 2 - 0.035, 0],
    0.5,
    0.5
  );

  const innerBottomCenter = addVertex(
    [0, -HEIGHT / 2 + THICKNESS, 0],
    0.5,
    0.5
  );

  for (
    let column = 0;
    column < SEGMENTS;
    column++
  ) {
    indices.push(
      bottomCenter,
      outer(0, column),
      outer(0, column + 1)
    );

    indices.push(
      innerBottomCenter,
      inner(0, column + 1),
      inner(0, column)
    );
  }

  /* ==============================
     FINAL GEOMETRY
  ============================== */

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(
      positions,
      3
    )
  );

  // 원단 표면을 따라 균일한 UV 좌표 생성
const fabricUVs = [...uvs];

const strideUV = SEGMENTS + 1;
const surfaceSize = (LEVELS + 1) * strideUV;

for (let surface = 0; surface < 2; surface++) {
  const start = surface * surfaceSize;

  for (let row = 0; row <= LEVELS; row++) {
    let distance = 0;
    const distances = [0];

    for (let col = 1; col <= SEGMENTS; col++) {
      const a = (start + row * strideUV + col - 1) * 3;
      const b = (start + row * strideUV + col) * 3;

      const dx = positions[b] - positions[a];
      const dz = positions[b + 2] - positions[a + 2];

      distance += Math.hypot(dx, dz);

      distances.push(distance);
    }

    for (let col = 0; col <= SEGMENTS; col++) {
      const index = start + row * strideUV + col;

      fabricUVs[index * 2] =
        distances[col] / Math.max(distance, 0.0001);

      fabricUVs[index * 2 + 1] =
        row / LEVELS;
    }
  }
}

geometry.setAttribute(
  "uv",
  new THREE.Float32BufferAttribute(
    fabricUVs,
    2
  )
);

  geometry.setIndex(indices);

    geometry.computeVertexNormals();
geometry.computeBoundingSphere();

/* ==============================
   BODY STITCH POINTS
============================== */

const bodyStitches = [];

const getSurfaceStitchPoint = (
  angle,
  height
) => {
  const point = getPoint(
    angle,
    height,
    false
  );

  const normal = new THREE.Vector3(
    Math.cos(angle),
    0,
    Math.sin(angle)
  );

  return new THREE.Vector3(
    point[0],
    point[1],
    point[2]
  ).addScaledVector(
    normal,
    0.0035
  );
};

// 상단 마감 부분, 바닥 부분
[0.91, 0.055].forEach((height) => {

  const stitchCount = 180;

  for (
    let i = 0;
    i < stitchCount;
    i++
  ) {
    const angle1 =
      (i / stitchCount) * Math.PI * 2;

    const angle2 =
      ((i + 0.6) / stitchCount) *
      Math.PI *
      2;

    bodyStitches.push(
      getSurfaceStitchPoint(
        angle1,
        height
      ),
      getSurfaceStitchPoint(
        angle2,
        height
      )
    );
  }

});

geometry.userData.bodyStitches = bodyStitches;

return geometry;
}


function TotePrint({ geometry, graphicColor }) {
  const texture = useLoader(
    THREE.TextureLoader,
    `${import.meta.env.BASE_URL}images/nomero/nomero-tote-print.png`
  );

  const printGeometry = useMemo(() => {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];

    const sourcePosition = geometry.attributes.position;
    const sourceNormal = geometry.attributes.normal;

    const SEGMENTS = 128;
    const LEVELS = 64;
    const STRIDE = SEGMENTS + 1;

    const WIDTH = 1.72;
    const HEIGHT = 2.05;

    const startColumn = 1;
    const endColumn = 63;
    const columns = endColumn - startColumn + 1;

    for (let row = 0; row <= LEVELS; row++) {
      for (
        let column = startColumn;
        column <= endColumn;
        column++
      ) {
        const index = row * STRIDE + column;

        const x = sourcePosition.getX(index);
        const y = sourcePosition.getY(index);
        const z = sourcePosition.getZ(index);

        const nx = sourceNormal.getX(index);
        const ny = sourceNormal.getY(index);
        const nz = sourceNormal.getZ(index);

        const offset = 0.002;

        positions.push(
          x + nx * offset,
          y + ny * offset,
          z + nz * offset
        );

        normals.push(nx, ny, nz);

        uvs.push(
          x / (WIDTH * 2) + 0.5,
          row / LEVELS
        );
      }
    }

    for (let row = 0; row < LEVELS; row++) {
      for (let col = 0; col < columns - 1; col++) {
        const a = row * columns + col;
        const b = a + 1;
        const c = a + columns;
        const d = c + 1;

        indices.push(a, c, b, b, c, d);
      }
    }

    const result = new THREE.BufferGeometry();

    result.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    result.setAttribute(
      "normal",
      new THREE.Float32BufferAttribute(normals, 3)
    );

    result.setAttribute(
      "uv",
      new THREE.Float32BufferAttribute(uvs, 2)
    );

    result.setIndex(indices);
    result.computeBoundingSphere();

    return result;
  }, [geometry]);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);

  useEffect(() => {
    return () => printGeometry.dispose();
  }, [printGeometry]);

  return (
    <mesh geometry={printGeometry} receiveShadow>
      <meshStandardMaterial
  map={texture}
  color={graphicColor}

  emissive="#ffffff"
  emissiveMap={texture}
  emissiveIntensity={
    graphicColor.toLowerCase() === "#ffffff"
      ? 0.28
      : 0
  }

  transparent
  alphaTest={0.02}
  depthWrite={false}

  roughness={0.98}
  metalness={0}

  polygonOffset
  polygonOffsetFactor={-1}
  polygonOffsetUnits={-1}

  side={THREE.FrontSide}
/>
    </mesh>
  );
}


/* ==============================
   TOTE BODY COMPONENT
============================== */
function ToteBody({ color, graphicColor }) {
  const geometry = useMemo(
    () => createToteGeometry(),
    []
  );

  const stitchColor = useMemo(() => {
    return new THREE.Color(color).lerp(
      new THREE.Color("#ffffff"),
      0.15
    );
  }, [color]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  return (
    <group>

      {/* 에코백 몸체 */}

      <mesh
        geometry={geometry}
        castShadow
        receiveShadow
      >
        <FabricMaterial
  color={color}
  repeatX={16}
  repeatY={4}
  bumpScale={0.003}
/>
          </mesh>
          

          <TotePrint
  geometry={geometry}
  graphicColor={graphicColor}
          />
          


      {/* 몸체 봉제선 */}

      <FabricStitch
        points={geometry.userData.bodyStitches}
        color={stitchColor}
      />

    </group>
  );
}


/* ==============================
   FABRIC STITCH
============================== */

function FabricStitch({ points, color }) {
  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(
      points
    );
  }, [points]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={0.7}
      />
    </lineSegments>
  );
}


/* ==============================
   NATURAL FABRIC HANDLE
============================== */

function ToteHandle({ color, depth }) {

  const { geometry, stitchPoints } = useMemo(() => {

    const curve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-0.82, 0.82, depth),
  new THREE.Vector3(-0.84, 1.30, depth + 0.025),
  new THREE.Vector3(-0.79, 1.80, depth + 0.045),
  new THREE.Vector3(-0.64, 2.21, depth + 0.035),
  new THREE.Vector3(-0.38, 2.49, depth + 0.015),
  new THREE.Vector3(0.00, 2.57, depth - 0.015),
  new THREE.Vector3(0.38, 2.49, depth - 0.035),
  new THREE.Vector3(0.64, 2.21, depth - 0.025),
  new THREE.Vector3(0.79, 1.80, depth + 0.015),
  new THREE.Vector3(0.84, 1.30, depth + 0.025),
  new THREE.Vector3(0.82, 0.82, depth),
]);

    const positions = [];
    const indices = [];
    const uvs = [];

    const steps = 120;
    const halfWidth = 0.075;
    const halfThickness = 0.007;

    const samples = [];

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;

      const center = curve.getPointAt(t);

      const tangent = curve
        .getTangentAt(t)
        .normalize();

      // 손잡이의 납작한 너비 방향
      const widthDirection =
        new THREE.Vector3(
          -tangent.y,
          tangent.x,
          0
        ).normalize();

      // 원단이 살짝 뒤틀리는 느낌
      const twist =
        Math.sin(t * Math.PI * 2) * 0.2;

      widthDirection.applyAxisAngle(
        tangent,
        twist
      );

      const normal =
        new THREE.Vector3()
          .crossVectors(
            tangent,
            widthDirection
          )
          .normalize();

      samples.push({
        center,
        widthDirection,
        normal,
      });

      // 스트랩의 앞뒤 표면 및 두께
      const corners = [
        [-halfWidth, halfThickness],
        [halfWidth, halfThickness],
        [halfWidth, -halfThickness],
        [-halfWidth, -halfThickness],
      ];

      corners.forEach(
        ([width, thickness], index) => {

          const point = center
            .clone()
            .addScaledVector(
              widthDirection,
              width
            )
            .addScaledVector(
              normal,
              thickness
            );

          positions.push(
            point.x,
            point.y,
            point.z
          );

          uvs.push(index / 3, t);
        }
      );
    }

    // 각 단면을 연결
    for (let i = 0; i < steps; i++) {

      for (let j = 0; j < 4; j++) {

        const next = (j + 1) % 4;

        const a = i * 4 + j;
        const b = i * 4 + next;

        const c = (i + 1) * 4 + j;
        const d = (i + 1) * 4 + next;

        indices.push(
          a, b, c,
          b, d, c
        );
      }
    }

    // 스트랩 양 끝 마감
    indices.push(0, 2, 1, 0, 3, 2);

    const last = steps * 4;

    indices.push(
      last,
      last + 1,
      last + 2,
      last,
      last + 2,
      last + 3
    );

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(
        positions,
        3
      )
    );

    geometry.setAttribute(
      "uv",
      new THREE.Float32BufferAttribute(
        uvs,
        2
      )
    );

    geometry.setIndex(indices);

    geometry.computeVertexNormals();

    /* ==============================
       HANDLE STITCHES
    ============================== */

    const stitchPoints = [];

    const getStitchPoint = (
      sample,
      side,
      face
    ) => {
      return sample.center
        .clone()
        .addScaledVector(
          sample.widthDirection,
          side * (halfWidth - 0.025)
        )
        .addScaledVector(
          sample.normal,
          face * (halfThickness + 0.002)
        );
    };

    // 손잡이 양쪽 모서리의 봉제선
    for (let i = 0; i < steps; i += 3) {

      [-1, 1].forEach((side) => {

        [-1, 1].forEach((face) => {

          stitchPoints.push(
            getStitchPoint(
              samples[i],
              side,
              face
            ),
            getStitchPoint(
              samples[i + 1],
              side,
              face
            )
          );

        });

      });

    }

    return {
      geometry,
      stitchPoints,
    };

  }, [depth]);

  const stitchColor = useMemo(() => {
    return new THREE.Color(color)
      .lerp(new THREE.Color("#ffffff"), 0.15);
  }, [color]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  return (
    <group>

      <mesh
        geometry={geometry}
        castShadow
        receiveShadow
      >
        <FabricMaterial
  color={color}
  repeatX={1}
  repeatY={8}
  bumpScale={0.006}
/>
      </mesh>

      <FabricStitch
        points={stitchPoints}
        color={stitchColor}
      />

    </group>
  );
}
/* ==============================
   TOTE BAG MODEL
============================== */

function ToteBag({ color, graphicColor }) {
  return (
    <group position={[0, -0.65, 0]}>

      {/* 에코백 몸체 */}
      <ToteBody
  color={color}
  graphicColor={graphicColor}
/>

      {/* 앞쪽 손잡이 */}
      <ToteHandle
        color={color}
        depth={0.28}
      />

      {/* 뒤쪽 손잡이 */}
      <ToteHandle
        color={color}
        depth={-0.28}
      />

    </group>
  );
}

/* ==============================
   THREE.JS SCENE
============================== */

function NomeroTote3D({
  color = "#191938",
  graphicColor = "#D70D20",
  autoRotate = true,
}) {
  return (
    <div className="nomero-tote-canvas">

      <Canvas
        dpr={[1, 1.5]}
        camera={{
  position: [5, 2.8, 7.5],
  fov: 29,
}}
        gl={{
          alpha: true,
          antialias: true,
        }}
        shadows
      >

        {/* 부드러운 환경광 */}

<hemisphereLight
  color="#ffffff"
  groundColor="#d5d5d5"
  intensity={1.15}
/>

{/* 메인 조명 */}

<directionalLight
  position={[-4, 6, 5]}
  intensity={2.0}
  color="#ffffff"
  castShadow

  shadow-mapSize-width={2048}
  shadow-mapSize-height={2048}

  shadow-camera-left={-4}
  shadow-camera-right={4}
  shadow-camera-top={4}
  shadow-camera-bottom={-4}

  shadow-normalBias={0.025}
/>

{/* 부드러운 보조 조명 */}

<directionalLight
  position={[4, 1, 3]}
  intensity={0.45}
  color="#ffffff"
/>

{/* 제품 외곽 강조 */}

<directionalLight
  position={[1, 4, -4]}
  intensity={1.05}
  color="#ffffff"
/>

        {/* 에코백 */}
        <ToteBag
  color={color}
  graphicColor={graphicColor}
/>

       <ContactShadows
  position={[0, -1.72, 0]}
  opacity={0.25}
  scale={6}
  blur={3}
  far={3}
  resolution={512}
/>

        {/* 마우스 회전 */}
        <OrbitControls
          makeDefault
          target={[0, 0.1, 0]}
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.07}
          autoRotate={autoRotate}
          autoRotateSpeed={0.7}
          minPolarAngle={Math.PI * 0.15}
          maxPolarAngle={Math.PI * 0.85}
        />

      </Canvas>

    </div>
  );
}

export default NomeroTote3D;