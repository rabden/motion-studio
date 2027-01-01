import { loadFont } from "@remotion/fonts";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SoftBlurIn } from "@/components/remocn/soft-blur-in";
import { Home } from "./Browser";
import { Phone } from "./Device";
import { Feed } from "./Feed";
import cues from "../../../cues.json";
import { cameraAt, mix, ramp, windowAt } from "./camera";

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
