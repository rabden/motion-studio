import { loadFont } from "@remotion/fonts";
import { Audio } from "@remotion/media";
import { type ReactNode } from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SoftBlurIn } from "@/components/remocn/soft-blur-in";
import { Home } from "./Browser";
import { Feed } from "./Feed";
import cues from "../../../cues.json";
import { cameraAt, mix, ramp, screen, windowAt } from "./camera";

["Regular", "Medium", "SemiBold", "Bold"].forEach((face, i) => {
  void loadFont({
    family: "Inter Display",
    weight: String(400 + 100 * i),
    url: staticFile(`fonts/InterDisplay-${face}.otf`),
  });
});

function Title({ frame }: { frame: number }) {
  const { w, open, expand } = windowAt(frame);
  const gap = w / 2 + 14 + open * 12;
  const exit = ramp(frame, 110, 131);
  const words = [
    { text: "Browse the", x: -gap - 256, from: -4 },
    { text: "halal", x: gap + 102, from: 10 },
    { text: "way.", x: gap + 332, from: 20 },
  ];
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${0.974 + 0.026 * ramp(frame, 0, 63) + expand * 0.12})`,
        filter: exit ? `blur(${exit * 15}px)` : undefined,
        opacity: 1 - exit,
        whiteSpace: "nowrap",
      }}
    >
      {words.map(({ text, x, from }) => (
        <Sequence key={text} name={text} from={from} layout="none">
          <AbsoluteFill
            style={{ transform: `translate(${x + 32 * (1 - expand)}px,-3px)` }}
          >
            <SoftBlurIn
              text={text}
              speed={2.05}
              fontSize={110}
              fontWeight={700}
              color={text === "halal" ? "#14796b" : "#09181c"}
              blur={15}
            />
          </AbsoluteFill>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}

function Phone({
  camera,
  children,
}: {
  camera: ReturnType<typeof cameraAt>;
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

function Stage({ frame }: { frame: number }) {
  const camera = cameraAt(frame);
  const { w, h, expand } = windowAt(frame);
  const light = ramp(frame, 150, 580);
  const cx = 640 + 32 * (1 - expand);
  const clipPath = `inset(${360 - h / 2}px ${1280 - cx - w / 2}px ${360 - h / 2}px ${cx - w / 2}px round ${Math.min(w / 2, 24 + expand * 92)}px)`;
  return (
    <AbsoluteFill
      style={{
        clipPath: frame < 149 ? clipPath : undefined,
        background: `radial-gradient(ellipse 76% 110% at ${mix(77, 42, light)}% 0%,#5da99b 0%,transparent 70%),
      linear-gradient(124deg,#042728 0%,#15605b 46%,#073635 79%,#041f24 100%)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          bottom: -3,
          left: "33%",
          width: "34%",
          height: 55,
          background:
            "radial-gradient(ellipse closest-side,#00161399,transparent)",
          opacity: Math.min(1, 1 / camera.scale),
        }}
      />
      <Phone camera={camera}>
        {camera.launch < 1 && (
          <Home
            reveal={ramp(frame, 151, 172)}
            appsOpacity={1 - ramp(frame, 250, 255)}
            press={camera.press}
          />
        )}
        {camera.aperture > 0 && (
          <Feed
            aperture={camera.aperture}
            launch={camera.launch}
            scroll={camera.scroll}
          />
        )}
      </Phone>
    </AbsoluteFill>
  );
}

export default function Opening() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(#fffef9,#f5f4ed)",
        fontFamily: "Inter Display",
        overflow: "hidden",
      }}
    >
      <style>{`:root { --font-geist-sans: 'Inter Display'; } * { box-sizing: border-box; }`}</style>
      {frame < 149 && <Title frame={frame} />}
      {frame > 61 && <Stage frame={frame} />}
      {cues.map(({ from, src, volume, event }) => (
        <Sequence key={event} name={event} from={from} layout="none">
          <Audio src={staticFile(src)} volume={volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
