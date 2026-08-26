export const vertexShader = `
  varying vec2 vUv;
  varying vec3 vWorldPosition;

  void main() {
    vUv = uv;

    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const fragmentShader = `
  precision highp float;

  uniform sampler2D uMap;
  uniform vec3 uCameraPosition;
  uniform vec3 uFogColor;

  varying vec2 vUv;
  varying vec3 vWorldPosition;

  void main() {
    vec4 tex = texture2D(uMap, vUv);

    vec2 centered = vUv - 0.5;
    float edge = 1.0 - smoothstep(0.40, 0.90, length(centered));
    edge = mix(0.88, 1.0, edge);

    float dist = distance(vWorldPosition, uCameraPosition);
    float depth = 1.0 - smoothstep(9.0, 24.0, dist);
    depth = mix(0.66, 1.0, depth);

    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    float saturation = mix(0.74, 1.0, (depth - 0.66) / 0.34);
    vec3 rgb = mix(vec3(luma), tex.rgb, saturation);

    vec3 shaded = mix(uFogColor, rgb, edge);
    vec3 color = mix(uFogColor, shaded, depth);
    gl_FragColor = vec4(color, tex.a);

    #include <colorspace_fragment>
  }
`;
