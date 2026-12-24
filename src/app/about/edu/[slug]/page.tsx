import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllEducationSlugs, getEducationBySlug } from "@/lib/education";
import { CourseCard } from "../components/CourseCard";
import { ThesisCard } from "../components/ThesisCard";

interface EducationPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return getAllEducationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: EducationPageProps): Promise<Metadata> {
  const education = getEducationBySlug((await params).slug);
  if (!education) return {};
  return { title: `${education.title} | Kevin Sullivan`, description: education.description };
}

const EducationDetailPage = async ({ params }: EducationPageProps): Promise<React.JSX.Element> => {
  const education = getEducationBySlug((await params).slug);
  if (!education) notFound();

  return (
    <main className="min-h-screen flex flex-col">
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-paper">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="w-full h-full hero-grid" />
        </div>
        <div className="relative max-w-5xl mx-auto">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-primary hover:underline mb-6 font-semibold transition-colors duration-300"
          >
            <span>←</span> Back to About
          </Link>
          <div className="animate-fade-in">
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary mb-3">{education.title}</h1>
            <p className="text-lg text-accent-orange font-semibold mb-2">{education.university}</p>
            <p className="text-text-secondary">
              {education.startDate} — {education.endDate}
            </p>
          </div>
        </div>
      </section>

      <section className="flex-grow py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-12">
          <p className="text-lg text-text-secondary leading-relaxed">{education.description}</p>

          {education.thesis && <ThesisCard thesis={education.thesis} />}

          {education.courseGroups.map((group) => (
            <section key={group.title}>
              <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-6">{group.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {group.courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </section>
          ))}

          <div className="text-center py-12">
            <Link
              href="/about"
              className="inline-block px-8 py-4 bg-primary text-on-primary font-semibold rounded-lg shadow-md hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 border-2 border-primary"
            >
              Back to About
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default EducationDetailPage;
