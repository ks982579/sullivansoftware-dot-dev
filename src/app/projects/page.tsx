import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import { ProjectCard } from "./components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects | Kevin Sullivan",
  description: "Software projects by Kevin Sullivan, with links to the code on GitHub.",
};

const ProjectsPage = (): React.JSX.Element => (
  <main className="min-h-screen flex flex-col">
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-paper">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="w-full h-full hero-grid" />
      </div>
      <div className="relative max-w-5xl mx-auto text-center animate-fade-in">
        <h1 className="neon-title text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary mb-4">Projects</h1>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
        <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
          Things I&apos;ve built or am still building. The code for all of them is on GitHub.
        </p>
      </div>
    </section>

    <section className="flex-grow py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  </main>
);

export default ProjectsPage;
