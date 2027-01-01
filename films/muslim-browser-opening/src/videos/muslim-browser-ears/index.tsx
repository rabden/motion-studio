import { lazy } from "react";

export const meta = {
  durationInFrames: 1308,
  fps: 60,
  width: 1280,
  height: 720,
};
export const load = () => import("./Ears");
export default lazy(load);
