import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/sections/primitives";
import { Visualiser } from "@/components/visualiser/Visualiser";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/visualiser")({
  head: () => ({
    meta: seo({
      title: "Product Visualiser — Design Your Door or Window",
      description: "Design your front door, window or garage door online. Choose style, colour, glass and hardware, save your design and request a quote.",
    }),
  }),
  component: VisualiserPage,
});

function VisualiserPage() {
  return (
    <div className="container-site py-10 lg:py-14">
      <Breadcrumbs items={[{ label: "Visualiser" }]} />
      <div className="mt-6 max-w-2xl">
        <p className="eyebrow">Product visualiser</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Design it your way</h1>
        <p className="mt-3 text-lg text-muted-foreground">Build your product step by step. Your designs are saved on this device so you can come back any time.</p>
      </div>
      <div className="mt-10">
        <Visualiser />
      </div>
    </div>
  );
}
