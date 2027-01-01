import React from "react";
import { Composition } from "remotion";

/**
 * Starter Remotion Root — ALWAYS register compositions with `lazyComponent`
 * (never static imports) so a broken third-party component cannot fail the whole bundle.
 *
 * Author landscape at 1280x720 @ 30fps (remocn native canvas).
 * Render 1080p with: npx remotion render Film16x9 out/film-v1.mp4 --scale=1.5 --gl=angle
 * 9:16 and 1:1 are dedicated compositions from the same story — NEVER crops.
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Film16x9"
        lazyComponent={() => import("./Film16x9")}
        durationInFrames={900} // 30s @ 30fps
        fps={30}
        width={1280}
        height={720}
        defaultProps={{ withMusic: true }}
      />
      <Composition
        id="FilmNoMusic"
        lazyComponent={() => import("./Film16x9")}
        durationInFrames={900}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{ withMusic: false }}
      />
      <Composition
        id="Film9x16"
        lazyComponent={() => import("./Film9x16")}
        durationInFrames={900}
        fps={30}
        width={720}
        height={1280}
        defaultProps={{ withMusic: true }}
      />
    </>
  );
};
