import { type ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { screen } from "./camera";

export type DeviceCamera = {
  shift: number;
  x: number;
  y: number;
  scale: number;
  pitch: number;
  yaw: number;
  roll: number;
};

export function Phone({
  camera,
  children,
}: {
  camera: DeviceCamera;
  children: ReactNode;
}) {
  const { x, y, scale, pitch, yaw, roll } = camera;
  const depth = -yaw * 0.42;
  const angle = 109 + roll + yaw;
  // Rasterize the face above 1x before Chrome flattens the perspective plane.
  const density = 4;
  const magnification = scale / density;
  return (
    <div
      style={{
        position: "absolute",
        left: (640 + camera.shift) / density,
        top: 360 / density,
        width: screen.width,
        height: screen.height,
        zoom: density,
        transformOrigin: "0 0",
        transform: `perspective(${2600 / density}px) scale3d(${magnification},${magnification},${magnification}) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${yaw}deg) translate(${-x}px,${-y}px)`,
      }}
    >
      {/* Machined sidewall, then the bright bevel, glass lip and black mask. */}
      <div
        style={{
          position: "absolute",
          inset: -9,
          left: -9 + Math.min(0, depth),
          right: -9 - Math.max(0, depth),
          borderRadius: 54,
          background:
            "linear-gradient(#0b0c0d,#aab6bf 5%,#5f7175 7%,#242429 12%,#14161c 22%,#566068 44%,#abb6bd 57%,#3d464d 74%,#090b0e 90%,#9caeb4 96%,#11151c)",
          boxShadow:
            "0 26px 50px #02161542, 0 4px 12px #02161528,inset 0 0 2px white",
        }}
      />
      {[
        { y: 165, h: 108 },
        { y: 304, h: 61 },
      ].map((button) => (
        <div
          key={button.y}
          style={{
            position: "absolute",
            right: -12 - Math.max(0, depth) * 0.45,
            top: button.y,
            width: 6,
            height: button.h,
            borderRadius: 4,
            background: "linear-gradient(90deg,#141517,#a9b3b8 53%,#353942)",
            boxShadow: "inset 0 2px 1px #d8dcdf, 0 1px 1px #000",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          inset: -9,
          borderRadius: 54,
          background: `linear-gradient(${angle}deg,#191c22,#dce7e9 8%,#767e86 12%,#16191c 18%,#485258 29%,#d4e8ee 48%,#293134 62%,#0e1114 81%,#f3feff 95%,#272e31)`,
          boxShadow: "inset 0 0 0 .8px #252c30,inset 0 0 0 1.5px #ffffff40",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: -5.8,
          borderRadius: 51,
          background: "#07080a",
          boxShadow: "0 0 0 .8px #000, inset 0 0 1.5px #b4c6cb",
        }}
      />
      <AbsoluteFill
        style={{ overflow: "hidden", borderRadius: 45, background: "white" }}
      >
        {children}
        <div
          style={{
            position: "absolute",
            left: 187,
            top: 11,
            width: 14,
            height: 14,
            borderRadius: 10,
            background:
              "radial-gradient(circle at 54% 39%,#273b55 0%,#10141d 20%,#050509 43%,#141619 50%,black 57%)",
          }}
        />
      </AbsoluteFill>
    </div>
  );
}
