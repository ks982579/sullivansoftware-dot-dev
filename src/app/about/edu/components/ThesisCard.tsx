import type { Thesis } from "@/lib/education";

export const ThesisCard = ({ thesis }: { thesis: Thesis }): React.JSX.Element => (
  <section className="p-6 sm:p-8 bg-paper rounded-lg border-l-4 border-accent-orange shadow-sm">
    <p className="text-sm font-semibold text-text-secondary mb-2">Master&apos;s thesis · {thesis.status}</p>
    <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">{thesis.title}</h2>
    <div className="space-y-4">
      {thesis.paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-text-secondary leading-relaxed">
          {paragraph}
        </p>
      ))}
    </div>
  </section>
);
