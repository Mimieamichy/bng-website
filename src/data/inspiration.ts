import type { ImageKey } from "@/lib/images";

export const PROJECT_FILTERS = [
  { id: "all", label: "All projects" },
  { id: "modern", label: "Modern homes" },
  { id: "traditional", label: "Traditional homes" },
  { id: "windows", label: "Windows" },
  { id: "doors", label: "Doors" },
  { id: "exterior", label: "Exterior transformations" },
  { id: "before-after", label: "Before & after" },
] as const;

export type ProjectTag = Exclude<(typeof PROJECT_FILTERS)[number]["id"], "all">;

export type Project = {
  slug: string;
  title: string;
  location: string;
  summary: string;
  description: string[];
  tags: ProjectTag[];
  image: ImageKey;
  gallery: ImageKey[];
  before?: ImageKey;
  products: { label: string; category: string; product?: string }[];
  duration: string;
};

// Demo projects — replace with real case studies.
export const PROJECTS: Project[] = [
  {
    slug: "bungalow-full-exterior-refresh",
    title: "Full exterior refresh for a family bungalow",
    location: "Sample project",
    summary: "New windows, a composite door and complete roofline in one coordinated project.",
    description: [
      "The owners wanted to bring a tired 1970s bungalow up to date without a major build. We replaced every window with anthracite grey uPVC, fitted a matching composite door and renewed the entire roofline.",
      "The result is a warmer, quieter home with a crisp contemporary look — completed in under a week.",
    ],
    tags: ["before-after", "exterior", "windows", "doors", "modern"],
    image: "afterHome",
    before: "beforeHome",
    gallery: ["afterHome", "beforeHome", "roofline", "frontDoor"],
    products: [
      { label: "uPVC Windows", category: "windows", product: "upvc-windows" },
      { label: "Composite Doors", category: "doors", product: "composite-doors" },
      { label: "Fascias", category: "roofline-cladding", product: "fascias" },
    ],
    duration: "5 days",
  },
  {
    slug: "contemporary-family-home",
    title: "Black aluminium glazing for a contemporary family home",
    location: "Sample project",
    summary: "Slim aluminium windows and a statement crimson front door.",
    description: [
      "Large-format aluminium windows were specified throughout to frame garden views and flood the interior with light.",
      "A crimson composite front door with a full-length bar handle provides a bold welcome.",
    ],
    tags: ["modern", "windows", "doors"],
    image: "heroHome",
    gallery: ["heroHome", "windows", "frontDoor", "bifoldDoors"],
    products: [
      { label: "Aluminium Windows", category: "windows", product: "aluminium-windows" },
      { label: "Composite Doors", category: "doors", product: "composite-doors" },
    ],
    duration: "3 days",
  },
  {
    slug: "kitchen-bifold-opening",
    title: "Kitchen renovation with five-pane bifold",
    location: "Sample project",
    summary: "An entire wall that folds away to connect kitchen and garden.",
    description: [
      "A slim black aluminium bifold transforms this kitchen into an indoor–outdoor entertaining space, with a flush threshold for seamless flow.",
    ],
    tags: ["modern", "doors"],
    image: "bifoldDoors",
    gallery: ["bifoldDoors", "heroHome", "interiorWindows"],
    products: [
      { label: "Aluminium Doors", category: "doors", product: "aluminium-doors" },
    ],
    duration: "10 weeks",
  },
  {
    slug: "period-sash-restoration",
    title: "Period townhouse sash windows",
    location: "Sample project",
    summary: "Heritage-style timber sash windows with modern performance.",
    description: [
      "We replaced failing original sashes with timber replicas featuring authentic Georgian bars and horns, preserving the character of this period home.",
    ],
    tags: ["traditional", "windows"],
    image: "traditionalHome",
    gallery: ["traditionalHome", "windows", "interiorWindows"],
    products: [{ label: "Timber Windows", category: "windows", product: "timber-windows" }],
    duration: "4 days",
  },
  {
    slug: "clad-modern-house",
    title: "Charred-timber effect cladding",
    location: "Sample project",
    summary: "Composite cladding gives a new-build a striking architectural finish.",
    description: [
      "Vertical composite boards in a dark charred-timber effect create a dramatic, low-maintenance façade paired with black aluminium glazing.",
    ],
    tags: ["modern", "exterior"],
    image: "cladding",
    gallery: ["cladding", "windows", "heroHome"],
    products: [
      { label: "Exterior Cladding", category: "roofline-cladding", product: "exterior-cladding" },
      { label: "Aluminium Windows", category: "windows", product: "aluminium-windows" },
    ],
    duration: "2 weeks",
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
