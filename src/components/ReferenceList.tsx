import { formatAuthors, getSortedReferences, type Reference } from "@/lib/references";

interface ReferenceListProps {
  ids: string[];
}

const withFullStop = (text: string): string => (/[.?!]$/.test(text) ? text : `${text}.`);

const JournalDetails = ({ container, volume, issue, pages, note }: Reference): React.JSX.Element | null => {
  if (!container) return null;
  return (
    <>
      <em>{container}</em>
      {volume && (
        <>
          , <em>{volume}</em>
          {issue && `(${issue})`}
        </>
      )}
      {pages && `, ${pages}`}. {note && `${note} `}
    </>
  );
};

const ReferenceEntry = ({ reference }: { reference: Reference }): React.JSX.Element => {
  const title = withFullStop(reference.title);
  return (
    <li className="pl-8 -indent-8 break-words">
      {withFullStop(formatAuthors(reference))} ({reference.date}).{" "}
      {reference.container ? title : <em>{title}</em>} <JournalDetails {...reference} />
      <a
        href={reference.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary underline hover:text-secondary break-all"
      >
        {reference.url}
      </a>
    </li>
  );
};

export default function ReferenceList({ ids }: ReferenceListProps): React.JSX.Element {
  return (
    <section
      aria-labelledby="references"
      className="mt-8 bg-paper rounded-lg border-2 border-primary/20 p-5 sm:p-8 shadow-sm"
    >
      <h2 id="references" className="text-2xl font-bold text-primary mb-4">
        References
      </h2>
      <ul className="space-y-4 text-text-primary">
        {getSortedReferences(ids).map((reference) => (
          <ReferenceEntry key={reference.url} reference={reference} />
        ))}
      </ul>
    </section>
  );
}
