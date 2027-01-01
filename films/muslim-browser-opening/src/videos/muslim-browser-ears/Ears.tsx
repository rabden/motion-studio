import { loadFont } from "@remotion/fonts";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Home } from "../muslim-browser-opening/Browser";
import { Phone } from "../muslim-browser-opening/Device";
import { Feed } from "../muslim-browser-opening/Feed";
import { ramp } from "../muslim-browser-opening/camera";
import cues from "./cues.json";
import { earsAt, homeFrom, watchFrom } from "./camera";
import { YouTubeWatch } from "./YouTube";

["Regular", "Medium", "SemiBold", "Bold"].forEach((face, i) => {
  void loadFont({
    family: "Inter Display",
    weight: String(400 + 100 * i),
    url: staticFile(`fonts/InterDisplay-${face}.otf`),
  });
});

function Listen({ frame }: { frame: number }) {
  const settle = ramp(frame, 540, 552);
  const drift = ramp(frame, 552, 598);
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${1.045 - 0.045 * settle + 0.028 * drift})`,
      }}
    >
      <div
        style={{
          fontSize: 148,
          fontWeight: 700,
          letterSpacing: -4.2,
          color: "#09181c",
        }}
      >
        Now listen.
      </div>
    </AbsoluteFill>
  );
}

export default function Ears() {
  const frame = useCurrentFrame();
  const camera = earsAt(frame);
  const music = 1 - camera.flip;
  const ivory = camera.stage === "ivory";
  return (
    <AbsoluteFill
      style={{
        background: ivory
          ? "radial-gradient(#fffef9,#f5f4ed)"
          : "radial-gradient(ellipse 76% 110% at 42% 0%,#5da99b 0%,transparent 70%), linear-gradient(124deg,#042728 0%,#15605b 46%,#073635 79%,#041f24 100%)",
        fontFamily: "Inter Display",
        overflow: "hidden",
      }}
    >
      <style>{`:root { --font-geist-sans: 'Inter Display'; } * { box-sizing: border-box; }`}</style>
      {frame >= 540 && frame < homeFrom && <Listen frame={frame} />}
      {camera.phoneOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: camera.phoneOpacity }}>
          <div
            style={{
              position: "absolute",
              bottom: -3,
              left: "33%",
              width: "34%",
              height: 55,
              background: "radial-gradient(ellipse closest-side,#00161399,transparent)",
              opacity: Math.min(1, 1 / camera.scale),
            }}
          />
          <Phone camera={camera}>
            {frame < homeFrom && (
              <Feed aperture={1} launch={1} scroll={camera.scroll} harbor />
            )}
            {frame >= homeFrom && frame < watchFrom && (
              <Home
                reveal={1}
                appsOpacity={1}
                press={1}
                youtubePress={camera.tubePress}
              />
            )}
            {frame >= watchFrom && (
              <YouTubeWatch
                frame={frame}
                music={music}
                menuPress={camera.menuPress}
                sheet={camera.sheet * (1 - camera.release)}
              />
            )}
          </Phone>
        </AbsoluteFill>
      )}
      <Sequence layout="none" name="Master voice, 10.0 to 31.8 s">
        <Audio src={staticFile("chapter-ears.wav")} volume={1} />
      </Sequence>
      {cues.map(({ from, src, volume, event }) => (
        <Sequence key={event} name={event} from={from} layout="none">
          <Audio src={staticFile(src)} volume={volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
