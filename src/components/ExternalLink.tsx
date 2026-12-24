interface ExternalLinkProps {
  href: string;
  label: string;
  projectName: string;
}

export const ExternalLink = ({ href, label, projectName }: ExternalLinkProps): React.JSX.Element => (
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
