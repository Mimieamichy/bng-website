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
} as const;

export type ImageKey = keyof typeof IMAGES;

export const LOGO_URL = bngLogo || logoAsset.url;

export function img(key: ImageKey) {
  return IMAGES[key];
}
