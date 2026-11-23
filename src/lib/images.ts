import heroHome from "@/assets/hero-home.jpg";
import windows from "@/assets/windows.jpg";
import frontDoor from "@/assets/front-door.jpg";
import conservatory from "@/assets/conservatory.jpg";
import bifoldDoors from "@/assets/bifold-doors.jpg";
import garageDoor from "@/assets/garage-door.jpg";
import roofline from "@/assets/roofline.jpg";
import cladding from "@/assets/cladding.jpg";
import traditionalHome from "@/assets/traditional-home.jpg";
import installers from "@/assets/installers.jpg";
import beforeHome from "@/assets/before-home.jpg";
import afterHome from "@/assets/after-home.jpg";
import gardenRoom from "@/assets/garden-room.jpg";
import interiorWindows from "@/assets/interior-windows.jpg";
import bngLogo from "@/assets/bng-logo.png";
import logoAsset from "@/assets/bng-logo.png.asset.json";

// Dedicated product category assets
import aluminiumWindows from "@/assets/aluminium-windows.jpg";
import timberWindows from "@/assets/timber-windows.jpg";
import casementWindows from "@/assets/casement-windows.jpg";
import flushCasementWindows from "@/assets/flush-casement-windows.jpg";
import slidingSashWindows from "@/assets/sliding-sash-windows.jpg";
import bayWindows from "@/assets/bay-windows.jpg";
import tiltAndTurnWindows from "@/assets/tilt-and-turn-windows.jpg";
import doubleGlazing from "@/assets/double-glazing.jpg";
import tripleGlazing from "@/assets/triple-glazing.jpg";
import ultimate from "@/assets/ultimate.png";

import compositeDoors from "@/assets/composite-doors.jpg";
import upvcDoors from "@/assets/upvc-doors.jpg";
import aluminiumDoors from "@/assets/aluminium-doors.jpg";
import backDoors from "@/assets/back-doors.jpg";
import frenchDoors from "@/assets/french-doors.jpg";
import patioDoors from "@/assets/patio-doors.jpg";
import slidingDoors from "@/assets/sliding-doors.jpg";

import rollerGarageDoors from "@/assets/roller-garage-doors.jpg";
import sectionalGarageDoors from "@/assets/sectional-garage-doors.jpg";
import sideHingedGarageDoors from "@/assets/side-hinged-garage-doors.jpg";

import fascias from "@/assets/fascias.jpg";
import soffits from "@/assets/soffits.jpg";
import guttering from "@/assets/guttering.jpg";
import downpipes from "@/assets/downpipes.jpg";
import rooflineAccessories from "@/assets/roofline-accessories.jpg";

export const IMAGES = {
  heroHome,
  windows,
  frontDoor,
  conservatory,
  bifoldDoors,
  garageDoor,
  roofline,
  cladding,
  traditionalHome,
  installers,
  beforeHome,
  afterHome,
  gardenRoom,
  interiorWindows,
  bngLogo,

  // Windows & Glazing
  aluminiumWindows,
  timberWindows,
  casementWindows,
  flushCasementWindows,
  slidingSashWindows,
  bayWindows,
  tiltAndTurnWindows,
  doubleGlazing,
  tripleGlazing,
  ultimate,

  // Doors
  compositeDoors,
  upvcDoors,
  aluminiumDoors,
  backDoors,
  frenchDoors,
  patioDoors,
  slidingDoors,

  // Garage Doors
  rollerGarageDoors,
  sectionalGarageDoors,
  sideHingedGarageDoors,

  // Roofline
  fascias,
  soffits,
  guttering,
  downpipes,
  rooflineAccessories,
} as const;

export type ImageKey = keyof typeof IMAGES;

export const LOGO_URL = bngLogo;

export function img(key?: ImageKey | string | null): string {
  if (!key) return "";
  if (typeof key === "string" && key in IMAGES) {
    return IMAGES[key as ImageKey];
  }
  if (typeof key === "string" && key.startsWith("/")) {
    return encodeURI(key);
  }
  return (key as string) ?? "";
}
