import { Easing, interpolate } from "remotion";
import { shortcut } from "./Browser";

const move = Easing.bezier(0.65, 0, 0.22, 1);
export const ramp = (f:number, start:number, end:number, easing=move) =>
  interpolate(f,[start,end],[0,1],{easing,extrapolateLeft:"clamp",extrapolateRight:"clamp"});

export const mix = (a:number, b:number, progress:number) => a + (b-a)*progress;
export const screen = {width:388, height:838};
export const center = {x:screen.width/2,y:screen.height/2};

// The opening window and phone share one wallpaper and one projection.
export function windowAt(f:number) {
  const open = ramp(f,61,94,Easing.bezier(.28,.86,.31,1));
  const expand = ramp(f,109,149,Easing.bezier(.73,0,.3,1));
  const w = 168*open+1216*expand;
  return {w,h:98*open+706*expand,open,expand};
}

export function cameraAt(f:number) {
  const {w,expand} = windowAt(f);
  const reveal = ramp(f,149,181,Easing.bezier(.48,.02,.18,1));
  const glide = ramp(f,151,237,Easing.inOut(Easing.sin));
  const zoom = ramp(f,204,239);
  const press = 1-.15*ramp(f,241,247)+.2*ramp(f,247,252)-.05*ramp(f,252,260);
  return {
    shift:32*(1-expand),
    x:mix(center.x,shortcut.x+30,zoom),
    y:mix(439,center.y,reveal)+(shortcut.y-center.y)*zoom,
    scale:mix(Math.max(.50,w/358),.74,reveal)+4.65*zoom,
    roll:(-7+10*glide)*reveal,
    yaw:(-21+32*glide)*reveal,
    pitch:(5-12*glide)*reveal,
    press,
  };
}
