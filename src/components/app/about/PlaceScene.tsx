import { useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/components/lib/usePrefersReducedMotion";
import { cn } from "@/components/lib/utils";

/** A dot's radius, as a share of its grid's spacing (as in `BrailleArt`). */
export const DOT_RADIUS = 0.3;

/** Adds a round dot to a path (a context's current one, or a `Path2D`). */
export function addDot(
  context: CanvasPath,
  x: number,
  y: number,
  radius: number,
) {
  context.moveTo(x + radius, y);
  context.arc(x, y, radius, 0, Math.PI * 2);
}

export interface SceneSize {
  width: number;
  height: number;
  /** Device pixels per CSS px. */
  ratio: number;
  colour: string;
}

/** A place's animated background, drawn in CSS px in the place's colour. */
export interface Scene {
  /** Sets up for a new size or colour scheme. */
  resize: (size: SceneSize) => void;
  /** Moves things on by `elapsed` seconds, to `seconds` since it started. */
  advance: (elapsed: number, seconds: number) => void;
  draw: (context: CanvasRenderingContext2D, seconds: number) => void;
}

interface PlaceSceneProps {
  isShown: boolean;
  /** A CSS colour (a place token) for everything it draws. */
  colour: string;
  /** Keep it stable (a module-level function): a new one restarts the scene. */
  makeScene: () => Scene;
}

/** One full-screen canvas behind everything, running its scene while shown; still with reduced motion. */
export function PlaceScene({ isShown, colour, makeScene }: PlaceSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (canvas === null || context === null || context === undefined) return;

    const scene = makeScene();
    let size: SceneSize | undefined;
    let seconds = 0;
    let frame: number | undefined;
    let lastTime: number | undefined;

    function draw() {
      if (context === null || context === undefined || size === undefined) {
        return;
      }
      context.setTransform(size.ratio, 0, 0, size.ratio, 0, 0);
      context.clearRect(0, 0, size.width, size.height);
      context.fillStyle = size.colour;
      scene.draw(context, seconds);
    }

    function resize() {
      if (canvas === null) return;
      const ratio = window.devicePixelRatio;
      size = {
        width: canvas.clientWidth,
        height: canvas.clientHeight,
        ratio,
        colour: getComputedStyle(canvas).color,
      };
      canvas.width = Math.round(size.width * ratio);
      canvas.height = Math.round(size.height * ratio);
      scene.resize(size);
      draw();
    }

    function tick(time: number) {
      const elapsed = Math.min((time - (lastTime ?? time)) / 1000, 0.05);
      lastTime = time;
      seconds += elapsed;
      scene.advance(elapsed, seconds);
      draw();
      frame = requestAnimationFrame(tick);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", resize);
    if (isShown && !prefersReducedMotion) frame = requestAnimationFrame(tick);
    return () => {
      observer.disconnect();
      scheme.removeEventListener("change", resize);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [isShown, prefersReducedMotion, makeScene]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 transition-[opacity,visibility] duration-700",
        isShown ? "visible opacity-100" : "invisible opacity-0",
      )}
      style={{ color: colour }}
    >
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  );
}
