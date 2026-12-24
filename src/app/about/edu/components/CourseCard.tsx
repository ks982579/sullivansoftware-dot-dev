import { ExternalLink } from "@/components/ExternalLink";
import type { Course } from "@/lib/education";
import { getProjectBySlug } from "@/lib/projects";

export const CourseCard = ({ course }: { course: Course }): React.JSX.Element => {
  const project = course.projectSlug ? getProjectBySlug(course.projectSlug) : undefined;

  return (
    <article className="flex flex-col p-6 bg-paper rounded-lg border-2 border-primary/20 hover:border-primary/50 shadow-sm hover:shadow-md transition-all duration-300">
      <h3 className="text-lg font-bold text-text-primary leading-tight mb-3">{course.name}</h3>
      <p className="text-text-secondary leading-relaxed">{course.description}</p>
      {project && (
        <div className="mt-4">
          <ExternalLink href={project.repoUrl} label="GitHub" projectName={project.name} />
        </div>
      )}
    </article>
  );
};
