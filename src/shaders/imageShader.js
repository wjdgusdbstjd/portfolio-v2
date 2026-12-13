export const vertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(position, 1.0);
  }
`;

export const fragmentShader = `
  uniform sampler2D uTexture;

  uniform vec2 uMouse;
  uniform vec2 uVelocity;

  uniform float uTime;
  uniform float uStrength;
  uniform float uAspect;

  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;

    // 화면 비율 보정
    vec2 delta = uv - uMouse;
    delta.x *= uAspect;

    float dist = length(delta);

    // 마우스 주변에만 영향을 주는 영역
    float influence =
      exp(-dist * dist * 18.0);

    // 마우스 이동 속도에 따른 왜곡
    float speed = clamp(
      length(uVelocity) * 35.0,
      0.0,
      1.0
    );

    // 유체처럼 일렁이는 움직임
    float wave =
      sin(dist * 32.0 - uTime * 4.0)
      * 0.008;

    vec2 direction =
      delta / max(dist, 0.001);

    direction.x /= uAspect;

    // 이동 방향에 따라 이미지 밀어내기
    uv -= uVelocity
      * influence
      * 2.5
      * uStrength;

    // 잔물결 효과
    uv += direction
      * wave
      * influence
      * uStrength
      * speed;

    // 이미지 가장자리 보호
    uv = clamp(
      uv,
      vec2(0.001),
      vec2(0.999)
    );

    vec4 color = texture2D(
      uTexture,
      uv
    );

    gl_FragColor = color;
  }
`;