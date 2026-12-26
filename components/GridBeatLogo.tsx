"use client";

import { useEffect, useId, useRef, useState } from "react";
import * as Tone from "tone";
import {
  GRIDBEAT_LOGO_GLSL_FRAG,
  GRIDBEAT_LOGO_GLSL_VERT,
  GRIDBEAT_LOGO_WGSL,
} from "./gridBeatLogoShader";

interface GridBeatLogoProps {
  className?: string;
  size?: number;
}

/**
 * Uses an integer 0..100 viewBox so Safari WebKit does not clip the
 * SVG Gaussian blur filter (WebKit can cull filtered groups inside tiny
 * fractional viewBoxes like "-1 -1 2 2").
 */
function GridBeatLogoSvg({ idPrefix }: { idPrefix: string }) {
  const gradId = `${idPrefix}-grad`;
  const glowId = `${idPrefix}-glow`;

  return (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full block"
      role="img"
      aria-label="GridBeat Logo"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="85"
          y1="25"
          x2="55"
          y2="85"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#00F0FF" />
          <stop offset="48%" stopColor="#0084FF" />
          <stop offset="100%" stopColor="#9E47FF" />
        </linearGradient>
        <filter
          id={glowId}
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="100"
          height="100"
        >
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Rounded pointy-top hexagon badge */}
      <path
        d="M 45.5 6.5 Q 50 4 54.5 6.5 L 86 25 Q 90 27.5 90 32.5 L 90 67.5 Q 90 72.5 86 75 L 54.5 93.5 Q 50 96 45.5 93.5 L 14 75 Q 10 72.5 10 67.5 L 10 32.5 Q 10 27.5 14 25 Z"
        fill="#131A24"
        stroke="#384457"
        strokeWidth="2"
      />

      {/* Glowing octagonal G + crossbar */}
      <g filter={`url(#${glowId})`}>
        <path
          d="M 70 36.5 L 60.5 27 L 39.5 27 L 28 38.5 L 28 61.5 L 39.5 73 L 60.5 73 L 72 61.5 L 72 50 L 55.5 50"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="49" cy="50" r="6.8" fill="#8B47FA" />
        <circle cx="49" cy="50" r="3.4" fill="#00F2FF" />
      </g>
    </svg>
  );
}

type RendererCleanup = () => void;

