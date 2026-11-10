import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { DemoBadge, Reveal, SectionHeading } from "@/components/sections/primitives";
import { getProject } from "@/data/inspiration";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/inspiration/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo({ title: loaderData.project.title, description: loaderData.project.summary })
      : [{ title: "Project not found | BERI Home Improvement" }, { name: "robots", content: "noindex" }],
  }),
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();

  return (
    <>
      <PageHero
        eyebrow="Project story"
        title={project.title}
        description={project.summary}
        image={img(project.image)}
        crumbs={[
          { label: "Inspiration", to: "/inspiration" },
          { label: project.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-ink-foreground/85">
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4" /> {project.location}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4" /> Completed in {project.duration}
          </span>
          <DemoBadge>Sample project</DemoBadge>
        </div>
      </PageHero>

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeading eyebrow="The project" title="What we did" />
            {project.description.map((p, i) => (
              <p key={i} className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}

            {project.before && (
              <Reveal className="mt-10">
                <BeforeAfter before={img(project.before)} after={img(project.image)} alt={project.title} />
                <p className="mt-3 text-sm text-muted-foreground">Drag the slider to compare before and after.</p>
              </Reveal>
            )}
          </div>

          <aside className="lg:sticky lg:top-36 lg:self-start">
            <div className="rounded-md border bg-secondary p-6">
              <h2 className="font-display text-lg font-bold">Products used</h2>
              <ul className="mt-4 space-y-3">
                {project.products.map((prod) => (
                  <li key={prod.label}>
                    <Link
                      to="/products/$category/$product"
                      params={{ category: prod.category, product: prod.product ?? "" }}
                      className="flex items-center justify-between gap-3 rounded-md border bg-background px-4 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                    >
                      {prod.label} <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-6 w-full" size="lg">
                <Link to="/quote">Start your project</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-y bg-secondary">
        <div className="container-site">
          <SectionHeading eyebrow="Gallery" title="More from this project" />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((g, i) => (
              <Reveal key={`${g}-${i}`} delay={(i % 3) * 0.06} className="overflow-hidden rounded-md">
                <img src={img(g)} alt="" loading="lazy" className="aspect-[4/3] h-full w-full object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Inspired by this project?" description="Book a free design consultation and we’ll help you plan your own transformation." />
    </>
  );
}
