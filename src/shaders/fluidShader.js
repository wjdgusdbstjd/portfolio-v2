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

    vec2 delta = uv - uMouse;
    delta.x *= uAspect;

    float distanceToMouse = length(delta);

    float influence =
      1.0 - smoothstep(0.0, 0.28, distanceToMouse);

    float waveX = sin(
      distanceToMouse * 30.0 - uTime * 4.0
    );

    float waveY = cos(
      distanceToMouse * 25.0 - uTime * 3.0
    );

    vec2 distortion = vec2(waveX, waveY);

    uv += distortion
      * influence
      * uStrength
      * 0.035;

    uv -= uVelocity
      * influence
      * 0.45;

    gl_FragColor = texture2D(uTexture, uv);
  }
`;