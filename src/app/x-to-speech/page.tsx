import Link from 'next/link';

interface SpeechTool {
    href: string;
    title: string;
    description: string;
}

const SPEECH_TOOLS: SpeechTool[] = [
    {
        href: '/x-to-speech/text',
        title: 'Text to Speech',
        description: 'Paste or type text and listen to it.',
    },
    {
        href: '/x-to-speech/file',
        title: 'File to Speech',
        description: 'Open a PDF, plain text or Markdown file and listen to it one block at a time.',
    },
];

export default function XToSpeechPage() {
    return (
        <main className="min-h-screen bg-background page-grid py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="neon-title text-4xl font-bold text-primary mb-2">X to Speech</h1>
                <p className="text-text-secondary mb-8">Choose what you want read aloud.</p>

                <div className="grid gap-6 sm:grid-cols-2">
                    {SPEECH_TOOLS.map(({ href, title, description }) => (
                        <Link
                            key={href}
                            href={href}
                            className="block p-6 bg-paper rounded-lg border-2 border-primary/20 hover:border-primary/50 transition-all duration-300"
                        >
                            <h2 className="text-xl font-semibold text-primary mb-2">{title}</h2>
                            <p className="text-text-secondary">{description}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
