import * as THREE from 'three';

export interface EyeMetrics {
  center: THREE.Vector2; // Normalized Three.js UV (0..1, v=1 top)
  radiusX: number; // Almond half-width in UV
  radiusY: number; // Almond half-height in UV
  irisRadius: number; // Iris radius in UV
  skinColor: THREE.Color; // Sampled eyelid skin color
}

export interface PortraitRigAssets {
  portraitTexture: THREE.CanvasTexture;
  leftIrisTexture: THREE.CanvasTexture;
  rightIrisTexture: THREE.CanvasTexture;
  aspect: number;
  leftEye: EyeMetrics;
  rightEye: EyeMetrics;
  leftBrowCenter: THREE.Vector2;
  rightBrowCenter: THREE.Vector2;
  mouthCenter: THREE.Vector2;
  dispose: () => void;
}

interface CalibratedEyeSpec {
  socketCenterX: number;
  socketCenterY: number;
  rx: number;
  ry: number;
  pupilX: number;
  pupilY: number;
  irisRad: number;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

/**
 * Processes the uploaded 736x1071 3D boy portrait:
 * 1. Removes the bottom-right corner mark cleanly.
 * 2. Flood-fills and removes the white background with anti-halo color decontamination.
 * 3. Smoothly fades the lower hoodie edge into #0C0C0C.
 * 4. Extracts the real Pixar irises + catchlights using calibrated eye coordinates.
 * 5. Paints a directionally shaded clean sclera bed inside each eye socket.
 */
export async function processPortraitAsset(
  imageUrl: string,
  maxAnisotropy: number
): Promise<PortraitRigAssets> {
  const img = await loadImage(imageUrl);
  const w = img.naturalWidth || 736;
  const h = img.naturalHeight || 1071;
  const sx = w / 736;
  const sy = h / 1071;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, w, h);

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  // ---------------------------------------------------------------------------
  // 1. Clean bottom-right corner mark over the dark hoodie
  // ---------------------------------------------------------------------------
  const markMinX = Math.floor(w * 0.87);
  const markMinY = Math.floor(h * 0.9);
  for (let y = markMinY; y < h; y++) {
    for (let x = markMinX; x < w; x++) {
      const i = (y * w + x) * 4;
      const luma = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      if (luma > 46 && luma < 225) {
        data[i] = 20;
        data[i + 1] = 21;
        data[i + 2] = 24;
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 2. Edge-connected white background flood-fill removal + anti-halo feather
  // ---------------------------------------------------------------------------
  const total = w * h;
  const visited = new Uint8Array(total);
  const isBg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isBackgroundCandidate = (idx: number): boolean => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    return luma > 212 && maxC - minC < 26;
  };

  const enqueue = (idx: number) => {
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isBackgroundCandidate(idx)) {
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueue(x);
    enqueue((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    enqueue(y * w);
    enqueue(y * w + (w - 1));
  }

  while (head < tail) {
    const cur = queue[head++];
    const cx = cur % w;
    const cy = (cur - cx) / w;
    if (cx > 0) enqueue(cur - 1);
    if (cx < w - 1) enqueue(cur + 1);
    if (cy > 0) enqueue(cur - w);
    if (cy < h - 1) enqueue(cur + w);
  }

  for (let idx = 0; idx < total; idx++) {
    if (isBg[idx]) {
      data[idx * 4 + 3] = 0;
    }
  }

  // 2-pass soft boundary feather & white-fringe decontamination
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        const p = idx * 4;
        if (data[p + 3] === 0) continue;

        let bgNeighbors = 0;
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        let fgCount = 0;

        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const nIdx = (y + dy) * w + (x + dx);
            const np = nIdx * 4;
            if (isBg[nIdx] || data[np + 3] < 40) {
              bgNeighbors++;
            } else {
              sumR += data[np];
              sumG += data[np + 1];
              sumB += data[np + 2];
              fgCount++;
            }
          }
        }

        if (bgNeighbors > 0) {
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const luma = 0.299 * r + 0.587 * g + 0.114 * b;
          if (fgCount > 0 && luma > 130) {
            const avgR = sumR / fgCount;
            const avgG = sumG / fgCount;
            const avgB = sumB / fgCount;
            const blend = pass === 0 ? 0.72 : 0.42;
            data[p] = clampByte(r * (1 - blend) + avgR * blend);
            data[p + 1] = clampByte(g * (1 - blend) + avgG * blend);
            data[p + 2] = clampByte(b * (1 - blend) + avgB * blend);
          }
          const alphaAtten = Math.max(
            0.16,
            1 - (bgNeighbors / 8) * (pass === 0 ? 0.72 : 0.35)
          );
          data[p + 3] = clampByte(data[p + 3] * alphaAtten);
        }
      }
    }
  }

  // Smooth bottom hoodie fade into #0C0C0C
  const fadeStartY = Math.floor(h * 0.84);
  for (let y = fadeStartY; y < h; y++) {
    const t = (y - fadeStartY) / (h - fadeStartY);
    const fade = 1 - t * t * (3 - 2 * t);
    for (let x = 0; x < w; x++) {
      const p = (y * w + x) * 4;
      data[p + 3] = clampByte(data[p + 3] * fade);
    }
  }

  ctx.putImageData(imgData, 0, 0);

  // ---------------------------------------------------------------------------
  // 3. Exact Calibrated Eye Sockets & Pupil Positions (736x1071 reference)
  // ---------------------------------------------------------------------------
  const leftSpec: CalibratedEyeSpec = {
    socketCenterX: 279.5 * sx,
    socketCenterY: 375.5 * sy,
    rx: 38.0 * sx,
    ry: 17.0 * sy,
    pupilX: 288.5 * sx,
    pupilY: 376.5 * sy,
    irisRad: 23.5 * sx,
  };

  const rightSpec: CalibratedEyeSpec = {
    socketCenterX: 457.0 * sx,
    socketCenterY: 372.0 * sy,
    rx: 40.0 * sx,
    ry: 17.5 * sy,
    pupilX: 451.5 * sx,
    pupilY: 373.5 * sy,
    irisRad: 23.5 * sx,
  };

  const sampleRegionColor = (
    cx: number,
    cy: number,
    halfW: number,
    halfH: number
  ): [number, number, number] => {
    let sr = 0;
    let sg = 0;
    let sb = 0;
    let cnt = 0;
    const x0 = Math.max(0, Math.floor(cx - halfW));
    const x1 = Math.min(w - 1, Math.ceil(cx + halfW));
    const y0 = Math.max(0, Math.floor(cy - halfH));
    const y1 = Math.min(h - 1, Math.ceil(cy + halfH));
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const p = (y * w + x) * 4;
        sr += data[p];
        sg += data[p + 1];
        sb += data[p + 2];
        cnt++;
      }
    }
    return cnt > 0 ? [sr / cnt, sg / cnt, sb / cnt] : [200, 140, 115];
  };

  // Sample average eyelid skin color directly above each eye crease
  const getEyelidSkinColor = (spec: CalibratedEyeSpec): THREE.Color => {
    const [r, g, b] = sampleRegionColor(
      spec.socketCenterX,
      spec.socketCenterY - spec.ry - 13 * sy,
      14 * sx,
      4 * sy
    );
    return new THREE.Color(r / 255, g / 255, b / 255);
  };

  const leftSkin = getEyelidSkinColor(leftSpec);
  const rightSkin = getEyelidSkinColor(rightSpec);

  // ---------------------------------------------------------------------------
  // 4. Extract Real Iris Sprites BEFORE Inpainting Sclera Bed
  // ---------------------------------------------------------------------------
  const extractIrisTexture = (spec: CalibratedEyeSpec): THREE.CanvasTexture => {
    const size = 128;
    const irisCanvas = document.createElement('canvas');
    irisCanvas.width = size;
    irisCanvas.height = size;
    const ictx = irisCanvas.getContext('2d')!;

    const srcRad = spec.irisRad * 1.06;
    ictx.drawImage(
      canvas,
      spec.pupilX - srcRad,
      spec.pupilY - srcRad,
      srcRad * 2,
      srcRad * 2,
      0,
      0,
      size,
      size
    );

    const iData = ictx.getImageData(0, 0, size, size);
    const id = iData.data;
    const half = size / 2;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dist = Math.hypot(x - half, y - half) / half;
        const p = (y * size + x) * 4;
        if (dist > 0.94) {
          id[p + 3] = 0;
        } else if (dist > 0.78) {
          const alpha = 1 - (dist - 0.78) / 0.16;
          id[p + 3] = clampByte(id[p + 3] * alpha);
        }
      }
    }
    ictx.putImageData(iData, 0, 0);

    const tex = new THREE.CanvasTexture(irisCanvas);
    tex.colorSpace = THREE.NoColorSpace;
    tex.anisotropy = maxAnisotropy;
    tex.needsUpdate = true;
    return tex;
  };

  const leftIrisTexture = extractIrisTexture(leftSpec);
  const rightIrisTexture = extractIrisTexture(rightSpec);

  // ---------------------------------------------------------------------------
  // 5. Paint Directionally Shaded Sclera Bed Behind Each Iris
  // ---------------------------------------------------------------------------
  const paintScleraBed = (spec: CalibratedEyeSpec) => {
    // Sample left & right outer corners of the real sclera to preserve lighting gradient
    const leftCorner = sampleRegionColor(
      spec.socketCenterX - spec.rx * 0.62,
      spec.socketCenterY + 1.5 * sy,
      5 * sx,
      3 * sy
    );
    const rightCorner = sampleRegionColor(
      spec.socketCenterX + spec.rx * 0.62,
      spec.socketCenterY + 1.5 * sy,
      5 * sx,
      3 * sy
    );

    const xStart = Math.max(0, Math.floor(spec.socketCenterX - spec.rx));
    const xEnd = Math.min(w - 1, Math.ceil(spec.socketCenterX + spec.rx));
    const yStart = Math.max(0, Math.floor(spec.socketCenterY - spec.ry));
    const yEnd = Math.min(h - 1, Math.ceil(spec.socketCenterY + spec.ry));

    for (let y = yStart; y <= yEnd; y++) {
      for (let x = xStart; x <= xEnd; x++) {
        const nx = (x - spec.socketCenterX) / spec.rx;
        const ny = (y - spec.socketCenterY) / spec.ry;
        const almondDist = nx * nx + ny * ny;
        const distPupil = Math.hypot(x - spec.pupilX, y - spec.pupilY);

        if (almondDist < 0.94 && distPupil < spec.irisRad * 1.15) {
          const p = (y * w + x) * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const luma = 0.299 * r + 0.587 * g + 0.114 * b;

          // Keep upper lash rim intact
          if (ny < -0.62 && luma < 75) continue;

          const tx = THREE.MathUtils.clamp((nx + 0.62) / 1.24, 0, 1);
          const baseR = THREE.MathUtils.lerp(leftCorner[0], rightCorner[0], tx);
          const baseG = THREE.MathUtils.lerp(leftCorner[1], rightCorner[1], tx);
          const baseB = THREE.MathUtils.lerp(leftCorner[2], rightCorner[2], tx);

          // Upper eyelid cast shadow over top of sclera
          const topShade = ny < 0 ? 1 - Math.abs(ny) * 0.14 : 1 - ny * 0.04;
          const blend =
            distPupil < spec.irisRad * 0.95
              ? 1.0
              : 1 - (distPupil - spec.irisRad * 0.95) / (spec.irisRad * 0.2);

          data[p] = clampByte(r * (1 - blend) + baseR * topShade * blend);
          data[p + 1] = clampByte(g * (1 - blend) + baseG * topShade * blend);
          data[p + 2] = clampByte(b * (1 - blend) + baseB * topShade * blend);
        }
      }
    }
  };

  paintScleraBed(leftSpec);
  paintScleraBed(rightSpec);
  ctx.putImageData(imgData, 0, 0);

  const portraitTexture = new THREE.CanvasTexture(canvas);
  portraitTexture.colorSpace = THREE.NoColorSpace;
  portraitTexture.anisotropy = maxAnisotropy;
  portraitTexture.minFilter = THREE.LinearFilter;
  portraitTexture.magFilter = THREE.LinearFilter;
  portraitTexture.needsUpdate = true;

  const toUVEye = (spec: CalibratedEyeSpec, skinColor: THREE.Color): EyeMetrics => ({
    center: new THREE.Vector2(spec.socketCenterX / w, 1 - spec.socketCenterY / h),
    radiusX: spec.rx / w,
    radiusY: spec.ry / h,
    irisRadius: spec.irisRad / w,
    skinColor,
  });

  const leftEye = toUVEye(leftSpec, leftSkin);
  const rightEye = toUVEye(rightSpec, rightSkin);

  return {
    portraitTexture,
    leftIrisTexture,
    rightIrisTexture,
    aspect: w / h,
    leftEye,
    rightEye,
    leftBrowCenter: new THREE.Vector2(280 / 736, 1 - 315 / 1071),
    rightBrowCenter: new THREE.Vector2(455 / 736, 1 - 312 / 1071),
    mouthCenter: new THREE.Vector2(0.5, 1 - 538 / 1071),
    dispose: () => {
      portraitTexture.dispose();
      leftIrisTexture.dispose();
      rightIrisTexture.dispose();
    },
  };
}
