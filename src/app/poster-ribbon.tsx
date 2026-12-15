"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };

export default function PosterRibbon() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    const page = surface?.parentElement;
    const shell = page?.querySelector(".poster-shell");
    const hero = shell?.firstElementChild;
    const crossover = shell?.querySelector(".poster-crossover");
    const roadbed = shell?.querySelector(".poster-roadbed");
    const context = surface?.getContext("2d");
    if (!surface || !page || !shell || !hero || !crossover || !roadbed || !context) return;

    const draw = () => {
      const frame = page.getBoundingClientRect();
      const { width, height } = frame;
      if (!width || !height) return;

      const gutter = shell.getBoundingClientRect().left - frame.left;
      const heroBounds = hero.getBoundingClientRect();
      const opening = crossover.getBoundingClientRect();
      const crossY = opening.top - frame.top;
      const crossHeight = opening.height;
      const weight = Math.max(5, Math.min(11, width / 120));
      const left = Math.max(11, Math.min(23, gutter * 0.37));
      const right = width - left - 3;
      const loopY = heroBounds.top - frame.top + heroBounds.height * 0.57;
      const entranceX = gutter / 2;
      const entranceY = 70;
      const entranceEndY = Math.min(loopY - 40, entranceY + Math.max(100, weight * 13));
      const entranceWidth = Math.min(25, entranceX - weight - 2);
      const reach = Math.max(8, Math.min(40, gutter - left - weight - 3));
      const loopHeight = Math.max(14, reach * 0.85);
      const centerLoopX = width * 0.49;
      const centerLoopY = crossY + crossHeight * 0.66;
      const centerReach = Math.min(62, width * 0.11);
      const centerHeight = crossHeight * 0.52;
      const roadY = roadbed.getBoundingClientRect().top - frame.top;
      const afterCross = roadY - crossY - crossHeight;
      const rightLoopY = crossY + crossHeight + afterCross * 0.54;
      const rightReach = Math.max(8, Math.min(34, gutter - (width - right) - weight - 1));
      const rightLoopHeight = Math.max(24, rightReach * 1.55);
      const roadHeight = height - roadY;

      const points: Point[] = [{ x: entranceX, y: entranceY }];

      function curve(ax: number, ay: number, bx: number, by: number, x: number, y: number) {
        const start = points[points.length - 1];
        for (let step = 1; step <= 28; step++) {
          const t = step / 28;
          const u = 1 - t;
          points.push({
            x: u ** 3 * start.x + 3 * u ** 2 * t * ax + 3 * u * t ** 2 * bx + t ** 3 * x,
            y: u ** 3 * start.y + 3 * u ** 2 * t * ay + 3 * u * t ** 2 * by + t ** 3 * y,
          });
        }
      }

      // Enter from under the header, then settle into the narrower left margin.
      curve(entranceX, entranceY + 42, left, entranceEndY - 38, left, entranceEndY);
      const entranceEnd = points.length - 1;
      curve(left, entranceEndY + (loopY - entranceEndY) * 0.45, left - 3, loopY - 33, left, loopY);
      curve(left + 1, loopY + loopHeight, left + reach, loopY + loopHeight, left + reach, loopY);
      curve(left + reach, loopY - loopHeight, left + 5, loopY - loopHeight, left, loopY - 1);
      curve(left - 4, loopY + 13, left + 5, loopY + 38, left + 1, loopY + 70);
      curve(left - 4, loopY + 137, left + 8, crossY - 81, left + 4, crossY + 4);

      // Make a wide loop across the open space between photos and merch.
      curve(left + 3, crossY + crossHeight * 0.75, width * 0.26, crossY + crossHeight * 0.75, width * 0.38, crossY + crossHeight * 0.52);
      curve(width * 0.41, crossY + crossHeight * 0.46, centerLoopX - centerReach * 0.38, centerLoopY + centerHeight * 0.35, centerLoopX, centerLoopY);
      curve(centerLoopX + centerReach * 0.7, centerLoopY - centerHeight * 0.58, centerLoopX + centerReach, centerLoopY - centerHeight, centerLoopX, centerLoopY - centerHeight);
      curve(centerLoopX - centerReach, centerLoopY - centerHeight, centerLoopX - centerReach * 0.67, centerLoopY - centerHeight * 0.46, centerLoopX, centerLoopY);
      curve(width * 0.74, crossY + crossHeight * 1.06, right - 8, crossY + crossHeight * 0.31, right, crossY + crossHeight - 5);

      // Keep the taller loop inside the right gutter as the line heads toward the road.
      curve(right + 6, crossY + crossHeight + afterCross * 0.17, right - 3, rightLoopY - rightLoopHeight, right, rightLoopY);
      curve(right + 1, rightLoopY + rightLoopHeight, right - rightReach, rightLoopY + rightLoopHeight, right - rightReach, rightLoopY);
      curve(right - rightReach, rightLoopY - rightLoopHeight, right - 5, rightLoopY - rightLoopHeight, right, rightLoopY);
      curve(right + 4, rightLoopY + rightLoopHeight * 1.1, right - 7, roadY - 26, right - 5, roadY);
      const roadStart = points.length - 1;
      curve(right - 2, roadY + roadHeight * 0.45, width * 0.59, roadY + roadHeight * 0.38, width * 0.56, height + weight * 3);

      const scale = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(5_000_000 / (width * height)));
      surface.width = Math.round(width * scale);
      surface.height = Math.round(height * scale);
      context.setTransform(surface.width / width, 0, 0, surface.height / height, 0, 0);
      context.lineCap = "round";
      context.lineJoin = "round";
      context.lineWidth = weight;

      // Both bands follow the centerline, with room for pavement at either end.
      const widening = Math.min(31, width * 0.055);
      const edges = points.map((point, index) => {
        const previous = points[Math.max(0, index - 1)];
        const next = points[Math.min(points.length - 1, index + 1)];
        const dx = next.x - previous.x;
        const dy = next.y - previous.y;
        const length = Math.hypot(dx, dy) || 1;
        const entranceProgress = Math.min(1, index / entranceEnd);
        const taper = 1 - entranceProgress ** 2 * (3 - 2 * entranceProgress);
        const exitProgress = Math.max(0, (index - roadStart) / (points.length - 1 - roadStart));
        const distance = weight * 0.44 + entranceWidth * taper + widening * exitProgress ** 1.5;
        const x = dy * distance / length;
        const y = dx * distance / length;
        return { green: { x: point.x - x, y: point.y + y }, yellow: { x: point.x + x, y: point.y - y } };
      });

      const trace = (path: Point[]) => {
        context.beginPath();
        path.forEach(({ x, y }, index) => {
          if (index === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        });
      };

      const fillRoad = (roadEdges: typeof edges, fill: string | CanvasGradient) => {
        trace([...roadEdges.map(edge => edge.green), ...roadEdges.map(edge => edge.yellow).reverse()]);
        context.closePath();
        context.fillStyle = fill;
        context.fill();
      };

      const pavement = context.createLinearGradient(0, entranceY, 0, entranceEndY);
      pavement.addColorStop(0, "#364538");
      pavement.addColorStop(0.4, "#364538");
      pavement.addColorStop(1, "#36453800");
      fillRoad(edges.slice(0, entranceEnd + 1), pavement);
      fillRoad(edges.slice(roadStart), "#364538");

      for (const [color, edge] of [["#83c869", "green"], ["#f4d33e", "yellow"]] as const) {
        trace(edges.map(point => point[edge]));
        context.strokeStyle = color;
        context.stroke();
      }

      context.lineWidth = Math.max(2, weight * 0.25);
      context.setLineDash([weight * 1.6, weight * 1.4]);
      const entranceMarks = context.createLinearGradient(0, entranceY, 0, entranceEndY);
      entranceMarks.addColorStop(0, "#f4edda");
      entranceMarks.addColorStop(0.3, "#f4edda");
      entranceMarks.addColorStop(0.8, "#f4edda00");
      context.strokeStyle = entranceMarks;
      trace(points.slice(0, entranceEnd + 1));
      context.stroke();

      context.strokeStyle = "#f4edda";
      trace(points.slice(roadStart + 6));
      context.stroke();
      context.setLineDash([]);
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(page);
    observer.observe(crossover);
    observer.observe(roadbed);
    return () => observer.disconnect();
  }, []);

  return <canvas ref={canvas} className="poster-ribbon" aria-hidden="true" />;
}
