import type { Project, ProjectStatus } from "@/lib/projects";

const STATUS_CLASSES: Record<ProjectStatus, string> = {
  Working: "bg-success/10 text-success border-success/40",
  "In progress": "bg-accent-blue/10 text-text-primary border-accent-blue/60",
  Experiment: "bg-text-primary/10 text-text-primary border-text-primary/30",
};

interface ExternalLinkProps {
  href: string;
  label: string;
  projectName: string;
}

const ExternalLink = ({ href, label, projectName }: ExternalLinkProps): React.JSX.Element => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${projectName} on ${label} (opens in a new tab)`}
    className="text-primary font-semibold hover:underline"
  >
    {label} ↗
  </a>
);

export const ProjectCard = ({ project }: { project: Project }): React.JSX.Element => (
  <article className="flex flex-col p-6 bg-paper rounded-lg border-2 border-primary/20 hover:border-primary/50 shadow-sm hover:shadow-md transition-all duration-300">
    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
      <h2 className="text-xl font-bold text-text-primary break-words min-w-0">{project.name}</h2>
      <span
        className={`px-3 py-1 text-xs font-semibold rounded-full border whitespace-nowrap ${STATUS_CLASSES[project.status]}`}
      >
        {project.status}
      </span>
    </div>
    <p className="text-text-secondary leading-relaxed mb-4 flex-grow">{project.description}</p>
    <ul aria-label="Built with" className="flex flex-wrap gap-2 mb-4">
      {project.tech.map((name) => (
        <li
          key={name}
          className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full border border-secondary/20"
        >
          {name}
        </li>
      ))}
    </ul>
    <div className="flex flex-wrap gap-6">
      <ExternalLink href={project.repoUrl} label="GitHub" projectName={project.name} />
      {project.extraLink && (
        <ExternalLink href={project.extraLink.url} label={project.extraLink.label} projectName={project.name} />
      )}
    </div>
  </article>
);
