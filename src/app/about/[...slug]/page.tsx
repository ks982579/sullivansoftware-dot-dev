import { notFound } from "next/navigation";
import { getAllAboutPages, getAboutPageBySlug, getParentAboutPage } from "@/lib/about";
import MdxContent from "@/components/MdxContent";
import ReferenceList from "@/components/ReferenceList";
import TTSSettingsPanel from "@/components/TTSSettingsPanel";
import TTSParagraph from "@/app/notes/components/TTSParagraph";
import { TTSOl, TTSUl } from "@/app/notes/components/TTSList";
import Link from "next/link";
import type { Metadata } from "next";

interface AboutPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

const formatDate = (date: string): string =>
  new Date(date).toLocaleDateString("en-IE", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export async function generateStaticParams(): Promise<{ slug: string[] }[]> {
  return getAllAboutPages().map((page) => ({ slug: page.slug.split("/") }));
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getAboutPageBySlug(slug.join("/"));

  if (!page) {
    return {
      title: "Page Not Found",
    };
  }

  return {
    title: page.title,
    description: page.description,
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { slug } = await params;
  const page = getAboutPageBySlug(slug.join("/"));

  if (!page) {
    notFound();
  }

  const parent = getParentAboutPage(page.slug);

  return (
    <main className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8 page-grid">
      <article className="max-w-4xl mx-auto">
        <Link
          href={parent ? `/about/${parent.slug}` : "/about"}
          className="text-primary hover:text-secondary mb-6 inline-block transition-colors font-medium"
        >
          ← Back to {parent ? parent.title : "About"}
        </Link>

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl sm:text-5xl font-bold text-primary mb-4 flex items-center gap-3">
            {page.icon && <span className="text-4xl sm:text-5xl">{page.icon}</span>}
            {page.title}
          </h1>
          <div className="text-text-secondary mb-6">
            {page.reviewed ? (
              <>
                Last reviewed <time dateTime={page.reviewed}>{formatDate(page.reviewed)}</time>
              </>
            ) : (
              <time dateTime={page.date}>{formatDate(page.date)}</time>
            )}
            {page.author && <span> • By {page.author}</span>}
          </div>
          {page.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {page.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-secondary/10 border border-secondary text-secondary text-xs font-semibold rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <TTSSettingsPanel />

        {/* Content */}
        <div className="bg-paper rounded-lg border-2 border-primary/20 p-5 sm:p-8 shadow-sm">
          <MdxContent source={page.content} components={{ p: TTSParagraph, ul: TTSUl, ol: TTSOl }} />
        </div>

        {page.references.length > 0 && <ReferenceList ids={page.references} />}
      </article>
    </main>
  );
}
