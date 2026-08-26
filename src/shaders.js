/* ------------------------------------------------------------------
   GLSL shaders for the spiral cloth archive.
   Minimal by design: texture sample, a per-tile edge vignette, and a
   depth fade. Both the vignette and the fade wash toward uFogColor —
   the paper the page is printed on — so far tiles recede into the
   background instead of into black.
------------------------------------------------------------------ */

export const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPosition;

  void main() {
    vUv = uv;

    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const fragmentShader = /* glsl */ `
  precision highp float;

  uniform sampler2D uMap;
  uniform vec3 uCameraPosition;
  uniform vec3 uFogColor;

  varying vec2 vUv;
  varying vec3 vWorldPosition;

  void main() {
    vec4 tex = texture2D(uMap, vUv);

    // Subtle per-tile edge vignette — softens the seams between tiles.
    vec2 centered = vUv - 0.5;
    float edge = 1.0 - smoothstep(0.34, 0.86, length(centered));
    edge = mix(0.78, 1.0, edge);

    // Depth fade — tiles on the far side of the helix recede into the paper.
    float dist = distance(vWorldPosition, uCameraPosition);
    float depth = 1.0 - smoothstep(8.0, 22.0, dist);
    depth = mix(0.42, 1.0, depth);

    // Far tiles lose a little colour, like cloth seen across a room.
    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    float saturation = mix(0.45, 1.0, (depth - 0.42) / 0.58);
    vec3 rgb = mix(vec3(luma), tex.rgb, saturation);

    vec3 shaded = mix(uFogColor, rgb, edge);
    vec3 color = mix(uFogColor, shaded, depth);
    gl_FragColor = vec4(color, tex.a);

    #include <colorspace_fragment>
  }
`;
