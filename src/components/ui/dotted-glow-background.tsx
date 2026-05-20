"use client";

import { useEffect, useRef, useCallback } from "react";

interface DottedGlowBackgroundProps {
  className?: string;
  opacity?: number;
  gap?: number;
  radius?: number;
  colorLightVar?: string;
  glowColorLightVar?: string;
  colorDarkVar?: string;
  glowColorDarkVar?: string;
  backgroundOpacity?: number;
  speedMin?: number;
  speedMax?: number;
  speedScale?: number;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const sanitized = hex.replace("#", "").trim();
  const bigint = parseInt(sanitized, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
}

export function DottedGlowBackground({
  className = "",
  opacity = 1,
  gap = 10,
  radius = 1.6,
  colorLightVar = "--color-neutral-500",
  glowColorLightVar = "--color-neutral-600",
  colorDarkVar = "--color-neutral-500",
  glowColorDarkVar = "--color-sky-800",
  backgroundOpacity = 0,
  speedMin = 0.3,
  speedMax = 1.6,
  speedScale = 1,
}: DottedGlowBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const timeRef = useRef<number>(0);

  const getColor = (varName: string, fallback: string) => {
    const computed = getComputedStyle(document.documentElement).getPropertyValue(varName.replace("--color-", "")).trim();
    if (computed && computed.startsWith("#")) return computed;
    const tailwindColors: Record<string, string> = {
      "neutral-500": "#737373",
      "neutral-600": "#525252",
      "sky-800": "#075985",
      "zinc-500": "#71717a",
      "zinc-600": "#52525b",
    };
    return tailwindColors[varName.replace("--color-", "")] || fallback;
  };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const isDark = document.documentElement.classList.contains("dark");

    const colorHex = getColor(isDark ? colorDarkVar : colorLightVar, "#737373");
    const glowHex = getColor(isDark ? glowColorDarkVar : glowColorLightVar, "#525252");
    const color = hexToRgb(colorHex);
    const glow = hexToRgb(glowHex);

    ctx.clearRect(0, 0, width, height);

    const spacing = gap;
    const time = timeRef.current;
    const centerX = width / 2;
    const centerY = height / 2;
    const maxDist = Math.sqrt(centerX * centerX + centerY * centerY);

    for (let x = spacing; x < width; x += spacing) {
      for (let y = spacing; y < height; y += spacing) {
        const dx = x - centerX;
        const dy = y - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const distRatio = dist / maxDist;

        const speed = speedMin + (speedMax - speedMin) * distRatio;
        const pulse = Math.sin(time * 0.001 * speed * speedScale) * 0.5 + 0.5;
        const glowIntensity = Math.pow(1 - distRatio, 2);
        const alpha = (0.1 + glowIntensity * 0.6 + pulse * 0.3) * opacity;

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
        ctx.fill();

        if (glowIntensity > 0.3) {
          ctx.beginPath();
          ctx.arc(x, y, radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${glow.r}, ${glow.g}, ${glow.b}, ${glowIntensity * 0.15 * opacity})`;
          ctx.fill();
        }
      }
    }

    timeRef.current += 16;
    animationRef.current = requestAnimationFrame(draw);
  }, [gap, radius, opacity, speedMin, speedMax, speedScale, colorLightVar, glowColorLightVar, colorDarkVar, glowColorDarkVar]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    resize();
    window.addEventListener("resize", resize);
    animationRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 ${className}`}
      style={{ opacity: backgroundOpacity > 0 ? 1 : undefined }}
    />
  );
}
