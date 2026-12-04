import * as THREE from 'three';
import type { PortraitRigAssets } from './processPortraitAsset';

export type BoyMood = 'natural' | 'blink' | 'attentive';

export interface ExpressionWeights {
  leftEyeOpen: number;
  rightEyeOpen: number;
  leftEyeSquint: number;
  rightEyeSquint: number;
  leftBrowLift: number;
  rightBrowLift: number;
  smileBoost: number;
  headPitchOffset: number;
  headRollOffset: number;
}

export const MOOD_PRESETS: Record<BoyMood, ExpressionWeights> = {
  natural: {
    leftEyeOpen: 1.0,
    rightEyeOpen: 1.0,
    leftEyeSquint: 0.0,
    rightEyeSquint: 0.0,
    leftBrowLift: 0.0,
    rightBrowLift: 0.0,
    smileBoost: 0.0,
    headPitchOffset: 0.0,
    headRollOffset: 0.0,
  },
  blink: {
    leftEyeOpen: 0.0,
    rightEyeOpen: 0.0,
    leftEyeSquint: 0.25,
    rightEyeSquint: 0.25,
    leftBrowLift: -0.004,
    rightBrowLift: -0.004,
    smileBoost: 0.0,
    headPitchOffset: 0.01,
    headRollOffset: 0.0,
  },
  attentive: {
    leftEyeOpen: 1.06,
    rightEyeOpen: 1.06,
    leftEyeSquint: 0.0,
    rightEyeSquint: 0.0,
    leftBrowLift: 0.012,
    rightBrowLift: 0.012,
    smileBoost: 0.2,
    headPitchOffset: -0.02,
    headRollOffset: -0.01,
  },
};

