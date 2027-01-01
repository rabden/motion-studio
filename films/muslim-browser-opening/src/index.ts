import { registerRoot } from "remotion";
import { RemotionRoot } from "./Root";
import { withVideos } from "./videos/registry";

registerRoot(withVideos(RemotionRoot));