export function GridBeatLogo({
  className = "h-14 w-14",
  size = 56,
}: GridBeatLogoProps) {
  const rawId = useId();
  const idPrefix = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hoverTargetRef = useRef(0);
  const [shaderReady, setShaderReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let rafId = 0;
    let userHasInteracted = false;
    let meter: Tone.Meter | null = null;
    let meterConnected = false;
    let cleanupGpu: RendererCleanup | null = null;

    const markInteracted = () => {
      userHasInteracted = true;
    };
    window.addEventListener("pointerdown", markInteracted, { passive: true });
    window.addEventListener("keydown", markInteracted, { passive: true });

    const reduceMotionQuery = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    );

    const startTime = performance.now();
    let smoothedAudio = 0;
    let smoothedHover = 0;

    const sampleAudioLevel = (): number => {
      if (userHasInteracted && !meterConnected) {
        try {
          if (Tone.getContext().state === "running") {
            meter = new Tone.Meter({ normalRange: false, smoothing: 0.15 });
            Tone.getDestination().connect(meter);
            meterConnected = true;
          }
        } catch {
          // Retry on subsequent frames once Tone audio is running.
        }
      }

      let targetAudio = 0;
      if (meter && meterConnected) {
        try {
          const rawDb = meter.getValue();
          const db = Array.isArray(rawDb) ? Math.max(...rawDb) : rawDb;
          if (Number.isFinite(db)) {
            // Map -54 dB .. -4 dB to 0 .. 1.
            targetAudio = Math.min(1, Math.max(0, (db + 54) / 50));
          }
        } catch {
          targetAudio = 0;
        }
      }

      const attack = targetAudio > smoothedAudio ? 0.42 : 0.09;
      smoothedAudio += (targetAudio - smoothedAudio) * attack;
      smoothedHover += (hoverTargetRef.current - smoothedHover) * 0.14;
      return smoothedAudio;
    };

    const getPixelSize = () => {
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 3);
      return Math.max(1, Math.round(size * dpr));
    };

    const initWebGPU = async (): Promise<boolean> => {
      const gpu = navigator.gpu;
      if (!gpu) return false;

      try {
        const adapter = await gpu.requestAdapter();
        if (!adapter || cancelled) return false;

        const device = await adapter.requestDevice();
        if (cancelled) {
          device.destroy();
          return false;
        }

        const context = canvas.getContext(
          "webgpu",
        ) as unknown as GPUCanvasContext | null;
        if (!context) {
          device.destroy();
          return false;
        }

        const format = gpu.getPreferredCanvasFormat();
        const pixelSize = getPixelSize();
        canvas.width = pixelSize;
        canvas.height = pixelSize;

        context.configure({
          device,
          format,
          alphaMode: "premultiplied",
        });

        const shaderModule = device.createShaderModule({
          code: GRIDBEAT_LOGO_WGSL,
        });

        const uniformData = new Float32Array(8);
        const uniformBuffer = device.createBuffer({
          size: uniformData.byteLength,
          // GPUBufferUsage.UNIFORM (0x40) | GPUBufferUsage.COPY_DST (0x08)
          usage: 0x0040 | 0x0008,
        });

        const pipeline = device.createRenderPipeline({
          layout: "auto",
          vertex: { module: shaderModule, entryPoint: "vs_main" },
          fragment: {
            module: shaderModule,
            entryPoint: "fs_main",
            targets: [{ format }],
          },
          primitive: { topology: "triangle-list" },
        });

        const bindGroup = device.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          entries: [{ binding: 0, resource: { buffer: uniformBuffer } }],
        });

        device.lost.then(() => {
          if (!cancelled) setShaderReady(false);
        });

        cleanupGpu = () => {
          uniformBuffer.destroy();
          device.destroy();
        };

        let firstFrame = true;
        const renderFrame = (now: number) => {
          if (cancelled) return;

          const audio = sampleAudioLevel();
          const elapsed = reduceMotionQuery?.matches
            ? 0
            : (now - startTime) * 0.001;

          uniformData[0] = pixelSize;
          uniformData[1] = pixelSize;
          uniformData[2] = elapsed;
          uniformData[3] = audio;
          uniformData[4] = smoothedHover;
          uniformData[5] = 0;
          uniformData[6] = 0;
          uniformData[7] = 0;

          device.queue.writeBuffer(uniformBuffer, 0, uniformData);

          const encoder = device.createCommandEncoder();
          const pass = encoder.beginRenderPass({
            colorAttachments: [
              {
                view: context.getCurrentTexture().createView(),
                clearValue: { r: 0, g: 0, b: 0, a: 0 },
                loadOp: "clear",
                storeOp: "store",
              },
            ],
          });
          pass.setPipeline(pipeline);
          pass.setBindGroup(0, bindGroup);
          pass.draw(3);
          pass.end();
          device.queue.submit([encoder.finish()]);

          if (firstFrame) {
            firstFrame = false;
            setShaderReady(true);
          }

          rafId = window.requestAnimationFrame(renderFrame);
        };

        rafId = window.requestAnimationFrame(renderFrame);
        return true;
      } catch {
        return false;
      }
    };

    const initWebGL = (): boolean => {
      const gl =
        (canvas.getContext("webgl2", {
          alpha: true,
          premultipliedAlpha: true,
          antialias: true,
        }) as WebGLRenderingContext | null) ||
        (canvas.getContext("webgl", {
          alpha: true,
          premultipliedAlpha: true,
          antialias: true,
        }) as WebGLRenderingContext | null);

      if (!gl) return false;

      const compile = (type: number, source: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vert = compile(gl.VERTEX_SHADER, GRIDBEAT_LOGO_GLSL_VERT);
      const frag = compile(gl.FRAGMENT_SHADER, GRIDBEAT_LOGO_GLSL_FRAG);
      if (!vert || !frag) {
        if (vert) gl.deleteShader(vert);
        if (frag) gl.deleteShader(frag);
        return false;
      }

      const program = gl.createProgram();
      if (!program) {
        gl.deleteShader(vert);
        gl.deleteShader(frag);
        return false;
      }
      gl.attachShader(program, vert);
      gl.attachShader(program, frag);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        gl.deleteShader(vert);
        gl.deleteShader(frag);
        return false;
      }

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW,
      );

      const posLoc = gl.getAttribLocation(program, "aPosition");
      const resLoc = gl.getUniformLocation(program, "uResolution");
      const timeLoc = gl.getUniformLocation(program, "uTime");
      const audioLoc = gl.getUniformLocation(program, "uAudioLevel");
      const hoverLoc = gl.getUniformLocation(program, "uHover");

      const pixelSize = getPixelSize();
      canvas.width = pixelSize;
      canvas.height = pixelSize;
      gl.viewport(0, 0, pixelSize, pixelSize);
      gl.clearColor(0, 0, 0, 0);

      cleanupGpu = () => {
        if (buffer) gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vert);
        gl.deleteShader(frag);
      };

      let firstFrame = true;
      const renderFrame = (now: number) => {
        if (cancelled) return;

        const audio = sampleAudioLevel();
        const elapsed = reduceMotionQuery?.matches
          ? 0
          : (now - startTime) * 0.001;

        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        gl.uniform2f(resLoc, pixelSize, pixelSize);
        gl.uniform1f(timeLoc, elapsed);
        gl.uniform1f(audioLoc, audio);
        gl.uniform1f(hoverLoc, smoothedHover);

        gl.drawArrays(gl.TRIANGLES, 0, 3);

        if (firstFrame) {
          firstFrame = false;
          setShaderReady(true);
        }

        rafId = window.requestAnimationFrame(renderFrame);
      };

      rafId = window.requestAnimationFrame(renderFrame);
      return true;
    };

    const init = async () => {
      const okWebGPU = await initWebGPU();
      if (cancelled || okWebGPU) return;
      initWebGL();
    };

    void init();

    return () => {
      cancelled = true;
      window.removeEventListener("pointerdown", markInteracted);
      window.removeEventListener("keydown", markInteracted);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      if (meter) {
        try {
          if (meterConnected) {
            Tone.getDestination().disconnect(meter);
          }
          meter.dispose();
        } catch {
          // Ignore teardown errors if audio context already closed.
        }
      }
      cleanupGpu?.();
    };
  }, [size]);

  return (
    <span
      className={`relative inline-block shrink-0 ${className}`}
      onPointerEnter={() => {
        hoverTargetRef.current = 1;
      }}
      onPointerLeave={() => {
        hoverTargetRef.current = 0;
      }}
    >
      <span
        className={`absolute inset-0 transition-opacity duration-200 ${
          shaderReady ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <GridBeatLogoSvg idPrefix={idPrefix} />
      </span>
      <canvas
        ref={canvasRef}
        aria-hidden={!shaderReady}
        className={`w-full h-full block transition-opacity duration-200 ${
          shaderReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </span>
  );
}