export function createBoyPortraitMaterial(assets: PortraitRigAssets): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: true,
    uniforms: {
      uPortraitTex: { value: assets.portraitTexture },
      uLeftIrisTex: { value: assets.leftIrisTexture },
      uRightIrisTex: { value: assets.rightIrisTexture },
      uAspect: { value: assets.aspect },

      uLeftEyeCenter: { value: assets.leftEye.center.clone() },
      uLeftEyeRadius: { value: new THREE.Vector2(assets.leftEye.radiusX, assets.leftEye.radiusY) },
      uLeftIrisRadius: { value: assets.leftEye.irisRadius },
      uLeftLidSkin: { value: assets.leftEye.skinColor.clone() },

      uRightEyeCenter: { value: assets.rightEye.center.clone() },
      uRightEyeRadius: { value: new THREE.Vector2(assets.rightEye.radiusX, assets.rightEye.radiusY) },
      uRightIrisRadius: { value: assets.rightEye.irisRadius },
      uRightLidSkin: { value: assets.rightEye.skinColor.clone() },

      uLeftBrowCenter: { value: assets.leftBrowCenter.clone() },
      uRightBrowCenter: { value: assets.rightBrowCenter.clone() },
      uMouthCenter: { value: assets.mouthCenter.clone() },

      uEyeGaze: { value: new THREE.Vector2(0, 0) },
      uLeftEyeOpen: { value: 1.0 },
      uRightEyeOpen: { value: 1.0 },
      uLeftEyeSquint: { value: 0.0 },
      uRightEyeSquint: { value: 0.0 },
      uLeftBrowLift: { value: 0.0 },
      uRightBrowLift: { value: 0.0 },
      uSmileBoost: { value: 0.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying float vDepthShade;

      void main() {
        vUv = uv;
        vec3 pos = position;

        // Subtle 2.5D sculptural face relief for smooth 3D head parallax
        vec2 headCenter = vec2(0.5, 0.64);
        vec2 dHead = (uv - headCenter) * vec2(1.0, 1.45);
        float headDome = max(0.0, 1.0 - dot(dHead, dHead) * 5.2);

        vec2 noseCenter = vec2(0.5, 0.56);
        vec2 dNose = (uv - noseCenter) * vec2(2.6, 2.2);
        float nosePeak = max(0.0, 1.0 - dot(dNose, dNose) * 9.0);

        float relief = headDome * 0.16 + nosePeak * 0.08;
        pos.z += relief;
        vDepthShade = relief;

        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;

      uniform sampler2D uPortraitTex;
      uniform sampler2D uLeftIrisTex;
      uniform sampler2D uRightIrisTex;
      uniform float uAspect;

      uniform vec2 uLeftEyeCenter;
      uniform vec2 uLeftEyeRadius;
      uniform float uLeftIrisRadius;
      uniform vec3 uLeftLidSkin;

      uniform vec2 uRightEyeCenter;
      uniform vec2 uRightEyeRadius;
      uniform float uRightIrisRadius;
      uniform vec3 uRightLidSkin;

      uniform vec2 uLeftBrowCenter;
      uniform vec2 uRightBrowCenter;
      uniform vec2 uMouthCenter;

      uniform vec2 uEyeGaze;
      uniform float uLeftEyeOpen;
      uniform float uRightEyeOpen;
      uniform float uLeftEyeSquint;
      uniform float uRightEyeSquint;
      uniform float uLeftBrowLift;
      uniform float uRightBrowLift;
      uniform float uSmileBoost;

      varying vec2 vUv;
      varying float vDepthShade;

      vec3 processEye(
        vec2 uv,
        vec3 baseColor,
        vec2 eyeCenter,
        vec2 eyeRadius,
        float irisRadius,
        sampler2D irisTex,
        vec3 lidSkin,
        float eyeOpen,
        float eyeSquint
      ) {
        vec2 rel = (uv - eyeCenter) / eyeRadius;

        float xNorm = rel.x;
        if (abs(xNorm) >= 0.99) return baseColor;

        float archLimit = sqrt(max(0.0, 1.0 - xNorm * xNorm));
        float upperArc = archLimit * (0.98 - 0.06 * abs(xNorm));
        float lowerArc = -archLimit * (0.92 - 0.06 * abs(xNorm));

        if (rel.y < lowerArc || rel.y > upperArc) {
          return baseColor;
        }

        // Feather cleanly inside almond eye opening
        float edgeDist = min(upperArc - rel.y, rel.y - lowerArc);
        float maskSmooth = smoothstep(0.0, 0.14, edgeDist) * smoothstep(0.99, 0.86, abs(xNorm));

        // 1. Composite cursor-tracking real Pixar iris over shaded sclera bed
        vec2 maxGaze = eyeRadius * vec2(0.36, 0.28);
        vec2 gazeShift = uEyeGaze * maxGaze;
        vec2 irisDelta = uv - (eyeCenter + gazeShift);
        vec2 irisSample = vec2(irisDelta.x, irisDelta.y / uAspect) / (irisRadius * 2.12) + 0.5;

        vec3 eyeColor = baseColor;
        if (
          irisSample.x >= 0.0 && irisSample.x <= 1.0 &&
          irisSample.y >= 0.0 && irisSample.y <= 1.0
        ) {
          vec4 irisSampled = texture2D(irisTex, irisSample);
          eyeColor = mix(eyeColor, irisSampled.rgb, irisSampled.a);
        }

        // Subtle upper-lid ambient shadow on top of sclera & iris
        float topAO = smoothstep(upperArc - 0.32, upperArc, rel.y);
        eyeColor *= (1.0 - topAO * 0.18);

        // 2. Natural Upper Eyelid Closure (strictly above upperArc when eyeOpen >= 1.0!)
        float tOpen = clamp(eyeOpen, 0.0, 1.0);
        float closedY = lowerArc - 0.12 + 0.08 * (1.0 - xNorm * xNorm);
        float openY = upperArc + 0.22;
        float currentUpperY = mix(closedY, openY, tOpen);

        // Lower lid gentle cheek squint during blink/smile
        float squintAmt = clamp(eyeSquint, 0.0, 0.7) * 0.36 * (1.0 - xNorm * xNorm);
        if (squintAmt > 0.01) {
          float currentLowerY = lowerArc + squintAmt;
          if (rel.y < currentLowerY + 0.06) {
            float lowerAlpha = smoothstep(currentLowerY + 0.06, currentLowerY - 0.05, rel.y);
            eyeColor = mix(eyeColor, lidSkin * 0.94, lowerAlpha * 0.9);
          }
        }

        // Upper lid curtain only renders when closing (tOpen < 0.99)
        if (tOpen < 0.995 && rel.y > currentUpperY - 0.1) {
          float lidAlpha = smoothstep(currentUpperY - 0.08, currentUpperY + 0.03, rel.y);
          float lidShade = 0.88 + 0.14 * (1.0 - clamp((rel.y - currentUpperY) * 0.5, 0.0, 1.0));
          vec3 shadedLid = lidSkin * lidShade;

          // Natural lash line along the closing eyelid rim
          float lashDist = (rel.y - currentUpperY) / 0.075;
          float lashMask = exp(-lashDist * lashDist);
          vec3 lidWithLash = mix(shadedLid, vec3(0.09, 0.05, 0.04), lashMask * 0.82);

          eyeColor = mix(eyeColor, lidWithLash, lidAlpha);
        }

        return mix(baseColor, eyeColor, maskSmooth);
      }

      void main() {
        vec2 uv = vUv;
        vec2 warpUv = uv;

        // Subtle, natural Gaussian brow lift when attentive
        vec2 dLB = (uv - uLeftBrowCenter) / vec2(0.09, 0.042);
        warpUv.y -= exp(-dot(dLB, dLB)) * uLeftBrowLift;

        vec2 dRB = (uv - uRightBrowCenter) / vec2(0.09, 0.042);
        warpUv.y -= exp(-dot(dRB, dRB)) * uRightBrowLift;

        // Subtle, natural cheek/smile lift when attentive
        if (abs(uSmileBoost) > 0.001) {
          vec2 dM = uv - uMouthCenter;
          vec2 dMNorm = dM / vec2(0.11, 0.048);
          float wM = exp(-dot(dMNorm, dMNorm));
          float cornerWeight = clamp(abs(dM.x) / 0.08, 0.0, 1.0);
          warpUv.y -= wM * cornerWeight * uSmileBoost * 0.009;
        }

        vec4 texel = texture2D(uPortraitTex, warpUv);
        if (texel.a < 0.02) discard;

        vec3 color = texel.rgb;

        color = processEye(
          uv,
          color,
          uLeftEyeCenter,
          uLeftEyeRadius,
          uLeftIrisRadius,
          uLeftIrisTex,
          uLeftLidSkin,
          uLeftEyeOpen,
          uLeftEyeSquint
        );

        color = processEye(
          uv,
          color,
          uRightEyeCenter,
          uRightEyeRadius,
          uRightIrisRadius,
          uRightIrisTex,
          uRightLidSkin,
          uRightEyeOpen,
          uRightEyeSquint
        );

        float edgeAlphaFade = smoothstep(0.05, 0.85, texel.a);
        color += vec3(0.04, 0.075, 0.11) * vDepthShade * 0.25;

        gl_FragColor = vec4(color, edgeAlphaFade);
      }
    `,
  });
}
