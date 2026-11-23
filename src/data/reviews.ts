// DEMO CONTENT — these reviews are placeholders for layout purposes only and
// must be replaced with genuine, verifiable customer reviews before launch.
export type Review = {
  id: number;
  name: string;
  location: string;
  date: string; // ISO
  rating: 1 | 2 | 3 | 4 | 5;
  category: "Windows" | "Doors";
  title: string;
  text: string;
};

const raw: Omit<Review, "id">[] = [
  { name: "Chidi O.", location: "Demo customer", date: "2026-10-22", rating: 5, category: "Windows", title: "Warmer house overnight", text: "The survey was thorough, the fitters were tidy and the difference in warmth was noticeable the same evening." },
  { name: "Grace M.", location: "Demo customer", date: "2026-10-09", rating: 5, category: "Doors", title: "Our new door gets compliments daily", text: "We chose the crimson composite door after trying it in the visualiser. It looks even better in person." },
  { name: "Ngozi E.", location: "Demo customer", date: "2026-08-27", rating: 5, category: "Doors", title: "Bifolds have changed how we live", text: "We now live in the garden all summer. Great advice on configuration from our consultant." },
  { name: "Joseph K.", location: "Demo customer", date: "2026-08-14", rating: 4, category: "Windows", title: "Good value, good quality", text: "Competitive quote and no pressure selling. One handle needed adjusting and they came back the next day." },
  { name: "Aisha L.", location: "Demo customer", date: "2026-08-02", rating: 5, category: "Windows", title: "Sash windows look original", text: "Our period home has its character back, without the draughts and rattles." },
  { name: "Blessing U.", location: "Demo customer", date: "2026-07-08", rating: 5, category: "Doors", title: "Feel much safer", text: "The locking system is reassuring and the door feels incredibly solid." },
  { name: "Daniel W.", location: "Demo customer", date: "2026-05-30", rating: 5, category: "Windows", title: "Quieter than ever", text: "We live on a main road and the acoustic glazing has made a huge difference." },
  { name: "Ibrahim S.", location: "Demo customer", date: "2026-05-03", rating: 5, category: "Doors", title: "Patio doors glide beautifully", text: "Smooth, secure and the slim frames give us a much better view." },
];

export const REVIEWS: Review[] = raw.map((r, i) => ({ ...r, id: i + 1 }));

export const REVIEW_CATEGORIES = ["All", "Windows", "Doors"] as const;

export function averageRating(list: Review[] = REVIEWS) {
  if (!list.length) return 0;
  return Math.round((list.reduce((s, r) => s + r.rating, 0) / list.length) * 10) / 10;
}

export function ratingBreakdown(list: Review[] = REVIEWS) {
  return [5, 4, 3, 2, 1].map((stars) => ({ stars, count: list.filter((r) => r.rating === stars).length }));
}
