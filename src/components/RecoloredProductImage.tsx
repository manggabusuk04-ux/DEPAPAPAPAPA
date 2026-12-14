import { useEffect, useRef, useState } from 'react';
import { SafeImage } from './SafeImage';

export type AutoMaskMode =
  | 'garment'
  | 'navy-upper'
  | 'olive-straps'
  | 'choco-felt';

interface RecoloredProductImageProps {
  src: string;
  maskBaseSrc?: string;
  maskSrc?: string;
  autoMaskMode?: AutoMaskMode;
  basePhotoColorId?: string;
  nativeBaseColorId?: string;
  defaultColorId: string;
  activeColorId: string;
  activeColorHex: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
}

interface CachedBuffers {
  width: number;
  height: number;
  baseData: Uint8ClampedArray;
  maskAlpha: Uint8Array;
  lumArr: Float32Array;
  macroLum: Float32Array;
  p10: number;
  p50: number;
  p90: number;
}

const MASK_WIDTH = 600;
const MASK_HEIGHT = 448;
const bufferCache = new Map<string, Promise<CachedBuffers>>();

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${url}`));
    img.src = url;
  });
}

function generateAutoMask(
  basePixels: Uint8ClampedArray,
  mode: AutoMaskMode
): Uint8Array {
  const total = MASK_WIDTH * MASK_HEIGHT;
  const maskAlpha = new Uint8Array(total);

  if (mode === 'garment') {
    const visited = new Uint8Array(total);
    const isBg = new Uint8Array(total);
    const bgR = basePixels[0];
    const bgG = basePixels[1];
    const bgB = basePixels[2];

    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;

    const tryPush = (idx: number) => {
      if (visited[idx]) return;
      visited[idx] = 1;
      const p = idx * 4;
      const r = basePixels[p];
      const g = basePixels[p + 1];
      const b = basePixels[p + 2];
      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
      if (dist < 42 && sat < 0.14 && maxC > 180) {
        isBg[idx] = 1;
        queue[tail++] = idx;
      }
    };

    for (let x = 0; x < MASK_WIDTH; x++) {
      tryPush(x);
      tryPush((MASK_HEIGHT - 1) * MASK_WIDTH + x);
    }
    for (let y = 0; y < MASK_HEIGHT; y++) {
      tryPush(y * MASK_WIDTH);
      tryPush(y * MASK_WIDTH + (MASK_WIDTH - 1));
    }

    while (head < tail) {
      const curr = queue[head++];
      const cx = curr % MASK_WIDTH;
      const cy = (curr - cx) / MASK_WIDTH;
      if (cx > 0) tryPush(curr - 1);
      if (cx < MASK_WIDTH - 1) tryPush(curr + 1);
      if (cy > 0) tryPush(curr - MASK_WIDTH);
      if (cy < MASK_HEIGHT - 1) tryPush(curr + MASK_WIDTH);
    }

    for (let i = 0; i < total; i++) {
      if (isBg[i]) {
        maskAlpha[i] = 0;
        continue;
      }
      const p = i * 4;
      const r = basePixels[p];
      const g = basePixels[p + 1];
      const b = basePixels[p + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
      if (sat < 0.09 && lum > 155) {
        maskAlpha[i] = 28;
      } else {
        maskAlpha[i] = 255;
      }
    }
  } else if (mode === 'navy-upper') {
    for (let i = 0; i < total; i++) {
      const p = i * 4;
      const r = basePixels[p];
      const g = basePixels[p + 1];
      const b = basePixels[p + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const blueLead = b - Math.max(r, g * 0.92);
      if (blueLead > 10 && lum < 145) {
        maskAlpha[i] = Math.min(255, Math.round((blueLead - 10) * 14 + 120));
      } else {
        maskAlpha[i] = 0;
      }
    }
  } else if (mode === 'olive-straps') {
    for (let i = 0; i < total; i++) {
      const y = Math.floor(i / MASK_WIDTH);
      const p = i * 4;
      const r = basePixels[p];
      const g = basePixels[p + 1];
      const b = basePixels[p + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const greenLead = g - b;
      if (y < MASK_HEIGHT * 0.8 && greenLead > 8 && lum > 22 && lum < 155) {
        maskAlpha[i] = Math.min(255, Math.round((greenLead - 8) * 16 + 110));
      } else {
        maskAlpha[i] = 0;
      }
    }
  } else if (mode === 'choco-felt') {
    for (let i = 0; i < total; i++) {
      const y = Math.floor(i / MASK_WIDTH);
      const p = i * 4;
      const r = basePixels[p];
      const g = basePixels[p + 1];
      const b = basePixels[p + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
      if (
        y < MASK_HEIGHT * 0.72 &&
        r > b + 6 &&
        lum > 24 &&
        lum < 112 &&
        sat < 0.42
      ) {
        maskAlpha[i] = 245;
      } else {
        maskAlpha[i] = 0;
      }
    }
  }

  const smoothed = new Uint8Array(total);
  for (let y = 0; y < MASK_HEIGHT; y++) {
    for (let x = 0; x < MASK_WIDTH; x++) {
      const idx = y * MASK_WIDTH + x;
      if (x === 0 || x === MASK_WIDTH - 1 || y === 0 || y === MASK_HEIGHT - 1) {
        smoothed[idx] = maskAlpha[idx];
        continue;
      }
      const center = maskAlpha[idx];
      const avg =
        (center * 2 +
          maskAlpha[idx - 1] +
          maskAlpha[idx + 1] +
          maskAlpha[idx - MASK_WIDTH] +
          maskAlpha[idx + MASK_WIDTH]) /
        6;
      smoothed[idx] = Math.round(avg);
    }
  }

  return smoothed;
}

function getCachedBuffers(
  baseSrc: string,
  maskSrc?: string,
  autoMaskMode?: AutoMaskMode
): Promise<CachedBuffers> {
  const key = `${baseSrc}::${maskSrc ?? autoMaskMode ?? 'none'}`;
  const existing = bufferCache.get(key);
  if (existing) return existing;

  const loaders: Promise<HTMLImageElement>[] = [loadImage(baseSrc)];
  if (maskSrc) {
    loaders.push(loadImage(maskSrc));
  }

  const promise = Promise.all(loaders).then(([baseImg, maskImg]) => {
    const baseCanvas = document.createElement('canvas');
    baseCanvas.width = MASK_WIDTH;
    baseCanvas.height = MASK_HEIGHT;
    const baseCtx = baseCanvas.getContext('2d');
    if (!baseCtx) throw new Error('Canvas 2D unsupported');
    baseCtx.drawImage(baseImg, 0, 0, MASK_WIDTH, MASK_HEIGHT);
    const basePixels = baseCtx.getImageData(0, 0, MASK_WIDTH, MASK_HEIGHT).data;

    const total = MASK_WIDTH * MASK_HEIGHT;
    let maskAlpha: Uint8Array;

    if (maskImg) {
      const maskCanvas = document.createElement('canvas');
      maskCanvas.width = MASK_WIDTH;
      maskCanvas.height = MASK_HEIGHT;
      const maskCtx = maskCanvas.getContext('2d');
      if (!maskCtx) throw new Error('Canvas 2D unsupported');
      maskCtx.drawImage(maskImg, 0, 0, MASK_WIDTH, MASK_HEIGHT);
      const maskPixels = maskCtx.getImageData(0, 0, MASK_WIDTH, MASK_HEIGHT).data;
      maskAlpha = new Uint8Array(total);
      for (let i = 0; i < total; i++) {
        maskAlpha[i] = maskPixels[i * 4];
      }
    } else if (autoMaskMode) {
      maskAlpha = generateAutoMask(basePixels, autoMaskMode);
    } else {
      maskAlpha = new Uint8Array(total);
    }

    const lumArr = new Float32Array(total);
    const hist = new Int32Array(256);
    let count = 0;

    for (let i = 0; i < total; i++) {
      const alpha = maskAlpha[i];
      const p = i * 4;
      const lum =
        0.299 * basePixels[p] + 0.587 * basePixels[p + 1] + 0.114 * basePixels[p + 2];
      lumArr[i] = lum;
      if (alpha > 180) {
        hist[Math.min(255, Math.max(0, Math.round(lum)))]++;
        count++;
      }
    }

    let acc = 0;
    let p10 = 35;
    let p50 = 100;
    let p90 = 140;
    let got10 = false;
    let got50 = false;
    let got90 = false;
    if (count > 0) {
      for (let v = 0; v < 256; v++) {
        acc += hist[v];
        if (!got10 && acc >= count * 0.1) {
          p10 = v;
          got10 = true;
        }
        if (!got50 && acc >= count * 0.5) {
          p50 = v;
          got50 = true;
        }
        if (!got90 && acc >= count * 0.9) {
          p90 = v;
          got90 = true;
        }
      }
    }

    const macroLum = new Float32Array(total);
    for (let y = 0; y < MASK_HEIGHT; y++) {
      const y0 = Math.max(0, y - 3);
      const y1 = Math.min(MASK_HEIGHT - 1, y + 3);
      for (let x = 0; x < MASK_WIDTH; x++) {
        const idx = y * MASK_WIDTH + x;
        if (maskAlpha[idx] <= 2) {
          macroLum[idx] = lumArr[idx];
          continue;
        }
        const x0 = Math.max(0, x - 3);
        const x1 = Math.min(MASK_WIDTH - 1, x + 3);
        let sum = 0;
        let wsum = 0;
        for (let yy = y0; yy <= y1; yy += 2) {
          const rowOff = yy * MASK_WIDTH;
          for (let xx = x0; xx <= x1; xx += 2) {
            const j = rowOff + xx;
            if (maskAlpha[j] > 150) {
              sum += lumArr[j];
              wsum++;
            }
          }
        }
        macroLum[idx] = wsum > 0 ? sum / wsum : lumArr[idx];
      }
    }

    return {
      width: MASK_WIDTH,
      height: MASK_HEIGHT,
      baseData: basePixels,
      maskAlpha,
      lumArr,
      macroLum,
      p10,
      p50,
      p90,
    };
  });

  bufferCache.set(key, promise);
  return promise;
}

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16) || 0,
    parseInt(clean.slice(2, 4), 16) || 0,
    parseInt(clean.slice(4, 6), 16) || 0,
  ];
}

function calibrateTextileColor(r: number, g: number, b: number): [number, number, number] {
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  const desat = sat > 0.22 ? 0.18 : 0.06;
  return [
    r * (1 - desat) + lum * desat,
    g * (1 - desat) + lum * desat,
    b * (1 - desat) + lum * desat,
  ];
}

export function RecoloredProductImage({
  src,
  maskBaseSrc,
  maskSrc,
  autoMaskMode,
  basePhotoColorId,
  nativeBaseColorId,
  defaultColorId,
  activeColorId,
  activeColorHex,
  alt,
  fallbackLabel,
  className = '',
}: RecoloredProductImageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  const matchesPrimaryBase = basePhotoColorId
    ? activeColorId === basePhotoColorId
    : activeColorId === defaultColorId;
  const isNativeTwin = Boolean(
    nativeBaseColorId && activeColorId === nativeBaseColorId && maskBaseSrc
  );
  const directImageSrc = isNativeTwin && maskBaseSrc ? maskBaseSrc : src;
  const shouldRecolor = Boolean(
    !matchesPrimaryBase && !isNativeTwin && (maskSrc || autoMaskMode)
  );

  useEffect(() => {
    if (!shouldRecolor || (!maskSrc && !autoMaskMode)) {
      setCanvasReady(false);
      return;
    }

    let cancelled = false;
    const sourceForMask = maskBaseSrc ?? src;

    getCachedBuffers(sourceForMask, maskSrc, autoMaskMode)
      .then((buffers) => {
        if (cancelled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const [rawTr, rawTg, rawTb] = parseHex(activeColorHex);
        const [tr, tg, tb] = calibrateTextileColor(rawTr, rawTg, rawTb);
        const targetLum = 0.299 * tr + 0.587 * tg + 0.114 * tb;
        const { width, height, baseData, maskAlpha, lumArr, macroLum, p10, p50, p90 } = buffers;
        const loSpan = Math.max(12, p50 - p10);
        const hiSpan = Math.max(12, p90 - p50);
        const detailScale = Math.max(18, (p90 - p10) * 0.55);

        const out = ctx.createImageData(width, height);
        const dst = out.data;

        for (let i = 0; i < width * height; i++) {
          const p = i * 4;
          const r = baseData[p];
          const g = baseData[p + 1];
          const b = baseData[p + 2];
          const m = maskAlpha[i] / 255;

          if (m <= 0.01) {
            dst[p] = r;
            dst[p + 1] = g;
            dst[p + 2] = b;
            dst[p + 3] = 255;
            continue;
          }

          const lum = lumArr[i];
          const mac = macroLum[i];
          const detail = (lum - mac) / detailScale;
          const macU = mac >= p50 ? (mac - p50) / hiSpan : (mac - p50) / loSpan;
          const clampedU = Math.max(-2.0, Math.min(1.8, m < 0.9 && macU > 0 ? 0 : macU));

          let nr: number;
          let ng: number;
          let nb: number;

          if (targetLum > 165) {
            const baseMul = targetLum > 220 ? 0.95 : 0.97;
            const foldShadow =
              clampedU < 0
                ? 1.0 - 0.36 * Math.tanh(-clampedU * 0.85)
                : 1.0 + 0.04 * Math.tanh(clampedU);
            const texDelta = Math.max(-0.14, Math.min(0.14, detail * 0.16));
            const mult = baseMul * foldShadow + texDelta;
            nr = tr * mult;
            ng = tg * mult;
            nb = tb * mult;
            if (clampedU > 0.2 && m >= 0.9) {
              const sheen = Math.min(0.38, (clampedU - 0.2) * 0.22);
              nr += (251 - nr) * sheen;
              ng += (249 - ng) * sheen;
              nb += (245 - nb) * sheen;
            }
          } else if (targetLum < 50) {
            const foldMul =
              clampedU < 0
                ? 1.0 - 0.48 * Math.tanh(-clampedU * 0.9)
                : 1.0 + 0.55 * Math.tanh(clampedU * 0.85);
            const texDelta = Math.max(-0.18, Math.min(0.22, detail * 0.28));
            nr = tr * foldMul + texDelta * 36;
            ng = tg * foldMul + texDelta * 36;
            nb = tb * foldMul + texDelta * 36;
            if (clampedU > 0.3 && m >= 0.9) {
              const sheen = Math.min(0.14, (clampedU - 0.3) * 0.11);
              nr += (235 - nr) * sheen;
              ng += (235 - ng) * sheen;
              nb += (232 - nb) * sheen;
            }
          } else {
            const foldMul =
              clampedU < 0
                ? 1.0 - 0.46 * Math.tanh(-clampedU * 0.88)
                : 1.0 + 0.2 * Math.tanh(clampedU * 0.85);
            const texDelta = Math.max(-0.14, Math.min(0.16, detail * 0.18));
            nr = tr * (foldMul + texDelta);
            ng = tg * (foldMul + texDelta);
            nb = tb * (foldMul + texDelta);
            if (clampedU > 0.15 && m >= 0.9) {
              const sheen = Math.min(0.22, (clampedU - 0.15) * 0.14);
              nr += (244 - nr) * sheen;
              ng += (241 - ng) * sheen;
              nb += (235 - nb) * sheen;
            }
          }

          nr = Math.min(255, Math.max(0, Math.round(nr)));
          ng = Math.min(255, Math.max(0, Math.round(ng)));
          nb = Math.min(255, Math.max(0, Math.round(nb)));

          const blendM =
            targetLum > 165 && targetLum > p50 + 35 && m >= 0.35 && lum < p90
              ? Math.min(1, Math.pow(m, 0.55))
              : m;

          dst[p] = Math.round(r * (1 - blendM) + nr * blendM);
          dst[p + 1] = Math.round(g * (1 - blendM) + ng * blendM);
          dst[p + 2] = Math.round(b * (1 - blendM) + nb * blendM);
          dst[p + 3] = 255;
        }

        ctx.putImageData(out, 0, 0);
        setCanvasReady(true);
      })
      .catch(() => {
        if (!cancelled) setCanvasReady(false);
      });

    return () => {
      cancelled = true;
    };
  }, [shouldRecolor, maskSrc, autoMaskMode, maskBaseSrc, src, activeColorHex]);

  return (
    <div className="relative w-full h-full">
      <SafeImage
        src={directImageSrc}
        alt={alt}
        fallbackLabel={fallbackLabel}
        className={className}
      />
      {shouldRecolor && (
        <canvas
          ref={canvasRef}
          width={MASK_WIDTH}
          height={MASK_HEIGHT}
          aria-label={alt}
          className={`absolute inset-0 transition-opacity duration-150 ${className} ${
            canvasReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      )}
    </div>
  );
}

