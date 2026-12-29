import { useEffect, useRef, useState } from "react";

export type Three = typeof import("three");

export interface StageScene {
  scene: import("three").Scene;
  camera: import("three").PerspectiveCamera;
  update: (time: number, spin: number, tilt: number) => void;
}

export type StageSetup = (three: Three, renderer: import("three").WebGLRenderer) => Promise<StageScene>;

export function useStage(setup: StageSetup, key: string) {
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    let started = false;
    let frame = 0;
    let visible = false;
    let cleanup = () => {};

    const start = async () => {
      started = true;
      try {
        const three = await import("three");
        if (cancelled) return;
        const lowPower = (navigator.hardwareConcurrency || 4) <= 4;
        const renderer = new three.WebGLRenderer({ alpha: true, antialias: !lowPower || window.devicePixelRatio < 2, powerPreference: "low-power" });
        let ratio = Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : 1.75);
        renderer.setPixelRatio(ratio);
        renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
        const stage = await setup(three, renderer);
        if (cancelled) {
          renderer.dispose();
          return;
        }
        element.appendChild(renderer.domElement);
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let targetX = 0;
        let targetY = 0;
        let spin = 0;
        let tilt = 0;
        let dragX = 0;
        let dragging = false;
        let lastX = 0;
        let previous = 0;
        let elapsed = 0;
        let slow = 0;

        const draw = () => {
          stage.update(elapsed, spin, tilt);
          renderer.render(stage.scene, stage.camera);
        };
        const loop = (now: number) => {
          const delta = previous ? Math.min(now - previous, 60) : 16;
          previous = now;
          elapsed += delta / 1000;
          slow = delta > 28 ? slow + 1 : Math.max(0, slow - 1);
          if (slow > 45 && ratio > 1) {
            ratio = 1;
            renderer.setPixelRatio(1);
            slow = 0;
          }
          const ease = 1 - Math.pow(0.001, delta / 1000);
          spin += (targetX + dragX - spin) * ease;
          tilt += (targetY - tilt) * ease;
          draw();
          frame = requestAnimationFrame(loop);
        };
        const run = () => {
          cancelAnimationFrame(frame);
          previous = 0;
          if (visible && !document.hidden && !reduced) frame = requestAnimationFrame(loop);
          else draw();
        };
        const resize = () => {
          const width = element.clientWidth;
          const height = element.clientHeight;
          if (!width || !height) return;
          renderer.setSize(width, height, false);
          stage.camera.aspect = width / height;
          stage.camera.updateProjectionMatrix();
          draw();
        };
        const onDown = (e: PointerEvent) => {
          dragging = true;
          lastX = e.clientX;
        };
        const onMove = (e: PointerEvent) => {
          const box = element.getBoundingClientRect();
          if (e.pointerType === "mouse") {
            targetX = ((e.clientX - box.left) / box.width - 0.5) * 0.5;
            targetY = ((e.clientY - box.top) / box.height - 0.5) * 0.25;
          }
          if (dragging) {
            dragX += (e.clientX - lastX) * 0.008;
            lastX = e.clientX;
          }
        };
        const onUp = () => (dragging = false);
        const onLost = (e: Event) => {
          e.preventDefault();
          cancelAnimationFrame(frame);
          setStatus("failed");
        };
        element.addEventListener("pointerdown", onDown);
        element.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        element.addEventListener("pointercancel", onUp);
        renderer.domElement.addEventListener("webglcontextlost", onLost);
        document.addEventListener("visibilitychange", run);
        const sizes = new ResizeObserver(resize);
        sizes.observe(element);
        const sight = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          run();
        });
        sight.observe(element);
        resize();
        setStatus("ready");

        cleanup = () => {
          cancelAnimationFrame(frame);
          sizes.disconnect();
          sight.disconnect();
          element.removeEventListener("pointerdown", onDown);
          element.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          element.removeEventListener("pointercancel", onUp);
          document.removeEventListener("visibilitychange", run);
          renderer.domElement.removeEventListener("webglcontextlost", onLost);
          stage.scene.traverse((node) => {
            const mesh = node as import("three").Mesh;
            mesh.geometry?.dispose();
            const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
            materials.forEach((m) => {
              (m as import("three").MeshBasicMaterial).map?.dispose();
              m.dispose();
            });
          });
          stage.scene.environment?.dispose();
          renderer.dispose();
          renderer.forceContextLoss();
          renderer.domElement.remove();
        };
      } catch {
        if (!cancelled) setStatus("failed");
      }
    };

    const gate = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          gate.disconnect();
          start();
        }
      },
      { rootMargin: "200px" },
    );
    gate.observe(element);

    return () => {
      cancelled = true;
      gate.disconnect();
      cleanup();
    };
  }, [key]);

  return { host, status };
}
