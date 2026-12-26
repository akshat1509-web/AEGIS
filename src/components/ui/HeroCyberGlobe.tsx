"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export function HeroCyberGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const size = 500;
    canvas.width = size * 2;
    canvas.height = size * 2;
    ctx.scale(2, 2);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 175;

    // 3D sphere points
    const numPoints = 320;
    const spherePoints: { x: number; y: number; z: number; isHotspot?: boolean }[] = [];
    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(-1 + (2 * i) / numPoints);
      const theta = Math.sqrt(numPoints * Math.PI) * phi;
      spherePoints.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
        isHotspot: i % 14 === 0,
      });
    }

    let rotY = 0;

    const render = () => {
      rotY += 0.007;
      ctx.clearRect(0, 0, size, size);

      // 1. Atmospheric Deep Radial Glow
      const glowGrad = ctx.createRadialGradient(cx, cy, radius * 0.4, cx, cy, radius * 1.35);
      glowGrad.addColorStop(0, "rgba(29, 100, 236, 0.22)");
      glowGrad.addColorStop(0.5, "rgba(0, 212, 255, 0.08)");
      glowGrad.addColorStop(1, "transparent");
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // 2. Outer Boundary Glow Ring
      ctx.strokeStyle = "rgba(0, 212, 255, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // 3. Latitude Wireframe Rings
      for (let lat = -60; lat <= 60; lat += 30) {
        const rLat = radius * Math.cos((lat * Math.PI) / 180);
        const yLat = cy + radius * Math.sin((lat * Math.PI) / 180);
        ctx.beginPath();
        ctx.ellipse(cx, yLat, rLat, rLat * 0.28, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(0, 212, 255, 0.1)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      // 4. Projected Points
      const projected: { sx: number; sy: number; z: number; isHotspot?: boolean; idx: number }[] = [];

      spherePoints.forEach((pt, idx) => {
        const xRot = pt.x * cosY - pt.z * sinY;
        const zRot = pt.x * sinY + pt.z * cosY;
        const yRot = pt.y;

        const sx = cx + xRot * radius;
        const sy = cy + yRot * radius;

        projected.push({ sx, sy, z: zRot, isHotspot: pt.isHotspot, idx });

        const isFront = zRot > -0.25;
        if (isFront) {
          ctx.beginPath();
          ctx.arc(sx, sy, pt.isHotspot ? 3.5 : 1.6, 0, Math.PI * 2);
          ctx.fillStyle = pt.isHotspot ? "#ef4444" : "#00d4ff";
          if (pt.isHotspot) {
            ctx.shadowColor = "#ef4444";
            ctx.shadowBlur = 10;
          }
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, 0.9, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
          ctx.fill();
        }
      });

      // 5. Threat Arcs across Hotspots
      const frontHotspots = projected.filter((p) => p.z > 0.1 && p.isHotspot);
      for (let i = 0; i < frontHotspots.length; i++) {
        for (let j = i + 1; j < frontHotspots.length; j++) {
          const p1 = frontHotspots[i];
          const p2 = frontHotspots[j];
          const dist = Math.hypot(p2.sx - p1.sx, p2.sy - p1.sy);
          if (dist < 220) {
            const midX = (p1.sx + p2.sx) / 2;
            const midY = (p1.sy + p2.sy) / 2 - 35;

            ctx.beginPath();
            ctx.moveTo(p1.sx, p1.sy);
            ctx.quadraticCurveTo(midX, midY, p2.sx, p2.sy);
            ctx.strokeStyle = "rgba(0, 212, 255, 0.4)";
            ctx.lineWidth = 1.2;
            ctx.stroke();

            // Packet dot along arc
            const prog = ((rotY * 2.8 + i) % 1);
            const qx = (1 - prog) * (1 - prog) * p1.sx + 2 * (1 - prog) * prog * midX + prog * prog * p2.sx;
            const qy = (1 - prog) * (1 - prog) * p1.sy + 2 * (1 - prog) * prog * midY + prog * prog * p2.sy;

            ctx.beginPath();
            ctx.arc(qx, qy, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.shadowColor = "#00d4ff";
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="w-[460px] h-[460px] relative flex items-center justify-center select-none">
      {/* Underlying Vector Sphere (Ensures it is NEVER blank under any circumstances) */}
      <div className="absolute inset-0 rounded-full flex items-center justify-center pointer-events-none">
        <div className="w-[350px] h-[350px] rounded-full border border-[#00d4ff]/25 shadow-[0_0_50px_rgba(29,100,236,0.35)] relative overflow-hidden bg-[#0a1428]/40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(0,212,255,0.2),transparent_70%)]" />
          {/* Ambient orbit rings */}
          <div className="absolute inset-2 rounded-full border border-[#00d4ff]/15 animate-spin" style={{ animationDuration: "35s" }} />
          <div className="absolute inset-8 rounded-full border border-[#1d64ec]/20" />
        </div>
      </div>

      {/* Live 3D Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full relative z-10"
        style={{ width: "460px", height: "460px" }}
      />
    </div>
  );
}
