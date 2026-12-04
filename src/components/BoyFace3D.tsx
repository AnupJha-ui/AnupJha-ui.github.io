import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'motion/react';
import {
  processPortraitAsset,
  type PortraitRigAssets,
} from '../three/processPortraitAsset';
import {
  createBoyPortraitMaterial,
  MOOD_PRESETS,
  type BoyMood,
  type ExpressionWeights,
} from '../three/boyShader';

const PORTRAIT_URL = '/assets/aistudio/cyberpunk-boy.png_743534db.jpg';

const detectSoftwareWebGL = (): boolean => {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererStr = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return true;
  }
};

export const BoyFace3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [loadFailed, setLoadFailed] = useState(false);

  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const lastPointerPosRef = useRef({ x: 0, y: 0, time: 0 });
  const isHoveredRef = useRef(false);
  const attentiveUntilRef = useRef(0);
  const reducedMotionRef = useRef(Boolean(prefersReducedMotion));

  useEffect(() => {
    reducedMotionRef.current = Boolean(prefersReducedMotion);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setLoadFailed(true);
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 20);
    camera.position.set(0, 0, 4.1);
    camera.lookAt(0, 0, 0);

    let disposed = false;
    let frameId = 0;
    let assets: PortraitRigAssets | null = null;
    let geometry: THREE.PlaneGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let portraitMesh: THREE.Mesh | null = null;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = THREE.MathUtils.clamp(
        (e.clientX - cx) / (window.innerWidth * 0.45),
        -1,
        1
      );
      const ny = THREE.MathUtils.clamp(
        -(e.clientY - cy) / (window.innerHeight * 0.45),
        -1,
        1
      );
      pointerTargetRef.current.x = nx;
      pointerTargetRef.current.y = ny;

      // Subtle natural attentive brow lift on brisk pointer movement
      const now = performance.now();
      const dt = Math.max(16, now - lastPointerPosRef.current.time);
      const dist = Math.hypot(
        e.clientX - lastPointerPosRef.current.x,
        e.clientY - lastPointerPosRef.current.y
      );
      if (lastPointerPosRef.current.time > 0 && dist / dt > 2.4) {
        attentiveUntilRef.current = now + 520;
      }
      lastPointerPosRef.current = { x: e.clientX, y: e.clientY, time: now };
    };

    const handlePointerLeave = () => {
      pointerTargetRef.current.x = 0;
      pointerTargetRef.current.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    const currentWeights: ExpressionWeights = { ...MOOD_PRESETS.natural };
    let currentEyeX = 0;
    let currentEyeY = 0;
    let currentHeadYaw = 0;
    let currentHeadPitch = 0;

    let nextAutoBlinkTime = 2.6;
    let blinkPhase = -1;
    let doubleBlinkQueued = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const nowMs = performance.now();

      if (portraitMesh && material) {
        const activeMood: BoyMood =
          nowMs < attentiveUntilRef.current || isHoveredRef.current
            ? 'attentive'
            : 'natural';

        const target = MOOD_PRESETS[activeMood];

        // Organic automatic blinking (with occasional natural double-blink)
        if (!reducedMotionRef.current) {
          if (elapsed >= nextAutoBlinkTime && blinkPhase < 0) {
            blinkPhase = 0;
            doubleBlinkQueued = Math.random() < 0.22;
            nextAutoBlinkTime = elapsed + 3.0 + Math.random() * 2.5;
          }
        }

        let autoBlinkFactor = 0;
        if (blinkPhase >= 0) {
          blinkPhase += delta / 0.16;
          if (blinkPhase >= 1) {
            if (doubleBlinkQueued) {
              doubleBlinkQueued = false;
              blinkPhase = 0;
            } else {
              blinkPhase = -1;
            }
          } else {
            autoBlinkFactor = Math.sin(blinkPhase * Math.PI);
          }
        }

        const eyeLeftTarget = target.leftEyeOpen * (1 - autoBlinkFactor);
        const eyeRightTarget = target.rightEyeOpen * (1 - autoBlinkFactor);

        const lambda = 12;
        currentWeights.leftEyeOpen = THREE.MathUtils.damp(
          currentWeights.leftEyeOpen,
          eyeLeftTarget,
          26,
          delta
        );
        currentWeights.rightEyeOpen = THREE.MathUtils.damp(
          currentWeights.rightEyeOpen,
          eyeRightTarget,
          26,
          delta
        );
        currentWeights.leftEyeSquint = THREE.MathUtils.damp(
          currentWeights.leftEyeSquint,
          target.leftEyeSquint,
          lambda,
          delta
        );
        currentWeights.rightEyeSquint = THREE.MathUtils.damp(
          currentWeights.rightEyeSquint,
          target.rightEyeSquint,
          lambda,
          delta
        );
        currentWeights.leftBrowLift = THREE.MathUtils.damp(
          currentWeights.leftBrowLift,
          target.leftBrowLift,
          lambda,
          delta
        );
        currentWeights.rightBrowLift = THREE.MathUtils.damp(
          currentWeights.rightBrowLift,
          target.rightBrowLift,
          lambda,
          delta
        );
        currentWeights.smileBoost = THREE.MathUtils.damp(
          currentWeights.smileBoost,
          target.smileBoost,
          lambda,
          delta
        );
        currentWeights.headPitchOffset = THREE.MathUtils.damp(
          currentWeights.headPitchOffset,
          target.headPitchOffset,
          8,
          delta
        );
        currentWeights.headRollOffset = THREE.MathUtils.damp(
          currentWeights.headRollOffset,
          target.headRollOffset,
          8,
          delta
        );

        const px = reducedMotionRef.current ? 0 : pointerTargetRef.current.x;
        const py = reducedMotionRef.current ? 0 : pointerTargetRef.current.y;

        currentEyeX = THREE.MathUtils.damp(currentEyeX, px, 16, delta);
        currentEyeY = THREE.MathUtils.damp(currentEyeY, py, 16, delta);
        currentHeadYaw = THREE.MathUtils.damp(currentHeadYaw, px * 0.14, 7, delta);
        currentHeadPitch = THREE.MathUtils.damp(
          currentHeadPitch,
          -py * 0.08 + currentWeights.headPitchOffset,
          7,
          delta
        );

        material.uniforms.uEyeGaze.value.set(currentEyeX, currentEyeY);
        material.uniforms.uLeftEyeOpen.value = currentWeights.leftEyeOpen;
        material.uniforms.uRightEyeOpen.value = currentWeights.rightEyeOpen;
        material.uniforms.uLeftEyeSquint.value = currentWeights.leftEyeSquint;
        material.uniforms.uRightEyeSquint.value = currentWeights.rightEyeSquint;
        material.uniforms.uLeftBrowLift.value = currentWeights.leftBrowLift;
        material.uniforms.uRightBrowLift.value = currentWeights.rightBrowLift;
        material.uniforms.uSmileBoost.value = currentWeights.smileBoost;

        const idleFloat = reducedMotionRef.current
          ? 0
          : Math.sin(elapsed * 1.4) * 0.018;
        const idleSway = reducedMotionRef.current
          ? 0
          : Math.sin(elapsed * 0.8) * 0.012;

        portraitMesh.rotation.y = currentHeadYaw + idleSway;
        portraitMesh.rotation.x = currentHeadPitch;
        portraitMesh.rotation.z = currentWeights.headRollOffset;
        portraitMesh.position.y = idleFloat;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    processPortraitAsset(PORTRAIT_URL, maxAniso)
      .then((loaded) => {
        if (disposed) {
          loaded.dispose();
          return;
        }
        assets = loaded;
        const planeHeight = 2.52;
        const planeWidth = planeHeight * loaded.aspect;
        geometry = new THREE.PlaneGeometry(planeWidth, planeHeight, 48, 64);
        material = createBoyPortraitMaterial(loaded);
        portraitMesh = new THREE.Mesh(geometry, material);
        scene.add(portraitMesh);

        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }

        if (isSoftwareGl) {
          renderer.render(scene, camera);
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      })
      .catch(() => {
        if (!disposed) {
          setLoadFailed(true);
        }
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      resizeObserver.disconnect();
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      if (assets) assets.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center min-h-0">
      {/* Subtle cool studio rim glow behind the character */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(125,211,252,0.10)_0%,rgba(12,12,12,0)_56%)]"
      />

      {loadFailed ? (
        <div className="relative h-full w-full max-w-[360px] flex items-center justify-center">
          <img
            src={PORTRAIT_URL}
            alt="3D portrait of Anup"
            referrerPolicy="no-referrer"
            className="h-full max-h-[44vh] object-contain"
          />
        </div>
      ) : (
        <div
          ref={mountRef}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          role="img"
          aria-label="Interactive 3D portrait of Anup with cursor-tracking eyes and natural blinking."
          className="relative h-full w-full max-w-[460px]"
        />
      )}
    </div>
  );
};

export default BoyFace3D;
