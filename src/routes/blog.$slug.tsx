import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, User } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal, SectionHeading } from "@/components/sections/primitives";
import { getArticle, getRelatedArticles } from "@/data/articles";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo({ title: loaderData.article.title, description: loaderData.article.excerpt })
      : [{ title: "Guide not found | BERI Home Improvement" }, { name: "robots", content: "noindex" }],
  }),
  component: ArticlePage,
});

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const related = getRelatedArticles(article);

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        image={img(article.image)}
        crumbs={[
          { label: "Guides & blog", to: "/blog" },
          { label: article.title },
        ]}
      >
        <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-foreground/85">
          <span className="flex items-center gap-2">
            <User className="h-4 w-4" /> {article.author}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4" /> {article.readingTime} min read
          </span>
          <span>{new Date(article.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
        </p>
      </PageHero>

      <article className="section-y">
        <div className="container-site max-w-3xl">
          {article.body.map((section, i) => (
            <Reveal key={i} className={i === 0 ? "" : "mt-10"}>
              {section.heading && <h2 className="text-2xl font-extrabold sm:text-3xl">{section.heading}</h2>}
              {section.paragraphs.map((p, j) => (
                <p key={j} className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
              {section.list && (
                <ul className="mt-4 space-y-2">
                  {section.list.map((item) => (
                    <li key={item} className="flex gap-3 text-muted-foreground">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span className="text-lg leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </div>
      </article>

      <section className="section-y bg-secondary">
        <div className="container-site">
          <SectionHeading eyebrow="Keep reading" title="Related guides" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.06}>
                <Link to="/blog/$slug" params={{ slug: a.slug }} className="group block h-full overflow-hidden rounded-md border bg-background shadow-card">
                  <div className="aspect-[3/2] overflow-hidden">
                    <img src={img(a.image)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{a.category}</p>
                    <h3 className="mt-2 text-lg font-bold leading-snug group-hover:text-primary">{a.title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Ready to talk about your project?" />
    </>
  );
}
