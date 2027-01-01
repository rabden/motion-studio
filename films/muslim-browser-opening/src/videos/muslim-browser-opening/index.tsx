import { lazy } from "react";

export const meta = {
  durationInFrames: 600,
  fps: 60,
  width: 1280,
  height: 720,
};
export const load = () => import("./Opening");
export default lazy(load);
